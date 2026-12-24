// Site-wide navigation, service model and contact content (content-as-code).
// Structure per the CDE build prompt of 24 Dec 2026 (8 pages, 3 service pages).
// Service one-liners are drawn from the owner's own page descriptions — never
// invented. Anything unconfirmed carries a visible TODO label (rule 6).

export type ServicePage = {
  slug: string;
  title: string;
  description: string;
};

/* The three service pages behind the "Services" dropdown. */
export const servicePages: ServicePage[] = [
  {
    slug: "smes",
    title: "SMEs",
    description: "Core services and packaged support for small and medium businesses.",
  },
  {
    slug: "institutional",
    title: "Institutional",
    description: "Data gathering, foreign company set-up and related institutional services.",
  },
  {
    slug: "capital",
    title: "Capital",
    description: "Investment and capital market services.",
  },
];

/* Core services, featured on the home page and detailed on the SMEs page.
   Summaries are TODO(content) — approved one-liners required from CDE. */
export type CoreService = {
  index: string;
  slug: string;
  title: string;
  summary: string;
};

export const coreServices: CoreService[] = [
  {
    index: "01",
    slug: "business-health-check",
    title: "Business Health Check",
    summary: "TODO(content): one-line summary approved by CDE",
  },
  {
    index: "02",
    slug: "business-systems-set-up",
    title: "Business Systems Set-Up",
    summary: "TODO(content): one-line summary approved by CDE",
  },
  {
    index: "03",
    slug: "monthly-management-support",
    title: "Monthly Management Support",
    summary: "TODO(content): one-line summary approved by CDE",
  },
];

/* Desktop order: About Us | Team | Services (dropdown) | Editorials | Contact Us.
   Careers is deliberately NOT here — footer only until the owner confirms
   (build prompt §2; docs/09 P). */
export const primaryNav = [
  { href: "/about/", label: "About Us" },
  { href: "/team/", label: "Team" },
  { href: "/editorials/", label: "Editorials" },
  { href: "/contact/", label: "Contact Us" },
] as const;

export const contact = {
  // One label site-wide (docs/12, decided 17 Dec 2026).
  // Booking page exists now: /book/ (30-minute consultation, build prompt §2).
  ctaLabel: "Book a consultation",
  ctaHref: "/book/",
  // TODO(content): confirm phone and email with CDE before launch (docs/09 I).
  phone: { label: "+44 7796 191619", href: "tel:+447796191619" },
  email: { label: "corporate@cde.ac", href: "mailto:corporate@cde.ac" },
} as const;

/* Brand usage — TODO(brand) confirm the exact form (docs/09 C, P).
   Rule: short lock-up "C.D-E" in the header only; the full legal name
   appears only in the footer. Never a third spelling. */
export const brand = {
  lockup: "C.D-E",
  legalName: "Capital Dipor Exzie Limited",
} as const;

// Exact wording required by UK company law — docs/21 §3 and §8. Do not paraphrase.
// The legal line must not change without owner approval (build prompt §1).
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
