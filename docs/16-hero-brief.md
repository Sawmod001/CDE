# 16. Hero brief (v3, replaces earlier hero notes)

> **v4 revision — 18 Dec 2026 (user direction, supersedes §1–§4 below):**
> The "Two cities, one line" concept is **retired**. No route line, no live clocks, no mono "London and Lagos" label, no diptych, and **no two-city framing anywhere** — CDE must not be tagged as a firm operating between two cities (also recorded in DESIGN.md and docs/09).
>
> The hero that replaced it:
> - **Desktop:** headline + lead + buttons in the left column; **one full-height photo panel** bleeding to the right screen edge (45% column).
> - **Mobile:** copy first, then a full-width **4:5** photo panel underneath.
> - **Slideshow:** **two** images, 1s crossfade, ~6s hold (7s cycle), slow settle from `scale(1.05)`. **No caption, no "Fig. 01 / City" text, no progress lines — just the two photographs interchanging** (further user direction 18 Dec 2026). The only control is a text-free pause button revealed on hover/focus (WCAG 2.2.2).
> - **Reduced motion:** first image only, no controls. **No JS:** first image only, bar hidden.
> - **Images:** graded consistently (lower saturation, navy shadows — `scripts/grade-images.mjs`). Interim = user-supplied photos; preferred subjects (Canary Wharf glass at dusk, Victoria Island with the Eko Bridge, one real meeting frame) to be licensed or shot — logged in docs/09 B.
> - Headline unchanged: **"The route between your ambition and the right capital."** (option 5); lead: "A short conversation about your business and where we can help."
>
> Sections 1–4 remain as history only.

The hero is the first four seconds of the site. The old hero (a slider with a sports metaphor, "Catch. Run. Touch Down.", and a stock image) is retired. This brief gives one recommended concept, two alternatives, copy options, the image direction, Pinterest search terms for the mood board, and the technical rules. Hero images are still to be sourced (see section 6); build the hero with clearly marked placeholder frames until they exist.

## 1. The idea: "Two cities, one line"

CDE connects founders and capital between **London and Lagos**. No competitor site in this space has made that its visual signature. The hero shows it literally:

- A large, light serif headline, left-aligned.
- A fine route line (`assets/decor/route-london-lagos.svg`) running between two small dots labelled **London** and **Lagos**, each with its **live local time** (for example "London 09:14, Lagos 10:14"). It is specific, ownable, quietly useful (it tells a visitor whether it is working hours at the other end), and it works without any photograph.
- Two tall photographs (one per city) as an offset diptych on desktop; one portrait photograph on phones.
- One primary button and one text link.

Why this over a full-bleed photo: a single stock-looking skyline is the most common finance hero on the web. A typographic hero with a diptych and live clocks cannot be mistaken for a template, loads faster, and still looks complete while photography is being sourced.

### Layout (desktop, 12 columns)

| Zone | Columns | Content |
|---|---|---|
| Label | 1 to 6 | Mono label: "London and Lagos" |
| Headline | 1 to 8 | `text-display`, max 3 lines, left aligned |
| Route line and clocks | 1 to 6, under the headline | Route line SVG, dots, two clocks |
| Diptych | 8 to 12 | Two images, 4:5 each, the right one dropped by `xl` so the tops do not align (asymmetry); 1px hairline between; crop-mark corners in `hairline-strong` |
| Lead and actions | 1 to 5, under the route | Lead sentence, primary button, text link |

Hero height: `min-h-hero` (34rem to 62rem, up to `100svh`). The diptych never forces a taller hero than the viewport.

### Layout (phone, 4 columns, 360 to 414 wide)

Label, headline (3 to 4 lines), lead, primary button, then the route line with two clocks, then one portrait image (4:5). The button is visible without scrolling at 360×640. The second city image becomes the first image of the next scene.

## 2. Alternatives (if the director dislikes the recommendation)

| Option | Description | Trade-off |
|---|---|---|
| **B. Full-bleed documentary photograph** | One wide, graded, human-scale photograph (people at work in either city) with the headline over a navy scrim | Strong emotion; depends entirely on photograph quality; hardest to make non-generic; heavier LCP |
| **C. Type only** | Giant headline on paper with a single gold-d rule, route line and clocks; no photographs above the fold | Fastest, most distinctive per byte; needs very good headline and spacing; less human |

## 3. Headline options (placeholders: CDE chooses; no unverified claims)

1. "Capital, strategy and introductions between Africa and Europe."
2. "Where African growth meets European capital."
3. "We help founders in Africa and Europe grow, fund and exit well."
4. "Your business is our business." (retains the existing line; drop the sports subline)
5. "The route between your ambition and the right capital."

Rules: state a point, use plain words, no superlatives, no "world-class", under about 12 words, one idea. Lead sentence (about 15 words): "A short conversation about your business and where we can help." Button: the site-wide primary label (docs/12): "Book a consultation". Text link: "Explore services".

## 4. Hero sequence (see docs/11 section 3)

| Time | Event |
|---|---|
| 0 | Paper background, header, label visible |
| 100ms | Headline words rise, 60ms stagger (CSS only) |
| 600ms | Route line draws left to right over 1200ms (`stroke-dashoffset`), dots scale in at each end |
| 800ms | Clocks fade in |
| 900ms | Lead and button fade up |
| 1000ms | Diptych images reveal by `clip-path: inset(0 0 100% 0)` to `inset(0)`, 1000ms, second image delayed 120ms; inner image scale 1.08 to 1 |
| After | Clocks update once a minute; nothing else moves |

Reduced motion: everything is simply visible, clocks still tick. No JavaScript: headline, lead, button and a static route line are in the HTML.

### Live clocks (client component, tiny)

```tsx
"use client";
import { useEffect, useState } from "react";
const fmt = (tz: string) =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(new Date());
export function CityClocks() {
  const [t, setT] = useState<{ ldn: string; los: string } | null>(null);
  useEffect(() => {
    const tick = () => setT({ ldn: fmt("Europe/London"), los: fmt("Africa/Lagos") });
    tick(); const id = setInterval(tick, 15000); return () => clearInterval(id);
  }, []);
  return (
    <dl className="figures label" aria-label="Local times">
      <div><dt>London</dt><dd>{t?.ldn ?? "--:--"}</dd></div>
      <div><dt>Lagos</dt><dd>{t?.los ?? "--:--"}</dd></div>
    </dl>
  );
}
```
Server renders `--:--` (no layout shift, no hydration mismatch); the client fills it in. Time zones come from the browser's built-in data, so London's daylight-saving change is handled automatically.

## 5. Image direction

**Feeling:** documentary, natural light, human scale, calm competence. Not corporate stock, not drone skylines, not handshakes, not glowing globes, not people pointing at screens.

| Frame | Subject ideas | Notes |
|---|---|---|
| Image 01: London | Early-morning light on the City or Canary Wharf glass from street level; a quiet meeting-room table with documents and a window; a founder walking through a financial district | Cool, navy-leaning shadows |
| Image 02: Lagos | Lagos lagoon bridges or Victoria Island or Lekki at golden hour; a working market, workshop or port scene with people at work; a founder in a bright office | Warm highlights; real Lagos, not a generic African-skyline stock image |
| Extras for later scenes | Hands, documents and pens on a table, a workshop with textiles (the existing testimonial refers to textile market entry; confirm), a team in conversation | Only with permission from the people shown |

**Grade (all images):** warm highlights, navy shadows, moderate contrast, light 2 to 3% grain, no heavy filters. Consistent across every photo.

**Technical specs**
- Desktop diptych: each image 1600×2000 (4:5). Phone: separate 1080×1350 crop (4:5) with the subject inside the central 60%.
- Deliver AVIF and WebP via `next/image`, hero image under 200 KB at displayed size, dominant-colour blur placeholder, explicit `sizes`, `priority` on the first image only.
- Alt text describes the scene in a sentence. Decorative duplicates use `alt=""`.
- Avoid text inside images. Keep the lower 25% of each frame visually quiet.

**Count for the hero:** 2 images × (1 desktop + 1 phone crop) = 4 files. A third pair is optional for scene 6 (insights).

## 6. Pinterest: how to use it, honestly

Pinterest is excellent for **mood boards and layout references**. It is **not** a source of images we can publish: pinned images belong to their creators, and Pinterest's terms do not grant us rights to reuse them. Use it to decide the look, then obtain images properly:

1. **Commission a half-day shoot in each city** (best option: the images become ownable, which is what makes a site look unlike a template).
2. **Licensed stock** from paid libraries for any gaps (check the licence covers website use and the people's likeness).
3. **Free libraries** (Unsplash, Pexels): check each licence, avoid images with identifiable people unless a release is stated, and remember anything free is also on thousands of other sites.
4. Do not copy photographs of public figures into the site.

### Search terms for the mood board (paste into Pinterest search)

**Overall look and feel**
- `editorial website design serif typography`
- `luxury finance website design navy gold`
- `private equity website design minimal`
- `advisory firm website design editorial`
- `investment firm brand identity navy and cream`
- `swiss editorial layout asymmetric grid`
- `website hero typography large serif`
- `institutional brand design paper texture`

**Hero and layout references**
- `website hero split images offset diptych`
- `editorial photo diptych layout`
- `hero section typography only luxury`
- `website hero live clock two cities`
- `route line map minimal graphic london lagos`
- `crop marks editorial design`
- `fine line meridian graphic design`

**London photography direction**
- `london financial district morning light photography`
- `canary wharf street level architecture photography moody`
- `london documentary business photography natural light`
- `london city of london glass reflections blue hour`
- `quiet boardroom table documents window light photography`

**Lagos photography direction**
- `lagos island skyline golden hour photography`
- `lekki ikoyi link bridge photography`
- `victoria island lagos architecture photography`
- `lagos market documentary photography`
- `nigerian founder workspace photography natural light`
- `lagos business district people photography`
- `nigerian textile market photography`
- `lagos port logistics photography`

**Grade and texture**
- `film grain photography warm highlights navy shadows`
- `muted editorial photo grading cream and navy`
- `paper grain texture background website`

**Typography and numerals**
- `editorial serif specimen light weight display`
- `large numerals index design editorial`
- `annual report typography design`

**What to save to the board:** save 20 to 30 pins, then sort into four groups (feeling, layout, London, Lagos). Remove anything that looks like generic stock. Share the board with the director and pick the 6 that feel most "us"; those six become the photographer's or art director's brief.

## 7. Technical rules for the hero

- Server-rendered, no layout shift: reserve the diptych's aspect ratios.
- The LCP element is the headline (text), not an image. Images load after.
- Phone and desktop crops are separate files selected with `<picture>` or `next/image` art direction.
- Hero never auto-plays video. No parallax on phones.
- Placeholders until photographs exist: two paper-2 frames with a hairline border, crop marks, and the label "Image 01, London" and "Image 02, Lagos" (visible only in development).

## 8. Open items for the hero

- [x] Director picks headline (or supplies one) — **"The route between your ambition and the right capital."** (option 5), chosen 18 Dec 2026
- [x] Director picks concept A, B or C — **A**, 18 Dec 2026
- [ ] Who sources the photographs (commissioned shoot, licensed stock, or both) and by when — user-supplied golden-hour photos used in the meantime (4:5 cover crop); 1600×2000 originals or a shoot still wanted
- [ ] Permission and releases for anyone identifiable in photographs
- [ ] Confirm the two cities as the story (London and Lagos), or add others
