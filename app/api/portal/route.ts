import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { env } from "@/lib/env";
import { requireUser } from "@/lib/supabase/server";

const bookingStatus = z.enum(["requested", "qualified", "confirmed", "completed", "cancelled"]);
const invoiceStatus = z.enum(["draft", "sent", "viewed", "deposit_requested", "paid", "overdue", "cancelled"]);
const optionalUrl = z.string().url().nullable();

const updateBookingSchema = z.object({
  action: z.literal("update_booking_status"),
  id: z.string().uuid(),
  status: bookingStatus,
});

const updateInvoiceSchema = z.object({
  action: z.literal("update_invoice_status"),
  id: z.string().uuid(),
  status: invoiceStatus,
});

const sendInvoiceSchema = z.object({
  action: z.literal("send_invoice"),
  id: z.string().uuid(),
});

const invoiceSchema = z.object({
  action: z.literal("create_invoice"),
  customerName: z.string().trim().min(2).max(120),
  customerEmail: z.string().email(),
  dueAt: z.string().date().nullable(),
  notes: z.string().max(5000),
  paymentUrl: optionalUrl,
  taxPercent: z.number().min(0).max(100),
  items: z.array(z.object({
    description: z.string().trim().min(2).max(500),
    quantity: z.number().positive().max(100000),
    unitPriceCents: z.number().int().min(0).max(100000000),
  })).min(1).max(50),
});

const settingsSchema = z.object({
  action: z.literal("save_settings"),
  businessName: z.string().trim().min(2).max(120),
  ownerName: z.string().trim().max(120),
  email: z.string().email().or(z.literal("")),
  phone: z.string().trim().max(40),
  whatsapp: z.string().trim().max(40),
  primaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  timezone: z.string().trim().min(2).max(100),
  websiteSlug: z.string().nullable(),
  customDomain: z.string().nullable(),
  websiteStatus: z.string(),
  paymentProvider: z.string().trim().max(80),
  paymentUrl: z.string().url().or(z.literal("")),
  calendarProvider: z.string().nullable(),
  calendarStatus: z.string(),
});

const actionSchema = z.discriminatedUnion("action", [
  updateBookingSchema,
  updateInvoiceSchema,
  sendInvoiceSchema,
  invoiceSchema,
  settingsSchema,
]);

export async function POST(request: Request) {
  try {
    const auth = await requireUser();
    if (!auth) return NextResponse.json({ error: "Sign in is required." }, { status: 401 });

    const { data: membership } = await auth.supabase
      .from("organization_members")
      .select("organization_id")
      .eq("user_id", auth.user.id)
      .limit(1)
      .maybeSingle();
    if (!membership?.organization_id) {
      return NextResponse.json({ error: "No organization is connected." }, { status: 403 });
    }

    const organizationId = membership.organization_id;
    const body = actionSchema.parse(await request.json());

    if (body.action === "update_booking_status") {
      const { error } = await auth.supabase
        .from("booking_requests")
        .update({ status: body.status, updated_at: new Date().toISOString() })
        .eq("id", body.id)
        .eq("organization_id", organizationId);
      if (error) throw error;
      return NextResponse.json({ ok: true });
    }

    if (body.action === "update_invoice_status") {
      const patch: Record<string, string | null> = {
        status: body.status,
        updated_at: new Date().toISOString(),
      };
      if (body.status === "paid") patch.paid_at = new Date().toISOString();
      const { error } = await auth.supabase
        .from("invoices")
        .update(patch)
        .eq("id", body.id)
        .eq("organization_id", organizationId);
      if (error) throw error;
      return NextResponse.json({ ok: true });
    }

    if (body.action === "save_settings") {
      const [{ error: organizationError }, { error: profileError }, { error: bookingError }, { error: paymentError }] = await Promise.all([
        auth.supabase.from("organizations").update({ name: body.businessName, updated_at: new Date().toISOString() }).eq("id", organizationId),
        auth.supabase.from("business_profiles").upsert({
          organization_id: organizationId,
          owner_name: body.ownerName || null,
          email: body.email || null,
          phone: body.phone || null,
          whatsapp: body.whatsapp || null,
          primary_color: body.primaryColor,
          updated_at: new Date().toISOString(),
        }, { onConflict: "organization_id" }),
        auth.supabase.from("booking_settings").upsert({
          organization_id: organizationId,
          timezone: body.timezone,
        }, { onConflict: "organization_id" }),
        auth.supabase.from("payment_settings").upsert({
          organization_id: organizationId,
          provider_label: body.paymentProvider || null,
          payment_url: body.paymentUrl || null,
          enabled: Boolean(body.paymentUrl),
          updated_at: new Date().toISOString(),
        }, { onConflict: "organization_id" }),
      ]);
      if (organizationError || profileError || bookingError || paymentError) {
        throw organizationError || profileError || bookingError || paymentError;
      }
      return NextResponse.json({ ok: true });
    }

    if (body.action === "create_invoice") {
      const subtotalCents = body.items.reduce(
        (sum, item) => sum + Math.round(item.quantity * item.unitPriceCents),
        0,
      );
      const taxCents = Math.round(subtotalCents * (body.taxPercent / 100));
      const invoiceNumber = `INV-${new Date().getFullYear()}-${Date.now().toString().slice(-7)}`;
      const { data: invoice, error: invoiceError } = await auth.supabase
        .from("invoices")
        .insert({
          organization_id: organizationId,
          invoice_number: invoiceNumber,
          customer_name: body.customerName,
          customer_email: body.customerEmail,
          subtotal_cents: subtotalCents,
          tax_cents: taxCents,
          total_cents: subtotalCents + taxCents,
          due_at: body.dueAt,
          notes: body.notes || null,
          payment_url: body.paymentUrl,
        })
        .select("id,invoice_number,customer_name,customer_email,status,subtotal_cents,tax_cents,total_cents,due_at,payment_url,public_token,created_at")
        .single();
      if (invoiceError || !invoice) throw invoiceError ?? new Error("Invoice was not created.");

      const items = body.items.map((item, index) => ({
        invoice_id: invoice.id,
        description: item.description,
        quantity: item.quantity,
        unit_price_cents: item.unitPriceCents,
        sort_order: index,
      }));
      const { data: insertedItems, error: itemError } = await auth.supabase
        .from("invoice_items")
        .insert(items)
        .select("id,description,quantity,unit_price_cents");
      if (itemError) {
        await auth.supabase.from("invoices").delete().eq("id", invoice.id).eq("organization_id", organizationId);
        throw itemError;
      }
      return NextResponse.json({
        ok: true,
        invoice: {
          id: invoice.id,
          number: invoice.invoice_number,
          customerName: invoice.customer_name,
          customerEmail: invoice.customer_email,
          status: invoice.status,
          subtotalCents: invoice.subtotal_cents,
          taxCents: invoice.tax_cents,
          totalCents: invoice.total_cents,
          dueAt: invoice.due_at,
          paymentUrl: invoice.payment_url,
          publicToken: invoice.public_token,
          createdAt: invoice.created_at,
          items: (insertedItems ?? []).map((item) => ({
            id: item.id,
            description: item.description,
            quantity: Number(item.quantity),
            unitPriceCents: item.unit_price_cents,
          })),
        },
      }, { status: 201 });
    }

    const { data: invoice, error: invoiceError } = await auth.supabase
      .from("invoices")
      .select("id,invoice_number,customer_name,customer_email,total_cents,due_at,payment_url,public_token,organizations(name)")
      .eq("id", body.id)
      .eq("organization_id", organizationId)
      .single();
    if (invoiceError || !invoice) return NextResponse.json({ error: "Invoice not found." }, { status: 404 });
    if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL) {
      return NextResponse.json({ error: "Email delivery is not connected yet." }, { status: 503 });
    }
    const origin = env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
    const invoiceUrl = `${origin}/invoice/${invoice.public_token}`;
    const business = (invoice.organizations as unknown as { name?: string } | null)?.name ?? "Your contractor";
    const resend = new Resend(env.RESEND_API_KEY);
    const { error: sendError } = await resend.emails.send({
      from: env.RESEND_FROM_EMAIL,
      to: invoice.customer_email,
      subject: `${business} · Invoice ${invoice.invoice_number}`,
      html: invoiceEmail({
        business,
        customer: invoice.customer_name,
        number: invoice.invoice_number,
        totalCents: invoice.total_cents,
        dueAt: invoice.due_at,
        invoiceUrl,
      }),
    });
    if (sendError) throw sendError;
    await auth.supabase.from("invoices").update({
      status: "sent",
      sent_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }).eq("id", invoice.id).eq("organization_id", organizationId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({
      error: error instanceof z.ZodError
        ? "Please check the submitted information."
        : "The workspace could not complete that action.",
    }, { status: 400 });
  }
}

function invoiceEmail({
  business,
  customer,
  number,
  totalCents,
  dueAt,
  invoiceUrl,
}: {
  business: string;
  customer: string;
  number: string;
  totalCents: number;
  dueAt: string | null;
  invoiceUrl: string;
}) {
  const total = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(totalCents / 100);
  return `<!doctype html><html><body style="margin:0;background:#f3f5f2;font-family:Arial,sans-serif;color:#08110d"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:42px 18px"><table role="presentation" width="100%" style="max-width:620px;background:#fff;border:1px solid #d7dfda"><tr><td style="padding:32px"><div style="font-size:12px;letter-spacing:.16em;color:#209b68">BOOKING OS · INVOICE</div><h1 style="font-size:34px;margin:24px 0 8px">${escapeHtml(business)}</h1><p style="color:#67736d">Hi ${escapeHtml(customer)}, your invoice is ready.</p><div style="margin:28px 0;padding:22px;background:#0a1511;color:white"><span style="font-size:12px;color:#8e9d96">${escapeHtml(number)}</span><strong style="display:block;margin-top:8px;font-size:32px">${total}</strong>${dueAt ? `<small style="display:block;margin-top:8px;color:#a6b4ad">Due ${escapeHtml(dueAt)}</small>` : ""}</div><a href="${escapeHtml(invoiceUrl)}" style="display:inline-block;padding:15px 22px;background:#39e59b;color:#07110c;text-decoration:none;font-weight:700">View invoice</a><p style="margin-top:28px;color:#8a958f;font-size:12px">Payment is handled directly by ${escapeHtml(business)} through its selected payment provider.</p></td></tr></table></td></tr></table></body></html>`;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[character] ?? character);
}
