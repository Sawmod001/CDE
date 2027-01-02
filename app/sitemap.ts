import type { MetadataRoute } from "next";
import { editorials } from "@/content/editorials";

// Sitemap (build prompt §6). Canonical URL comes from the environment —
// never a hard-coded host (TODO(tech): NEXT_PUBLIC_SITE_URL).

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cde.ac";

const routes = [
  "",
  "/about/",
  "/team/",
  "/smes/",
  "/institutional/",
  "/capital/",
  "/editorials/",
  "/contact/",
  "/book/",
  "/careers/",
  "/legal/privacy/",
  "/legal/cookies/",
  "/legal/terms/",
  "/legal/accessibility/",
  "/legal/company-information/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  // Editorial articles, dated by their original publication date.
  const articles = editorials.map((post) => ({
    url: `${siteUrl}/editorials/${post.slug}/`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...pages, ...articles];
}
