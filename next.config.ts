import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 301 redirects from the old WordPress URLs are added here in the migration
  // phase (docs/06 §6). The full map comes from data/blog-redirects.csv and
  // the table in docs/06.
};

export default nextConfig;
