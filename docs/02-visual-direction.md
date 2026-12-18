> **STATUS: SUPERSEDED (18 Dec 2026).** This file belongs to an earlier, abandoned design system (copper accent, Instrument Serif + Inter — Inter is banned by AGENTS.md rule 7). The authoritative system is `DESIGN.md` + `docs/02-colour.md` (ink / paper / gold, Newsreader + IBM Plex). Do not build from this file.

# 02 — Visual direction

**Direction name:** `ink-and-momentum`
**One line:** *Restraint everywhere. One thing moves.*

---

## 1. The idea

The CDE mark is a **horse inside a ring** — contained power. That is the whole design system
in one image.

Everything on the page is **contained**: a strict grid, hairline rules, calm neutrals,
editorial serif headlines, wide margins, almost no shadow. Then **one thing moves** —
the copper accent, and the corridor line that travels from London to Lagos to New York to Dubai.

The result should read like a **private bank's annual report crossed with a broadsheet**:
permanent, expensive, unhurried — but clearly alive.

### What it replaces
| Old | New |
|---|---|
| Teal→cyan gradient hero | Flat ink field with a drawn corridor line |
| Six identical cards | A numbered ledger list, one row inverting at a time |
| Pink pill CTA floating on gradient | Copper block CTA, the only saturated element on the page |
| Serif+sans+caps slogan | Two typefaces, one voice |
| Stock-photo team | Real people, or none |

### Alternates (if the client pushes back)
- **`ledger-green`** — same system, accent swapped to a deep British racing green `#0B5D3B` on bone. More conservative, still distinct.
- **`parchment`** — bone-dominant, ink used only for type and the CTA. Airier, more "consultancy report", less drama.

Both reuse 100% of the tokens below; only `--accent-*` changes.

---

## 2. Identity system

### 2.1 The mark — current state
`CDE-logo.png` (35 KB PNG, transparent) is **a bare horse-in-ring glyph in flat light grey**.
There is no wordmark, no lockup, no dark variant, no favicon set, no clear-space rule.

### 2.2 Required identity deliverables

| Asset | Spec |
|---|---|
| `mark-primary.svg` | Redrawn as clean vector paths, single colour, `currentColor`-driven via CSS |
| `mark-mono` | Same path, `#07100E` on transparent |
| `lockup-horizontal.svg` | Mark + `CDE` wordmark, optically aligned to cap-height of the mark's ring |
| `lockup-stacked.svg` | Mark above wordmark, for hero + footer |
| `monogram.svg` | `CDE` set in the display serif, for avatars/OG fallback |
| `favicon` | `favicon.svg` (maskable) + 32/180/512 PNG + `apple-touch-icon` |
| `og-image` | 1200×630, ink field, lockup, one line of page-specific copy — generated at build |
| Clear space | ≥ ½ the ring diameter on all sides |
| Minimum size | Mark 20 px; horizontal lockup 96 px wide |

### 2.3 The wordmark
- **Write it `CDE`** in body/UI text. `C.D-E` is only acceptable as a legal/formal signature.
- Tracking `+0.06em`, weight 600 in the sans for UI; the display serif for the footer masthead.
- The Yoruba line `Ojúse láti dáàbò bò` becomes a **small caps-set descriptor under the wordmark in the footer only** — heritage, present, not in `<title>`.

### 2.4 The animated mark (signature)
On first load and on route change, the ring draws itself (`stroke-dashoffset`, 700 ms,
`--ease-out`) and the horse fades in behind it (200 ms delay). Never loops. Never on
subsequent navigations in the same session.

---

## 3. Colour

### 3.1 Why these colours
- **Ink** — near-black with a green-teal cast. Keeps a whisper of the existing teal heritage
  without the gradient cheapness. Reads as authority.
- **Bone** — warm paper, not white. Signals editorial, print, permanence.
- **Copper** — trade, value, warm earth, the colour of the corridor between continents.
  It is the *only* saturated colour on the site, so wherever it appears the eye goes.

### 3.2 Neutral ramp — ink (green-cast)

```css
--ink-950: #050B0A;  --ink-900: #07100E;  --ink-800: #0E1A18;
--ink-700: #162624;  --ink-600: #223532;  --ink-500: #3A4E4B;
--ink-400: #5C706D;  --ink-300: #8A9A97;  --ink-200: #B4C0BE;
--ink-100: #D7DEDC;
```

### 3.3 Neutral ramp — bone (warm paper)

```css
--bone-50:  #FAF8F3;  --bone-100: #F2EFE7;  --bone-200: #E8E3D8;
--bone-300: #D9D2C4;  --bone-400: #BDB4A3;  --bone-500: #9A9082;
```

### 3.4 Accent + functional

```css
--accent-300: #F2B583;   /* on-ink subtle highlight */
--accent-500: #E08A4B;   /* THE colour. CTA fill. */
--accent-600: #C4713A;   /* hover / active */

--success-500: #0E9F6E;  --success-700: #076B48;
--warning-500: #B45309;
--danger-500:  #B3261E;  --danger-700: #7A1A15;
--info-500:    #1B6CA8;
```

### 3.5 Semantic aliases

```css
--surface-page:      var(--bone-100);
--surface-raised:    var(--bone-50);
--surface-sunken:    var(--bone-200);
--surface-inverse:   var(--ink-900);
--surface-inverse-2: var(--ink-800);

--text-primary:   var(--ink-900);
--text-secondary: var(--ink-500);
--text-muted:     var(--ink-400);   /* ≥16 px only */
--text-inverse:   var(--bone-100);
--text-inverse-2: var(--bone-400);

--border:      color-mix(in oklab, var(--ink-900) 12%, transparent);
--border-strong: color-mix(in oklab, var(--ink-900) 24%, transparent);
--border-inverse: color-mix(in oklab, var(--bone-100) 16%, transparent);

--focus-ring:  0 0 0 2px var(--surface-page), 0 0 0 4px var(--accent-500);
```

### 3.6 Verified contrast ratios (WCAG 2.2)

| Pair | Ratio | Use |
|---|---|---|
| `ink-900` on `bone-100` | **16.8 : 1** | body + headlines on paper ✓ AAA |
| `bone-100` on `ink-900` | **16.8 : 1** | body + headlines on ink ✓ AAA |
| `ink-500` on `bone-100` | **7.7 : 1** | secondary text on paper ✓ AAA |
| `bone-400` on `ink-900` | **9.4 : 1** | secondary text on ink ✓ AAA |
| `accent-500` on `ink-900` | **7.3 : 1** | accent text/marks on ink ✓ AAA |
| `ink-900` on `accent-500` | **7.3 : 1** | **CTA label on copper** ✓ AAA |
| `ink-400` on `bone-100` | **4.6 : 1** | muted/meta text — **only ≥16 px** ✓ AA |

**Rule:** the CTA is always `--accent-500` fill with `--ink-900` label — on paper *and* on ink.
Because copper is the only chromatic element on the entire site, it is automatically the
highest-salience object on any screen, at a ratio that clears AA comfortably.

**Never:** copper as a background for paragraphs; teal gradients; pink CTAs;
`ink-400` for anything below 16 px; accent-on-accent.

### 3.7 Chapter system
The page alternates full-bleed **chapters**:

```
INK   →  hero, method/process, final CTA, footer
BONE  →  proof, services, why-CDE, editorial, team
```
Chapter boundaries are hard edges — no gradient bleed. Section gap inside a chapter is
`--section-y`; chapter change adds a hairline `--border-inverse` / `--border`.

---

## 4. Typography

### 4.1 Families — two only

| Role | Font | Source | Weights |
|---|---|---|---|
| **Display / headlines** | **Instrument Serif** | Google Fonts, OFL | 400 + 400 italic |
| **Body / UI** | **Inter** (variable) | Google Fonts, OFL | 400–600 |
| **Labels / data / indices** | *Inter with `font-variant-numeric: tabular-nums` + uppercase + tracking* | — | 500 |

> **No third family.** Mono is tempting for eyebrows; Inter with `tabular-nums` and
> `+0.14em` tracking does the job and keeps the font payload to two files.

*Alternate display:* **Fraunces** (`opsz` 72–144, `SOFT` 0, `WONK` 0) if the client wants
more weight and less contrast than Instrument Serif. Swap only `--font-display`.

**Personality rule:** the display serif carries all the personality. The body must be
invisible — if a reader notices the body font, it is wrong.

### 4.2 Font loading

```html
<link rel="preload" as="style" href="/fonts/two-family.css">
<link rel="stylesheet" href="/fonts/two-family.css" media="print" onload="this.media='all'">
```
```css
/* self-hosted, woff2, latin subset only */
@font-face{
  font-family:"Instrument Serif"; src:url(/fonts/instrument-serif-400.woff2) format("woff2");
  font-weight:400; font-style:normal; font-display:swap;
  unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201A,U+201C-201E,U+2026,U+20AC,U+2122;
}
```
- **Self-host.** No `fonts.googleapis.com` in the critical path (removes a third-party DNS + TLS handshake).
- Metric-compatible fallback via `size-adjust` / `ascent-override` on a local `@font-face`
  so CLS from font swap is **0.00**.
- Total font bytes budget: **≤ 100 KB** for both families, all weights used.
- Hero H1: `font-display: optional` on the display face is *not* used — we want it; instead
  preload it and accept a 30 ms swap with a metric-matched fallback.

### 4.3 Fluid type scale

```css
--step--2: clamp(0.75rem,  0.72rem + 0.15vw, 0.8125rem);  /* 12 → 13 */
--step--1: clamp(0.875rem, 0.84rem + 0.17vw, 0.9375rem);  /* 14 → 15 */
--step-0:  clamp(1rem,     0.96rem + 0.20vw, 1.0625rem);  /* 16 → 17 */
--step-1:  clamp(1.125rem, 1.05rem + 0.37vw, 1.3125rem);  /* 18 → 21 */
--step-2:  clamp(1.375rem, 1.20rem + 0.85vw, 1.75rem);    /* 22 → 28 */
--step-3:  clamp(1.75rem,  1.35rem + 1.90vw, 2.625rem);   /* 28 → 42 */
--step-4:  clamp(2.25rem,  1.50rem + 3.60vw, 4.00rem);    /* 36 → 64 */
--step-5:  clamp(2.75rem,  1.35rem + 6.60vw, 6.00rem);    /* 44 → 96 */
--step-6:  clamp(3.25rem,  0.90rem + 10.5vw, 9.00rem);    /* 52 → 144 — impact only */
```

**Roles**
| Role | Step | Tracking | Leading | Measure |
|---|---|---|---|---|
| Impact / chapter number | `--step-6` | `-0.03em` | 0.88 | 12 ch |
| H1 hero | `--step-5` | `-0.025em` | 0.94 | 16 ch |
| H2 section | `--step-4` | `-0.02em` | 1.02 | 22 ch |
| H3 card / article | `--step-2` | `-0.01em` | 1.20 | 34 ch |
| Lead / standfirst | `--step-1` | `-0.005em` | 1.55 | 46 ch |
| Body | `--step-0` | `0` | 1.65 | **68 ch** |
| Caption / meta | `--step--1` | `0.01em` | 1.45 | 72 ch |
| Eyebrow (uppercase) | `--step--1` | `+0.14em` | 1.2 | — |

- Headlines use `text-wrap: balance`; body uses `text-wrap: pretty`.
- Body never exceeds **68 characters**. Display never exceeds **22 characters per line**.
- Numbers in stats, dates, prices: `font-variant-numeric: tabular-nums`.

### 4.4 Italic as a voice
Instrument Serif italic is used **once per section at most** — for a single word or short
phrase that carries the argument. Example: *"We build the structure founders scale **on**."*
Never for full sentences, never for UI.

---

## 5. Layout

### 5.1 Grid

```css
--page-max:      1440px;
--content-max:   1240px;
--measure:       68ch;
--page-margin:   clamp(1.25rem, 0.4rem + 3.6vw, 5rem);
--gutter:        clamp(1rem,   0.4rem + 1.6vw, 2rem);
--section-y:     clamp(4.5rem, 2.5rem + 7vw, 9rem);
--section-y-sm:  clamp(3rem,   2rem + 4vw, 5.5rem);
```

| Tier | Columns | Use |
|---|---|---|
| `≥1280px` | **12** | full editorial layouts, asymmetric splits (7/5, 8/4) |
| `1024–1279` | **12** | tighter gutters, display steps down one |
| `768–1023` | **8** | 2-up cards, hero stacks to 5/3 |
| `<768` | **4** | single column, all splits stack |

Grid is implemented once as a utility (`.grid`, `.col-*`) and reused; components never
re-invent columns.

### 5.2 Vertical rhythm
- Inside a section: `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64` px steps only.
- Between sections: `--section-y`. **Never** a custom value.
- Chapter change: `--section-y` + hairline.
- **Whitespace rule of thumb:** when a section feels wrong, add space — do not add stuff.

### 5.3 Density tiers
| Tier | Where |
|---|---|
| **Airy** (`--section-y`) | Hero, chapter openers, final CTA |
| **Normal** (`--section-y` minus 20%) | Services, editorial, team |
| **Tight** (`--section-y-sm`) | Footer, legal, metadata rows, tables |

### 5.4 Shape, line, depth
```css
--radius-xs: 2px;    /* inputs, chips */
--radius-sm: 6px;    /* buttons, cards */
--radius-md: 12px;   /* media frames */
--radius-full: 999px;/* avatar, pill */

--shadow-1: 0 1px 2px rgb(7 16 14 / .06);
--shadow-2: 0 8px 24px -12px rgb(7 16 14 / .18);
--shadow-3: 0 24px 64px -32px rgb(7 16 14 / .30);
```
- **Default is flat.** Shadow only for things that genuinely float (menu, dialog, sticky bar).
- **Hairlines are the signature.** `1px solid var(--border)` everywhere a lesser design
  would use a shadow or a card border.
- Corners are near-square (`--radius-sm`). Rounded blobs would break the institutional read.

### 5.5 The corridor line — signature layout device
A `1px` horizontal rule carrying a `6px` node that travels along it.

- **Hero:** full-bleed, node travels `London → Lagos → New York → Dubai` as an SVG
  `stroke-dashoffset` draw, city labels in mono set at the node's stations.
- **Section dividers:** static hairline with a copper node parked at 1/3 width.
- **Method/process:** the line *is* the stepper — four stations, active one filled copper.
- **Reading progress:** top of viewport, `scaleX` bound to scroll (desktop only).

It is the one recurring ornament. Nothing else decorative is allowed on the site.

---

## 6. Photography & imagery

### Rules
1. **Real people only** for team. If a photo does not exist, use the monogram on an ink tile — never a stock stranger.
2. **Environment over faces** for section imagery: workspaces, cities on the corridor (London, Lagos, NY, Dubai), documents, hands, boards.
3. **Treatment:** every photo passes through one of two filters so the set reads as one shoot:
   - *Paper:* `saturate(0.82) contrast(1.06)` on bone chapters
   - *Ink:* `saturate(0.65) brightness(0.78)` on ink chapters
4. **No gradient overlays on photos.** Use a flat `ink-900 / 40%` scrim only when text sits on top.
5. **Aspect ratios are fixed** per component: hero `16/9` (or `4/5` mobile), editorial `3/2`, portrait `4/5`, logo strip `1/1`.
6. **Every `<img>` has intrinsic `width`/`height`.** Zero exceptions → CLS 0.
7. Editorial thumbnails: keep the existing AI-generated illustrations only if they are on-brand;
   otherwise regenerate as a single consistent illustration style (2-colour, ink + copper).

### Image pipeline
```
source (≥2× display size)
  → sharp → AVIF q=58 / WebP q=72 fallback
  → srcset at 320 / 480 / 768 / 1024 / 1440 / 1920
  → sizes attribute matching the component's grid span
  → preload ONLY the hero LCP image
```
- Hero LCP: **≤ 160 KB AVIF**, `fetchpriority="high"`, `decoding="async"`, `loading="eager"`.
- Everything else: `loading="lazy"`, `decoding="async"`.
- Aspect-ratio box reserved in CSS before the image loads.

### Logos (clients / partners)
Rebuild the strip. Real partner/client logos, `currentColor` SVG or monochrome PNG,
optically balanced to a common cap-height, on a `bone-200` field or inverted on ink.
Marquee only if there are ≥ 8; otherwise a static grid. **Never the theme's `logo-1…5.png`.**

---

## 7. Accessibility as part of the visual direction

- Focus ring is **always visible**: `--focus-ring` above. Never `outline: none`.
- Interactive targets ≥ **44 × 44 px**; adjacent targets ≥ 8 px apart.
- `prefers-contrast: more` bumps `--border` to `--border-strong` and `--text-secondary` to `--text-primary`.
- `prefers-reduced-motion: reduce` → all transforms/animations off, opacity fades ≤ 120 ms.
- Colour is never the only signal (errors get an icon + text).
- Landmarks: one `<header>`, one `<main>`, one `<footer>`, labelled `<nav>`s.
- Skip link first in DOM, visible on focus.

---

## 8. Definition of done for the visual layer

- [ ] Two font families, self-hosted, ≤ 100 KB, metric-matched fallback, CLS 0
- [ ] Every colour pair used in production verified ≥ 4.5:1 (≥3:1 for large/graphical)
- [ ] Copper appears on average ≤ 2 times per viewport — scarcity is what makes it work
- [ ] Zero hard-coded hex values outside `tokens.css`
- [ ] Zero `box-shadow` on elements that are not floating
- [ ] Hairline + chapter system applied on every page, not just home
- [ ] Squint test: at 20% opacity blur, the hero still has one obvious focal point
