# 10. Research notes

Why the choices in this folder were made, and where to learn more. Use this to push back when an AI tool drifts toward generic output.

## 1. How to avoid the generic, templated look

Sites look AI-made or template-made when they share the same defaults. The fixes below are built into this pack.

| Common tell | Our counter |
|---|---|
| Inter or system font everywhere | Serif display plus Plex Sans and Mono; light weights at large sizes |
| Purple and pink gradients, glow blobs | Ink and paper, one gold accent |
| Three identical rounded cards with icons | Hairline index rows, asymmetric grid, varied band rhythm |
| Everything centred | Left-aligned text, one empty column for editorial asymmetry |
| Drop shadows and glassmorphism | Depth from contrast, hairlines and whitespace |
| Generic stock imagery | Real, graded London and Lagos photography |
| Vague headlines ("Empowering your future") | Headlines that state a point; specific nouns and numbers |
| Motion on everything | One signature moment; the rest quiet |
| Same spacing everywhere | Scale with intent: tight within groups, generous between them |

The UI/UX Pro Max skill flags AI purple and pink gradients as an anti-pattern for finance and recommends deep navy with a gold accent, which matches this palette.

## 2. Reference sites and what to learn from each

Use for tone and structure, not for copying. Review them on a phone and a laptop.

| Source | Learn |
|---|---|
| McKinsey (mckinsey.com) | Restraint, light display type, generous whitespace, editorial hierarchy. A DESIGN.md of it exists in awesome-design-md |
| Stripe (stripe.com) | Light display weight with negative tracking, tabular figures, one filled CTA per band, precision |
| Mercury, Wise, Revolut | Clarity in financial products, plain language, strong mobile layouts |
| Deloitte, BCG, Bain | Insight-led structure for advisory firms, depth of content navigation |
| Hamilton Lane, Partners Group, Brookfield | Investor-grade sites: proof bands, numbers, calm palettes |
| Top Awwwards-recognised sites | Motion craft and typography; check for performance and accessibility before borrowing |

When asking an AI tool to take inspiration, name one pattern from one site ("the Stripe stat band", "McKinsey's heading scale"), not "make it like Stripe".

## 3. Layout research summary

- **Fluid type and space** (Utopia method, utopia.fyi): define min and max sizes at two viewports and let `clamp()` interpolate. Our values are computed from 360 to 1440 viewports.
- **Modern CSS** (web.dev and Chrome's modern layout guidance): Grid with subgrid for aligned rows; container queries so components adapt to their container; `dvh`/`svh` for mobile browser bars; `text-wrap: balance/pretty`; logical properties.
- **Touch targets:** WCAG 2.2 requires 24px (2.5.8, AA); 44px is the AAA and platform guidance. We design to 44px.
- **Content-first mobile:** most traffic to advisory sites comes on phones for first visits and on laptops for deep reading; design phones for scanning and confidence, laptops for depth.
- **Tailwind v4:** `@theme` variables generate utilities; `@theme inline` for variables that reference other variables; `--color-*: initial` clears the default palette so only brand colours exist.

## 4. Hero patterns that work on phones and laptops

- Headline plus one sentence plus one button, visible above the fold at 360×640.
- Art-direct the image per breakpoint: portrait crop on phones, wide crop on desktop; keep the subject in the central safe area.
- Text-first hero (no image) is a strong, fast option for an advisory firm; add a quiet graphic (two-city line map).
- Avoid auto-play video with text on top; if used, a still poster loads first, video is muted, short and optional.
- Use a scrim only as strong as needed to reach 4.5:1.

## 5. Trust signals for an advisory and investment firm

People judge credibility within seconds. Useful, honest signals:
- Named leadership with photos and short bios.
- Office addresses in both cities.
- Specific services with who each is for.
- Confirmed figures with a source or date.
- Insight articles by named authors.
- Regulatory and legal information easy to find.
- Fast, accessible, error-free pages (quality is itself a signal).

## 6. DESIGN.md and AGENTS.md pattern

`DESIGN.md` (from the open "design.md" format popularised by awesome-design-md) holds the look: tokens in YAML front matter, then prose and do and don't lists. `AGENTS.md` holds how to build. AI coding tools read both. Keep them short, specific and enforceable; put long reference material in `docs/` and link it.

## 7. Further reading and tools

| Topic | Where |
|---|---|
| Fluid type and space calculator | utopia.fyi |
| Modern CSS layout | web.dev (Learn CSS) and developer.chrome.com |
| Target size | w3.org/WAI/WCAG22/Understanding/target-size-minimum |
| WCAG 2.2 quick reference | w3.org/WAI/WCAG22/quickref |
| Core Web Vitals | web.dev/vitals |
| Tailwind v4 theme | tailwindcss.com/docs/theme |
| Next.js fonts and images | nextjs.org/docs |
| Radix UI | radix-ui.com |
| Motion | motion.dev |
| GSAP | gsap.com |
| Sanity | sanity.io/docs |
| Fonts | fonts.google.com (Newsreader, IBM Plex Sans, IBM Plex Mono) |
| Design skill | github.com/nextlevelbuilder/ui-ux-pro-max-skill |
| DESIGN.md library | github.com/VoltAgent/awesome-design-md |

These addresses are the standard ones; check each opens before relying on it.
