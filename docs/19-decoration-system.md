# 19. Decoration system

Decoration here means the small, precise graphic details that give the site a point of view: lines, marks, numerals and texture. The rule: **decoration is information-shaped**. Every motif should look like something a careful editor, cartographer or printer would draw, and none should compete with the content.

## 1. The motifs

| Motif | File | What it is | Where it appears |
|---|---|---|---|
| **Route line** | `assets/decor/route-london-lagos.svg` | A fine dotted arc between two dots (London to Lagos). Conceptual, not a map | Hero, contact page, about page, section dividers, loading state |
| **Meridian arcs** | `assets/decor/meridian-arcs.svg` | Concentric hairline arcs from a corner, like a navigational chart | Behind the closing call-to-action band and large ink bands at 6 to 10% opacity |
| **Crop marks** | `assets/decor/crop-marks.svg` | Four corner ticks, like print registration marks | Around hero images and large photographs; on the booking panel |
| **Ruler ticks** | `assets/decor/ruler-ticks.svg` | A fine scale (a tick every 20 units, longer every 100) | Top edge of the proof band; under section labels on long pages |
| **Dot grid** | `assets/decor/dot-grid.svg` | A 24px grid of 1px dots | Behind placeholder frames and the type test; never behind text |
| **Index numerals** | (text) | Mono "01" to "06" in `text-label` | Service rows, process steps, article section anchors |
| **Plate labels** | (text) | "Fig. 01" in mono beneath images and charts | Photographs, charts, diagrams |
| **Grain** | `assets/grain-192.webp` | Static noise (docs/11) | All large surfaces, 4 to 5% |

All SVGs use `currentColor` and `vector-effect: non-scaling-stroke`, so they take their colour from the token of the element they sit in and keep 1px lines at any size.

## 2. Using them in CSS

Recommended: import the SVGs as inline React components (they inherit `currentColor`, can be animated, and work offline). The mask technique below needs the files served over HTTP(S); a CSS mask loaded from a local `file:` page can be blocked by the browser.

Colour the motifs with tokens by rendering the SVG as a mask:

```css
.decor { display: block; background: currentColor; pointer-events: none;
         -webkit-mask: var(--decor) no-repeat center / 100% 100%; mask: var(--decor) no-repeat center / 100% 100%; }
.decor-route    { --decor: url("/decor/route-london-lagos.svg"); aspect-ratio: 10 / 3; color: var(--color-hairline-strong); }
.decor-meridian { --decor: url("/decor/meridian-arcs.svg");      aspect-ratio: 2 / 1;  color: var(--color-line-dark); opacity: .6; }
.decor-ticks    { --decor: url("/decor/ruler-ticks.svg");        height: 12px;         color: var(--color-hairline-strong); }
.decor-dots     { background-image: url("/decor/dot-grid.svg"); color: var(--color-hairline); opacity: .6; }
```
(`.decor-dots` is applied as a normal background image on a placeholder, so colour via an inline SVG or a pre-coloured copy if needed.) Copy `assets/decor/` to `public/decor/`. All decorative elements get `aria-hidden="true"` and `role="presentation"`.

Crop marks are simplest as a wrapper with four pseudo-corners:

```css
.cropped { position: relative; }
.cropped::before, .cropped::after { content: ""; position: absolute; width: 14px; height: 14px; border: 1px solid var(--color-hairline-strong); pointer-events: none; }
.cropped::before { inset: -8px auto auto -8px; border-right: 0; border-bottom: 0; }
.cropped::after  { inset: auto -8px -8px auto; border-left: 0;  border-top: 0; }
```

## 3. Route line animation

Draw the solid path with `stroke-dasharray: 1` and `pathLength="1"`, animating `stroke-dashoffset` from 1 to 0 over 1200ms with `ease-out-quint`. In reduced motion it is simply drawn. Dots scale in (transform) at each end after the line reaches them. Use the same line as a thin loading indicator (a small dot travelling along it) for the booking panel.

## 4. Rules

1. Maximum **two decorative motifs per screen**.
2. Opacity: on paper use `hairline` or `hairline-strong` (never lower than 3:1 where the motif carries meaning, such as crop marks around a button-like element; purely decorative can be lighter); on ink use `line-dark` or paper at 10 to 20%.
3. Never behind body text. Never animated except the route line and the grain-free reveals.
4. Keep 1px weights. No gradients, shadows or glows inside decoration.
5. Alignment: marks align to the same 12-column grid as content; ticks start on a column edge.
6. Gold appears in decoration only as a single dot or a short rule on ink.
7. Decoration must disappear gracefully on phones: route line and one numeral style remain; meridian arcs and dot grid are dropped.

## 5. Composition recipes

| Section | Recipe |
|---|---|
| Hero | Route line under headline; crop marks on diptych; mono label; grain |
| Service index | Mono numerals, hairline rows, nothing else |
| Proof band (ink) | Ruler ticks along the top edge, hairline above each figure, figures in serif; one meridian-arc corner at 6% |
| Insights | Plate labels ("Fig. 01") under cover images; topic label |
| Closing CTA (ink) | Meridian arcs at the right edge at 8%, headline left, button |
| Contact and booking | Crop marks around the booking panel; route line between the two office blocks |
| 404 | Route line that stops halfway, with the text "This route does not exist" and links home |

## 6. Avoid

Floating shapes, blobs, glows, sparkles, gradient meshes, 3D objects, globes, emoji, icon sets with filled colour, drop shadows, patterns behind text, any decoration that needs a long explanation.
