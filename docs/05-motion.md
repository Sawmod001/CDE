# 05. Motion

> v2: tools, tokens and the catalogue live here. Pacing, hero sequence, scroll scenes, progress, texture and details are in `docs/11-premium-craft.md`. Where they differ, 11 wins.

Motion should feel like a calm, well-made object: precise, short, purposeful. It guides attention and confirms actions. It is never decoration for its own sake, and nothing loops.

## 1. Principles

1. **One signature moment per page**, everything else is quiet.
2. **Content first.** Text is in the HTML and visible without JavaScript. Animation enhances; it never hides the LCP element.
3. **Transform and opacity only** (plus `clip-path`, and `filter` sparingly). Never animate width, height, top, left, margin or box-shadow.
4. **Short.** UI feedback 150 to 250ms, reveals 600 to 1000ms, never longer than 1.2s.
5. **Respect `prefers-reduced-motion`.** In reduced mode, content simply appears; no parallax, no scrub, no smooth-scroll.
6. **Play once.** Reveals run the first time an element enters view, not every time.

## 2. Timing and easing tokens

| Token | Value | Use |
|---|---|---|
| `--dur-fast` | 150ms | hover, press, focus |
| `--dur-base` | 250ms | small UI changes |
| `--dur-medium` | 400ms | menus, drawers, accordions |
| `--dur-slow` | 700ms | text and image reveals |
| `--dur-reveal` | 1000ms | signature hero moment |
| `ease-out-expo` | cubic-bezier(0.16, 1, 0.3, 1) | entering elements |
| `ease-out-quint` | cubic-bezier(0.22, 1, 0.36, 1) | default UI |
| `ease-in-out-quart` | cubic-bezier(0.76, 0, 0.24, 1) | panels moving across the screen |

Stagger: 60 to 90ms between siblings, maximum 6 items staggered (the rest appear together).

## 3. Tool choice

| Need | Tool | Notes |
|---|---|---|
| Hover, focus, small state changes | CSS transitions | Lightest. Default |
| Component enter/exit, layout transitions, gestures, menu panel | Motion (`import { motion } from "motion/react"`) | Use `LazyMotion` + `domAnimation` to keep bundle small; keep in `"use client"` leaves |
| Scroll-linked and sequenced hero timelines, text splitting | GSAP + ScrollTrigger + SplitText (`@gsap/react` `useGSAP`) | GSAP, including SplitText and ScrollTrigger, is free for commercial use under the GSAP Standard No Charge licence (verified on gsap.com in Dec 2026; it forbids use in tools that compete with Webflow's visual animation builder and forbids removing notices; re-read before launch). Register plugins once, clean up with `useGSAP` |
| Simple scroll reveals and progress bars | CSS scroll-driven animations (`animation-timeline: view()`) | Progressive enhancement; Chrome, Edge, Safari 26 and newer Firefox support; guard with `@supports (animation-timeline: view())` |
| Route transitions | View Transitions (`<ViewTransition>` in React/Next where available, or the browser API) | Subtle cross-fade only; guard with feature detection; check the Next.js docs for the pinned version |
| Smooth scrolling | Lenis (optional) | Off by default. If enabled: disable under reduced motion, never on touch devices where native momentum is better, keep `scroll-padding` and anchor links working |

Do not use more than two animation libraries on one page. Load GSAP only on pages that need it (dynamic import).

## 4. The catalogue (what we use)

| Pattern | Where | Spec |
|---|---|---|
| **Text line reveal** | Home hero headline, page h1s | Split into lines (SplitText `type: "lines"`, mask each line in `overflow: clip`), animate `yPercent: 100 → 0`, 900ms, `ease-out-expo`, stagger 80ms. Render the plain text server-side; split after fonts load (`document.fonts.ready`) and revert on resize |
| **Fade-up reveal** | Section content on scroll | `opacity 0 → 1`, `translateY(16px → 0)`, 700ms `ease-out-quint`, trigger at 85% viewport, once |
| **Image mask reveal** | Large photos | `clip-path: inset(0 0 100% 0) → inset(0)` over 1000ms, inner image scale 1.08 → 1 over 1400ms |
| **Row hover** | Service index | Background fade 250ms, arrow `translateX(6px)`, title underline grows (transform scaleX) |
| **Count-up** | Stats | 1200ms, `ease-out-quint`, tabular numerals so width does not jitter; once; final figure announced to assistive tech via the static text |
| **Header hide/show** | Header | `translateY(-100% ↔ 0)`, 300ms `ease-out-quint` |
| **Menu panel** | Mobile menu | Panel `clip-path` or `translateX` 400ms `ease-in-out-quart`; links stagger fade-up 60ms |
| **Accordion** | FAQ | Grid-rows `0fr → 1fr` 300ms; icon rotate 45° |
| **Page transition** | Route changes | Cross-fade 250ms, no slides |
| **Scroll progress** | Long articles | 2px ink bar at top, CSS scroll-driven |
| **Button press** | Buttons | Scale 0.98, 100ms |

### Signature moment (home): decided later
The home hero's signature (likely the headline line-reveal plus a slow image reveal, or a London / Lagos line-map drawing) is decided with the hero composition. See `docs/09-open-items.md`. Do not invent a complex hero until it is specified.

## 5. Patterns to avoid

- Parallax everywhere, floating shapes, cursor-follower blobs, magnetic buttons, spinning logos.
- Scroll-jacking (taking over native scroll) or sections that pin for more than one screen height.
- Auto-playing carousels. Auto-play video only if muted, short, without audio, and with a pause control.
- Looping background animation behind text.
- Text that animates letter by letter (slow to read); use line reveals.
- Anything that delays access to content or controls beyond 300ms.
- Animations that trigger on every scroll direction change.

## 6. Reduced motion (required)

CSS (already in globals.css): all transitions and animations collapse to near-zero.

JavaScript:
```ts
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce) { /* set final states, skip timelines and Lenis */ }
```
Use `gsap.matchMedia()` to keep desktop and mobile variants and the reduced-motion variant in one place:

```ts
const mm = gsap.matchMedia();
mm.add({ ok: "(prefers-reduced-motion: no-preference)" }, (ctx) => {
  if (!ctx.conditions?.ok) return;
  // build timelines here
});
```

## 7. Mobile considerations

- Fewer and shorter animations on phones; no pinned scroll sequences.
- Avoid heavy `filter` and `backdrop-filter` (battery and jank on mid-range Android).
- Use `will-change: transform` only on elements that are animating, and remove it afterward.
- Test on a real mid-range Android device or with 4x CPU throttling; target 60fps.

## 8. React implementation notes

- Wrappers live in `components/motion/`: `Reveal`, `LineReveal`, `ImageReveal`, `CountUp`, `ScrollProgress`. Each is a small client component with a server-friendly fallback (content visible if JS fails).
- Hydration: initial `opacity: 0` styles must not cause a flash or hide LCP content. Prefer CSS classes toggled by an IntersectionObserver, with `<noscript>` and reduced-motion fallbacks making content visible.
- Clean up every ScrollTrigger and listener (`useGSAP` scope, effect cleanup). Call `ScrollTrigger.refresh()` after fonts and images load.
- With Lenis: connect `lenis.on("scroll", ScrollTrigger.update)` and drive via `gsap.ticker`.
- Pin exact versions and read their current docs; the animation libraries changed APIs and package names recently (Framer Motion is now `motion`).

## 9. Performance and accessibility checks

- No layout shift caused by animation (CLS < 0.1).
- INP under 200ms with animations running.
- Nothing flashes more than three times per second.
- Focus order and visibility unaffected by animation; content revealed by animation is in DOM order.
- Pause control or no auto-play for anything moving longer than 5 seconds.
