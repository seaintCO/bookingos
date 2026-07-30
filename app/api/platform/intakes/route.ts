import { NextResponse } from "next/server";
import { z } from "zod";
import { randomUUID } from "node:crypto";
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
  heroImage: z.string().max(500).optional(),
  heroName: z.string().max(180).optional(),
  locale: z.enum(["en", "es"]),
  website: z.string().max(0).optional(),
});

const allowedImageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/svg+xml"]);

function validateAsset(file: File) {
  if (!allowedImageTypes.has(file.type) || file.size > 8 * 1024 * 1024) {
    throw new Error("Invalid image asset.");
  }
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    const uploads: Array<{ role: string; file: File }> = [];
    let rawBody: unknown;
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      const payload = form.get("payload");
      if (typeof payload !== "string") throw new Error("Missing intake payload.");
      rawBody = JSON.parse(payload);
      const logo = form.get("logo");
      const hero = form.get("hero");
      if (logo instanceof File && logo.size) uploads.push({ role: "logo", file: logo });
      if (hero instanceof File && hero.size) uploads.push({ role: "hero", file: hero });
      for (const photo of form.getAll("photos")) {
        if (photo instanceof File && photo.size) uploads.push({ role: "project", file: photo });
      }
    } else {
      rawBody = await request.json();
    }
    const body = schema.parse(rawBody);
    if (uploads.length > 17) throw new Error("Too many image assets.");
    uploads.forEach(({ file }) => validateAsset(file));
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
    const intakePayload = {
      source: "public-start",
      phone: body.phone,
      services: body.services,
      primaryColor: body.primaryColor,
      secondaryColor: body.secondaryColor,
      logoName: body.logoName,
      photoNames: body.photoNames,
      heroImage: body.heroImage || template.heroImage,
      heroName: body.heroName || "",
    };
    const { data, error } = await admin.from("customer_intakes").insert({
      plan_key: body.plan,
      category: body.category,
      template_slug: body.template,
      business_name: body.business,
      contact_email: body.email,
      locale: body.locale,
      payload: intakePayload,
    }).select("id").single();
    if (error) throw error;
    if (uploads.length) {
      const assetPaths: Record<string, string[]> = {};
      for (const { role, file } of uploads) {
        const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
        const path = `intakes/${data.id}/${role}-${randomUUID()}.${extension}`;
        const { error: uploadError } = await admin.storage.from("intake-assets").upload(
          path,
          Buffer.from(await file.arrayBuffer()),
          { contentType: file.type, upsert: false },
        );
        if (uploadError) throw uploadError;
        assetPaths[role] = [...(assetPaths[role] ?? []), path];
      }
      const { error: updateError } = await admin
        .from("customer_intakes")
        .update({ payload: { ...intakePayload, assetPaths } })
        .eq("id", data.id);
      if (updateError) throw updateError;
    }
    return NextResponse.json({ ok: true, id: data.id }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof z.ZodError ? "Please check the intake details." : "The intake could not be stored." },
      { status: 400 },
    );
  }
}
