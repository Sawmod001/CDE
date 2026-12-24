# 06. Pages and content

> **SUPERSEDED 24 Dec 2026 — the CDE structure/build prompt overrides the sitemap in §1 and the home blueprint in §3.** The live structure is 8 pages: Home, About Us, Team, SMEs, Institutional, Capital, Editorials, Contact Us (plus /book/, /careers/ footer-only, /legal/*). Home now runs the owner's 8-section list (slider, about, core services, subsection, about contd, editorials, partner logos, blog). Old §1/§3 remain as history; questions raised by the change are in docs/09 §P.

Sitemap, page blueprints, content types and redirects. Copy is supplied by CDE; where it is missing, render a marked `TODO(content)` block. Do not invent names, figures, clients or quotes.

## 1. Sitemap

```
Home /
Services /services/
  Private equity                      /services/private-equity/
  Strategic planning                  /services/strategic-planning/
  Offshore registration               /services/offshore-registration/
  Business introduction services      /services/business-introduction/
  SME incubation                      /services/sme-incubation/
  Business exits                      /services/business-exits/
Insights /insights/
  Editorials, Global outlook (categories), article pages /insights/[slug]/
About /about/
  Why CDE (could be a section of About)
  Team /about/team/
Careers /careers/ (vacancies list, role pages /careers/[slug]/)
Contact /contact/
Legal /legal/privacy/, /legal/cookies/, /legal/terms/, /legal/accessibility/, /legal/company-information/, plus regulatory, complaints and fraud pages as the adviser requires (docs/21)
404, search (later)
```
Confirm final names with CDE. Keep URLs short, lowercase and hyphenated.

## 2. Navigation

Primary: Services, Insights, About, Careers. CTA button: "Book a consultation" (one label site-wide, docs/12; links to /contact/ until /book/ exists). Footer: services, insights, company, legal. Language switcher (EN / FR) only when French content exists (see open items).

## 3. Page blueprints

### Home
1. Hero (composition later): headline, one supporting sentence, primary CTA, optional secondary link. ~~Signature: route line with live London/Lagos clocks (docs/16).~~ **Superseded 18 Dec 2026: hero is the split layout with a full-height photo panel (docs/16 v4); no route line, clocks or two-city framing.**
2. Positioning statement: what CDE does for whom, in two sentences, `text-h2` serif.
3. Services index (rows, six services).
4. Why CDE: three points ~~grounded in the two-city offer~~, hairline rows with mono labels. `TODO(content)` — approved copy from CDE (logged in docs/09 D). *(Do not frame the points around "between two cities" — user decision 18 Dec 2026.)*
5. Proof band (ink): 3 to 4 confirmed figures or capabilities. Only confirmed facts; placeholder figures until docs/18 data exists.
6. Founder/partner statement: portrait, name, role, one paragraph in the firm's voice. `TODO(content)` — approved portrait and text required (logged in docs/09 D). Never invent.
7. ~~Two cities: London and Lagos graphic with a short line on each office.~~ **FLAGGED 18 Dec 2026 (user decision): no two-city graphic — the item is out until CDE explicitly asks for it; the hero's photo panel carries the visual weight instead.**
8. Thinking proof (the research archive): three recent Editorials (title, date, category) plus a line that the archive holds 33 pieces, linking to /insights/. Confirmed 18 Dec 2026 as CDE's own work — this is the firm's primary proof of thinking and sits above the closing CTA (signature system, DESIGN.md).
9. Testimonial band: only if an approved, attributable quote exists; otherwise omit entirely.
10. Closing CTA band (ink): one sentence plus the introduction button.

Trust rule: items 4, 6, 8 and 9 form the trust layer (critique 2026-12-17, P0). The home page does not ship without items 4, 6 and 8 (or their marked `TODO(content)` blocks); every `TODO(content)` is listed in docs/09.

### Service page (all six share this structure)
1. Page hero: label (service name), h1 outcome statement, lead.
2. Who this is for (short list or two columns).
3. What we do: 3 to 5 numbered capabilities (rows).
4. How we work: 3 to 5 steps (process rows, with number).
5. Outcomes or selected engagements (only approved, anonymised if needed).
6. FAQ (accordion), 4 to 6 questions.
7. Related insights (2).
8. Closing CTA band.

### Insights index and article
- Index: filter by category (chips), featured article, grid. Pagination or "Load more" (server-rendered pages for SEO).
- Article: title, author, date, reading time, hero image optional, body (portable text, 40rem), pull quotes, related articles, share link (copy URL), end CTA. Include `Article` structured data, canonical URL and Open Graph image.

### About and Team
Story in short, principles, offices, leadership. Team grid with portraits and bios (dialog). Keep tone factual.

### Careers
Open roles list (from CMS), what working at CDE involves, how to apply. Role page with description and apply link or form. "No open roles" empty state with a speculative application option.

### Contact
Heading, contact details (both offices, hours if given), enquiry form, response expectation sentence. Optional Cal.com booking embed loaded on click. Success state with next steps.

### Legal
Plain, readable long-form (40rem measure, h2 anchors, last-updated date). Content supplied by CDE.

## 4. Content types for the CMS

| Type | Fields (all with validation) |
|---|---|
| Service | title, slug, summary, hero statement, audience, capabilities[], process steps[], FAQs[], related articles, SEO |
| Article | title, slug, category, author, date, excerpt, cover image (alt text required), body (portable text), SEO, related |
| Author / Team member | name, role, portrait (alt), bio, order, optional links |
| Vacancy | title, location, type, description, apply method, open/closed, closing date |
| Office | city, address, phone, email, map link, hours |
| Statistic | figure, label, source, last verified date (so stale numbers are visible to editors) |
| Page (generic) | title, slug, blocks[] (restricted set: text, image, quote, stats, CTA) |
| Site settings | nav, footer, default SEO, social links, announcement bar (optional) |

Editors cannot break the design: no free colour or font choices, a restricted block set, required alt text, image aspect ratios enforced with hotspot cropping.

## 5. Content style (for copy the team writes or edits)

- Plain, specific, confident. Short sentences. Lead with the outcome for the client.
- British spelling. No em dashes. No hype words ("world-class", "cutting-edge", "unlock", "leverage" as a verb).
- Prefer concrete nouns and numbers over adjectives. Only claims CDE can support.
- Headings state a point ("We help African founders raise growth capital"), not a topic ("Our services").
- Button labels: verb phrases. Link text describes the destination (never "click here").
- Regulatory and risk wording is reviewed by CDE compliance before publication.

## 6. SEO and migration

- Titles under about 60 characters, meta descriptions about 150 to 160, one `h1` per page, descriptive alt text.
- Structured data: `Organization`, `ProfessionalService` (or `FinancialService` if accurate; confirm with CDE), `BreadcrumbList`, `Article`, `JobPosting` for vacancies.
- `sitemap.xml` and `robots.txt` generated by Next.js (`app/sitemap.ts`, `app/robots.ts`); canonical tags everywhere.
- **Redirects** (301) from old WordPress URLs. Seen on the current site; export the full list from the live site and Search Console before launch, and map every one:

| Old URL | New URL |
|---|---|
| /why-cde/ | /about/ |
| /our-team/ | /about/team/ |
| /blog/ | /insights/ |
| /contact-us/ | /contact/ |
| /offshore-registration/ | /services/offshore-registration/ |
| /business-introduction-services/ | /services/business-introduction/ |
| /private-equity/ | /services/private-equity/ |
| /strategic-planning/ | /services/strategic-planning/ |
| /sme-incubation/ | /services/sme-incubation/ |
| /business-exits/ | /services/business-exits/ |
| /category/editorials/ | /insights/?category=editorials |
| /category/vacancies/ | /careers/ |
| /category/global-outlook/ | /insights/?category=global-outlook |
| article slugs (33 posts) | /insights/[same-slug]/ (vacancies to /careers/[same-slug]/); full list in `data/blog-redirects.csv` and docs/13 |

Implement in `next.config.ts` `redirects()` (or a middleware map for large lists). Test every redirect after staging deploy; submit the new sitemap in Search Console and watch coverage for four weeks.

## 7. Open graph and social

Each page has a 1200×630 Open Graph image generated with `next/og` (paper background, serif title, small logo). Twitter/X card `summary_large_image`.
