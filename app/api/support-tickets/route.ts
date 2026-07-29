import { NextResponse } from "next/server";
import { z } from "zod";
import { requireOrganization } from "@/lib/auth";
import { correctionAllowance, type PlanKey } from "@/lib/platform";

const schema = z.object({
  title: z.string().min(4).max(120),
  details: z.string().min(10).max(4000),
  category: z.enum(["content-correction", "new-section", "new-page", "template-change", "technical"]),
  priority: z.enum(["normal", "rush"]).default("normal"),
  tenantSiteId: z.string().uuid().optional(),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    if (body.website) return NextResponse.json({ ok: true });
    const { supabase, user, organization } = await requireOrganization();
    const [{ data: entitlement }, { count }] = await Promise.all([
      supabase.from("entitlements").select("key").eq("organization_id", organization.id).eq("active", true).in("key", ["ready-website", "booking-platform"]).limit(1).maybeSingle(),
      supabase.from("support_tickets").select("id", { count: "exact", head: true }).eq("organization_id", organization.id).eq("status", "completed").gte("completed_at", new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1)).toISOString()),
    ]);
    const plan = (entitlement?.key === "booking-platform" ? "booking-platform" : "ready-website") as PlanKey;
    const allowance = correctionAllowance(plan, count ?? 0);
    const included = body.category === "content-correction" && body.priority === "normal" && !allowance.paymentRequired;
    const { data, error } = await supabase.from("support_tickets").insert({
      organization_id: organization.id,
      tenant_site_id: body.tenantSiteId,
      requested_by: user.id,
      title: body.title,
      details: body.details,
      category: body.category,
      priority: body.priority,
      included_correction: included,
      payment_required: !included,
      status: included ? "open" : "awaiting_approval",
    }).select("id,status,payment_required").single();
    if (error) throw error;
    return NextResponse.json({ ok: true, ticket: data }, { status: 201 });
  } catch (error) {
    const status = error instanceof z.ZodError ? 400 : 401;
    return NextResponse.json({ error: status === 400 ? "Please check the request." : "Sign in to request a change." }, { status });
  }
}
