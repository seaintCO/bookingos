import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (
    process.env.NEXT_PUBLIC_APP_URL || "https://bookingos.seaintelligence.com"
  ).replace(/\/$/, "");
  return [
    "",
    "/packages",
    "/office",
    "/ialma",
    "/ai-agents",
    "/estimating",
    "/takeoff",
    "/branding",
    "/marketplace",
    "/enterprise",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
