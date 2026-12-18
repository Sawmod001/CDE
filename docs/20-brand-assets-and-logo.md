# 20. Brand assets and logo

The pack so far used a text placeholder ("CDE") for the logo. This file records what exists, what is missing, and what the site needs from the brand before it can look finished.

## 1. What exists today (observed on cde.ac, 17 December 2026)

| Item | Finding |
|---|---|
| Logo file | One raster logo, `https://cde.ac/wp-content/uploads/2026/06/CDE-logo.png` (PNG), alt text "C.D-E". The same file is used for the Windows tile icon. The image itself could not be opened in this research (the tools could not fetch it), so its design, resolution and background have not been seen |
| Vector logo | Not found. A PNG cannot be scaled cleanly for large hero use, print or favicons |
| Favicon | None found in the page |
| Social sharing image (Open Graph) | None found. Links to the site shared on LinkedIn or WhatsApp will show no designed preview |
| Meta description and theme colour | None found |
| Name forms in use | "C.D-E" (logo alt text and title), "CDE", "Capital Dipor-Exzie" (public records show the company as CAPITAL DIPOR EXZIE LIMITED), "CDE Tech" (footer credit) |
| Social profiles | Footer icons link to the generic home pages of Facebook, Twitter, YouTube and Instagram, not to CDE profiles |

## 2. What the new site needs (asset list)

| Asset | Format | Needed for | Status |
|---|---|---|---|
| Primary logo (horizontal lockup) | SVG, dark-on-light and light-on-dark | Header, footer, emails, documents | **Missing (need vector)** |
| Symbol or monogram | SVG | Favicon, avatar, loading state | Missing (may not exist; decide whether to create) |
| Favicon set | `favicon.ico` (32), `icon.svg`, `apple-touch-icon` 180px, 192 and 512 PNG | Browser tabs, phone home screens | Missing |
| Open Graph template | 1200×630 PNG generated from a template (paper background, serif title, small logo) | Link previews on LinkedIn, WhatsApp, X, email | Missing |
| Email signature and booking email header | PNG at 2x | Confirmation emails | Missing |
| Brand name decision | Text | Footer, legal pages, metadata | Open (see below) |
| Social profile URLs | URLs | Footer, structured data (`sameAs`) | Missing |
| Clear-space and minimum-size rules | Short guideline | Consistency | Missing |
| Photography style guide | Short guide (docs/16) | Hero and articles | Drafted |

## 3. Decisions needed

1. **Is the existing PNG the final logo?** If yes, we need the original vector (AI, SVG, PDF) from whoever designed it. If no, a short identity refresh is part of the redesign.
2. **Name usage.** Recommended pattern, to confirm: logo and navigation use "CDE"; legal text and footer use the company's registered name ("Capital Dipor Exzie Limited", spelled as on the register) once the legal footer is confirmed; "C.D-E" is retired unless it is the intended brand mark. Never mix more than two forms on a page.
3. **Dark and light versions.** The site uses paper and ink bands, so both a dark and a light logo are needed.
4. **Symbol.** The route-line motif (docs/19) can pair with the wordmark as a lockup if the brand has no symbol.

## 4. Logo usage rules for the build

- Header: horizontal lockup, 28 to 32px tall on desktop, 24 to 28px on phones; always links to `/`; `aria-label="CDE home"`.
- Clear space equal to the height of the capital letter on every side.
- Minimum size: 20px tall for the wordmark; below that use the symbol.
- Never stretch, recolour outside ink, paper or gold-on-ink, add shadows or outlines, or place on busy photographs without a scrim.
- Footer logo is paper on ink.
- Use inline SVG for the header logo (crisp at any size, colour from tokens).
- Provide `alt` only where the logo is the sole link content; otherwise decorative.

## 5. Favicon, app icons and sharing (Next.js)

```
app/icon.svg            (or icon.png)       // favicon
app/apple-icon.png      180x180
app/opengraph-image.tsx                     // generated with next/og: paper background, serif title, logo
app/manifest.ts                              // name, short_name, theme_color #0A1628, background #F5F3EE, icons 192 and 512
```
Metadata per page: title, description, canonical, Open Graph and Twitter card images. The theme colour meta tag is `#F5F3EE` (light) so the phone browser bar matches the paper.

## 6. Placeholder policy until the logo arrives

Render the word "CDE" in the display font at 24px as a text logo (already in the style tile) and mark it `TODO(brand)`. Do not redraw or guess the logo.

## 7. Information to collect

- [ ] Original logo files (vector) and any brand guideline
- [ ] Whether a symbol exists
- [ ] Final brand name usage and the registered company name as it should appear
- [ ] Real social profile URLs
- [ ] A short brand description (one sentence, 25 words) for metadata and structured data
- [ ] Preferred contact email and phone for metadata
