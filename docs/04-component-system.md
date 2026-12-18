> **STATUS: SUPERSEDED (18 Dec 2026).** The authoritative component specs are `docs/04-components.md` (dimensions, states) and `styles/globals.css` (tokens). Do not build from this file.

# 04 — Component system

One system, three tiers. Nothing ships that isn't in here; anything new gets added here first.

```
primitives   →  no visual opinion (layout, spacing, text)
patterns     →  opinionated, composable (buttons, fields, cards)
templates    →  full sections (hero, ledger, method, cta)
```

**Naming:** `<Pattern><Variant>` in PascalCase for markup, `data-component` + `data-variant`
attributes for styling hooks. **No BEM, no utility soup in markup.**

**Variant mechanism:** data attributes + CSS custom properties. Never a class per combination.

```html
<button class="btn" data-variant="primary" data-size="lg">Book a call</button>
```

---

## 1. Primitives

| Component | Props / options | Notes |
|---|---|---|
| `Container` | `size: page \| content \| measure` | Sets `--page-margin` + max width. The only place width is decided. |
| `Grid` | `cols: 4\|8\|12`, `gap: sm\|md\|lg` | CSS Grid wrapper. Components never define their own columns. |
| `Stack` | `gap: 1\|2\|3\|4\|5`, `align` | Vertical rhythm helper using the spacing scale only. |
| `Cluster` | `gap`, `justify`, `align` | Horizontal wrapping group (buttons, chips, meta rows). |
| `Divider` | `tone: default\|inverse\|strong`, `label?` | The hairline. Optional mono label sits on the line. |
| `Spacer` | `y: section\|section-sm` | The *only* way to create inter-section space. |
| `VisuallyHidden` | — | Screen-reader-only text. |
| `SkipLink` | `target` | First element in `<body>`. |

---

## 2. Typography patterns

| Component | Notes |
|---|---|
| `Eyebrow` | mono-caps, `+0.14em`, `--step--1`, copper on ink / `ink-500` on bone. Optional index prefix (`01 /`). |
| `Display` | `--step-4`…`--step-6`, `text-wrap: balance`, `--font-display`. |
| `Heading` | `h1`–`h4` map to `--step-5`…`--step-2`. Semantics are mandatory; no `<div>` headings. |
| `Lead` | `--step-1`, 46ch, `ink-500`. The standfirst under every `h2`. |
| `Body` | `--step-0`, 68ch, `ink-900`. |
| `Caption` | `--step--1`, `ink-500`, `tabular-nums` for dates. |
| `Index` | mono `01`–`06` used in ledger, method, footer. Always `tabular-nums`. |

**Rule:** a section may contain at most **one** `Display`. If two compete, delete one.

---

## 3. Actions

### Button
```
variant: primary | secondary | ghost | link
size:    sm (40px) | md (48px) | lg (56px)
state:   default | hover | active | focus-visible | disabled | loading
icon:    none | leading | trailing
width:   auto | full
```

| variant | Background | Text | Border | Used for |
|---|---|---|---|---|
| `primary` | `--accent-500` | `--ink-900` | none | **The one action per chapter.** |
| `secondary` | `--ink-900` | `--bone-100` | none | Rare — on copper fields only |
| `ghost` | transparent | `--ink-900` / `--bone-100` | `1px var(--border-strong)` | Everything else |
| `link` | transparent | inherit + copper underline on hover | none | Inline "Read →" |

- `primary` hover: `--accent-600`, `translateY(-1px)`, 160 ms `--ease-out`.
- `focus-visible`: `--focus-ring`. **Never** remove.
- `loading`: label stays, a 16 px spinner replaces the trailing icon; `aria-busy`.
- `disabled`: `opacity: .45`, `cursor: not-allowed`, **still focusable** (don't break keyboard users).
- Touch target ≥ 44 px in every size except `sm` used inline in text.
- **Label rule:** the label names the outcome — `Book your 300-second call`, not `Submit`.

### IconButton
Same variants, square, `aria-label` **required** (this was a Lighthouse failure on the live site).

### TextLink
Underline offset 4 px, thickness 1 px → 2 px on hover, `text-decoration-color` copper.
External links: `rel="noopener noreferrer"` + a visually-hidden "(opens in a new tab)".

---

## 4. Navigation

| Component | Spec |
|---|---|
| `Header` | sticky, 72/60 px, transparent→`ink-900/88%` + blur after 40 px scroll, hairline bottom |
| `NavList` | 4 items, `--step--1`, 500 weight, copper 1 px underline on hover/focus |
| `NavPopover` | CSS **anchor positioning** (`anchor-name` / `position-anchor` / `position-try-fallbacks`). No JS positioning. Fallback: plain `<details>` |
| `MobileDrawer` | right slide, 320 ms, focus trap, `Escape`, scroll lock, CTA pinned bottom, `inert` on background |
| `Breadcrumb` | `BreadcrumbList` JSON-LD + visible on service/article pages only |
| `Pagination` | for `/insights/` — `rel="prev/next"`, numbered, current page `aria-current="page"` |
| `Tabs` | `role="tablist"`, arrow-key roving tabindex, `aria-selected` |
| `Accordion` | native `<details>/<summary>` + CSS grid-template-rows animation. No JS framework |

---

## 5. Content patterns

### ServiceRow (the ledger)
```
index (mono, 2ch) │ title (display --step-3) │ outcome (body, 1 line → 2) │ arrow
height: 104px desktop / auto mobile
separator: 1px var(--border)
hover/focus: whole row inverts to ink-900, index → copper, arrow → +6px
DOM: ONE <a> per row, entire row is the hit area
```
Accessibility: the row must be reachable by Tab, announce as
"Offshore Registration — Company formation, banking, compliance".

### ArticleCard
```
ratio 3/2 image (fixed box) → category chip → date (tabular) → title (--step-2) → Read →
variants: featured (image + large title) | compact (no image, hairline separated)
```
Whole card is one link. No nested links.

### StatItem
```
value: --step-4, display, tabular-nums
label: mono, --step--1, ink-500
rule:  1px top border, 24px padding-top
```

### QuoteCard
```
“ … ” — display italic, --step-2, 40ch max
attribution: portrait 40px circle → name (600) → role, company (ink-500) → date
variant: feature (large) | compact (list)
```
**Never publish an unattributed quote.**

### PillarCard
```
index → title (display --step-2) → body (46ch) → image 3/2
no box; separated by 1px vertical hairlines (horizontal on mobile)
```

### LogoStrip
```
variants: static (grid) | marquee (only if ≥8 logos)
marks: monochrome, common cap-height, opacity .55 → 1 on hover
always: <img> with width/height, or inline SVG
```

---

## 6. Forms

| Component | Spec |
|---|---|
| `Field` | label **above** input, always visible (no floating labels — they hurt accessibility) |
| `Input` / `Textarea` / `Select` | 48 px, `--radius-xs`, `1px var(--border-strong)`, bg `--bone-50` |
| `error` | `1px var(--danger-500)` + 16 px icon + message linked via `aria-describedby` |
| `hint` | `--step--1`, `ink-500`, sits under label |
| `Checkbox` / `Radio` | 20 px, custom-styled, `:checked` copper, visible focus ring |
| `FormStatus` | `role="status"` + `aria-live="polite"`; errors `role="alert"` |
| `honeypot` | hidden field + time-trap; **no CAPTCHA unless spam actually occurs** |

**Validation:** validate on `blur`, re-validate on `input` after first error, never on
every keystroke. Submit disables the button, shows spinner, announces result.

**The booking form** (the 300-second call) is the site's most important component:
- 4 fields max: Name · Email · Company · What do you need help with? (select of the 6 services)
- Everything else is gathered on the call.
- Success state replaces the form in place — no redirect, no alert().

---

## 7. Feedback & overlays

| Component | Spec |
|---|---|
| `Dialog` | native `<dialog>` + `showModal()`, focus trap free, `::backdrop` `ink-900/60`, `Escape` closes |
| `Drawer` | as MobileDrawer |
| `Popover` | CSS anchor positioning, JS only to toggle `[popover]` |
| `Tooltip` | `aria-describedby`, hover **and** focus, never contains interactive content |
| `Toast` | bottom-right, 4 s, `role="status"`, max 1 |
| `Skeleton` | `--surface-sunken`, shimmer only under `prefers-reduced-motion: no-preference` |
| `EmptyState` | illustration/monogram + one sentence + one action |
| `ErrorState` | display headline + plain-English body + `Retry` ghost button + support link |
| `Banner` | full-width inline notice (announcement bar, maintenance) |

**Copy rule for errors:** say what happened, what it means, what to do next.
Never "Error 500". Never "Something went wrong".

---

## 8. Media

| Component | Spec |
|---|---|
| `Picture` | AVIF → WebP → PNG/JPEG; `srcset` 320/480/768/1024/1440/1920; `sizes` from grid span; **always** `width`/`height` + `aspect-ratio` box |
| `Figure` | image + optional `figcaption` (`--step--1`, `ink-500`) |
| `Avatar` | circle, monogram fallback (display serif, copper on ink) |
| `CorridorLine` | SVG, `stroke-dasharray` driven; variants `hero` \| `divider` \| `stepper` \| `progress` |
| `Marquee` | CSS only, `animation-play-state: paused` on hover/focus, fully disabled under reduced-motion |

---

## 9. Section templates

`Hero`, `ProofStrip`, `ServicesLedger`, `MethodStepper`, `PillarTrio`, `ProofBlock`,
`EditorialGrid`, `FounderSplit`, `CtaBand`, `Footer`.

Each template is **composed only from patterns** — a template may never contain raw markup
that belongs to a pattern.

---

## 10. Component rules (non-negotiable)

1. **Every interactive component has all six states designed**: default, hover, active,
   focus-visible, disabled, loading (where applicable).
2. **No component may rely on colour alone** to communicate state.
3. **No component hard-codes a colour, size or radius** — tokens only.
4. **No component sets `outline: none`** without providing a replacement focus indicator.
5. **Every component is tested at 320 px wide** — if it overflows, it is not done.
6. **JS-off baseline**: content components (cards, rows, accordions via `<details>`) must
   render and work with JavaScript disabled. Only motion and popovers may degrade.
7. **New pattern?** Add it here before writing it. If it can't be described in this table,
   it probably shouldn't exist.

---

## 11. Storybook / docs

Ship a `/docs` route (or `.storybook`) generated from the same tokens, showing each
component in every state × both surfaces (bone / ink). This is the review artefact for
the client and the regression baseline for the team.
