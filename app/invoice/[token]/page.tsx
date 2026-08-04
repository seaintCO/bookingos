import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { createSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/env";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Invoice · Booking OS",
  robots: { index: false, follow: false },
};

export default async function PublicInvoicePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  if (!isSupabaseConfigured) notFound();
  const { token } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(token)) notFound();
  const admin = createSupabaseAdmin();
  const { data: invoice } = await admin
    .from("invoices")
    .select("id,invoice_number,customer_name,customer_email,status,subtotal_cents,tax_cents,total_cents,notes,due_at,payment_url,viewed_at,created_at,organizations(name),invoice_items(id,description,quantity,unit_price_cents,sort_order)")
    .eq("public_token", token)
    .single();
  if (!invoice || invoice.status === "cancelled") notFound();

  if (!invoice.viewed_at && invoice.status !== "paid") {
    await admin
      .from("invoices")
      .update({ viewed_at: new Date().toISOString(), status: invoice.status === "draft" ? "viewed" : invoice.status })
      .eq("id", invoice.id);
  }

  const business = (invoice.organizations as unknown as { name?: string } | null)?.name ?? "Your contractor";
  const items = [...(invoice.invoice_items ?? [])].sort((a, b) => a.sort_order - b.sort_order);
  return (
    <main className="public-invoice">
      <section>
        <header>
          <div><span><i /> BOOKING OS</span><small>SECURE INVOICE</small></div>
          <div><small>INVOICE</small><b>{invoice.invoice_number}</b></div>
        </header>
        <div className="public-invoice-title">
          <span>FROM</span>
          <h1>{business}</h1>
          <p>Prepared for {invoice.customer_name}</p>
        </div>
        <div className="public-invoice-meta">
          <span><small>ISSUED</small><b>{new Date(invoice.created_at).toLocaleDateString()}</b></span>
          <span><small>DUE</small><b>{invoice.due_at ? new Date(`${invoice.due_at}T12:00:00`).toLocaleDateString() : "On receipt"}</b></span>
          <span><small>STATUS</small><b className={`os-status ${invoice.status}`}>{invoice.status.replaceAll("_", " ")}</b></span>
        </div>
        <div className="public-invoice-items">
          <header><span>DESCRIPTION</span><span>QTY</span><span>RATE</span><span>AMOUNT</span></header>
          {items.map((item) => <div key={item.id}><b>{item.description}</b><span>{Number(item.quantity)}</span><span>{money(item.unit_price_cents)}</span><strong>{money(Math.round(Number(item.quantity) * item.unit_price_cents))}</strong></div>)}
        </div>
        <div className="public-invoice-summary">
          {invoice.notes && <div><small>NOTES</small><p>{invoice.notes}</p></div>}
          <dl><div><dt>Subtotal</dt><dd>{money(invoice.subtotal_cents)}</dd></div><div><dt>Tax</dt><dd>{money(invoice.tax_cents)}</dd></div><div><dt>Total</dt><dd>{money(invoice.total_cents)}</dd></div></dl>
        </div>
        <footer>
          <div><ShieldCheck /><span><b>Payment goes directly to {business}.</b><small>Booking OS does not hold contractor funds.</small></span></div>
          {invoice.status === "paid" ? <span className="public-invoice-paid"><Check /> Paid</span> : invoice.payment_url ? <a href={invoice.payment_url} target="_blank" rel="noreferrer">Pay invoice <ArrowUpRight /></a> : <span className="public-invoice-contact">Contact {business} for payment instructions.</span>}
        </footer>
      </section>
    </main>
  );
}

function money(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}
