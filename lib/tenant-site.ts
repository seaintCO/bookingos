import "server-only";
import { env, isSupabaseConfigured } from "@/lib/env";
import { resolveTenantHost } from "@/lib/platform";
import { createSupabaseAdmin } from "@/lib/supabase/admin";
import type { TenantSiteData } from "@/components/template-renderer";

export async function loadPublishedTenantSite(hostname: string): Promise<TenantSiteData | null> {
  if (!isSupabaseConfigured || !env.SUPABASE_SERVICE_ROLE_KEY) return null;
  const admin = createSupabaseAdmin();
  const resolved = resolveTenantHost(hostname, env.NEXT_PUBLIC_ROOT_DOMAIN || "seaintbooking.com");
  let siteId: string | null = null;
  if (resolved.kind === "subdomain") {
    const { data } = await admin.from("tenant_sites").select("id").eq("slug", resolved.slug).eq("status", "published").maybeSingle();
    siteId = data?.id ?? null;
  } else if (resolved.kind === "custom-domain") {
    const { data } = await admin.from("domains").select("tenant_site_id").eq("hostname", resolved.hostname).in("status", ["verified", "active"]).maybeSingle();
    siteId = data?.tenant_site_id ?? null;
  }
  if (!siteId) return null;
  const { data: site } = await admin.from("tenant_sites").select("id,slug,organization_id,status,locale,template_slug,plan_key").eq("id", siteId).eq("status", "published").single();
  if (!site) return null;
  const [{ data: business }, { data: services }, { data: projects }, { data: version }] = await Promise.all([
    admin.from("business_profiles").select("organization_id,description,phone,email,whatsapp,primary_color,secondary_color,logo_path,domain").eq("organization_id", site.organization_id).maybeSingle(),
    admin.from("services").select("id,name_en,name_es,description_en,description_es").eq("organization_id", site.organization_id).eq("active", true).order("sort_order"),
    admin.from("portfolio_items").select("id,title_en,title_es,storage_path").eq("organization_id", site.organization_id).eq("published", true).order("sort_order").limit(6),
    admin.from("site_versions").select("snapshot").eq("tenant_site_id", site.id).eq("status", "published").order("version", { ascending: false }).limit(1).maybeSingle(),
  ]);
  const { data: organization } = await admin.from("organizations").select("name").eq("id", site.organization_id).single();
  const locale = site.locale === "es" ? "es" : "en";
  const snapshot = (version?.snapshot ?? {}) as { heroImage?: string; heroPosition?: string; design?: { heroImage?: string; heroPosition?: string }; serviceAreas?: string[] };
  return {
    id: site.id,
    slug: site.slug,
    templateSlug: site.template_slug || "contractor-modern",
    locale,
    status: site.status,
    business: {
      name: organization?.name || "Your Company",
      description: business?.description,
      phone: business?.phone,
      email: business?.email,
      whatsapp: business?.whatsapp,
      primaryColor: business?.primary_color,
      secondaryColor: business?.secondary_color,
      logoPath: business?.logo_path,
      heroImage: snapshot.design?.heroImage || snapshot.heroImage,
      heroPosition: snapshot.design?.heroPosition || snapshot.heroPosition,
      serviceAreas: snapshot.serviceAreas,
    },
    services: (services ?? []).map((service) => ({
      id: service.id,
      name: locale === "es" ? service.name_es || service.name_en : service.name_en,
      description: locale === "es" ? service.description_es || service.description_en : service.description_en,
    })),
    projects: (projects ?? []).map((project) => ({
      id: project.id,
      title: locale === "es" ? project.title_es || project.title_en || "Proyecto" : project.title_en || "Project",
      image: admin.storage.from("site-assets").getPublicUrl(project.storage_path).data.publicUrl,
    })),
    bookingEnabled: site.plan_key === "booking-platform",
  };
}
