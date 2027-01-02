// Home page — 8 sections in owner order (build prompt §3, 24 Dec 2026;
// supersedes the 10-item blueprint in docs/06 §3).
// Band rhythm: paper (hero), paper-2, paper, paper-2, paper, INK (one only),
// paper, paper-2. Never two ink bands adjacent.
import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Hero } from "@/components/sections/Hero";
import { HomeAbout } from "@/components/sections/HomeAbout";
import { CoreServices } from "@/components/sections/CoreServices";
import { CoreServicesDetail } from "@/components/sections/CoreServicesDetail";
import { HomeAboutContd } from "@/components/sections/HomeAboutContd";
import { FeaturedEditorials } from "@/components/sections/FeaturedEditorials";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { LatestPosts } from "@/components/sections/LatestPosts";

// Canonical is per page (build prompt §6), resolved against metadataBase
// from the environment — never a hard-coded host.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <ViewTransition>
      <main id="main">
        <Hero />
        <HomeAbout />
        <CoreServices />
        <CoreServicesDetail />
        <HomeAboutContd />
        <FeaturedEditorials />
        <LogoMarquee />
        <LatestPosts />
      </main>
    </ViewTransition>
  );
}
