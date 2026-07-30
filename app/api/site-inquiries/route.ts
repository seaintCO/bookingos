import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdmin } from "@/lib/supabase/admin";

const schema = z.object({
  siteId: z.string().uuid(),
  serviceId: z.string().uuid().optional(),
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(7).max(30),
  contactPreference: z.enum(["sms", "phone", "email"]).default("sms"),
  message: z.string().min(10).max(3000),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    if (body.website) return NextResponse.json({ ok: true });
    const admin = createSupabaseAdmin();
    const { data: site } = await admin.from("tenant_sites").select("organization_id,status").eq("id", body.siteId).eq("status", "published").single();
    if (!site) return NextResponse.json({ error: "Site unavailable." }, { status: 404 });
    if (body.serviceId) {
      const { data: service } = await admin.from("services").select("id").eq("id", body.serviceId).eq("organization_id", site.organization_id).eq("active", true).maybeSingle();
      if (!service) return NextResponse.json({ error: "Service unavailable." }, { status: 404 });
    }
    const { error } = await admin.from("customer_leads").insert({
      organization_id: site.organization_id,
      name: body.name,
      email: body.email,
      phone: body.phone,
      source: "ready-website",
      data: { message: body.message, service_id: body.serviceId ?? null, contact_preference: body.contactPreference },
    });
    if (error) throw error;
    await admin.from("notifications").insert({ organization_id: site.organization_id, channel: "email", template: "ready_website_lead_alert", status: "pending" });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Please check the request." : "Lead capture is not connected." }, { status: 400 });
  }
}
