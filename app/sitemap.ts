import type { MetadataRoute } from "next";
import { getAppUrl } from "@/lib/app-url";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getAppUrl();
  return [
    "",
    "/apps",
    "/apps/office",
    "/apps/sites",
    "/apps/ialma",
    "/apps/nocturai",
    "/apps/voynue",
    "/industries",
    "/industries/construction",
    "/industries/real-estate",
    "/alma",
    "/company",
    "/events",
    "/mobile",
    "/pricing",
    "/templates",
    "/website",
    "/booking-platform",
    "/start",
    "/office",
    "/ialma",
    "/ai-agents",
    "/estimating",
    "/takeoff",
    "/branding",
    "/marketplace",
    "/enterprise",
    "/privacy",
    "/terms",
    "/maintenance-policy",
    "/domain-policy",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
