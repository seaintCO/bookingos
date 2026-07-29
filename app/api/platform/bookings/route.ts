import { NextResponse } from "next/server";
import { z } from "zod";
import { createHash, randomBytes } from "crypto";
import { createSupabaseAdmin } from "@/lib/supabase/admin";

const schema = z.object({
  siteId: z.string().uuid(),
  serviceId: z.string().uuid(),
  staffId: z.string().uuid().nullable().optional(),
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(7).max(30),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime(),
  locale: z.enum(["en", "es"]).default("en"),
  intake: z.record(z.string(), z.unknown()).default({}),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    if (body.website) return NextResponse.json({ ok: true });
    const startsAt = new Date(body.startsAt);
    const endsAt = new Date(body.endsAt);
    if (startsAt.getTime() < Date.now() - 60_000 || endsAt <= startsAt) {
      return NextResponse.json({ error: "Invalid booking time." }, { status: 400 });
    }
    const admin = createSupabaseAdmin();
    const { data: site } = await admin.from("tenant_sites").select("organization_id,status,plan_key").eq("id", body.siteId).eq("status", "published").single();
    if (!site || site.plan_key !== "booking-platform") return NextResponse.json({ error: "Booking is unavailable." }, { status: 404 });
    const token = randomBytes(32).toString("hex");
    const tokenHash = createHash("sha256").update(token).digest("hex");
    const { data: bookingId, error } = await admin.rpc("create_booking_atomically", {
      p_organization_id: site.organization_id,
      p_tenant_site_id: body.siteId,
      p_service_id: body.serviceId,
      p_staff_id: body.staffId ?? null,
      p_customer_name: body.name,
      p_customer_email: body.email,
      p_customer_phone: body.phone,
      p_starts_at: body.startsAt,
      p_ends_at: body.endsAt,
      p_locale: body.locale,
      p_intake: body.intake,
    });
    if (error) {
      const unavailable = error.message.toLowerCase().includes("available") || error.code === "23P01";
      return NextResponse.json({ error: unavailable ? "That time is no longer available." : "The booking could not be created." }, { status: unavailable ? 409 : 400 });
    }
    await admin.from("bookings").update({ cancellation_token_hash: tokenHash, reschedule_token_hash: tokenHash }).eq("id", bookingId);
    await admin.from("notifications").insert([
      { organization_id: site.organization_id, channel: "email", template: "booking_customer_confirmation", status: "pending" },
      { organization_id: site.organization_id, channel: "email", template: "booking_owner_alert", status: "pending" },
    ]);
    return NextResponse.json({ ok: true, bookingId, manageToken: token }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Please check the booking details." : "Booking is not connected." }, { status: 400 });
  }
}
