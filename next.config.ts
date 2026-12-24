import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // All internal links and the sitemap use trailing slashes (owner's build
  // prompt URLs). Without this, every click to /about/ pays a 308 redirect
  // to /about on Vercel. Static files are exempt (see Next docs).
  trailingSlash: true,
  // 301 redirects from the old WordPress URLs are added here in the migration
  // phase (docs/06 §6). The full map comes from data/blog-redirects.csv and
  // the table in docs/06.
};

export default nextConfig;
