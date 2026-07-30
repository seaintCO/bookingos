import { NextResponse } from "next/server";
import { z } from "zod";
import { generateStandaloneSite } from "@/lib/site-generator";
import { templateBySlug } from "@/lib/platform";

const schema = z.object({
  template: z.string().min(3).max(80),
  locale: z.enum(["en", "es"]),
  business: z.string().min(1).max(120),
  description: z.string().max(500).optional(),
  email: z.string().email(),
  phone: z.string().max(30).optional(),
  services: z.array(z.string().min(1).max(120)).max(15),
  primaryColor: z.string().regex(/^#[0-9a-f]{6}$/i).optional(),
  secondaryColor: z.string().regex(/^#[0-9a-f]{6}$/i).optional(),
  heroImage: z.string().max(500).optional(),
});

function response(html: string, name: string) {
  const fileName = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "website"}.html`;
  return new NextResponse(html, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "content-disposition": `attachment; filename="${fileName}"`,
      "cache-control": "no-store",
    },
  });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const templateSlug = url.searchParams.get("template") || "contractor-modern";
  const template = templateBySlug(templateSlug);
  if (!template) return NextResponse.json({ error: "Template not found." }, { status: 404 });
  const locale = url.searchParams.get("locale") === "es" ? "es" : "en";
  return response(generateStandaloneSite({
    template: template.slug,
    locale,
    business: locale === "es" ? "Tu Empresa" : "Your Company",
    email: "hello@yourcompany.com",
    services: [],
    heroImage: new URL(template.heroImage, request.url).href,
  }), template.slug);
}

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const template = templateBySlug(body.template);
    if (!template) return NextResponse.json({ error: "Template not found." }, { status: 404 });
    const heroImage = body.heroImage
      ? new URL(body.heroImage, request.url).href
      : new URL(template.heroImage, request.url).href;
    return response(generateStandaloneSite({ ...body, heroImage }), body.business);
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Please check the website details." : "Website code could not be generated." }, { status: 400 });
  }
}
