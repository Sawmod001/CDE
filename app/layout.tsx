import type { Metadata } from "next";
import { newsreader, plexSans, plexMono } from "@/lib/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

// Title under 60 chars, description about 150 to 160 (docs/06 §6).
// Canonical/base URL comes from the environment — never a hard-coded
// vercel.app host (build prompt §6). TODO(tech): set NEXT_PUBLIC_SITE_URL
// in production (defaults to the intended domain until then).
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cde.ac";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "C.D-E",
    template: "%s | C.D-E",
  },
  description:
    "C.D-E is an advisory and investment firm for African and European founders and SMEs, from private equity to business exits.",
  openGraph: {
    siteName: "C.D-E",
    locale: "en_GB",
    type: "website",
    // TODO(tech): add a 1200×630 share image when the brand assets land
    // (docs/20) — do not ship a placeholder share card.
  },
  // TODO(brand): confirm the exact brand form in metadata (docs/09 C, P)
};

// Organization JSON-LD — only facts visible on the site (rule 6, §6).
const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Capital Dipor Exzie Limited",
  alternateName: "C.D-E",
  url: siteUrl,
  logo: `${siteUrl}/brand/cde-mark.png`,
  email: "corporate@cde.ac",
  telephone: "+44 7796 191619",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      id="top"
      className={`${newsreader.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="site-shell">
          <Header />
          <div className="site-main">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
