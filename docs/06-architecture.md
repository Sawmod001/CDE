> **STATUS: SUPERSEDED (18 Dec 2026).** The authoritative architecture is `docs/07-tech-and-structure.md` (stack, Next.js, Sanity/Payload). Do not build from this file.

# 06 — Technology architecture

---

## 1. Stack decision

### The real constraint
CDE publishes. **33 editorials and counting**, by a founder who is not a developer.
The current site's *only* well-functioning asset is its WordPress editorial workflow.
Any architecture that makes publishing harder will lose to a plugin in six months.

### Options

| | **A. Astro + MDX (Git-based)** | **B. Astro/Payload (headless CMS)** | **C. Next.js + headless WordPress** |
|---|---|---|---|
| Rendering | Static / SSG + islands | SSG + ISR | RSC + ISR |
| Content editing | PR via GitHub / Decap CMS UI | Payload admin (self-hosted, TS) | Existing WP admin — **unchanged** |
| Migration effort | Rewrite 33 posts as MDX | Import via API | **Near zero** — WP stays |
| Perf ceiling | Excellent | Excellent | Very good (needs care) |
| Ops burden | None (Git) | Medium (DB + host) | Medium (WP still needs patching) |
| Security surface | Tiny | Small | Largest — WP core + plugins |
| Cost | Free | VPS ~$10/mo | VPS ~$10/mo + WP maintenance |
| Editorial UX | Good (Markdown) | **Best** (blocks, image library, preview) | Familiar |
| Lock-in | None | Low | Medium |

### Recommendation: **B — Astro 5 + Payload CMS**

**Why**
1. **Static-first** means LCP ≤ 2.5 s is a *default*, not a project. HTML arrives pre-built.
2. **Payload** gives a WP-grade admin (visual editing, drafts, scheduled publish, image
   library, roles) in a TypeScript codebase — so the CMS and the site share types.
3. **Islands** mean the page ships ~0 KB of JS for reading, and only the ledger, drawer and
   booking form hydrate.
4. One repo, one language, one deploy.

**Fallback if the team must keep WordPress with zero retraining → C.**
Run WP headless with WPGraphQL, keep the admin, replace only the front end.
Accept the perf and security tax. Re-evaluate in 12 months.

**Rule:** decide this *before* writing components. The content model (§4) is identical in
all three, so the migration path stays open either way.

---

## 2. Runtime & tooling

```
Runtime        Node 22 LTS (build) · Edge/Node server (SSR only where needed)
Framework      Astro 5 (TypeScript, strict)
Styling        Tailwind CSS v4  — or vanilla CSS with @layer; tokens are plain CSS
               custom properties either way (they must be usable outside the utility layer)
Motion         CSS + IntersectionObserver. GSAP only if §6.1 of docs/05 justifies it
Forms          Progressive: native POST → Astro action → serverless function
Validation     Zod schemas shared client/server
Images         sharp + @astrojs/image (or Payload's built-in)
Lint/Format    ESLint (typescript-eslint + jsx-a11y) · Prettier + prettier-plugin-astro
Testing        Vitest (unit) · axe-core (a11y) · Playwright (e2e + visual regression)
CI             GitHub Actions · Lighthouse CI with enforced budgets
Hosting        Cloudflare Pages (default) or Vercel · CDN in front either way
Analytics      Plausible or Fathom (cookieless) — GA4 only with Consent Mode v2
```

**Never:** jQuery, Bootstrap, a slider library, a scroll-jack library, a CSS-in-Runtime
framework, `styled-components`.

---

## 3. Repository structure

```
CDE/
├── README.md
├── package.json · tsconfig.json · astro.config.mjs
├── .github/
│   ├── workflows/ci.yml
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── CODEOWNERS
├── public/
│   ├── fonts/                 # self-hosted woff2, latin subset
│   ├── favicon/ · og/
│   └── robots.txt
├── src/
│   ├── assets/img/            # originals; processed at build
│   ├── styles/
│   │   ├── tokens.css         # colour · type · space · motion · z-index  (ONLY place for values)
│   │   ├── reset.css
│   │   ├── base.css           # element defaults, typography
│   │   └── utilities.css      # grid, stack, cluster, visually-hidden
│   ├── components/
│   │   ├── primitives/        # Container, Grid, Stack, Divider, VisuallyHidden
│   │   ├── typography/        # Eyebrow, Display, Heading, Lead, Body, Caption, Index
│   │   ├── actions/           # Button, IconButton, TextLink
│   │   ├── navigation/        # Header, NavList, NavPopover, MobileDrawer, Breadcrumb, Pagination
│   │   ├── content/           # ServiceRow, ArticleCard, StatItem, QuoteCard, PillarCard, LogoStrip
│   │   ├── forms/             # Field, Input, Select, Checkbox, FormStatus, BookingForm
│   │   ├── feedback/          # Dialog, Toast, Skeleton, EmptyState, ErrorState, Banner
│   │   ├── media/             # Picture, Figure, Avatar, CorridorLine, Marquee
│   │   └── sections/          # Hero, ProofStrip, ServicesLedger, MethodStepper,
│   │                          # PillarTrio, ProofBlock, EditorialGrid, FounderSplit, CtaBand, Footer
│   ├── layouts/
│   │   ├── Base.astro         # <head>, fonts, JSON-LD, skip link, consent boot
│   │   ├── Page.astro         # header + main + footer chrome
│   │   └── Article.astro      # editorial template
│   ├── pages/                 # file-based routes (mirrors sitemap §5)
│   ├── content/               # collections: editorial · service · pillar · team · vacancy
│   ├── lib/                   # schema.ts, seo.ts, dates.ts, motion.ts, contrast.ts
│   └── middleware.ts
├── tests/
│   ├── unit/ · a11y/ · e2e/ · visual/
└── lighthouserc.json
```

**Layer rule:** `sections` may import from `content` → `forms`/`media`/`navigation` →
`actions`/`typography` → `primitives`. **Nothing imports upward.** Enforced by ESLint
`import/no-cycle` + a custom boundaries rule.

---

## 4. Content model

Identical across all three stack options — so migration never restructures content.

```ts
// src/lib/schema.ts  (Zod, shared by CMS, build and client)
Service = {
  slug, index: number, title, outcome: string /* ≤90 chars — the ledger line */,
  body: richtext, heroImage, relatedServices[], seo: SEO
}

Editorial = {
  slug, title, category: 'editorials'|'global-outlook',
  publishedAt, updatedAt?, author: ref(Team), coverImage,
  excerpt: string /* ≤160 chars */, body: richtext, featured: boolean, tags[]
}

Pillar   = { slug, index, title, body: string /* ≤220 chars */, image }
Team     = { slug, name, role, bio: string /* ≤400 */, portrait, linkedIn?, x? }
Vacancy  = { slug, title, location, type, closesAt, body, applyEmail }
Testimonial = { quote: string /* ≤260 */, name, role, company, portrait?, engagementDate }
Stat     = { value: string /* pre-formatted */, label: string /* ≤28 chars */ }
Office   = { city, timezone, address?, phone?, hours? }
SEO      = { title: string /* ≤60 */, description: string /* ≤160 */, ogImage? }
```

**Content rules (enforced at the schema layer, not by convention)**
- `outcome` ≤ 90 chars → keeps every ledger row one line.
- `excerpt` ≤ 160 chars → no truncated meta descriptions.
- `quote` ≤ 260 chars → the testimonial stays a quote, not a paragraph.
- No field accepts an empty string where a `null` is meant.
- `Team.portrait` is **required** — you cannot publish a faceless person with a stock photo.

---

## 5. Information architecture / sitemap

```
/                                home
/services/                       index of six
  /services/offshore-registration/
  /services/business-introduction/
  /services/equity-financing/
  /services/business-strategy/
  /services/sme-incubation/
  /services/business-exit/
/why-cde/                        the ten capabilities, grouped into three
/team/                           real people only
/insights/                       editorial index
  /insights/editorials/
  /insights/global-outlook/
  /insights/{slug}/              individual article (existing slugs PRESERVED)
/careers/                        vacancies — moved off the homepage
  /careers/{slug}/
/contact/                        contact + booking form
/privacy/ · /terms/ · /cookies/ · /sitemap.xml · /404
```

**URL migration — critical for SEO**

| Today | Becomes | Redirect |
|---|---|---|
| `/offshore-registration/` | `/services/offshore-registration/` | 301 |
| `/business-introduction-services/` | `/services/business-introduction/` | 301 |
| `/private-equity/` | `/services/equity-financing/` | 301 |
| `/strategic-planning/` | `/services/business-strategy/` | 301 |
| `/sme-incubation/` | `/services/sme-incubation/` | 301 (unchanged) |
| `/business-exits/` | `/services/business-exit/` | 301 |
| `/our-team/` | `/team/` | 301 |
| `/contact-us/` | `/contact/` | 301 |
| `/blog/` | `/insights/` | 301 |
| `/category/editorials/` | `/insights/editorials/` | 301 |
| `/category/global-outlook/` | `/insights/global-outlook/` | 301 |
| `/category/vacancies/` | `/careers/` | 301 |
| **all 33 post slugs** | **unchanged** | — |

- Generate a full `redirects.json` at build; fail CI if any live URL is missing a rule.
- Keep `/inquiry-form/` → `/contact/` (it duplicates contact today).
- `hreflang` only if a second language is ever added. Don't add it speculatively.

---

## 6. SEO & structured data

**Per page**
- `<title>` = `{Page} — CDE` (≤ 60 chars). The Yoruba tagline leaves `<title>`.
- `<meta name="description">` from the `SEO` field. **100% coverage** — currently zero.
- One `<h1>` per page; logical `h2`/`h3` nesting; no skipped levels.
- Canonical, `og:*`, `twitter:card=summary_large_image`.
- `sitemap.xml` generated at build; `robots.txt` with `Sitemap:` line.

**JSON-LD**
| Page | Schema |
|---|---|
| all | `Organization` (name, logo, url, address, contactPoint, sameAs) |
| home | `ProfessionalService` + `WebSite` + `SearchAction` |
| service | `Service` + `BreadcrumbList` |
| article | `Article` + `author: Person` + `datePublished` + `dateModified` + `BreadcrumbList` |
| contact | `ContactPage` + `FAQPage` (only for real, visible FAQs) |
| careers | `JobPosting` |

**Editorial SEO is the growth engine** — 33 articles already exist. Fix titles, meta,
internal linking (every article links to ≥ 2 related articles + ≥ 1 service), and add
`dateModified` on updates.

---

## 7. Security & privacy

- **Content-Security-Policy** with nonces; **no inline `<script>`** (build injects nonces).
- `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` locked down.
- Subresource integrity not needed (no third-party scripts) — which is itself the win.
- **No third-party JS before consent.** Cookie banner loads after `load`.
- Forms: honeypot + time-trap + origin check. Cloudflare Turnstile only if spam appears.
- Dependency audit in CI (`npm audit --audit-level=high`).
- **Privacy policy must exist at launch** — the site currently runs a cookie consent
  plugin with no policy page. That is the single biggest legal gap.
- Data minimisation: contact form stores name/email/company/message only; retention stated
  in the policy; deletion on request.

---

## 8. Environments & CI

```
main        → production (cde.ac)
preview/*   → preview deployment per PR (unique URL, noindex)
local       → pnpm dev
```

**`ci.yml` gates every PR:**
1. `pnpm install --frozen-lockfile`
2. `astro check` (TypeScript strict, zero errors)
3. `eslint .` + `prettier --check .`
4. `vitest run`
5. `playwright test` (e2e + a11y + visual regression)
6. `lighthouse-ci` with **budgets enforced** (see docs/07 §6) — a budget breach fails the build
7. `redirects.json` completeness check

**Commit convention:** Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
Branch: `feat/short-description`.

---

## 9. Delivery phases

| Phase | Scope | Exit criterion |
|---|---|---|
| **P0 — Foundations** | Repo, tokens, grid, type scale, CI, 404, fonts | `pnpm build` green; tokens signed off visually |
| **P1 — Chrome** | Header, drawer, footer, consent, legal pages, SEO shell | Tab-through + axe clean on all chrome |
| **P2 — Home** | All 10 chapters, static first, then motion | "One screen" test passes at 1440×900 and 390×844 |
| **P3 — Templates** | `/services/*`, `/insights/*` + article, `/why-cde`, `/team`, `/contact` | All routes render from real content |
| **P4 — Content** | Migrate 33 posts + images; redirects; structured data | Zero 404s from the old sitemap |
| **P5 — Hardening** | Perf budgets, a11y audit, cross-browser, real-device pass | All budgets green in CI; Lighthouse ≥ 95/100/100 |
| **P6 — Launch** | DNS cutover, Search Console resubmit, 301 verification, 7-day watch | No 4xx from Search Console; CWV green |

**Never start P2 before P0 is signed off.** Every failed rebuild I can diagnose started
by building pages before the tokens existed.
