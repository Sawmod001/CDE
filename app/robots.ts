import type { MetadataRoute } from "next";

// Robots (build prompt §6). Canonical URL from the environment.

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cde.ac";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
