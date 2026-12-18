> **STATUS: SUPERSEDED (18 Dec 2026).** The authoritative standards are `AGENTS.md` (rules) and `docs/08-quality-checklist.md` (acceptance). Do not build from this file.

# 07 — Development standards, responsive rules, performance targets

---

## 1. Code standards

### 1.1 TypeScript
```ts
tsconfig: { strict: true, noUncheckedIndexedAccess: true, exactOptionalPropertyTypes: true,
            noImplicitOverride: true, verbatimModuleSyntax: true }
```
- No `any`. No `as` casts to silence errors — fix the type.
- `astro check` must pass with **zero errors** in CI.
- All props typed. All CMS content validated with Zod at the boundary — **never trust the CMS**.

### 1.2 CSS architecture
```css
@layer reset, tokens, base, components, utilities;
```
- **`tokens.css` is the only file containing literal values.** A hex, px or ms outside it is a CI failure (stylelint `declaration-properties-value-allowed-list` or a custom check).
- Naming: `.component` + `[data-variant]` + `[data-state]`. No BEM.
- Selectors ≤ 3 specificity levels. `!important` only in the reduced-motion block.
- logical properties only: `margin-inline`, `padding-block`, `inset-inline-start`.
- No magic numbers — every value maps to a token.
- Cascade layers, not specificity wars.

### 1.3 Accessibility (WCAG 2.2 AA — floor, not target)
| Rule | Requirement |
|---|---|
| Colour | Every text pair ≥ 4.5:1 (≥3:1 for large text and UI graphics). Verified by `@csstools/contrast` test, not by eye |
| Focus | `:focus-visible` everywhere, `--focus-ring` never removed, visible on both surfaces |
| Targets | ≥ 44 × 44 px, ≥ 8 px between adjacent targets |
| Keyboard | Every action reachable by keyboard; no traps; logical DOM order |
| Semantics | One `<h1>`, no skipped heading levels, real `<button>`/`<a>`, landmarks, one `<main>` |
| Images | Meaningful → `alt`. Decorative → `alt=""`. Never `alt="image"` |
| Forms | Labels bound via `for`/`id`, errors linked with `aria-describedby`, `role="alert"` on failure |
| Motion | `prefers-reduced-motion` honoured everywhere |
| Zoom | Usable at 200% text zoom and 400% reflow (no horizontal scroll at 320 px) |
| Language | `<html lang="en-GB">`; Yoruba phrase in `lang="yo"` |
| Media | Captions/transcripts for any video or audio |

**Automated gate:** `axe-core` in Vitest for every component + Playwright `@axe-core/playwright`
on every route. **Zero serious/critical violations** merges.

### 1.4 HTML
- Semantic first. `<div>` only when nothing semantic applies.
- `width`/`height` on **every** `<img>` — zero exceptions.
- `<picture>` with AVIF/WebP for all photography.
- No inline `style` attributes; no inline `<script>` (CSP).
- Lazy-load below the fold; `fetchpriority="high"` on exactly one element (the LCP image).
- Links are links, buttons are buttons. Never `<div onclick>`.

### 1.5 Component API conventions
```tsx
// variant + size + state as data attributes, not a class per combination
<Button variant="primary" size="lg" loading={isSubmitting}>Book your 300-second call</Button>
```
- Boolean props named as `isLoading`, `isDisabled` — never `loading2`.
- Children-based composition over prop-drilling slots.
- Every component: default export, colocated `*.test.tsx`, colocated stories.
- **JS-off contract:** content components render fully without JavaScript.

### 1.6 Git
- Conventional Commits; `feat/`, `fix/`, `chore/` branches.
- PR template with: what changed, screenshots (desktop + 390 px), a11y notes, perf delta.
- Protected `main`, required CI, CODEOWNERS review.
- No `console.log` in production (ESLint `no-console` = error outside `lib/`).

---

## 2. Responsive rules

### 2.1 Breakpoints (mobile-first, em-based)
```css
--bp-sm: 30em;    /*  480 */   phones landscape
--bp-md: 48em;    /*  768 */   tablets
--bp-lg: 64em;    /* 1024 */   small laptops
--bp-xl: 80em;    /* 1280 */   desktop
--bp-2xl: 96em;   /* 1536 */   large desktop
```
- Base styles target the smallest viewport. Every media query is `min-width`.
- **Container queries for components** (`@container (width > 30rem)`) wherever a component
  can appear in different grid spans — the ledger row, the article card, the quote.
- No `max-width` media queries for layout. Max-width queries only for print.

### 2.2 Layout per tier

| Tier | Grid | Page margin | Section Y | Hero |
|---|---|---|---|---|
| `<480` | 4 col | `1.25rem` | `4.5rem` | stacked, CTA full width |
| `480–767` | 4 col | `1.5rem` | `5rem` | stacked |
| `768–1023` | 8 col | `2rem` | `6rem` | 5/3 split or stacked |
| `1024–1279` | 12 col | `3rem` | `7rem` | 6/6 split |
| `≥1280` | 12 col | `clamp→5rem` | `9rem` | 7/5 split |

- Content max width 1240 px; page max 1440 px; above that, centre with growing margins.
- Gutters: `clamp(1rem, .4rem + 1.6vw, 2rem)`.

### 2.3 Type per tier
- All type is `clamp()` — **no font-size media queries**.
- Verify at 320 / 360 / 390 / 414 / 768 / 1024 / 1280 / 1440 / 1920.
- Display headlines: max 16 characters per line on mobile, 22 on desktop.
- Body measure never exceeds 68 characters at any width.
- `text-wrap: balance` on all headings; `text-wrap: pretty` on body.
- **Uppercase/letter-spaced strings** (`5 MINS CONSULTATION FREE!!`) must be checked at
  320 px — the current site's version overflows. New eyebrows wrap at 2 words max.

### 2.4 Component behaviour per tier

| Component | Mobile | Tablet | Desktop |
|---|---|---|---|
| Header | mark + hamburger → right drawer | mark + inline nav + CTA | full nav + CTA |
| Hero | stacked, CTA `width:100%` | stacked or 5/3 | 7/5 with visual |
| Services ledger | plain links, full-width rows | accordion or links | interactive rows |
| Method stepper | vertical line, stations stacked | vertical | horizontal corridor |
| Pillars | 1 col, horizontal hairlines | 2 col | 3 col, vertical hairlines |
| Editorial | 1 col | 2 col | 2 featured + list |
| Proof block | quote → stats 2×2 | quote + stats row | quote left, stats right |
| Founder | portrait → text | 4/8 | 5/7 |
| CTA band | stacked, full-width button | centred | centred |
| Footer | 1 col accordion | 2 col | 4 col |

### 2.5 Touch
- Thumb zone: primary CTA within the bottom 40 % of the first screen on mobile.
- No hover-only affordances. `:focus-within` mirrors `:hover`.
- Sticky bottom action bar on `/contact/` and service pages (56 px, safe-area inset aware).
- `env(safe-area-inset-bottom)` respected on notched devices.

### 2.6 Orientation, zoom, print
- Usable in landscape at 844 × 390 (the hero must not force vertical scroll).
- 200 % text zoom: no clipping, no overlap, no lost functionality.
- 400 % reflow (≈320 px effective): no horizontal scrollbar.
- `@media print`: hide nav, drawer, consent, CTA; show URLs after links; black on white.

### 2.7 Test matrix
```
Viewports      320 · 360 · 390 · 414 · 768 · 834 · 1024 · 1280 · 1440 · 1920
Browsers       Chrome · Safari (iOS + macOS) · Firefox · Edge
Devices        iPhone 13/14/SE · Pixel 7a · Moto G · iPad Air · MacBook Air · 1440 Windows
Accessibility  VoiceOver/Safari · NVDA/Chrome · keyboard-only · 200% zoom · 400% reflow
Network        Slow 4G (400 ms RTT, 1.6 Mbps) — this is the perf test, not broadband
```

---

## 3. Performance targets

### 3.1 Core Web Vitals (field, 75th percentile)

| Metric | **Target** | Stretch | Hard fail |
|---|---|---|---|
| **LCP** | **≤ 1.8 s** | ≤ 1.5 s | > 2.5 s |
| **INP** | **≤ 200 ms** | ≤ 150 ms | > 500 ms |
| **CLS** | **≤ 0.05** | 0.00 | > 0.10 |
| TTFB (edge) | ≤ 150 ms | ≤ 80 ms | > 600 ms |
| FCP | ≤ 1.2 s | ≤ 0.9 s | > 1.8 s |
| TBT (lab) | ≤ 50 ms | ≤ 30 ms | > 200 ms |

Source: [web.dev Core Web Vitals](https://web.dev/articles/vitals) — LCP 2.5 s,
INP 200 ms, CLS 0.1 are the "good" thresholds; we set tighter targets because static
rendering makes them cheap to hit.

### 3.2 Resource budgets (enforced by Lighthouse CI — breach fails the build)

| Resource | Budget (gzip) |
|---|---|
| HTML (document) | ≤ **60 KB** *(today: 250 KB)* |
| Critical CSS (in `<head>`) | ≤ **14 KB** |
| Total CSS | ≤ **30 KB** |
| Total JS (initial route) | ≤ **60 KB** *(≤ 25 KB without any animation lib)* |
| Fonts (both families, all used weights) | ≤ **100 KB** |
| Hero/LCP image | ≤ **160 KB** AVIF |
| Total initial page weight | ≤ **500 KB** |
| Initial requests | ≤ **30** *(today: 51)* |
| Third-party requests | **0** before consent |
| Long tasks per interaction | 0 > 50 ms |

### 3.3 The rules that buy those numbers

1. **Static HTML.** The document is pre-rendered — no server render cost, no JS required to read the page.
2. **One critical path.** `tokens.css` + `base.css` inline-critical, rest `media="print"` swap.
   Actually: ship one small `head.css` and let the rest load non-blocking — measure, don't guess.
3. **Two fonts, self-hosted, subset, `font-display: swap`, metric-matched fallback** → CLS 0 from fonts.
4. **Images:** AVIF, correct `sizes`, fixed `aspect-ratio`, lazy below the fold,
   **exactly one** `fetchpriority="high"` element.
5. **Zero third-party JS before consent.** Analytics is one deferred `<script defer>` after consent.
6. **Islands only where behaviour exists:** header drawer, ledger interaction, booking form.
   Everything else is HTML.
7. **No layout animations.** transform + opacity only (docs/05 §1).
8. **Edge CDN** with `stale-while-revalidate` caching; immutable on hashed assets.
9. **`Content-Encoding: br`** on all text assets; HTTP/2+ only.
10. **Trim the plugin tax.** Today: emoji script, Smart Slider, CookieAdmin, autopost-ai,
    Contact Form 7 — none of them ship.

### 3.4 Lighthouse budgets (mobile, simulated Moto G + 4G)

```
performance  ≥ 95      (today: unmeasured, est. 40s)
accessibility ≥ 100    (today: 93)
best-practices ≥ 100   (today: 100)
seo          ≥ 100     (today: 83)
```

### 3.5 Monitoring after launch
- **Real-user monitoring:** Plausible / Fathom with Core Web Vitals, or `web-vitals` → `/api/vitals`.
- Field data, not lab data, is the source of truth. Set a weekly CWV report.
- Alert if any page's p75 LCP exceeds 2.5 s for 7 consecutive days.

---

## 4. Testing strategy

| Layer | Tool | Coverage |
|---|---|---|
| Unit | Vitest | schema validation, date/format helpers, contrast calculator |
| Component | Vitest + Testing Library | every pattern, every state, both surfaces |
| Accessibility | axe-core (component) + `@axe-core/playwright` (route) | every component + every route |
| E2E | Playwright | booking flow, nav, drawer focus trap, search-free critical paths |
| Visual regression | Playwright screenshots | hero, ledger (default + hover), footer — desktop + 390 px |
| Performance | Lighthouse CI | budgets on every PR |
| Manual | real devices, weekly | VoiceOver pass, keyboard pass, slow-4G pass |

**Definition of done for any component:** tests green, axe clean, 320 px clean,
both surfaces checked, reduced-motion checked, JS-off checked.

---

## 5. Definition of done for the site

- [ ] All nine budgets green in CI on `main`
- [ ] Lighthouse ≥ 95 / 100 / 100 / 100 (mobile)
- [ ] Field p75 LCP ≤ 1.8 s, INP ≤ 200 ms, CLS ≤ 0.05 in the first week
- [ ] axe: 0 serious/critical on every route
- [ ] Keyboard-only complete pass on every route
- [ ] 400 % reflow at 320 px: no horizontal scroll anywhere
- [ ] Every redirect from the old site returns 301; zero 404s in Search Console
- [ ] Privacy policy, terms and cookie policy live and linked from the footer
- [ ] Zero `#` links, zero placeholder copy, zero stock-face team members
- [ ] Every page has a title ≤ 60 chars and a description ≤ 160 chars
- [ ] Booking form works, announces success, and actually reaches an inbox
