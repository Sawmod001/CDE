# 11. Premium craft: scroll choreography, texture, progress, details

`docs/05-motion.md` says which tools to use. This file says what to **do** with them: how the site is paced, how text arrives, what the page feels like under the finger, and the small details that separate a premium site from a good template.

Sources are marked **[verified]** (opened and read during research) or **[judgement]** (our design judgement; test it, do not treat it as a standard).

## 1. What "premium" is made of

Premium is not one effect. It is consistency plus restraint plus a few moments of real craft:

1. **One motion language.** Two easings, one duration scale, one stagger rule, used everywhere. Inconsistency reads as cheap faster than anything else. [judgement]
2. **Weight.** Things arrive with an ease-out that decelerates; they never bounce, spring or overshoot on a financial-services site. [judgement; web.dev recommends ease-out as the default for UI and 200 to 500ms for ease-outs, verified]
3. **Hierarchy of arrival.** Elements enter in reading order: image or backdrop, headline, lead, action. Never everything at once, never more than 6 staggered items. [judgement]
4. **Respect for the reader.** Nothing the visitor needs to read is hidden for more than about one second. Text reveal guides recommend finishing within roughly 1 second. [verified: aicssanimations guide]
5. **Material.** Paper has grain, ink has depth, hairlines sit on the pixel grid. Section edges are crisp. [judgement]
6. **Specificity.** Real copy, real numbers, real places. A premium site sounds like one firm, not any firm. [judgement]

## 2. Timing system (the only numbers to use)

| Purpose | Duration | Easing | Notes |
|---|---|---|---|
| Hover, press, focus | 150ms | `ease-out-quint` | Never slower |
| Small UI change (tooltip, tab underline) | 250ms | `ease-out-quint` | |
| Menu, drawer, accordion | 400ms | `ease-out-quint` or `ease-in-out-quart` (panels crossing the screen) | web.dev: ease-outs about 200 to 500ms [verified] |
| Reveal on scroll (blocks, images) | 700ms | `ease-out-expo` | Once only |
| Hero headline arrival | 900 to 1000ms total | `ease-out-expo` | Whole sequence finished within about 1.2s |
| Count-up numbers | 1200ms | `ease-out-quint` | Once only |
| Exit / dismiss | 60% of the enter time | `ease-in` family | Exits are quicker than entrances |

Stagger rules (from the text-reveal guide, verified; treat as starting values):

| Unit | Stagger |
|---|---|
| Characters | 30 to 60ms (only for very short headlines; avoid, see section 4) |
| Words | 40 to 80ms |
| Lines | 80 to 120ms |
| Blocks (cards, rows) | 60 to 90ms, maximum 6 items, the rest appear with the sixth |

Scroll trigger point for reveals: when the element's top reaches **85% of the viewport height**. Play once. Do not re-trigger on scroll up. [judgement]

## 3. Hero arrival sequence (LCP-safe)

Goal: a confident, short arrival that never delays the largest paint.

| Time | What happens |
|---|---|
| 0ms | Page background and header present. Headline text is already in the HTML and visible (or visible within 100ms by CSS only) |
| 100ms | Headline words rise from a mask (`translateY(100%)` to 0), 60ms word stagger, 900ms, `ease-out-expo` |
| 500ms | Lead sentence fades up 16px, 700ms |
| 700ms | Primary button fades up, 600ms |
| 900ms | Header hairline draws left to right (scaleX), optional |
| 1200ms | Sequence complete; hero image (if any) finished its clip-path reveal |

Implementation rules:
- **Do the hero sequence in CSS only** (keyframes plus `animation-delay` per word, words split on the server with `<span>` wrappers). It then does not wait for JavaScript or hydration, so Largest Contentful Paint is not gated on a library. Use JS line splitting (GSAP SplitText) only below the fold.
- Never start a hero headline at `opacity: 0` behind a JS-added class. If scripting fails the page must still read.
- Give the split words `aria-hidden` and put the full sentence in an `aria-label` on the heading, or render a visually hidden copy. GSAP SplitText does this with `aria: "auto"`. [verified]
- Re-split below-fold text after fonts load (`document.fonts.ready`), because line breaks depend on the final font and width. [verified]
- Under `prefers-reduced-motion`: no movement; headline simply visible, optional 150ms fade. [verified guidance]

## 4. Text reveals: what to use where

| Pattern | Use for | Avoid for |
|---|---|---|
| **Line mask reveal** (each line slides up from a clipped box) | h1, h2, large pull statements | Body copy |
| **Word stagger** | Hero (CSS), short statements up to about 12 words | Anything longer |
| **Scroll-linked word fill** (words go from 20% to 100% opacity as the paragraph scrolls through the viewport) | One large positioning statement on the home page; maybe one per major page | More than once per page; body text; below 4.5:1 contrast at the dimmed state (dimmed words are decorative preview only; real text colour must still meet contrast when finished, and the full text is in the DOM) |
| **Character-by-character** | Nothing (slow to read, breaks kerning and ligatures) [verified caveats] | Everything |
| **Fade-up block** | Paragraphs, cards, rows | Headlines (use line mask) |

Do not blur text as part of a reveal except on a short headline: blur on many elements is expensive and cheapens the effect. [verified caveat]

## 5. Scroll scenes (home page)

A scene is one screen-height idea. Each has one moving element at most.

| # | Scene | Motion |
|---|---|---|
| 1 | Hero | Arrival sequence (section 3) |
| 2 | Positioning statement (large serif, 2 to 3 lines) | Scroll-linked word fill; range `start 80%` to `end 40%` of the section |
| 3 | Service index (6 rows) | Rows fade-up with 70ms stagger on entry; hover per docs/04; no pinning |
| 4 | Proof band (ink) | Figures count up once; hairlines draw (scaleX) above each figure |
| 5 | London and Lagos | Thin route line between two dots draws with scroll (stroke-dashoffset, scroll-linked); the two city names fade in at the ends |
| 6 | Insights | Featured image mask reveal; two smaller items fade-up |
| 7 | Closing call to action (ink) | Headline line reveal; button fades up; nothing else moves |

Rules:
- No pinned sections that hold the screen for more than one viewport of scroll, no horizontal-scroll takeovers.
- On phones, reduce to fade-up only (no scroll-linked drawing), unless tested at 60fps on a mid-range Android.
- Each page has **one** signature scene. Service pages: the process steps. Insights article: reading progress. Contact: the booking panel.

## 6. Smooth scrolling (optional layer)

Lenis facts [verified from its README]: defaults `lerp 0.1`, `duration 1.2` (ignored if lerp is set), `syncTouch false`, `anchors false`; `respectReducedMotion` defaults to true and disables smoothing under reduced motion; it runs on native scroll so sticky, anchors and assistive tech keep working; known limits: 60fps cap on Safari, no smoothing over iframes (this matters for the booking embed), nested scroll containers need `data-lenis-prevent`; GSAP integration needs `lenis.on('scroll', ScrollTrigger.update)` and the GSAP ticker.

Recommendation:
- Ship **without** smooth scroll first. Native scrolling is faster and more accessible; many sites feel premium without it.
- If added: desktop pointer devices only, `lerp` between 0.08 and 0.1, never on touch devices (leave `syncTouch` false), off on the booking page, and always keep reduced-motion handling on. [judgement]
- Test: the cookie notice, mobile menu scroll lock and anchor offsets (`scroll-padding-top`) must still work.

## 7. Progress and wayfinding

| Element | Spec |
|---|---|
| **Reading progress bar** (articles and long service pages) | 2px bar at the top edge, ink on paper (paper on ink), `transform: scaleX` from 0 to 1, `transform-origin: 0 50%`. Use CSS `animation-timeline: scroll()` inside `@supports (animation-timeline: scroll())`; fallback JS sets `scaleX(scrollY / (scrollHeight - innerHeight))`. Wrap in `prefers-reduced-motion: no-preference`. Decorative, so no ARIA needed. Do not use the `scroll-timeline-polyfill` package (reported incomplete). [verified: Chrome guide] |
| **Section index** (long pages) | Sticky list at the left of long service pages on desktop (cols 1-2): section numbers in mono; current section marked with a 1px bar. Hidden under 1024px |
| **Header section label** | Optional: header shows the current section's name in mono label size as the visitor scrolls |
| **Back to top** | Text link in the footer; floating button not needed |
| **Next / previous** on articles | End of article: next piece as a large link row |

Motion library alternative: `useScroll` returns `scrollYProgress` (0 to 1), `useTransform` maps it, `scaleX` bound to progress gives the same bar; Motion uses native `ScrollTimeline` where available. [verified: Motion docs]

## 8. Texture and material

A restrained grain makes flat digital colour feel like paper and print. It must be invisible on a glance and felt only in comparison.

Asset: `assets/grain-192.png` and `assets/grain-192.webp` (192×192 greyscale noise, tileable by design, 35 KB and 18 KB). Regenerate with `scripts/make-grain.py`.

```css
/* globals.css: add once */
.grain { position: relative; isolation: isolate; }
.grain::before {
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background-image: url("/textures/grain-192.webp");
  background-size: 192px 192px;
  opacity: 0.05;                 /* paper: 0.04 to 0.06 */
  mix-blend-mode: multiply;
}
.section--ink.grain::before { opacity: 0.07; mix-blend-mode: screen; }  /* ink: 0.05 to 0.09; at 0.07 the texture is clearly visible in the style tile, start at 0.05 */
```

Rules:
- Use a **pre-made static image**, not a live SVG `feTurbulence` filter, on large surfaces. Filters on big live elements cost render time; the one source we verified says to keep `numOctaves` at 3 or 4 at most for that reason, and that a filter applied to an element also grains its text. [verified: Frontend Masters / master.dev article]
- Apply grain to backgrounds (`::before` behind content), never over text or photos.
- Re-check contrast with grain on (it lowers contrast slightly): ink-on-paper has large headroom (16:1), but muted-on-paper-2 (5.2:1) is closer to the edge. Keep opacity at or below 0.06 on paper-2.
- Do not animate grain (no flicker). Static only.
- Photography: apply the same grade to every photo (warm highlights, navy shadows). A light grain at 2 to 3% on photos only if it helps unify mixed sources.
- Other material cues: 1px hairlines in `hairline`, crisp corners (2px max), dividers aligned to the pixel grid (use whole pixels or `0.5px` hairlines on high-DPI where tested), no shadows.

## 9. Interaction details that feel expensive

| Detail | Spec |
|---|---|
| Button hover | Background colour change 150ms; label does not move; arrow glyph travels 4px |
| Row hover (index) | Background fade to paper-2 over 250ms; arrow travels 6px; title underline draws from the left (scaleX) |
| Link underline | 1px, offset 0.2em; on hover thickness to 2px, 150ms |
| Image hover | Inner image scales 1.03 over 400ms inside a clipped frame; never on touch |
| Focus ring | Visible, 2px ink (paper on dark); animate nothing |
| Cursor | Default system cursor. No custom cursor or blob. Optional later: a small preview image following the pointer over insight rows (desktop only) |
| Press feedback on touch | `:active` scales 0.98; set `-webkit-tap-highlight-color: transparent` only because a custom `:active` exists |
| Page transitions | Cross-fade 250ms; no slides |
| Loading | Skeletons in paper-2; no spinners over content |
| Form submit | Button text changes to "Sending…" with fixed width; success panel replaces form with a gentle fade-up |
| Menu open | Panel `clip-path` reveal 400ms; links stagger 60ms; focus moves to the first link |

## 10. Typographic details that read as "designed"

- Hanging punctuation on pull quotes: pull the opening quote mark into the margin using a negative `text-indent` of about `-0.4em` (the CSS `hanging-punctuation` property is not reliably supported). [judgement]
- Tabular lining numerals in every figure; oversized index numerals (01 to 06) in mono for services.
- Drop of tracking on large display type (-0.02em), slight positive tracking on mono labels (+0.14em). Already in tokens.
- `text-wrap: balance` on headings, `pretty` on paragraphs. In place.
- Trim the extra space above and below large text boxes so spacing is optically even. The CSS `text-box-trim` and `text-box-edge` properties exist in recent browsers but check current support before relying on them. [unverified]
- Use real small-caps or oldstyle figures only if the chosen font ships them and they have been tested.
- Footnotes and sidenotes in articles (desktop margin notes in `text-small`, muted) give an editorial, researched feel. [judgement]
- Data in articles: designed tables (hairlines, right-aligned tabular numerals) and one chart style, never default chart-library styling.

## 11. Avoiding the generic "AI-built" look: a practical checklist

Common tells, and the CDE-specific counter:

| Tell | Counter |
|---|---|
| Centred hero with a gradient blob | Left-aligned headline, real photograph or a two-city line map |
| Three identical feature cards with icons | Numbered index rows with hairlines |
| "Empowering your future" style headlines | Specific outcome statements using real numbers from CDE's editorial data |
| Inter plus purple | Distinct display serif, one gold accent used with discipline |
| Uniform 24px gaps everywhere | Fluid spacing scale with deliberate variation between groups |
| Floating shapes, glass cards, glow | Paper, ink, hairlines, grain |
| Stock photos of handshakes | Graded London and Lagos photography; documents, hands, desks only when real |
| Every section animated | One signature scene per page |
| Lorem ipsum, fake logos and fake testimonials | `TODO(content)` blocks until real content arrives |
| Perfect symmetry | Intentional asymmetry: empty first column, offset captions, margin notes |

Add **one** idiosyncratic, ownable element and use it repeatedly: for example, the two-city route line (London to Lagos) as a recurring divider and loader; large mono index numerals; a distinctive underline draw on links. [judgement]

## 12. Performance guardrails for all of the above

- Hero sequence is CSS only; animation libraries load per page, not site-wide.
- Animate `transform`, `opacity`, `clip-path`. No animated `filter: blur` on large areas, no animated box-shadows.
- Maximum 6 simultaneous animated elements in view.
- `will-change: transform` only during the animation.
- `content-visibility: auto` with `contain-intrinsic-size` on long below-fold sections; check anchor links and find-in-page still work.
- Test with 4x CPU throttling and on at least one mid-range Android phone. Target stable 60fps, INP under 200ms, CLS under 0.1.
- Provide a "reduce motion" path that is a clean, finished design, not a broken one. Run the whole checklist with reduced motion on.

## 13. Build order for craft (after Phase 6 in docs/00)

1. Timing tokens and reveal primitives (`Reveal`, `LineReveal`, `WordFill`, `CountUp`, `ScrollProgress`).
2. Hero CSS sequence.
3. Grain layer and photo grade.
4. Home scenes 2 to 7.
5. Article template with progress bar and sidenotes.
6. Reduced-motion and mobile pass.
7. Real-device performance pass.
