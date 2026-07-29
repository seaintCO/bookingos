import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdmin } from "@/lib/supabase/admin";
import { generateAvailability } from "@/lib/platform";

const querySchema = z.object({
  siteId: z.string().uuid(),
  serviceId: z.string().uuid(),
  staffId: z.string().uuid().optional(),
  date: z.string().date(),
});

export async function GET(request: Request) {
  try {
    const input = querySchema.parse(Object.fromEntries(new URL(request.url).searchParams));
    const admin = createSupabaseAdmin();
    const { data: site } = await admin.from("tenant_sites").select("organization_id,status").eq("id", input.siteId).eq("status", "published").single();
    if (!site) return NextResponse.json({ error: "Booking site unavailable." }, { status: 404 });
    const { data: service } = await admin.from("services").select("id,organization_id").eq("id", input.serviceId).eq("organization_id", site.organization_id).eq("active", true).single();
    if (!service) return NextResponse.json({ error: "Service unavailable." }, { status: 404 });
    const day = new Date(`${input.date}T12:00:00`);
    const dayStart = new Date(`${input.date}T00:00:00.000Z`);
    const dayEnd = new Date(`${input.date}T23:59:59.999Z`);
    let rulesQuery = admin.from("booking_availability_rules").select("weekday,starts_at,ends_at").eq("organization_id", site.organization_id).eq("active", true).eq("weekday", day.getDay());
    rulesQuery = input.staffId ? rulesQuery.eq("staff_id", input.staffId) : rulesQuery.is("staff_id", null);
    const [rulesResult, blockedResult, bookingsResult] = await Promise.all([
      rulesQuery,
      admin.from("booking_blocked_dates").select("starts_at,ends_at").eq("organization_id", site.organization_id).lt("starts_at", dayEnd.toISOString()).gt("ends_at", dayStart.toISOString()),
      admin.from("bookings").select("starts_at,ends_at").eq("organization_id", site.organization_id).in("status", ["pending", "confirmed"]).lt("starts_at", dayEnd.toISOString()).gt("ends_at", dayStart.toISOString()),
    ]);
    const minutes = (value: string) => {
      const [hour, minute] = value.split(":").map(Number);
      return hour * 60 + minute;
    };
    const existing = [
      ...(bookingsResult.data ?? []).map((item) => ({ startsAt: item.starts_at, endsAt: item.ends_at })),
      ...(blockedResult.data ?? []).map((item) => ({ startsAt: item.starts_at, endsAt: item.ends_at })),
    ];
    const rules = (rulesResult.data ?? []).map((rule) => ({ day: rule.weekday, startMinutes: minutes(rule.starts_at), endMinutes: minutes(rule.ends_at) }));
    const slots = generateAvailability({ date: day, rules, durationMinutes: 60, bufferBefore: 15, bufferAfter: 15, existing });
    return NextResponse.json({ slots });
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Invalid availability request." : "Availability is not connected." }, { status: 400 });
  }
}
