# 04. Components

Each component lists dimensions, states and behaviour. Use only tokens. Build with Radix primitives where noted. Every interactive component needs: visible focus, keyboard operation, 44px minimum target, and a reduced-motion variant.

## Button

| Property | Value |
|---|---|
| Height | 48px (52px below 768px) |
| Padding | 0 24px |
| Radius | 2px (`rounded-xs`) |
| Font | Plex Sans 16px, weight 500, letter-spacing 0.01em |
| Gap to icon | `2xs` |
| Transition | background and transform, 150ms, `ease-out-quint` |

Variants:
- `primary` on the navy page (default): bg gold, text ink; hover bg gold-hover; active scale 0.98.
- `primary` inside the light band (`.section--light`): bg ink, text paper; hover bg ink-3.
- `secondary`: transparent, 1px paper border (ink inside the light band).
- `link`: text only, underline offset 0.2em, arrow "→" that moves 4px right on hover.
- Disabled and loading states: spinner replaced by text "Sending…"; width does not change.

Rules: one primary per band. Label is a verb phrase ("Request an introduction", not "Submit"). The arrow glyph is optional and only on the primary link style.

## Header and navigation

- Heights: 72px expanded (desktop), 56px compact and on phones. Padding inline: `gutter`.
- Layout desktop: logo left; links (Services, Insights, About, Careers) in `text-small` weight 500; CTA right.
- Services opens a mega panel (Radix NavigationMenu): 3 columns listing the services with one-line descriptions. Opens on click and keyboard, hover is secondary. Close on `Esc`.
- Scroll behaviour: sticky and always visible; compacts from 72px to 56px past the first 100px on desktop (spec decision 18 Dec 2026, superseding "hides on scroll down"). Background is paper with a 1px hairline; the transparent-over-ink-hero state is added with the homepage hero.
- Mobile: menu button (44px) labelled "Menu" with an icon; opens full-screen panel (see docs/03 section 7). Focus trap, `aria-expanded`, body scroll lock.
- Skip link "Skip to content" as the first focusable element.
- Current page marked with `aria-current="page"` and a 1px underline.

## Footer

Navy (ink) by default with a hairline separation from the page. Contents: logo; short descriptor; two office addresses (London, Lagos); link groups (Services, Insights, Company, Legal); regulatory and legal lines; social links; copyright. Links 44px tall on mobile. Include a "Back to top" text link. Legal text `text-small` in muted-dark.

## Section header (eyebrow, heading, lead)

```
<p class="label">   // mono caps, gold-d (paper) / gold (ink) / muted (paper-2)
<h2>                // serif 300
<p class="lead">    // serif 300, max-width 44rem
```
Spacing: label to heading `xs`; heading to lead `m`. Align left. One label per section.

## Service index (signature list)

Rows separated by 1px hairline; no card boxes.

| Part | Spec |
|---|---|
| Row padding (vertical) | `m` mobile, `l` desktop |
| Number | Plex Mono label, muted, tabular ("01") |
| Title | `text-h3` serif 400 |
| Description | `text-body` muted, one or two lines, max 40rem |
| Arrow | 24px, right-aligned, shifts 6px on hover |
| Hover | Row background paper-2 (fade 250ms), title underline grows; entire row is the link |
| Mobile | Number and title in one line, description beneath, whole row 72px minimum |

## Stat

Hairline above, figure in `text-display-s` Newsreader 300 with tabular lining numerals, label in mono beneath. Source or qualifier in `text-small` muted. Count-up animation only on first view and only when the figure is an unqualified number; respect reduced motion (show the final figure). **Only publish figures CDE has confirmed.**

## Insight card (article teaser)

Image (aspect 4:3 or 3:2, `next/image`), category label (mono), title (serif h4), date and reading time (`text-small`, muted). Entire card is one link. No shadow, no border; hover scales the image 1.03 inside a clipped frame (400ms) and underlines the title. Featured card: large image 16:10 and `text-h3` title.

## Team member card

Portrait (4:5, consistent crop and grading), name (serif 400 `text-h4`), role (mono label, muted), optional short bio in a dialog (Radix Dialog) with focus trap. Cards align by subgrid.

## Quote / pull statement

Serif 300 at `text-h2`, max 24ch per line balance, left-aligned, 1px gold rule (on ink bands only) above. Attribution in mono label. Only real, approved quotations.

## Accordion (FAQ and service details)

Radix Accordion. Header row 64px minimum, serif `text-h4`, plus/minus icon rotates 45° (transform). Panel animates height via CSS grid trick (`grid-template-rows: 0fr → 1fr`) not JS height. Hairline between items. Anchor links open the target item.

## Tabs

Only where content is truly parallel (for example, services by client type). Radix Tabs; underline indicator 2px ink slides under the active tab. Horizontal scroll on phones is not allowed for tabs; switch to an accordion below 768px.

## Form

| Part | Spec |
|---|---|
| Label | `text-small` weight 500, above the field, `2xs` gap |
| Input | 52px height, 1px `hairline-strong` border, radius 2px, padding 0 16px, 16px text, background white-ish (paper) |
| Textarea | Min 8 rows |
| Select | Native `<select>` styled; Radix Select only if needed |
| Focus | 2px ink ring (offset 0), border ink |
| Error | Border error, message below in `text-small` error with an icon; `aria-invalid`, `aria-describedby`; error summary at top on submit |
| Success | Inline confirmation block with next steps; focus moves to it |
| Required | Marked in the label text ("(required)"), not by colour |
| Spam | Cloudflare Turnstile (invisible) plus a honeypot field |
| Consent | One unticked checkbox linked to the privacy notice (UK GDPR) |
| Autocomplete | `name`, `email`, `organization`, `tel` attributes set correctly |

Enquiry fields (start small): name, email, organisation, country, area of interest (select), message, consent. Everything else is collected in the introduction call.

## Tag / chip

Mono label 12px, 1px hairline-strong border, padding 6px 10px, radius 2px. Used for categories on insights and roles; not interactive unless a filter (then 44px target via padding).

## Breadcrumb

`text-small`, muted, separator "/" with aria-hidden; current page `aria-current`. On service and insight pages only.

## Link list / resource row

Same spec as Service index row, smaller (`text-body`), used for documents and downloads. Show file type and size: "PDF, 1.2 MB".

## Map or two-cities graphic

A restrained line graphic connecting London and Lagos (SVG, ink hairline, small gold dot at each city). Used in the contact and about pages. Not a Google embed on load. If an interactive map is needed, load it on click.

## Cookie notice

Bottom-left panel (max 24rem), not a full-width bar, not covering primary CTAs. "Accept" and "Reject" have equal visual weight (UK compliance). Preferences in a dialog. Analytics only after consent unless a cookieless analytics tool is used (Plausible).

## Skeleton and loading

Use paper-2 blocks with a slow (1.6s) opacity pulse; disabled under reduced motion. Never show spinners over content for more than 300ms without a skeleton.

## Iconography

Single-weight outline icons, 1.5px stroke, 24px grid (Lucide or Phosphor Light). Custom icons only for the services if designed together. No emoji, no filled multi-colour icons.
