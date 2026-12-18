import type { Metadata } from "next";
import { newsreader, plexSans, plexMono } from "@/lib/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

// Title under 60 chars, description about 150 to 160 (docs/06 §6).
// Description drawn from the project brief; final wording approved by CDE.
export const metadata: Metadata = {
  title: {
    default: "C.D-E",
    template: "%s | C.D-E",
  },
  description:
    "C.D-E (Capital Dipor-Exzie) is a London and Lagos advisory and investment firm for African and European founders and SMEs, from private equity to business exits.",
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
