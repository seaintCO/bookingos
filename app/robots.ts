import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  const base = (
    process.env.NEXT_PUBLIC_APP_URL || "https://bookingos.seaintelligence.com"
  ).replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/portal/", "/admin/", "/api/"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
