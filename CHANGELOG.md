# CHANGELOG v4 (2 January 2027): editorial archive imported in full

- **30 editorials imported from WordPress** into `content/editorials.ts` (REST API export via `scripts/fetch-wp-posts.mjs`, generator `scripts/import-editorials.mjs`): complete body text, original titles, dates and slugs, newest first. Categories Editorials + Global Outlook; the 3 vacancies stay out of the feed (separate type, pending docs/09 K). Regenerable.
- **15 inline images self-hosted** in `public/images/editorials/` with original dimensions, re-encoded from WordPress's 1-3 MB photographic PNGs to JPEG (19.4 MB → 1.9 MB in the repo); all 15 had empty alt on WordPress and now carry factual alt text (rule 4).
- **Article template renders HTML blocks and images**: body headings demoted one level (h1 → h2 → h3, no skipped levels) while keeping their visual size, heading anchors feed the table of contents (paragraph-openers for pieces without headings), lists/rules/figures reset to tokens.
- **Index stays lean**: `/editorials/` passes metadata only to the client filter — no body text in the browser bundle (page JS is at the site baseline, same as the homepage).
- **Sitemap** now lists all 30 article URLs with their original publication dates. `data/blog-redirects.csv` targets aligned from `/insights/` to the built `/editorials/` route (docs/09 K, pending doc update).
- Byline stays the neutral "CDE" until per-post provenance is confirmed (docs/13 step 0).

# CHANGELOG v3 (17 December 2026): corrections, gap review, new modules

## Corrections requested by the project owner
- **Booking:** the standard is a **30-minute consultation**; a 15-minute quick introduction is optional; the 5-minute offer is retired. Button label everywhere: "Book a consultation" (add "free" only if CDE confirms). See docs/12.
- **Authors and provenance:** the shown author names do not match the owner and the posts may not be CDE's own. Public records list one director, Oladipupo Adagbada. Migrated posts get a neutral "CDE" byline and **nothing is published until CDE confirms ownership and authorship per post** (docs/13 step 0; `provenance` column in `data/blog-redirects.csv`).
- **WordPress admin access:** not required; the 33 public posts can be copied from the published pages (docs/13, docs/09).
- **Hero:** new brief (docs/16): "two cities, one line", live London and Lagos clocks, route line, offset image diptych, headline options, image direction, Pinterest search terms (mood board only; Pinterest images cannot be published).
- **Advanced techniques:** twelve techniques judged in docs/17: eight adopted (three very lightly), two deferred, two skipped.
- **Statistics, analytics, BI:** planned as a later phase with placeholders and a data model (docs/18).
- **Decorations:** a motif system with SVG assets and a rendered example (docs/19, `assets/decor`, `reference/style-tile.html`).

## Gap review (what was missing entirely)
New docs 20, 21 and 22: brand assets and logo, legal and compliance and trust pages, and a 40-row gap register with a risk list and a plain statement of limitations.

## Findings that need CDE's attention
1. The live site has no favicon, sharing image, meta description, privacy, cookie, terms or accessibility pages, and no company legal details in the footer.
2. The public company record (read 17 Dec 2026) showed an active proposal to strike off and an overdue confirmation statement. CDE should check and resolve this before launch.
3. The registered SIC codes describe management consultancy; the site markets private equity and financing. A compliance adviser should review wording (docs/21 section 5).
4. One article figure (African startup funding for the first ten months of 2026) differs from another outlet's report of the same period; no unverified figure is used in the pack (the style tile uses "00" placeholders).
5. The logo exists only as a PNG; a vector original is needed.

## Verification
The style tile was re-rendered at 1440px and 390px with the new hero and decorations: no horizontal scroll, live clocks correct (London and Lagos one hour apart in winter), diptych fits the container, ink bands separated by a paper band. Found and fixed during review: diptych overflowed its column (fixed with `align-items:start`) and two navy bands merged (insights band inserted).

# CHANGELOG v2 and audit of v1

Date: 17 December 2026. This file records an honest review of the first pack against the goal (a premium site that does not look AI-made) and what v2 changes.

## 1. Verdict on v1

| Area | v1 | Rating | Why |
|---|---|---|---|
| Design tokens, fluid type and space, contrast table | Computed, compiled with Tailwind v4, rendered | Strong | Real working code and verified contrast |
| Layout system (grid, spacing, responsive patterns) | Detailed | Strong | Concrete numbers per situation; now also confirmed by a rendered tile at 390px and 1440px with no horizontal scroll |
| Build order and prompts | Phased | Good | Needed a type-test stop and blog and booking phases (added) |
| Motion | Catalogue of effects and tools | **Weak for the brief** | Said what to use, not how the site is paced: no hero sequence, no scroll scenes, no per-word timing, no progress or wayfinding, no texture |
| Fonts | Newsreader and Plex | **Safe, not distinctive** | Competent but familiar; no decision method; Yoruba and Nigerian name coverage not considered |
| Calls to action and booking | A form plus an embed mention | **Thin** | No flow, no placement map, no time-zone handling, no offer decision |
| Blog | A CMS schema | **Thin** | No inventory of the real 33 posts, no migration plan, no article template |
| Grounding in the real site | General | **Weak** | Not tied to what cde.ac contains today, nor to the items that need confirming |
| Verification | Numbers computed, CSS compiled | Partial | Nothing had been seen rendered |

Biggest lesson: a pack that has never been looked at on screen invites false confidence. v2 adds a rendered reference (`reference/style-tile.html`) and uses it to adjust spacing and grain.

## 2. What v2 adds

| New | Purpose |
|---|---|
| `docs/11-premium-craft.md` | Timing system, CSS-only hero sequence, scroll scenes for the home page, text reveal rules, smooth-scroll stance, progress and wayfinding, texture system, interaction and typographic details, anti-generic checklist, performance guardrails |
| `docs/12-cta-and-booking.md` | CTA hierarchy, placements, `/book/` experience, time zones for London and Lagos, tool options, integration, microcopy, measurement |
| `docs/13-blog-migration-and-article-template.md` and `data/blog-redirects.csv` | The 33 existing posts, taxonomy, WordPress-to-CMS plan, premium article template, index page |
| `docs/14-font-decision.md` | Why the v1 pairing is only a baseline, shortlist, selection criteria, type-test route |
| `docs/15-current-site-audit.md` | What cde.ac has today, what to carry forward, 15 items to confirm |
| `assets/grain-192.*`, `scripts/make-grain.py`, `.grain`, `.progress-bar`, `.hero-word`, `.sticky-cta` in `styles/globals.css` | Working code for texture, reading progress, hero arrival, mobile CTA bar |
| `reference/style-tile.html` | Rendered reference of the system |
| Updates | AGENTS.md reading order, README, docs/00 phases, docs/05 (GSAP licence verified), docs/06 (redirects), docs/09 (new open items I to L) |

## 3. Changes made after looking at the rendered tile

- Eyebrow label to heading spacing raised from `2xs` (8px) to `xs` (12 to 13.5px): the 8px gap looked cramped.
- Grain on ink reduced from 0.07 to 0.05 opacity: at 0.07 it read as visible texture rather than material.
- Confirmed that loading only the `latin` subset breaks Yoruba dotted letters (fell back to a system font), so `latin-ext` is mandatory.

## 4. What was and was not verified (research)

Verified by opening the source: GSAP Standard No Charge licence terms; Lenis options and accessibility behaviour; text-reveal timing guidance; Chrome's scroll-progress guidance; Motion's scroll APIs; web.dev easing guidance; Sanity's WordPress migration approach; an article on SVG grain and its performance cautions; Gambetta details (Pimp My Type); Fontshare font list and a summary of its licence; Cal.com embed types (the page that loaded was partial).

Not verified: Nielsen Norman Group duration figures (rate-limited), Cal.com React components and licence terms, Fontshare's own licence text, coverage of Latin Extended glyphs in each candidate font, Gambarino and Sentient rendering (not renderable here), browser support for `text-box-trim` and View Transitions, all prices, and library versions.

## 5. Still open (needs CDE or the director)

See `docs/09-open-items.md`, sections A to L. The most important: hero composition and images, real team and testimonials, real addresses, the offer and booking tool, author attribution for the 33 posts, and the font choice after the type test.
