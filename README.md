# CDE website: design and build pack

Markdown files for AI coding tools (Claude Code, Cursor, Copilot, etc.) to build the new cde.ac. Everything here is a proposal for the CDE team to confirm. Hero composition and image details are intentionally left open (see `docs/09-open-items.md`).

## How to use

1. Create an empty project folder and copy this whole pack into the repo root (keep `AGENTS.md`, `CLAUDE.md` and `DESIGN.md` at the top level, with `docs/` and `styles/` beside them).
2. Open the folder in your AI coding tool. It reads `AGENTS.md` (or `CLAUDE.md`, which points to it) automatically.
3. Follow `docs/00-build-order-and-prompts.md` one phase at a time, pasting the prompt for each phase.
4. Run `docs/08-quality-checklist.md` before calling anything done.

## What is in the pack

| File | Purpose |
|---|---|
| `AGENTS.md` | Rules, stack, structure, definition of done. Read first |
| `CLAUDE.md` | One-line pointer for Claude Code |
| `DESIGN.md` | Look and feel: tokens summary, do and don't |
| `styles/tokens.css` | Tailwind CSS v4 theme: colours, fluid type, fluid spacing, breakpoints, motion. Source of truth |
| `styles/globals.css` | Base styles, container, grid, section, label, focus, reduced motion |
| `docs/00-build-order-and-prompts.md` | Phases and ready-to-paste prompts |
| `docs/01-typography.md` | Fonts, where to get them, `next/font` setup, scale, weights, details |
| `docs/02-colour.md` | Palette, contrast table, usage rules |
| `docs/03-layout-and-spacing.md` | Mobile and laptop layout system, padding, margin, alignment (core document) |
| `docs/04-components.md` | Component specs |
| `docs/05-motion.md` | Motion principles, tools, catalogue |
| `docs/06-pages-and-content.md` | Sitemap, page blueprints, CMS types, redirects |
| `docs/07-tech-and-structure.md` | Stack, performance budget, security, testing, launch |
| `docs/08-quality-checklist.md` | Final checks |
| `docs/09-open-items.md` | Undecided items and questions |
| `docs/10-research-notes.md` | Why these choices, references |
| `docs/11-premium-craft.md` | Scroll choreography, timing system, hero sequence, texture, progress, details (v2) |
| `docs/12-cta-and-booking.md` | Call-to-action hierarchy and booking flow (v2) |
| `docs/13-blog-migration-and-article-template.md` | The 33 existing posts, migration plan, article template (v2) |
| `docs/14-font-decision.md` | Font shortlist, criteria (including Yoruba coverage), type-test method (v2) |
| `docs/15-current-site-audit.md` | What is on cde.ac today, what to carry forward, what to confirm (v2) |
| `docs/16-hero-brief.md` | New hero concept, headline options, image direction, Pinterest search terms (v3) |
| `docs/17-advanced-techniques.md` | Verdict on 12 advanced techniques: adopt, defer, skip (v3) |
| `docs/18-statistics-and-data.md` | Statistics, analytics and business intelligence plan (later phase) (v3) |
| `docs/19-decoration-system.md` and `assets/decor/*.svg` | Route line, meridian arcs, crop marks, ruler ticks, dot grid (v3) |
| `docs/20-brand-assets-and-logo.md` | Logo, favicon, sharing image, brand name decisions (v3) |
| `docs/21-legal-compliance-and-trust.md` | Company details, legal footer, privacy and cookies, compliance flags (v3) |
| `docs/22-gap-register-and-limitations.md` | 40-row gap register, risks, limitations (v3) |
| `data/blog-redirects.csv` | The 33 old post URLs mapped to new URLs |
| `assets/grain-192.webp` and `.png`, `scripts/make-grain.py` | Grain texture and its generator |
| `reference/style-tile.html` | A rendered reference of the system (open in a browser) |
| `CHANGELOG.md` | What changed in v2 and the audit of v1 |

## Fonts (quick answer)

The v1 baseline is Newsreader, IBM Plex Sans and IBM Plex Mono (free, SIL OFL). The display face is provisional: `docs/14-font-decision.md` lists more distinctive free options (Fontshare) and a type test to run before choosing. Easiest route is `next/font/google`, which downloads them at build time and serves them from your own domain. Details in `docs/01-typography.md`.

## Optional design skill

`github.com/nextlevelbuilder/ui-ux-pro-max-skill`. Install in Claude Code with `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill` and `/plugin install ui-ux-pro-max@ui-ux-pro-max-skill`. Where it disagrees with this pack, this pack wins.

## Status

Values for type, spacing and colour are computed (see `docs/02-colour.md` for the contrast table). Library versions, prices and browser-support claims were not verified for this pack; the AI tool is instructed to check them at install time.
