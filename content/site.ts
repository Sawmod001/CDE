// Site-wide navigation and contact content (content-as-code, phase 1).
// Sources: docs/06 §1 sitemap; service one-liners condensed from the live
// cde.ac service pages (real copy, not invented). Contact details are the
// ones shown on the live site — confirmation still open (docs/09 D).

export type ServiceLink = {
  slug: string;
  title: string;
  description: string;
};

export const services: ServiceLink[] = [
  {
    slug: "private-equity",
    title: "Private equity",
    description: "Equity financing for growth — not just capital partners, catalysts.",
  },
  {
    slug: "strategic-planning",
    title: "Strategic planning",
    description: "Proven strategic solutions that help businesses reach their goals.",
  },
  {
    slug: "offshore-registration",
    title: "Offshore registration",
    description: "Company set-up in tax-friendly jurisdictions to reach new markets.",
  },
  {
    slug: "business-introduction",
    title: "Business introduction",
    description: "Introductions to the clients, partners and investors that matter.",
  },
  {
    slug: "sme-incubation",
    title: "SME incubation",
    description: "Identifying, nurturing and supporting SMEs poised for rapid growth.",
  },
  {
    slug: "business-exits",
    title: "Business exits",
    description: "Planning and execution of business closures and asset sales.",
  },
];

export const primaryNav = [
  { href: "/services/", label: "Services" },
  { href: "/insights/", label: "Insights" },
  { href: "/about/", label: "About" },
  { href: "/careers/", label: "Careers" },
] as const;

export const contact = {
  // One label site-wide (docs/12, decided 17 Dec 2026 — supersedes docs/06 "Request an introduction").
  // TODO(routing): point href at /book/ once the booking page exists (docs/12 §3).
  ctaLabel: "Book a consultation",
  ctaHref: "/contact/",
  phone: { label: "+44 7796 191619", href: "tel:+447796191619" },
  email: { label: "corporate@cde.ac", href: "mailto:corporate@cde.ac" },
} as const;

// Exact wording required by UK company law — docs/21 §3 and §8. Do not paraphrase.
export const legal = {
  companyLine:
    "Capital Dipor Exzie Limited. Registered in England and Wales, company number 15976368.",
  registeredOffice:
    "Registered office: Flat 4, 9 Morland Avenue, Croydon, England, CR0 6EA.",
  links: [
    { href: "/legal/privacy/", label: "Privacy" },
    { href: "/legal/cookies/", label: "Cookies" },
    { href: "/legal/terms/", label: "Terms" },
    { href: "/legal/accessibility/", label: "Accessibility" },
    { href: "/legal/company-information/", label: "Company information" },
  ],
} as const;
