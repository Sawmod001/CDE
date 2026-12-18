# 01. Typography

## 1. The pairing

| Role | Font | Weights | Why |
|---|---|---|---|
| Display and headlines | **Newsreader** (variable, has optical size axis) | 300, 400 (italic 300 for emphasis) | Editorial serif designed for reading at many sizes; light weight at large size feels senior and unhurried |
| Body and UI | **IBM Plex Sans** | 400, 500, 600 | Sturdy, neutral and slightly technical; strong at small sizes; trusted in finance |
| Labels, figures, eyebrows | **IBM Plex Mono** | 500 | Pairs naturally with Plex Sans; gives labels a precise, ledger-like feel |

All three are open source (SIL OFL), free for commercial use, and self-hosted through `next/font`, so there are no third-party requests, no licence cost and good privacy (UK GDPR).

These are proposals. If CDE has existing brand fonts, replace them here and in `tokens.css` and keep the roles identical. Where to get them: Google Fonts (fonts.google.com/specimen/Newsreader, /IBM+Plex+Sans, /IBM+Plex+Mono).

## 2. Installing with next/font (recommended)

```ts
// lib/fonts.ts
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";

export const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],                 // optical size axis (variable font)
  variable: "--font-newsreader",
  display: "swap",
  adjustFontFallback: true,       // generates a size-matched fallback to prevent layout shift
});

export const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-plex-mono",
  display: "swap",
});
```

```tsx
// app/layout.tsx
import { newsreader, plexSans, plexMono } from "@/lib/fonts";

<html lang="en" className={`${newsreader.variable} ${plexSans.variable} ${plexMono.variable}`}>
```

`next/font/google` downloads the files at build time and serves them from your own domain. Alternative for strict control: `pnpm add @fontsource-variable/newsreader @fontsource/ibm-plex-sans @fontsource/ibm-plex-mono` and `next/font/local` pointing at the woff2 files in `public/fonts/`.

Notes:
- Check Newsreader's variable axes in the installed version of `next/font/google`; if `axes: ["opsz"]` is rejected, remove it. Verify the weight range is available (300 to 400 needed).
- Subset `latin` for launch; add `latin-ext` only if French or other accented content needs it (French accents are inside `latin`).
- Preload only the fonts used above the fold (Newsreader 300 and Plex Sans 400). `next/font` handles this.
- Never import fonts with a CSS `@import` from Google at runtime.

## 3. Scale

Fluid between a 360px and a 1440px viewport. All sizes are tokens in `tokens.css`.

| Token | Size at 360 → 1440 | Line height | Tracking | Weight | Family | Use |
|---|---|---|---|---|---|---|
| `text-display` | 40 → 96px | 1.02 | -0.025em | 300 | Newsreader | Home hero only |
| `text-display-s` | 34 → 72px | 1.05 | -0.02em | 300 | Newsreader | Page heroes, big stats |
| `text-h1` | 40 → 55px | 1.08 | -0.02em | 300 | Newsreader | Page titles |
| `text-h2` | 33 → 44px | 1.12 | -0.015em | 300 | Newsreader | Section headings |
| `text-h3` | 28 → 35px | 1.2 | -0.01em | 400 | Newsreader | Sub-sections, card titles, menu links |
| `text-h4` | 23 → 28px | 1.3 | -0.005em | 400 | Newsreader | Small titles |
| `text-lead` | 19 → 23px | 1.45 | 0 | 300 | Newsreader | Intro paragraph under a heading |
| `text-body` | 16 → 18px | 1.6 | 0 | 400 | Plex Sans | Paragraphs |
| `text-small` | 13 → 14.4px | 1.5 | 0 | 400 | Plex Sans | Captions, legal, meta |
| `text-label` | 12px | 1.4 | +0.14em | 500 | Plex Mono | Eyebrows, tags, table headers. Uppercase |

Do not go below 16px for body copy on phones (iOS zooms inputs below 16px). Legal and caption text never below 13px.

## 4. Weight and bold rules

- Headlines are **light**: 300 for display, h1, h2; 400 for h3, h4. Never bold a headline. The contrast between a big light serif and a small regular sans is the signature.
- Body copy is 400. Use 500 for button labels and nav items, and 600 sparingly for a run-in name or a number inside a sentence.
- Do not use bold for entire paragraphs, and do not bold more than a few words per paragraph.
- Emphasis inside a headline: Newsreader italic 300 (for example, one word of the display headline). At most one emphasised phrase per headline.
- Never use `font-synthesis` fake bold or italic: load the real weights.
- Light weights lose contrast on small sizes; below 24px use 400 minimum.

## 5. Alignment, measure and rhythm

- Left-aligned, ragged right. No justified text.
- Measure 45 to 75 characters; target 65. `max-width: 40rem` on body paragraphs.
- Headlines: `text-wrap: balance` (already in globals.css), max ~20ch for display, ~24ch for h2.
- Paragraphs: `text-wrap: pretty`.
- Paragraph spacing: `--spacing-s` (about 1 line). No indentation.
- Heading margins: larger above than below (heading belongs to what follows).
- Do not hyphenate headlines. Body copy may use `hyphens: manual` only.
- Lists: 8px (2xs) between items, bullets replaced with a short hairline or gold-d dash.

## 6. Typographic details (the "single tiny details")

| Detail | Rule |
|---|---|
| Numerals | `font-variant-numeric: lining-nums tabular-nums` for stats, tables, ranges, dates. Newsreader default numerals may be oldstyle: force lining in headings with figures |
| Quotes and apostrophes | Curly “ ” ‘ ’, never straight " ' |
| Dashes | Do not use em dashes in copy (house style). Use commas, full stops or colons. En dash for ranges (2024–2026) |
| Currency and units | Non-breaking space between figure and unit: `£5 million`, `US$2m`. Use `&nbsp;` or ` ` |
| Non-breaking | Keep "CDE Group", "Lagos, Nigeria", names and titles together where a break would look wrong |
| Ellipsis | Single … character |
| Uppercase | Only the mono labels (with tracking). Never uppercase a sentence |
| Small caps | Not used |
| Links in prose | Underline 1px, offset 0.2em, `text-decoration-thickness: 1px`; colour ink (or gold-d on paper for labels). Hover thickens to 2px. Never colour-only links |
| Arrow glyph | "→" in `text-label` or inline SVG, aligned to x-height |
| Text over images | Add a gradient scrim only as strong as needed, check 4.5:1 |
| Font smoothing | `-webkit-font-smoothing: antialiased` on body (already set). Do not apply to light text on dark to compensate; instead bump weight to 400 on ink bands |
| Dark bands | Body text on ink should be `soft` (#c9ced8), weight 400, a touch more line height (1.65). Light text on dark looks heavier; avoid weight 300 below 28px |
| Optical sizing | `font-optical-sizing: auto` so Newsreader adapts at each size |
| Language | `lang="en-GB"` on html; set `lang="fr"` on French blocks; use British spelling |

## 7. Emphasis hierarchy (when a block has several levels)

1. Display / h1 (size contrast)
2. Label above (mono caps, gold-d)
3. Lead (serif 300)
4. Body (sans 400)
5. Meta (sans small, muted)

Never use more than three levels inside one card or one row.

## 8. Fallbacks

`next/font` generates metric-adjusted fallbacks (`adjustFontFallback`) for Newsreader and Plex. The stack in `tokens.css` falls back to Georgia and system-ui. Test with fonts blocked to confirm no layout jump (CLS stays under 0.1).

## 9. Do and don't

Do: pair a big light serif with a quiet sans; use size and space for hierarchy; keep line lengths short; use tabular numerals.
Don't: use Inter, Roboto, Arial or system fonts as the brand voice; mix more than these three families; bold headings; centre long text; use ALL CAPS sentences; use font sizes outside the scale.

## 10. Licences

| Font | Licence | Source |
|---|---|---|
| Newsreader | SIL Open Font License 1.1 | Production Type, via Google Fonts |
| IBM Plex Sans, IBM Plex Mono | SIL Open Font License 1.1 | IBM, via Google Fonts / GitHub IBM/plex |

Keep the licence files in `public/fonts/LICENSES/` if self-hosting files directly.
