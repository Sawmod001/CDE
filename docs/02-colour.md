# 02. Colour

The site is **dark by default**: dark navy (ink) is the main colour, gold is the accent, and one paper band per page is the contrast (owner decision, 27 Dec 2026). All values are tokens in `styles/tokens.css`; confirm against any existing CDE brand colours before launch.

## 1. Palette

| Token | Hex | Role |
|---|---|---|
| `ink` | #0A1628 | **Default page background** (dark navy), header, footer, photo-panel field |
| `ink-2` | #13233A | Alternate band (`.section--alt`), raised surfaces, form fields on ink |
| `ink-3` | #1B2F4D | Hover surface on ink |
| `paper` | #F5F3EE | The one light band (`.section--light`), text on ink |
| `paper-2` | #ECE9E1 | Light band alternate, form panels on paper |
| `text` | #1A1F2B | Body text on paper (light band only) |
| `muted` | #566070 | Secondary text on paper and paper-2 |
| `hairline` | #D9D5CB | Decorative 1px dividers on paper |
| `hairline-strong` | #8E897D | Input borders and functional boundaries (passes on paper 3.14 and on ink ≈5.2) |
| `line-dark` | #2A3850 | Decorative dividers on ink |
| `soft` | #C9CED8 | Body text on ink |
| `muted-dark` | #8D97A8 | Secondary text on ink |
| `gold` | #B8893B | Accent fill, primary button on the navy page, current-page marks, selection |
| `gold-hover` | #C99A4A | Hover for gold button |
| `brass` | #C9973F | Small mono labels and eyebrows on ink (6.9:1); never on paper |
| `gold-d` | #7A5716 | Accent **text** on paper and paper-2 (labels, small links) |
| `error` | #B42318 | Form errors on paper (5.93:1) |
| `success` | #1F6F43 | Confirmations on paper (5.55:1) |
| `error-on-dark` | #F97066 | Form errors and TODO flags on ink (6.5:1) — `error` fails on ink at 2.8:1 |
| `success-on-dark` | #57C98A | Confirmations on ink (8.7:1) — `success` fails on ink at 2.9:1 |

Proportion target for a typical screen: ink (page) 60%, ink-2 (alt bands) 25%, paper (one light band) 10%, gold 5%.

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
| muted-dark on ink-2 | ≈5.4 | Pass (alt band secondary text) |
| brass on ink-2 | ≈6.0 | Pass (alt band labels) |
| line-dark on ink | 1.54 | Decorative only |
| error-on-dark on ink | ≈6.5 | Pass (TODO flags, form errors on the navy page) |
| error-on-dark on ink-2 | ≈5.7 | Pass |
| success-on-dark on ink | ≈8.7 | Pass |

Re-run this check whenever a colour changes (script in `docs/08-quality-checklist.md`).

## 3. Usage rules

The default context is **ink** (the navy page). `.section--light` (one band per page) restores every rule below in its paper form.

### Buttons
- **On ink (default):** primary = gold fill, ink text. Hover: gold-hover. Secondary = 1px paper outline, paper text.
- **Inside the light band:** primary = ink fill, paper text. Hover: ink-3. Secondary = 1px ink outline, ink text.
- Disabled: 40% opacity plus `aria-disabled`; never rely on colour alone.
- Only one filled primary button per band.

### Text
- Headings: paper on ink (default), ink inside the light band.
- Body: soft on ink (default), text on paper in the light band. Secondary: muted-dark on ink, muted on paper.
- Labels (mono eyebrow): brass on ink (default), gold-d inside the light band.
- Links in prose: inherit colour, underlined. Never rely on colour alone.

### Borders and dividers
- Decorative separators: `line-dark` on ink (default), `hairline` on paper. 1px.
- Inputs, checkboxes and other functional boundaries: `hairline-strong` (passes on both contexts). Focus: 2px paper ring on ink, ink ring in the light band.

### Focus
- 2px outline, 3px offset: paper on the navy page (default), ink inside the light band. Never gold. Always visible (`:focus-visible`).

### Gold and brass
- Gold is the working accent on the navy page: the primary button, current-page marks (nav underline, menu link), the reading-progress bar, selection background, index-card hover rule. Aim for ~5% of any screen.
- Brass is gold's small-text tone: mono labels, eyebrows, card indices, list markers (6.9:1 on ink). One metal, two tones — never a third accent.
- Never as a large background field, never as gradient, never for body text on paper (use gold-d there).

### Forbidden
- Purple, pink or neon gradients; any rainbow.
- Pure black (#000) and pure white (#fff) for large surfaces (use ink and paper).
- Coloured card backgrounds (blue, green) to "categorise". Use labels instead.
- Colour as the only carrier of meaning (errors need an icon and text).
- `error`/`success` as text or borders on ink — use `error-on-dark`/`success-on-dark` (the light pair fails at 2.8:1 / 2.9:1).

## 4. Photography treatment

- Grade all photos consistently: slightly warm highlights, deep navy shadows, moderate contrast, no heavy filters.
- Prefer daylight, real places and people in London and Lagos.
- Overlays: ink at 0.35 to 0.6 only where text sits on an image. Check contrast on the actual image.
- Duotone treatments (ink and paper) are allowed for placeholder or decorative images but not for people.

## 5. Dark mode

The site **is** the dark theme: `color-scheme: dark` is set in globals.css (owner decision, 27 Dec 2026), so native form controls and the scrollbar render dark. There is no light theme and no toggle.

Band rhythm on every page: navy page background (`ink`) with alternate bands in `ink-2` (`.section--alt`), and **exactly one light band** per page in paper (`.section--light`) — on the home page that is Editorials §6. The light band restores headings, body text, labels, borders, focus ring and button fills to their paper forms (see §3).

## 6. Data visualisation colours (if charts are added later)

Use ink, gold, muted and one cool grey-blue (#5C7BA0, check contrast), plus direct labels. Do not rely on colour alone; label lines and bars directly.

## 7. Open question

Confirm CDE's current brand colours and logo files (see `docs/09-open-items.md`). If the real brand uses a different primary, swap `ink` and `gold` token values and re-run the contrast table.
