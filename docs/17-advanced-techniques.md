# 17. Advanced design and interaction techniques: what to adopt, defer, or skip

A list of twelve techniques was proposed for pushing the site further. The right answer for an advisory and investment firm is not to use all twelve. A site in this space earns trust through clarity, speed and polish; every technique below is judged on that. Verdicts are design judgement, with timing and accessibility figures taken from the sources listed in docs/11.

## 1. Verdicts

| Technique | What it achieves | Verdict | Where it is used |
|---|---|---|---|
| Editorial typography | Distinctive institutional identity | **Adopt (core)** | Everywhere: large light serif, mono labels, tabular figures (docs/01, 14) |
| Asymmetric grids | Sophisticated composition | **Adopt (core)** | Every section: empty first or last column, offset images (docs/03) |
| Scroll-triggered reveals | Natural content presentation | **Adopt (restrained)** | Fade-up blocks, line-mask headings, play once (docs/11) |
| Image masking | Elegant transitions | **Adopt** | Large photographs and the hero diptych, `clip-path` reveal |
| Mega navigation | Better information architecture | **Adopt** | Services panel with six services and descriptions (docs/04) |
| View Transitions | Smoother page changes | **Adopt (progressive enhancement)** | 250ms cross-fade between routes; check current Next.js support before building (not verified) |
| Sticky storytelling | Engaging long-form sections | **Adopt in one place** | "How we work" process on service pages and the About timeline: left column sticky, right column scrolls; desktop only |
| Variable typography | Responsive typographic expression | **Adopt lightly, if the chosen display font is variable** | Optical size adapts automatically; optionally a tiny weight shift on hover of large links. Never animate weight in body text |
| Parallax | Subtle depth | **Adopt very sparingly** | At most one or two large images, movement 6 to 8% of image height, desktop only, off under reduced motion |
| Horizontal scrolling | Alternative content navigation | **Skip at launch** | Hijacks vertical scroll, hard on keyboards and screen readers, poor for essential content. Possible later for a desktop-only gallery with a visible non-scroll alternative |
| Custom cursor interactions | More expressive desktop experience | **Defer** | Gimmicky for a regulated advisory brand, invisible on touch, accessibility cost. Only candidate: a small image preview following the pointer over Insights rows, desktop only, later |
| Magnetic buttons | Interactive CTA | **Skip** | Moving targets reduce click accuracy and feel playful; our CTA feels premium through colour, size and placement instead |

Summary: eight to adopt (three of them very light), two to defer, two to skip. Doing eight well beats doing twelve.

## 2. How to implement each adopted technique

| Technique | Implementation | Mobile and accessibility |
|---|---|---|
| Editorial typography | Tokens in `tokens.css`; `text-wrap: balance`; real italics; lining and tabular numerals | Never below 16px body; contrast checked |
| Asymmetric grids | `.grid-page` with `col-start` offsets (docs/03 section 4) | Collapses to a single column under 768px |
| Scroll-triggered reveals | `Reveal` component: IntersectionObserver or Motion `whileInView` with `once: true`; trigger at 85% viewport; 700ms ease-out-expo | Content visible without JS; reduced motion shows final state |
| Image masking | `clip-path: inset(0 0 100% 0)` to `inset(0)`, 1000ms; inner image scale 1.08 to 1, 1400ms | Reduced motion: no reveal; keep `aspect-ratio` to prevent layout shift |
| Mega navigation | Radix NavigationMenu; opens on click and keyboard, hover is secondary; 3 columns | Full-screen list on phones; focus trap; `Esc` closes |
| View Transitions | Use the framework's supported route transition API when stable, else the browser API with feature detection; cross-fade only | Skip when reduced motion; never block navigation |
| Sticky storytelling | CSS `position: sticky` on the left column (title, step number); right column steps scroll; no scroll hijacking | Single column on phones; steps remain in DOM order for screen readers |
| Variable typography | Use the font's variable axes through CSS `font-variation-settings` or `font-weight` ranges; verify the chosen face has axes worth using | Provide a static fallback weight |
| Parallax | Motion `useScroll` plus `useTransform` on one image wrapper, or CSS scroll-driven animation in `@supports` | Off on touch devices and under reduced motion |

## 2a. Timing reminders (from docs/11)
Hover 150ms, UI 250ms, panels 400ms, reveals 700ms, hero 900 to 1000ms, count-up 1200ms. Stagger: lines 80 to 120ms, words 40 to 80ms, blocks 60 to 90ms, maximum six staggered items.

## 3. Priority order for build

1. Editorial typography, asymmetric grids, mega navigation, reveals (launch).
2. Image masking, hero sequence, sticky process section, view transitions.
3. Variable-type touches and one parallax image after the performance pass.
4. Anything deferred only after launch data supports it.

## 4. Test before shipping any of them

- 60fps on a mid-range Android, 4x CPU throttling.
- INP under 200ms with the effect running.
- Reduced-motion version looks finished, not broken.
- Keyboard-only and screen reader pass.
- The effect still makes sense with JavaScript slow to load.
