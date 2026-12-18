---
version: "DESIGN.md"
name: CDE (Capital Dipor-Exzie) website
description: Institutional, editorial design language for a London and Lagos advisory and investment firm. Ink and paper tones, a light serif voice, a sturdy sans for function, one gold accent reserved for action, sharp geometry, hairlines instead of shadows, real photography.
status: proposed values; confirm with the CDE team. Machine-readable tokens live in styles/tokens.css and are the source of truth for code.

colors:
  ink: "#0a1628"
  ink-2: "#13233a"
  ink-3: "#1b2f4d"
  paper: "#f5f3ee"
  paper-2: "#ece9e1"
  text: "#1a1f2b"
  muted: "#566070"
  hairline: "#d9d5cb"
  hairline-strong: "#8e897d"
  line-dark: "#2a3850"
  soft: "#c9ced8"
  muted-dark: "#8d97a8"
  gold: "#b8893b"
  gold-hover: "#c99a4a"
  brass: "#c9973f"
  gold-d: "#7a5716"
  error: "#b42318"
  success: "#1f6f43"

typography:
  display:   { fontFamily: Newsreader, fontSize: "40px to 96px", fontWeight: 300, lineHeight: 1.02, letterSpacing: "-0.025em" }
  h1:        { fontFamily: Newsreader, fontSize: "40px to 55px", fontWeight: 300, lineHeight: 1.08, letterSpacing: "-0.02em" }
  h2:        { fontFamily: Newsreader, fontSize: "33px to 44px", fontWeight: 300, lineHeight: 1.12, letterSpacing: "-0.015em" }
  h3:        { fontFamily: Newsreader, fontSize: "28px to 35px", fontWeight: 400, lineHeight: 1.2 }
  lead:      { fontFamily: Newsreader, fontSize: "19px to 23px", fontWeight: 300, lineHeight: 1.45 }
  body:      { fontFamily: IBM Plex Sans, fontSize: "16px to 18px", fontWeight: 400, lineHeight: 1.6 }
  label:     { fontFamily: IBM Plex Mono, fontSize: "12px", fontWeight: 500, letterSpacing: "0.14em", textTransform: uppercase }
  button:    { fontFamily: IBM Plex Sans, fontSize: "16px", fontWeight: 500, letterSpacing: "0.01em" }

spacing:   "Fluid scale 3xs to 3xl (4px to 108px), gutter 20 to 40px, section padding 64 to 144px. See docs/03-layout-and-spacing.md."
rounded:   "0 for most chrome, 2px for buttons, inputs and tags, full only for round icon buttons."
---

# Overview

CDE's website should feel like a senior partner's office: calm, precise, confident, unhurried. Headlines are set in a light serif at generous size. Everything functional (navigation, forms, tables, buttons) uses a sturdy sans. Depth comes from whitespace, hairlines, colour contrast and photography, never from shadows or gradients.

The firm connects Africa and Europe. ~~The two cities, London and Lagos, are a recurring motif: in photography, in a simple line-map graphic and in the footer.~~ **Revised 18 Dec 2026 (user decision): never tag the company as operating "between two cities" — no two-city framing in copy, hero or footer. Photography may still show both places as subject matter; the framing is what is banned.

# Signature system

Four ownables make this site unmistakably CDE's. They appear as a set across the whole site, never as a hero-only trick (critique 2026-12-17, P1).

1. **Route line with live clocks** — ~~the dotted London↔Lagos arc with live local times (`assets/decor/route-london-lagos.svg`, docs/16). Appears in: hero, contact page, section dividers, loading state, Open Graph card. It is the site's connective tissue.~~ **REMOVED from the hero, 18 Dec 2026 (user decision): the company must not be tagged as operating "between two cities", and the hero now runs a full-height photo panel instead (see docs/16 v4). Do not reintroduce the route line, clocks or two-city framing anywhere without CDE's explicit sign-off.**
2. **Horse-in-ring mark** — the CDE logomark (docs/20). Appears in: header lockup, footer, favicon and app icons, booking panel watermark at ≤8% opacity. Never stretched, never recoloured, never without clear space. Requires the vector logo (docs/09 M).
3. **Yoruba tagline** — "Ojúse láti dáàbò bò" (current title tag, docs/15; wording, meaning and English translation to be confirmed by CDE — docs/09). Appears in: footer lockup under the wordmark, 404 page, email signatures. IBM Plex Mono, label style, muted colour; always paired with the confirmed English translation.
4. **Research archive** — 33 Editorials, confirmed CDE's own work (18 Dec 2026). Appears on: home (three recent pieces above the closing CTA, blueprint item 8), About, every service page (two related insights), the footer "Editorials" link, and as related articles on each article page. It is the firm's proof of thinking and is never an afterthought.

# Colour rules

- Ink and paper carry the page. Alternate paper, paper-2 and ink bands to create rhythm; do not draw boxes around sections.
- Gold is the only accent. It appears on roughly 5% of any screen and marks action, the two-city route motif, and the single most important highlight.
- **On paper:** primary buttons are ink with paper text. Gold on paper is only 2.8:1, so it never carries text, and never serves as the only cue for a boundary or focus.
- **On ink:** primary buttons are gold with ink text (5.8:1). Small mono labels and eyebrows use brass (#c9973f, 6.9:1) so gold stays reserved for fills and the route motif. Body text is soft (#c9ced8); headings are paper.
- Accent text on paper (labels, links in prose) uses gold-d #7a5716 (5.9:1 on paper, 5.4:1 on paper-2 — passes AA at every size).
- Never introduce a second accent colour beyond gold and brass (one metal, two tones). Status colours (error, success) appear only in forms and notices.
- Texture: paper and ink bands carry the static grain (`.grain`, docs/11 §8) at 4 to 5% — material, not decoration.

# Typography rules

- Headlines: Newsreader, weight 300 for display, h1 and h2; 400 for h3 and h4. Never bold a headline.
- Body: IBM Plex Sans 400. Bold (600) only for run-in names inside a sentence and short labels.
- Labels and eyebrows: IBM Plex Mono 500, 12px, uppercase, tracking 0.14em. One per section at most.
- Figures: tabular and lining numerals in every statistic, table and price range.
- Body line length 65 characters (40rem). Headlines wrap with `text-wrap: balance`.
- Left-aligned, ragged right. Centre only a short standalone statement.

# Layout rules

- One container, one left edge. Every block aligns to the 4, 8 or 12 column grid.
- Section padding comes from `--spacing-section`. When a section feels off, add space before adding content.
- Mobile first. Design at 360px wide, then enlarge. No horizontal scroll at any width from 320 to 1920.
- Prefer rows with hairlines (index lists) to boxed cards. Where cards are needed, no shadows.

# Components (summary)

| Component | Key spec |
|---|---|
| Primary button | Min height 48px (52 on phones), padding 0 24px, radius 2px, label 16px/500. Ink on paper bands; gold on ink bands |
| Secondary button | 1px ink outline, same size, transparent; paper outline on ink |
| Text link | Underline 1px, offset 0.2em; arrow glyph for "next" links |
| Header | 72px expanded, 56px compact and on phones; always visible, compacts past 100px |
| Input | 52px high, 1px hairline-strong border, 16px text, label above, error text below |
| Index row | Number, title, one-line description, arrow; 1px hairline between rows |
| Stat | Light serif figure, label beneath, hairline above |

Full specs: docs/04-components.md.

# Do

- Keep one signature moment per page; everything else is quiet.
- Use real London and Lagos photography, graded consistently.
- Reserve bold for tiny labels and names.
- Use hairlines (1px) and whitespace to separate content.
- Check every page at 360, 390, 768, 1024, 1280, 1440 and 1920 wide before calling it done.

# Don't

- Don't use gradients as decoration, or purple and pink anywhere.
- Don't use shadows, glassmorphism, rounded-2xl cards or emoji.
- Don't set body text lighter than weight 400 or smaller than 16px.
- Don't use three identical cards as the answer to every section.
- Don't use stock handshakes, globes, glossy 3D shapes or placeholder copy in shipped pages.
- Don't use gold text on paper, or gold focus rings on paper.
- Don't animate layout properties (width, height, top, left). Animate transform, opacity and clip-path.
