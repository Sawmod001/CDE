# 02. Colour

Proposed palette, built for an institutional, trustworthy and warm feel. Navy and paper carry the site; gold is a small, deliberate accent. All values are tokens in `styles/tokens.css`; confirm against any existing CDE brand colours before launch.

## 1. Palette

| Token | Hex | Role |
|---|---|---|
| `ink` | #0A1628 | Dark bands, headlines on light, primary button on paper, footer |
| `ink-2` | #13233A | Raised surfaces on ink |
| `ink-3` | #1B2F4D | Hover surface on ink |
| `paper` | #F5F3EE | Default page background (warm off-white) |
| `paper-2` | #ECE9E1 | Alternate band, form panels |
| `text` | #1A1F2B | Body text on paper |
| `muted` | #566070 | Secondary text on paper and paper-2 |
| `hairline` | #D9D5CB | Decorative 1px dividers on paper |
| `hairline-strong` | #8E897D | Input borders and functional boundaries on paper |
| `line-dark` | #2A3850 | Decorative dividers on ink |
| `soft` | #C9CED8 | Body text on ink |
| `muted-dark` | #8D97A8 | Secondary text on ink |
| `gold` | #B8893B | Accent fill, primary button on ink, small highlights on ink |
| `gold-hover` | #C99A4A | Hover for gold button |
| `brass` | #C9973F | Small mono labels and eyebrows on ink (6.9:1); never on paper |
| `gold-d` | #7A5716 | Accent **text** on paper and paper-2 (labels, small links) |
| `error` | #B42318 | Form errors |
| `success` | #1F6F43 | Confirmations |

Proportion target for a typical screen: paper 55%, ink 30%, paper-2 10%, gold 5%.

## 2. Contrast (computed with the WCAG formula)

Thresholds: 4.5:1 normal text, 3:1 large text (24px or 19px bold) and UI boundaries or focus indicators.

| Foreground on background | Ratio | Verdict |
|---|---|---|
| ink on paper | 16.35 | Pass (AAA) |
| text on paper | 14.86 | Pass (AAA) |
| muted on paper | 5.73 | Pass |
| gold-d on paper | 5.91 | Pass (AA) — darkened 18 Dec 2026 (was 4.83) |
| **gold on paper** | **2.84** | **Fails for text and for boundary or focus**. Never use |
| hairline on paper | 1.32 | Decorative only. Never as an input border |
| hairline-strong on paper | 3.14 | Pass for UI boundaries |
| error on paper | 5.93 | Pass |
| success on paper | 5.55 | Pass |
| text on paper-2 | 13.58 | Pass |
| ink on paper-2 | 14.94 | Pass |
| muted on paper-2 | 5.24 | Pass |
| gold-d on paper-2 | 5.41 | Pass (AA) — darkened 18 Dec 2026 (was 4.41, failed) |
| error on paper-2 | 5.42 | Pass |
| paper on ink | 16.35 | Pass |
| soft on ink | 11.49 | Pass |
| muted-dark on ink | 6.15 | Pass |
| gold on ink | 5.77 | Pass (text and fills) |
| brass on ink | 6.89 | Pass — preferred for small mono labels on ink |
| ink on gold (button label) | 5.77 | Pass |
| ink on gold-hover | 7.08 | Pass |
| paper on ink-3 | 12.14 | Pass |
| soft on ink-2 | 10.01 | Pass |
| gold on ink-2 | 5.03 | Pass |
| paper on ink-2 | 14.25 | Pass |
| line-dark on ink | 1.54 | Decorative only |

Re-run this check whenever a colour changes (script in `docs/08-quality-checklist.md`).

## 3. Usage rules

### Buttons
- **On paper or paper-2:** primary = ink fill, paper text. Hover: ink-3. Secondary = 1px ink outline, ink text.
- **On ink:** primary = gold fill, ink text. Hover: gold-hover. Secondary = 1px paper outline, paper text.
- Disabled: 40% opacity plus `aria-disabled`; never rely on colour alone.
- Only one filled primary button per band.

### Text
- Headings: ink on light, paper on dark.
- Body: text on paper, soft on ink. Secondary: muted on light, muted-dark on dark.
- Labels (mono eyebrow): gold-d on paper and paper-2, brass on ink.
- Links in prose: ink, underlined. Hover: gold-d underline thickens. Never rely on colour alone.

### Borders and dividers
- Decorative separators: `hairline` (light) and `line-dark` (dark). 1px.
- Inputs, checkboxes and other functional boundaries: `hairline-strong`. Focus: 2px ink ring (paper ring on dark).

### Focus
- 2px outline, 3px offset: ink on light, paper on dark. Never gold on paper. Always visible (`:focus-visible`).

### Gold and brass
- Gold appears on roughly 5% of any screen: the button on ink bands, the two-city route motif, a thin rule or small numeral on ink.
- Brass is gold's small-text tone for ink bands: mono labels and eyebrows (6.9:1). One metal, two tones — never a third accent.
- Never as a large background field, never as gradient, never for body text on paper.

### Forbidden
- Purple, pink or neon gradients; any rainbow.
- Pure black (#000) and pure white (#fff) for large surfaces (use ink and paper).
- Coloured card backgrounds (blue, green) to "categorise". Use labels instead.
- Colour as the only carrier of meaning (errors need an icon and text).

## 4. Photography treatment

- Grade all photos consistently: slightly warm highlights, deep navy shadows, moderate contrast, no heavy filters.
- Prefer daylight, real places and people in London and Lagos.
- Overlays: ink at 0.35 to 0.6 only where text sits on an image. Check contrast on the actual image.
- Duotone treatments (ink and paper) are allowed for placeholder or decorative images but not for people.

## 5. Dark mode

Not in the first release. The site has dark bands by design; a full dark theme is a later decision. Keep `color-scheme: light` (set in globals.css) so form controls render correctly.

## 6. Data visualisation colours (if charts are added later)

Use ink, gold, muted and one cool grey-blue (#5C7BA0, check contrast), plus direct labels. Do not rely on colour alone; label lines and bars directly.

## 7. Open question

Confirm CDE's current brand colours and logo files (see `docs/09-open-items.md`). If the real brand uses a different primary, swap `ink` and `gold` token values and re-run the contrast table.
