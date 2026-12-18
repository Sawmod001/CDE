# 00. Build order and prompts

Work in phases. Finish and check each phase before the next. Paste the prompt for the current phase into your AI coding tool (Claude Code, Cursor, etc.) with this folder available in the repo root. Every prompt assumes the tool has read `AGENTS.md` and `DESIGN.md`.

## Before phase 1: optional design skill

For extra design guidance, install the open-source "UI/UX Pro Max" skill (github.com/nextlevelbuilder/ui-ux-pro-max-skill). In Claude Code: `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill`, then `/plugin install ui-ux-pro-max@ui-ux-pro-max-skill`. Alternative: `npm install -g ui-ux-pro-max-cli`, then `uipro init --ai claude`. It is a helper only: where it disagrees with `DESIGN.md` or `tokens.css`, this folder wins. Reference library of other brands' DESIGN.md files for inspiration: github.com/VoltAgent/awesome-design-md (look at the Stripe, McKinsey, Mercury and Deloitte files for tone).

## Phase 0: scaffold (half a day)

> Read AGENTS.md and DESIGN.md. Create a Next.js App Router project with TypeScript strict, Tailwind CSS v4, pnpm, ESLint with jsx-a11y, Prettier. Pin exact versions of every dependency (check `pnpm view` for each). Copy `styles/tokens.css` and `styles/globals.css` into `app/` and import them from the root layout. Set up the three fonts per docs/01-typography.md using `next/font`. Add a `/design` route (noindex) that renders every token: colours with contrast notes, the type scale, the spacing scale, buttons and form fields. Make `pnpm lint`, `pnpm typecheck` and `pnpm build` pass. Do not build any real pages yet.

Add a `/design/type-test` route (noindex) as specified in `docs/14-font-decision.md` and stop for a font decision before building real pages.

Check: `/design` looks right at 360 and 1440; fonts load with no layout shift; the type test shows every candidate with the Yoruba and figure samples.

## Phase 0b: brand and legal placeholders

> Read docs/20, docs/21 and docs/22. Add the text-logo placeholder marked `TODO(brand)`, the favicon and Open Graph scaffolding, the footer legal block with `TODO(legal)` fields, and empty pages for Privacy, Cookies, Terms, Accessibility and Company information with the layout from docs/03. Do not invent any legal text, registration number, address or disclaimer.

## Phase 1: layout shell

> Following docs/03-layout-and-spacing.md and docs/04-components.md, build Container, Grid, Section (paper, paper-2, ink variants), Header (desktop mega menu with Radix NavigationMenu, mobile full-screen menu, hide on scroll down and show on scroll up), Footer, skip link, and a `?grid` debug overlay. Create placeholder routes for every page in docs/06. Use only tokens. Verify at 360, 390, 768, 1024, 1280, 1440 and 1920 with no horizontal scroll.

Check: keyboard-only navigation; menu focus trap; 44px targets.

## Phase 2: component library

> Build Button, Link, Input, Textarea, Select, Checkbox, Tag, Accordion, Tabs, Dialog, SectionHeader, ServiceIndexRow, Stat, InsightCard, TeamCard, Quote, CookieNotice per docs/04-components.md. Showcase each on `/design`, including hover, focus, error and disabled states. No motion yet beyond CSS transitions.

## Phase 3: content model and CMS

> Set up Sanity (or Payload) with the schema in docs/07-tech-and-structure.md. Add seed content clearly marked as placeholder. Build typed fetch helpers, webhook-based revalidation, and Live Preview. Create the `Statistic` type with a verified-on date.

## Phase 4: static pages

> Build the Service template, About, Team, Careers, Contact (form UI only), Legal and 404 using the sections from docs/06. Render `TODO(content)` blocks where real copy is missing, and list them in docs/09-open-items.md.

## Phase 4b: editorials and booking

> Read docs/12 and docs/13. Build the Insights index and the article template (reading progress bar, key points, pull quote, sidenotes, author box, end CTA, next and related). Write the WordPress import script (REST API to the CMS, authors and categories first, deterministic IDs) and load `data/blog-redirects.csv` into the redirect map. Build `/book/` with the booking panel behind one `<BookingPanel />` component, the mobile sticky CTA bar, and the enquiry form as the secondary path.

## Phase 5: home page and hero

Read docs/16-hero-brief.md. Build the recommended concept (two cities, one line) with placeholder frames; the director confirms the concept and headline, and photographs arrive later. Build the rest of the home page first (positioning, services index, proof band, two cities, insights, closing CTA).

> Build the home page sections except the hero. Then, once the hero brief is supplied, build the hero per that brief and docs/03 (art-directed crops, `min-h-hero`, LCP-safe).

## Phase 6: motion and craft

> Read docs/05-motion.md and docs/11-premium-craft.md. Implement the timing system, the CSS-only hero sequence, the scroll scenes, the reading progress bar and the grain layer, then the catalogue in docs/05-motion.md: Reveal, LineReveal, ImageReveal, CountUp, ScrollProgress, header behaviour, route cross-fade. Load GSAP only where needed. Every animation has a reduced-motion fallback and content is visible without JavaScript. Test at 4x CPU throttling.

## Phase 7: forms and integrations

> Build `/api/enquiry`: Zod validation shared with the client, Turnstile verification, honeypot, rate limiting, Resend notification and auto-reply, CRM push, safe error handling. Add Cal.com booking loaded on click. Add Plausible or PostHog (cookieless) with the events in docs/07.

## Phase 8: SEO, migration and redirects

> Implement metadata, Open Graph images (`next/og`), structured data, `sitemap.ts`, `robots.ts`, and the redirect table from docs/06. Write Playwright tests that assert every redirect.

## Phase 9: quality pass

> Work through docs/08-quality-checklist.md completely. Fix everything that fails. Report results as a table with pass or fail and evidence (Lighthouse and axe output, screenshots at each viewport).

## Phase 10: launch

Follow section 9 of docs/07 (staging, content freeze, redirects, DNS, rollback plan).

## Prompting tips for AI coding tools

- Give one phase at a time and ask for a plan first on large tasks.
- Ask the tool to open pages in a browser (or run Playwright screenshots) at the seven viewports and fix what it sees before reporting back.
- When a result looks generic, point at the specific rule it broke in `DESIGN.md` rather than asking for "more premium".
- Tell it explicitly: "tokens only, no arbitrary values", "Server Components by default", "ask if content is missing".
- Keep commits small so any phase can be reverted.
