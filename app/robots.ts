import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-data";

export default function robots(): MetadataRoute.Robots {
  // Prevent accidental indexing of non-production Vercel preview deployments.
  const isPreview =
    Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production";

  if (isPreview) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: SITE_URL + "/sitemap.xml",
  };
}
