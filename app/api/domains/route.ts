import { NextResponse } from "next/server";
import { z } from "zod";
import { requireOrganization } from "@/lib/auth";
import { env } from "@/lib/env";
import { normalizeHostname, validateHostname } from "@/lib/platform";
import { createSupabaseAdmin } from "@/lib/supabase/admin";

const schema = z.object({ hostname: z.string().min(4).max(253), tenantSiteId: z.string().uuid().optional() });

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const hostname = normalizeHostname(body.hostname);
    if (!validateHostname(hostname)) return NextResponse.json({ error: "Invalid domain." }, { status: 400 });
    const rootDomain = env.NEXT_PUBLIC_ROOT_DOMAIN || "seaintbooking.com";
    if (hostname === rootDomain || hostname.endsWith(`.${rootDomain}`)) {
      return NextResponse.json({ error: "Choose a custom domain you control." }, { status: 400 });
    }
    const { supabase, organization } = await requireOrganization();
    const siteQuery = supabase.from("tenant_sites").select("id").eq("organization_id", organization.id);
    const { data: site } = body.tenantSiteId
      ? await siteQuery.eq("id", body.tenantSiteId).maybeSingle()
      : await siteQuery.limit(1).maybeSingle();
    if (!site) return NextResponse.json({ error: "Create a site before connecting a domain." }, { status: 409 });

    let verification: Record<string, unknown> = {};
    let dnsRecords: Array<Record<string, unknown>> = [{ type: "CNAME", name: "www", value: "cname.vercel-dns.com" }];
    let status = "pending";
    let vercelId: string | null = null;
    if (env.VERCEL_API_TOKEN && env.VERCEL_PROJECT_ID) {
      const team = env.VERCEL_TEAM_ID ? `?teamId=${encodeURIComponent(env.VERCEL_TEAM_ID)}` : "";
      const response = await fetch(`https://api.vercel.com/v10/projects/${encodeURIComponent(env.VERCEL_PROJECT_ID)}/domains${team}`, {
        method: "POST",
        headers: { authorization: `Bearer ${env.VERCEL_API_TOKEN}`, "content-type": "application/json" },
        body: JSON.stringify({ name: hostname }),
      });
      const payload = await response.json() as { id?: string; verified?: boolean; verification?: Array<Record<string, unknown>>; error?: { message?: string } };
      if (!response.ok) return NextResponse.json({ error: payload.error?.message || "Vercel rejected the domain." }, { status: 409 });
      vercelId = payload.id ?? null;
      verification = { checks: payload.verification ?? [] };
      dnsRecords = payload.verification?.length ? payload.verification : dnsRecords;
      status = payload.verified ? "verified" : "configured";
    }

    const admin = createSupabaseAdmin();
    const { data, error } = await admin.from("domains").insert({
      organization_id: organization.id,
      tenant_site_id: site.id,
      hostname,
      status,
      vercel_project_domain_id: vercelId,
      dns_records: dnsRecords,
      verification,
    }).select("id,hostname,status,dns_records").single();
    if (error) {
      const duplicate = error.code === "23505";
      return NextResponse.json({ error: duplicate ? "This domain is already connected." : "The domain could not be saved." }, { status: duplicate ? 409 : 400 });
    }
    return NextResponse.json({ ok: true, domain: data }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Invalid domain request." : "Sign in to connect a domain." }, { status: 401 });
  }
}
