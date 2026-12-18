---
target: reference/style-tile.html
total_score: 27
max_score: 36
na_heuristics: 7,10
p0_count: 2
p1_count: 3
target_identity: "file:C:\\Users\\PC\\Desktop\\CDE WEBSITE\\reference\\style-tile.html"
target_fingerprint: "sha256:6dba75c2a92f8bf8783ab206fc8c3ad3c1eae5ba9ade8fd1361348f24867dbbd"
target_path: "C:\\Users\\PC\\Desktop\\CDE WEBSITE\\reference\\style-tile.html"
timestamp: 2026-12-17T11-04-27Z
slug: reference-style-tile-html
---
# Critique: CDE spec pack + style tile

Method: dual-agent (A: ses_d7c6cb65effe2BKIMf7oHuh0s2 · B: ses_d7c6cb659ffeB77zl7vc5IWIIr) · Target: reference/style-tile.html (slug reference-style-tile-html) · Browser signal: fallback (file:// rejected, no desktop browser connected; no overlay/screenshot — visual evidence from HTML/CSS source).

## Heuristic scores (Nielsen, Persuade mode)

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Hero clocks/route line excellent; booking flow states unspecified in tile |
| 2 | Match System / Real World | 4 | "Two cities, one line", ledger rows, mono labels |
| 3 | User Control and Freedom | 3 | CTA hide-on-scroll conflict removes an escape route mid-read |
| 4 | Consistency and Standards | 4 | Strong token discipline; collision with earlier 01-08 docs is the exception |
| 5 | Error Prevention | 2 | Zod-only validation; no inline prevention, no booking conflict handling |
| 6 | Recognition Over Recall | 4 | Index rows, sticky mobile CTA, sitemap-shaped nav |
| 7 | Flexibility and Efficiency | n/a | Marketing site; no expert shortcuts to design for |
| 8 | Aesthetic and Minimalist Design | 4 | Restraint is the pack's best trait |
| 9 | Help Users Recover from Errors | 2 | No 404/empty/error-state designs in the pack |
| 10 | Help and Documentation | n/a | Not a documentation product |

Total: 27/36 (75%) — Good.

## Design specificity verdict

Competent institutional-editorial system with exactly one ownable idea ("two cities, one line", docs/16-hero-brief.md §1), used once, in the hero. Category-interchangeable: Newsreader + Plex pairing; ink + cream + warm accent; six-service index; crop marks/ruler ticks; editorial blog template. README.md line 55 points builders at other firms' DESIGN.md files (Stripe, McKinsey, Mercury, Deloitte). Missed product character: horse-in-ring mark (docs/20) unused; Yoruba tagline "Ojúse láti dáàbò bò" (docs/15) recorded then dropped; 33-article archive (docs/13) not used as home proof; six services shown as four rows in tile; live dual-city clocks not reused outside hero.

## Deterministic scan (Assessment B)

16 findings: 10x cramped-padding (mostly FP; .rows li flush on border-bottom worth 12px inset), 2x design-system-color (REAL: #2a3850, #8d97a8 missing from docs/02 palette list), 1x hero-eyebrow-chip (real, contradicts docs/10), 1x tight-leading (borderline), 1x undersized-ui-text (10px TODO marker, dev-only), 1x cream-palette (FP, deliberate token). Wrapper exited 0 despite findings — JSON authoritative. All line:0 (minified).

## Overall impression

Spec pack better than most shipped sites — tokenised, accessibility-aware, legally literate, honest about gaps — but currently a specification for a firm that doesn't exist yet: trust layer absent from home blueprint, ownable identity confined to the hero, two contradictory design systems in one folder. Strong system, missing soul.

## What's working

1. Route line with live dual clocks (docs/16) — specific, useful, ownable.
2. Token discipline (tokens.css, contrast table in docs/02).
3. Restraint as a rule set (docs/10, docs/17).
4. Honest gap registers (docs/09, docs/22, TODO(content)).

## Five priority issues

1. [P0] Two contradictory design systems in one folder — earlier docs/01-audit, 02-visual-direction, 03-homepage, 04-component-system, 06-architecture, 07-standards, 08-seven-principles (copper/Instrument Serif/Inter) collide with authoritative 00-22 (ink/paper/gold, Newsreader/Plex). Fix: STATUS: SUPERSEDED banners or docs/archive/, declare numbering authoritative in AGENTS.md. Command: document
2. [P0] Home blueprint has no trust content — docs/06 home sections lack founder presence, testimonial, why-CDE; proof band renders 00 (docs/18). Fix: founder band, why-CDE band, gated testimonial, archive sample above fold. Command: shape
3. [P1] Desktop CTA contradicts itself — DESIGN.md/docs/04 hide-on-scroll vs docs/12 "visible at all times"; .sticky-cta hidden >=64rem (globals.css). Fix: keep compact gold CTA visible at all widths; edit losing doc. Command: clarify
4. [P1] Cookie panel vs sticky-cta collision — 384px panel on 360px viewport, same bottom edge (globals.css, docs/21). Fix: bottom sheet width min(100% - 2*spacing-m, 384px), 2x2 actions below 390px, body padding-bottom while visible. Command: harden
5. [P1] Identity category-interchangeable outside hero — horse mark, Yoruba tagline, clocks, archive unused in tile/components/home. Fix: one-page signature system in DESIGN.md (route line placement, mark placement, Yoruba line placement with confirmed translation). Command: bolder

## Persona red flags

- Jordan (first-timer): proof band shows 00 placeholders (docs/18); footer TODO(legal) (docs/06) reads as unfinished firm against Companies House strike-off risk (docs/21); 12 insight chips exceed 4-option decision rule.
- Casey (mobile): 7-option booking select at highest intent (docs/12); cookie panel 384px on 360px screen competes with .sticky-cta for bottom edge; hero route line competes with two tall photos on 360px (docs/16).
- Sam (a11y): gold-d #8A6420 on paper-2 = 4.41 FAILS AA — .section--paper-2 .label/.sub/.micro in globals.css; scripting:none guards only on .hero-word and .route-line — other reveals stay hidden without JS; line-dark on ink = 1.54 — never for focus/input borders (use muted-dark 6.15).

## Minor observations

- docs/02 palette missing #2a3850, #8d97a8 (in tokens.css, used in tile).
- style-tile.html Google Fonts <link> violates rule 9 — reference only, never copy.
- Tile shows 4 service rows; sitemap has 6 (docs/06).
- tokens.css --text-small 13.33px vs docs/03 14px legal minimum.
- --z-toast token with no toast component in docs/04.
- .rows li text touching hairline — add padding-block: spacing-xs.
- hero-eyebrow-chip pattern contradicts docs/10 anti-template list.
- Detector wrapper exits 0 on findings (tooling bug).
- No PRODUCT.md (impeccable NO_PRODUCT_MD).

## Colour and texture verdict

Verified: ink/paper 16.35; gold-d #8A6420 on paper-2 4.41 FAILS AA; fix gold-d to #7A5716 (5.91 paper / 5.41 paper-2); gold #B8893B on ink 5.77; brass #C9973F on ink 6.89 (use for mono labels on ink); muted 5.73; soft/ink 11.49; line-dark/ink 1.54 decorative only. Direction: ink navy + cream + gold = quiet luxury finance, correct for 2026, not ordinary. Wow additions: --texture-grain 2-3% on paper bands; gold only on two-city motif + primary CTAs; route line as connective tissue (dividers, loading, OG card). Bolder later option: deep forest green or oxblood ink (one token) — navy correct for regulated advisory today. Caveat: live trend research blocked (captcha/404); verdict rests on verified maths + known direction.

## Roadmap

Phase 0: supersede colliding docs, fix gold-d, PRODUCT.md, resolve CTA conflict. Phase 1: font test (docs/14 §L), CMS + booking decisions (docs/09). Phase 2: request assets (vector logo, favicon, OG card, founder photo, hero photography, testimonials). Phase 3: scaffold Next.js + Tailwind v4 + tokens; Home with trust layer first. Phase 4: signature pass (route line, grain, motion per docs/11), docs/08 checklist + Lighthouse.

## Questions to consider

- If you deleted the hero route line, what would remain that only CDE could say?
- Should the 33-article archive be the home page's real proof — ahead of any statistic?
- Is hiding the CTA on scroll assuming a visitor who already knows what CDE does?
- What should a Lagos first-time founder see that a London SaaS director doesn't — and why don't they see it yet?
- Does gold mean something on this site, or is it just expensive-looking?
