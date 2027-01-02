import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { legal } from "@/content/site";

// Legal pages (build prompt §6): privacy, cookies, terms, accessibility,
// company information. ALL legal text is TODO(legal) — no wording ships
// without the owner's and, where required, an adviser's approval (docs/21).
// The cookies page carries the #preferences anchor the footer links to.

const PAGES: Record<string, { title: string; intro: string; preferences?: boolean }> = {
  privacy: {
    title: "Privacy Notice",
    intro:
      "TODO(legal): privacy notice — lawful bases, retention, data subject rights, contact for data requests (docs/21).",
  },
  cookies: {
    title: "Cookie Policy",
    intro:
      "TODO(legal): cookie policy — which cookies are set, which are essential, which are not (docs/21).",
    preferences: true,
  },
  terms: {
    title: "Terms of Use",
    intro: "TODO(legal): terms of use for this website (docs/21).",
  },
  accessibility: {
    title: "Accessibility Statement",
    intro:
      "TODO(legal): accessibility statement — WCAG 2.2 AA target, known limitations, contact for access issues (docs/21).",
  },
  "company-information": {
    title: "Company Information",
    intro:
      "TODO(legal): regulatory disclosures and company information beyond the mandatory footer lines (docs/21).",
  },
};

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) return { title: "Not found" };
  return {
    title: page.title,
    description: page.intro,
    alternates: { canonical: `/legal/${slug}/` },
  };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) notFound();

  return (
    <ViewTransition>
      <main id="main">
        <header className="page-hero">
          <div className="container-page">
            <p className="label">Legal</p>
            <h1>{page.title}</h1>
          </div>
        </header>

        <section className="section">
          <div className="container-page">
            <p className="text-lead">{page.intro}</p>
            <p className="flag">
              TODO(legal): full wording required before launch — this page must
              not go live with placeholder text
            </p>

            {page.preferences ? (
              <div id="preferences" className="cookie-preferences">
                <h2>Cookie preferences</h2>
                <p>
                  TODO(legal): cookie consent controls — essential cookies only
                  until the owner approves anything else (docs/21).
                </p>
              </div>
            ) : null}

            <div className="legal-facts">
              <p>{legal.companyLine}</p>
              <p>{legal.registeredOffice}</p>
            </div>
          </div>
        </section>
      </main>
    </ViewTransition>
  );
}
