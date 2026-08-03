import { NextResponse } from "next/server";
import { z } from "zod";
import { randomUUID } from "node:crypto";
import { createSupabaseAdmin } from "@/lib/supabase/admin";
import { env } from "@/lib/env";
import { sanitizeSubdomain, templateBySlug } from "@/lib/platform";
import { imageMimeFromSignature } from "@/lib/intake-assets";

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

const maxAssetBytes = 8 * 1024 * 1024;
const maxAssets = 17;
const rateWindowMs = 10 * 60 * 1000;
const rateLimit = 6;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

class IntakeError extends Error {
  constructor(message: string, readonly status = 400) {
    super(message);
  }
}

function requestKey(request: Request) {
  return request.headers.get("cf-connecting-ip")
    || request.headers.get("x-real-ip")
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || "unknown";
}

function checkRateLimit(request: Request) {
  const key = requestKey(request);
  const now = Date.now();
  const current = rateBuckets.get(key);
  if (!current || current.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + rateWindowMs });
    return null;
  }
  if (current.count >= rateLimit) return Math.max(1, Math.ceil((current.resetAt - now) / 1000));
  current.count += 1;
  return null;
}

function validIdempotencyKey(value: string | null) {
  if (!value) return randomUUID();
  if (!/^[a-zA-Z0-9._:-]{8,128}$/.test(value)) throw new IntakeError("Invalid idempotency key.");
  return value;
}

async function validateAsset(file: File) {
  if (file.size < 12 || file.size > maxAssetBytes) throw new IntakeError("Invalid image size.");
  const declared = file.type.toLowerCase();
  if (!["image/jpeg", "image/png", "image/webp"].includes(declared)) throw new IntakeError("Only PNG, JPEG, and WebP images are accepted.");
  const signature = imageMimeFromSignature(new Uint8Array(await file.slice(0, 16).arrayBuffer()));
  if (!signature || signature !== declared) throw new IntakeError("The image contents do not match its declared type.");
  return signature;
}

const extensionForMime: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function POST(request: Request) {
  const retryAfter = checkRateLimit(request);
  if (retryAfter) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429, headers: { "retry-after": String(retryAfter) } });

  let locale: "en" | "es" = "en";
  try {
    const contentType = request.headers.get("content-type") || "";
    const uploads: Array<{ role: "logo" | "hero" | "project"; file: File; mime?: string }> = [];
    let rawBody: unknown;
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      const payload = form.get("payload");
      if (typeof payload !== "string") throw new IntakeError("Missing intake payload.");
      rawBody = JSON.parse(payload);
      const logo = form.get("logo");
      const hero = form.get("hero");
      if (logo instanceof File && logo.size) uploads.push({ role: "logo", file: logo });
      if (hero instanceof File && hero.size) uploads.push({ role: "hero", file: hero });
      for (const photo of form.getAll("photos")) if (photo instanceof File && photo.size) uploads.push({ role: "project", file: photo });
    } else {
      rawBody = await request.json();
    }

    const body = schema.parse(rawBody);
    locale = body.locale;
    if (uploads.length > maxAssets) throw new IntakeError(locale === "es" ? "Se seleccionaron demasiadas imágenes." : "Too many image assets were selected.");
    for (const upload of uploads) upload.mime = await validateAsset(upload.file);
    if (body.website) return NextResponse.json({ ok: true });

    const template = templateBySlug(body.template);
    if (!template || template.category !== body.category) throw new IntakeError(locale === "es" ? "La plantilla seleccionada no es válida." : "Invalid template selection.");
    const idempotencyKey = validIdempotencyKey(request.headers.get("idempotency-key"));

    if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
      if (process.env.NODE_ENV !== "production") return NextResponse.json({ ok: true, demo: true, slug: sanitizeSubdomain(body.business) }, { status: 201 });
      throw new IntakeError(locale === "es" ? "El almacenamiento de solicitudes aún no está conectado." : "Intake storage is not connected.", 503);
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
    const record = {
      plan_key: body.plan,
      category: body.category,
      template_slug: body.template,
      business_name: body.business,
      contact_email: body.email,
      locale: body.locale,
      status: "received",
      payload: intakePayload,
      idempotency_key: idempotencyKey,
    };

    const { data: existing, error: existingError } = await admin.from("customer_intakes").select("id,status").eq("idempotency_key", idempotencyKey).maybeSingle();
    if (existingError) throw new IntakeError(locale === "es" ? "No se pudo verificar la solicitud." : "The intake could not be verified.", 503);
    if (existing && existing.status !== "failed") return NextResponse.json({ ok: true, id: existing.id, replayed: true }, { status: 200 });

    let intakeId: string;
    if (existing) {
      const { error } = await admin.from("customer_intakes").update(record).eq("id", existing.id);
      if (error) throw new IntakeError(locale === "es" ? "No se pudo reintentar la solicitud." : "The intake could not be retried.", 503);
      intakeId = existing.id;
    } else {
      const { data, error } = await admin.from("customer_intakes").insert(record).select("id").single();
      if (error || !data) throw new IntakeError(locale === "es" ? "No se pudo crear la solicitud." : "The intake could not be created.", 503);
      intakeId = data.id;
    }

    const assetPaths: Record<string, string[]> = {};
    const uploadedPaths: string[] = [];
    try {
      for (const { role, file, mime } of uploads) {
        const path = `intakes/${intakeId}/${role}-${randomUUID()}.${extensionForMime[mime!]}`;
        const { error: uploadError } = await admin.storage.from("intake-assets").upload(path, Buffer.from(await file.arrayBuffer()), { contentType: mime, upsert: false });
        if (uploadError) throw uploadError;
        uploadedPaths.push(path);
        assetPaths[role] = [...(assetPaths[role] ?? []), path];
      }
      const { error: updateError } = await admin.from("customer_intakes").update({ payload: { ...intakePayload, assetPaths }, status: "received" }).eq("id", intakeId);
      if (updateError) throw updateError;
    } catch {
      if (uploadedPaths.length) await admin.storage.from("intake-assets").remove(uploadedPaths);
      await admin.from("customer_intakes").update({ status: "failed", payload: { ...intakePayload, assetPaths: {}, uploadFailed: true } }).eq("id", intakeId);
      throw new IntakeError(locale === "es" ? "Los archivos no pudieron guardarse. La solicitud quedó marcada para reintento." : "The files could not be stored. The intake was marked for retry.", 503);
    }

    return NextResponse.json({ ok: true, id: intakeId }, { status: 201 });
  } catch (error) {
    const status = error instanceof IntakeError ? error.status : error instanceof z.ZodError || error instanceof SyntaxError ? 400 : 500;
    const message = error instanceof IntakeError
      ? error.message
      : error instanceof z.ZodError
        ? (locale === "es" ? "Revisa los datos de la solicitud." : "Please check the intake details.")
        : (locale === "es" ? "La solicitud no pudo guardarse." : "The intake could not be stored.");
    return NextResponse.json({ error: message }, { status });
  }
}
