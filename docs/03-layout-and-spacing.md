# 03. Layout and spacing

The system that makes one codebase feel right on a 360px Android phone and a 1920px monitor. Padding, margin and alignment are all decided here; components never invent their own numbers.

## 1. Principles

1. **Fluid first, breakpoints second.** Type and spacing scale continuously with the viewport via `clamp()`. Breakpoints change structure (columns, navigation), not sizes.
2. **One left edge.** Every block on a page starts at the same container edge. Misaligned edges are the quickest way a site looks "templated".
3. **Space is the main design material.** When something feels wrong, add space before adding borders, colours or effects.
4. **Mobile first.** Write the 360px layout, then enhance at `md` (768) and `lg` (1024).
5. **Content decides width.** Text never exceeds about 65 characters per line (`--container-measure`, 40rem). Media can go wider than text.

## 2. Viewports to design and test

| Width | Device class | Columns | Notes |
|---|---|---|---|
| 360 | Small Android (design baseline) | 4 | Smallest we optimise for. 320 must not break |
| 390 / 414 | Modern phones | 4 | Most common mobile traffic |
| 768 | Tablet portrait | 8 | Two-column text and media begin |
| 1024 | Small laptop, tablet landscape | 12 | Full header navigation appears |
| 1280 | Laptop | 12 | Container reaches its 1280 max |
| 1440 | Desktop | 12 | Gutters grow; hero uses full width |
| 1920 | Large monitor | 12 | Content stays centred at 1280; backgrounds and media extend |

Use `dvh` / `svh` for full-height sections (mobile browser bars change viewport height). Never use `100vw` for width (it includes the scrollbar and causes horizontal scroll); use `100%`.

## 3. Container and gutters

```
Page width = min(100% - 2 × gutter, 80rem)
gutter     = clamp(20px → 40px)   (--spacing-gutter)
```

| Viewport | Side margin (gutter) | Content width |
|---|---|---|
| 360 | 20px | 320px |
| 390 | ~21px | ~348px |
| 768 | ~27px | ~713px |
| 1024 | ~32px | ~960px |
| 1280 | ~36px | 1208px |
| 1440 | 40px | 1280px (max) |
| 1920 | auto centred | 1280px |

Classes: `.container-page` (text and UI), `.container-wide` (up to 1440, for large media), `.container-bleed` (full width, for backgrounds and photography).

## 4. Grid

| Breakpoint | Columns | Column gap |
|---|---|---|
| base (< 768) | 4 | 16 → 32px fluid (`--spacing-grid-gap`) |
| md (768+) | 8 | same |
| lg (1024+) | 12 | same |

Use `.grid-page` and place children with `col-span-*`. Typical desktop placements:

| Pattern | Desktop (12 col) | Tablet (8 col) | Mobile (4 col) |
|---|---|---|---|
| Section heading + body | heading cols 1-5, body cols 7-12 | heading 1-8, body 1-8 stacked | stacked |
| Text + image | text 1-5, image 7-12 (or reversed) | text 1-4, image 5-8 | stacked, image first or last by content |
| Index list (services) | row spans 1-12; number 1, title 2-6, description 7-11, arrow 12 | number + title 1-8; description under | stacked |
| Stats band | 3 or 4 stats, each 3-4 cols | 2 per row | 2 per row (or 1 if figures are long) |
| Article body | cols 3-10 centred, text measure 65ch | cols 1-8 | full |
| Wide media | cols 1-12, or full bleed | full | full bleed |

Asymmetry is intentional: leave one empty column at the start or end of text blocks (for example, body text from column 7, not centred). This is what makes the layout look edited rather than templated.

Subgrid: for rows that must align across cards (index rows, team cards, service cards), use `grid-template-rows: subgrid` so titles and descriptions line up regardless of content length. Supported in all current browsers.

## 5. Spacing scale (fluid)

Values at 360 → 1440 viewport. Tailwind utilities: `p-s`, `gap-m`, `mt-xl`, etc.

| Token | 360px | 1440px | Use |
|---|---|---|---|
| 3xs | 4 | 4.5 | Icon to text, tight inline gaps |
| 2xs | 8 | 9 | Label to heading, button icon gap |
| xs | 12 | 13.5 | Between related lines, form field gaps |
| s | 16 | 18 | Paragraph spacing, card inner gaps (base unit) |
| m | 24 | 27 | Heading to body, button group gap |
| l | 32 | 36 | Card padding, between content groups |
| xl | 48 | 54 | Between large blocks inside a section |
| 2xl | 64 | 72 | Sub-section separation |
| 3xl | 96 | 108 | Big pauses within a long page |
| gutter | 20 | 40 | Page side margin |
| grid-gap | 16 | 32 | Column gap |
| section | 64 | 144 | Vertical padding of a normal section |
| section-lg | 88 | 200 | Hero-adjacent and signature sections |

### Where each value goes (the padding and margin decisions)

| Situation | Value |
|---|---|
| Section top and bottom padding | `section` (normal) or `section-lg` (signature) |
| Section → next section of the **same** background | `section` top padding only on the next (avoid doubling), or add a hairline |
| Eyebrow label → heading | `xs` (12 to 13.5px). Seen in the style tile: 8px looked cramped |
| Heading → lead paragraph | `m` (24 to 27px) |
| Heading → body (no lead) | `s` |
| Paragraph → paragraph | `s` (1em feel) |
| Body → button | `l` |
| Two buttons side by side | `xs` gap; stack with `xs` on phones |
| Stat figure → label | `3xs` / `2xs` |
| Index row inner padding (vertical) | `m` top and bottom on phones, `l` on desktop |
| Card inner padding | `l`; `m` on phones if the card is under 300px wide |
| Form: label → input | `2xs` |
| Form: field → field | `m` |
| Form: last field → submit | `l` |
| Header horizontal padding | `gutter` |
| Footer top padding | `section`; bottom `l` plus safe-area inset |
| Image → caption | `xs` |
| Image block → text block | `xl` |

Rules:
- Spacing between **related** things is smaller than spacing between **unrelated** things (proximity). Heading-to-its-paragraph is always smaller than previous-paragraph-to-heading. Use a bigger top margin on headings than bottom.
- Space scale steps: do not skip more than two steps inside one component.
- Use `gap` on flex/grid, and `.stack` for vertical flow. Avoid margin on the last child.
- Use logical properties (`padding-inline`, `margin-block`, `inset-inline`) so a right-to-left or longer-text locale does not break layouts.

## 6. Vertical rhythm of a page

A page is a sequence of full-width **bands**, each one a `section`. Alternate band backgrounds to create rhythm without borders (dark theme since 27 Dec 2026, docs/02 §5):

```
ink → ink-2 → ink → ink-2 → ONE light band (paper) → ink (footer)
```

- Exactly **one** light band (`.section--light`) per page — on the home page it is Editorials §6. Never two light bands next to each other.
- Alternate navy bands (`ink` page background, `.section--alt` = `ink-2`) — never a visible seam between two identical bands; separate with the light band or a hairline.
- Within a band: label → heading → body → content, aligned to the same left column.
- One signature element per page (hero statement, large index, big figure). Everything else is quiet.
- Add `section-lg` above and below a signature band; normal `section` elsewhere.

## 7. Responsive behaviour by pattern

### Header
| Viewport | Behaviour |
|---|---|
| < 1024 | Logo left, menu button right (44px target). Full-screen menu panel opens from the right or top. 56px high |
| ≥ 1024 | Logo left, primary links centre or right, one CTA ("Request an introduction") at far right. 72px high, 56px when scrolled |
| Both | Always visible (spec decision 18 Dec 2026: never hides — the CTA must stay reachable); compacts to 56px past the first 100px on desktop. Background is ink (navy) with a hairline, matching the page |

### Mobile menu
Full-height panel using `100dvh`, large serif links (`text-h3`), 56px minimum row height, secondary links and contact details at the bottom, safe-area padding. Focus trap, `Esc` closes, scroll lock on `body` while open. Animate with `clip-path` or `transform`, 400ms, `ease-out-quint`.

### Hero (details come later; baseline rules)
- Height: `min-h-hero` (min 34rem, up to `100svh`, max 62rem). On phones, never force full-viewport height if content needs more.
- Text block at the bottom-left on desktop, at the bottom on phones; headline uses `text-display`.
- Keep the headline, one sentence and one button visible above the fold at 360×640.
- If an image is used: art-direct a separate portrait crop for phones; keep the focal point inside the safe central 60%. Dark overlay only as strong as needed for contrast (text over image must hold 4.5:1).

### Service index
Rows (not cards). Mobile: number and title on one line, description below, whole row is the tap target (min 72px). Desktop: single row with columns, hover shifts the arrow and darkens the row.

### Stats
Large serif numeral (`text-display-s`), mono label below, hairline above. 2×2 on phones, 4 across on desktop. Figures use tabular numerals.

### Insights / outlook grid
Mobile: single column list with image above title. Tablet: 2 columns. Desktop: one large featured piece (cols 1-7) beside two stacked smaller ones (cols 8-12), then a 3-column row.

### Team
Mobile: 2 columns of portraits (aspect 4:5). Desktop: 4 columns. Names in serif 400, role in mono label. Same crop and lighting for all portraits.

### Contact form
Mobile: single column, 52px inputs. Desktop: heading and contact details at cols 1-5, form at cols 7-12.

### Footer
Ink band. Mobile: stacked groups with hairlines. Desktop: 12 columns (brand 1-4, groups 6-12). Office addresses for London and Lagos, legal and regulatory lines, social links, copyright. Safe-area bottom padding.

### Tables
On phones, tables become stacked key/value rows (not horizontal scroll). Use `<table>` semantics; hide thead visually, repeat labels via `data-label`.

## 8. Alignment

- **Text is left-aligned, ragged right.** Do not justify. Centre only short standalone statements (a closing line in a band).
- Headings and the paragraph beneath share the same left edge. Labels too.
- Numbers in tables and stats: right-aligned in columns, tabular numerals.
- Baselines: in a row of columns, align first baselines (`align-items: baseline` or `start`), not centres.
- Icons align optically with the cap height of the adjacent text, not the line box.
- Buttons in a group share height and baseline.
- Image edges snap to grid columns. A caption aligns with the image's left edge.

## 9. Content width and measure

| Element | Max width |
|---|---|
| Body paragraph | 40rem (~65ch) |
| Lead paragraph | 44rem |
| Headline h1 / display | 18 to 20ch for display; let `text-wrap: balance` do the breaking |
| h2 | 24ch |
| Form | 36rem |
| Article body | 40rem body inside cols 3-10 |

## 10. Touch targets and interaction

- Minimum designed target 44×44px (WCAG 2.5.8 requires 24px at AA; we design to 44 for thumbs and AAA 2.5.5). Primary buttons 48px (52 on phones).
- Spacing between adjacent targets at least 8px.
- Never rely on hover alone; every hover state has a focus and tap equivalent.
- Keep primary actions in the lower two thirds of the phone screen when they are repeated (sticky bottom CTA on long service pages, optional).
- Bottom safe-area: `padding-bottom: max(var(--spacing-m), env(safe-area-inset-bottom))`.

## 11. Modern CSS toolbox (use where it simplifies)

| Feature | Use for |
|---|---|
| `clamp()` | all fluid type and spacing (already in tokens) |
| CSS Grid + `subgrid` | aligned rows across cards, 12-column placement |
| Container queries (`@container`) | components that adapt to their own width (cards in 1, 2 or 3 columns); Tailwind v4 supports `@md:` variants |
| `text-wrap: balance / pretty` | headlines and paragraphs (no orphans) |
| `aspect-ratio` | every image and video wrapper, to prevent layout shift |
| `dvh` / `svh` / `lvh` | full-height sections that respect mobile browser chrome |
| `:has()` | parent styling based on child state (for example, a row with a focused link) |
| `scroll-padding-top` | anchor links that clear the sticky header (set in globals.css) |
| `position: sticky` | section titles that stay while long content scrolls (desktop) |
| CSS scroll-driven animations | progress bars and subtle reveals without JavaScript (progressive enhancement) |
| View Transitions | route transitions; see docs/05-motion.md |
| Logical properties | `padding-inline`, `margin-block` |
| `@layer` | keeps token, base, component, utility order predictable |

Avoid: fixed pixel widths on containers, `100vw`, `vh` for full-height on phones, negative margins for alignment, `position: absolute` for layout, magic numbers.

## 12. Tailwind v4 usage examples

```tsx
// Section with a two-column heading/body on desktop
<section className="section">
  <div className="container-page grid-page gap-y-xl">
    <div className="col-span-4 md:col-span-8 lg:col-span-5">
      <p className="label">Private equity</p>
      <h2 className="mt-2xs text-h2 font-light">Patient capital for African growth</h2>
    </div>
    <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
      <p className="text-lead font-display">Opening line.</p>
      <p className="mt-m">Supporting paragraph.</p>
    </div>
  </div>
</section>

// Alternate band (raised navy)
<section className="section section--alt">...</section>

// The one light band (paper contrast — exactly one per page)
<section className="section section--light">...</section>
```

## 13. Layout anti-patterns (do not ship)

- Three equal cards in a row as the default answer.
- Everything centred.
- Different left edges between sections.
- A hero taller than the viewport on a phone with no content visible.
- Horizontal scrolling carousels for essential content.
- Cards with shadows and big radii.
- Tiny text in the footer (keep 14px minimum for legal lines, 16px for contact details).
- Spacing values not on the scale.
- Fixed-position elements that cover content on small screens (cookie banners over the CTA).
