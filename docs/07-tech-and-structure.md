# 07. Tech and structure

## 1. Stack and why

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js (App Router) + React + TypeScript | Server rendering and static generation for speed and SEO; one codebase for site, forms and CMS webhooks |
| Styling | Tailwind CSS v4 (CSS-first `@theme`) | Tokens as CSS variables; utilities generated from tokens; no config file |
| Primitives | Radix UI | Accessible menus, dialogs, accordions, tabs out of the box |
| Motion | Motion, GSAP + ScrollTrigger + SplitText, Lenis (optional) | See docs/05 |
| CMS | Sanity (preferred); Payload as an alternative | Structured content, live preview, roles, image hotspot cropping, webhooks. Payload if self-hosting in the same codebase is preferred. Decide before build (open items) |
| Forms | React Hook Form + Zod, Server Action or Route Handler | Typed validation shared by client and server |
| Email | Resend (or the company's existing provider) | Transactional notifications and auto-replies |
| Spam | Cloudflare Turnstile + honeypot | Privacy-friendly CAPTCHA |
| Booking | Cal.com (embed, loaded on click) | Introduction calls |
| CRM | HubSpot or Attio via API (decide) | Enquiries land where the team already works |
| Hosting | Vercel (EU region for data where possible) | Previews per branch, edge caching, image optimisation |
| Analytics | Plausible or PostHog (cookieless config) | Privacy-first; simpler consent |
| Errors | Sentry | Frontend and server errors |
| Tests | Playwright (e2e, a11y with axe), Lighthouse CI | Guard performance and accessibility on every deploy |
| Tooling | pnpm, ESLint, Prettier, Husky or lint-staged | Consistency |

**Versions:** pin exact versions at install time. Run `pnpm view <pkg> version`, read each library's current docs, and record versions in `package.json`. Do not rely on remembered APIs.

## 2. Environment variables (names only; never commit values)

```
NEXT_PUBLIC_SITE_URL
SANITY_PROJECT_ID  SANITY_DATASET  SANITY_API_READ_TOKEN  SANITY_REVALIDATE_SECRET
RESEND_API_KEY  ENQUIRY_TO_EMAIL  ENQUIRY_FROM_EMAIL
TURNSTILE_SITE_KEY  TURNSTILE_SECRET_KEY
CRM_API_KEY  (if used)
CAL_LINK
NEXT_PUBLIC_PLAUSIBLE_DOMAIN  (or POSTHOG keys)
SENTRY_DSN
```
Provide `.env.example` with these names and no values.

## 3. Rendering strategy

| Page | Strategy |
|---|---|
| Home, services, about, legal | Static (SSG) with on-demand revalidation from CMS webhook |
| Insights index and articles | Static with ISR / `revalidateTag` on publish |
| Careers | Static with revalidation |
| Contact | Static shell, form posts to `/api/enquiry` |
| `/api/enquiry` | Node runtime: validate (Zod), verify Turnstile, rate limit, send email, push to CRM, return JSON |

## 4. Performance targets and budget

- Core Web Vitals at the 75th percentile on mobile: LCP < 2.5s, INP < 200ms, CLS < 0.1.
- Lighthouse mobile: Performance 90+, Accessibility 100, Best Practices 100, SEO 100 (lab guide, not the goal in itself).
- First-load JS around 150 to 200 KB gzip on marketing pages; animation libraries loaded only where used.
- Images: `next/image`, AVIF/WebP, explicit `sizes`, `priority` only on the LCP image, lazy elsewhere; hero image under 200 KB at the displayed size.
- Fonts: `next/font`, two to three files preloaded.
- Third-party scripts: none at launch except analytics (loaded `afterInteractive` or via a proxy); Cal.com and maps load on interaction.
- Cache headers: immutable for hashed assets; short s-maxage plus revalidate for pages.

## 5. Security and privacy

- HTTPS only, HSTS, security headers (CSP in report-only first, then enforced; `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, frame-ancestors).
- Server-side validation of all form input; rate limit `/api/enquiry`; Turnstile verified server-side.
- No secrets in client bundles; only `NEXT_PUBLIC_*` values are public.
- Privacy notice and cookie policy written by CDE; consent before non-essential cookies; data processing agreements with Resend, Sentry, analytics and CRM vendors; data region choices documented.
- Financial-services wording and regulatory disclosures supplied by CDE compliance.
- Dependency updates via Renovate or Dependabot; `pnpm audit` in CI.

## 6. Sanity schema sketch

```
service      { title, slug, summary, hero, audience[], capabilities[{title, text}], steps[{title, text}], faqs[{q, a}], related[ref article], seo }
article      { title, slug, category(ref), author(ref), date, excerpt, cover(image+alt), body(portableText), related[ref article], seo }
author       { name, role, portrait(image+alt), bio, order }
vacancy      { title, location, type, description(portableText), applyUrl|email, status, closes }
office       { city, address, phone, email, hours }
statistic    { figure, label, source, verifiedOn }
siteSettings { nav[], footer[], defaultSeo, social[] }
```
Required-field validation on alt text, slug uniqueness, and a `verifiedOn` date on statistics. Use `next-sanity` and the Presentation / Live Preview tool for editors. Image URLs through Sanity CDN with hotspot crop, rendered via `next/image` (custom loader).

## 7. Analytics events (minimal)

`cta_click` (which CTA), `enquiry_submit` (success/failure), `booking_open`, `outbound_link`, `download` (file name). No personal data in events.

## 8. Testing

- Playwright: navigation, mobile menu, enquiry form (success, error, spam), redirects (table-driven from docs/06), 404.
- axe-core checks in Playwright on every page template.
- Lighthouse CI budgets on key templates (home, service, article, contact).
- Visual checks at the seven viewports listed in docs/03.
- Manual: keyboard-only pass, screen reader pass (VoiceOver and TalkBack), 200% zoom, text-spacing override, reduced motion.

## 9. Deployment and release

1. Staging on Vercel preview with `noindex`; password protect.
2. Content freeze and migration of articles and team from WordPress (export; map to schema; check images).
3. Redirect table loaded and tested; analytics and Search Console set up; DNS plan with low TTL ahead of cut-over.
4. Launch checklist in docs/08 passed; rollback plan (keep the WordPress site reachable on a staging hostname for 2 weeks).
5. After launch: submit sitemap, monitor Search Console coverage, 404 logs and Core Web Vitals field data for four weeks.

## 10. Repository conventions

- Conventional commits; small PRs; a preview deployment per PR.
- Components in PascalCase files, hooks `useX`, content types in `types/`.
- No `any`; `strict: true`; ESLint `jsx-a11y` plugin enabled.
- A `README` for developers with setup, scripts, environment, CMS access, deployment.

## 11. Additions from the gap review (docs/22)

- Network realism: first-load budget of about 1 MB on the home page, Slow 4G and 4x CPU testing, WOFF2 subsets (`latin` and `latin-ext`), CDN edge check for Lagos.
- Email: dedicated sending subdomain with SPF, DKIM and DMARC before launch; test deliveries.
- Accounts: domain, DNS, hosting and CMS owned by the company, not an individual; documented access.
- Monitoring: uptime check, error alerts (Sentry), a named incident contact.
- CMS: roles for author, editor and publisher; staff handover guide.
- Browser support: last two major versions of Chrome, Edge, Safari, Firefox; Samsung Internet; iOS Safari; progressive enhancement for newer features.
