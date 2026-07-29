import { notFound } from "next/navigation";
import { TemplateRenderer } from "@/components/template-renderer";
import { loadPublishedTenantSite } from "@/lib/tenant-site";

export const dynamic = "force-dynamic";

export default async function TenantHostnamePage({ params }: { params: Promise<{ hostname: string; path?: string[] }> }) {
  const { hostname } = await params;
  const site = await loadPublishedTenantSite(decodeURIComponent(hostname));
  if (!site) notFound();
  return <TemplateRenderer site={site} />;
}
