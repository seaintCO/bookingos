import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (
    process.env.NEXT_PUBLIC_APP_URL || "https://bookingos.seaintelligence.com"
  ).replace(/\/$/, "");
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
