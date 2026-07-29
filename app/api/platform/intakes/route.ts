import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdmin } from "@/lib/supabase/admin";
import { env } from "@/lib/env";
import { sanitizeSubdomain, templateBySlug } from "@/lib/platform";

const schema = z.object({
  plan: z.enum(["ready-website", "booking-platform"]),
  category: z.enum(["contractor", "beauty", "restaurant", "professional", "portfolio"]),
  template: z.string().min(3).max(80),
  business: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().min(7).max(30),
  services: z.array(z.string().min(2).max(120)).min(1).max(15),
  primaryColor: z.string().regex(/^#[0-9a-f]{6}$/i),
  secondaryColor: z.string().regex(/^#[0-9a-f]{6}$/i),
  logoName: z.string().max(180),
  photoNames: z.array(z.string().max(180)).max(15),
  locale: z.enum(["en", "es"]),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    if (body.website) return NextResponse.json({ ok: true });
    const template = templateBySlug(body.template);
    if (!template || template.category !== body.category) {
      return NextResponse.json({ error: "Invalid template selection." }, { status: 400 });
    }
    if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
      if (process.env.NODE_ENV !== "production") {
        return NextResponse.json({ ok: true, demo: true, slug: sanitizeSubdomain(body.business) }, { status: 201 });
      }
      return NextResponse.json({ error: "Intake storage is not connected." }, { status: 503 });
    }
    const admin = createSupabaseAdmin();
    const { data, error } = await admin.from("customer_intakes").insert({
      plan_key: body.plan,
      category: body.category,
      template_slug: body.template,
      business_name: body.business,
      contact_email: body.email,
      locale: body.locale,
      payload: { source: "public-start", phone: body.phone, services: body.services, primaryColor: body.primaryColor, secondaryColor: body.secondaryColor, logoName: body.logoName, photoNames: body.photoNames },
    }).select("id").single();
    if (error) throw error;
    return NextResponse.json({ ok: true, id: data.id }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof z.ZodError ? "Please check the intake details." : "The intake could not be stored." },
      { status: 400 },
    );
  }
}
