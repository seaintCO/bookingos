import type { MetadataRoute } from "next";
import { getAppUrl } from "@/lib/app-url";
export default function robots(): MetadataRoute.Robots {
  const base = getAppUrl();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/portal/", "/admin/", "/api/"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
