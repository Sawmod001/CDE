# 09. Open items

Things that are deliberately undecided or still needed. The AI tool must ask or use a marked placeholder; it must not invent these. Update this file as items are resolved.

## A. Hero (brief now in docs/16; items below still open)
- [x] Hero composition: **v4 decided 18 Dec 2026 (user direction, supersedes concept A)** — copy left, one full-height photo panel bleeding to the right edge (45%); mobile = copy first, full-width 4:5 panel below. **No route line, no clocks, no diptych, no two-city framing** (docs/16 v4 banner)
- [x] Hero headline and supporting sentence: decided 18 Dec 2026 — headline "The route between your ambition and the right capital." (docs/16 §3 option 5); lead "A short conversation about your business and where we can help."
- [x] Hero images: **exactly two** graded photos in the panel — London Eye + Lagos aerial waterfront (user-selected 18 Dec 2026; the Lekki-Ikoyi bridge shot dropped). No caption/progress/`Fig.` text and **no pause/play control** — photos interchanging only. Final licensed/shot subjects open in section B
- [x] Signature motion for the hero: 1s crossfade / ~6s hold / slow settle from scale(1.05); no caption/progress and no pause control (removed 18 Dec 2026); reduced motion = first image only (built 18 Dec 2026)
- [x] Whether a secondary CTA appears beside the primary: yes — "Explore services" text link (docs/16 §1). Primary label is now "Book a consultation" (docs/12)
- [x] **Positioning rule (user decision 18 Dec 2026): never tag CDE as operating "between two cities".** No London/Lagos framing in hero, footer, metadata or copy anywhere; photography may still show both places as subject matter. Enforced in Hero, Footer, `app/layout.tsx` metadata, DESIGN.md

## B. Images
- [ ] **Hero panel final images (preferred subjects, user 18 Dec 2026):** (1) City of London / Canary Wharf glass at dusk, (2) Victoria Island with the Eko Bridge, (3) one real meeting frame. Licensed files or a CDE shoot — **not stock-mood sources**; must be graded consistently (lower saturation, navy shadows) like the interim set. Interim photos are placeholders until these land
- [ ] Image inventory per page (count, subject, aspect ratio, owner of the source files)
- [x] London and Lagos photography: two golden-hour photos received 18 Dec 2026 (London Eye + Lekki-Ikoyi bridge, 736×1308, processed to `public/images/`). Confirm licence/permission in the row below
- [ ] Team portraits: same crop and grading; who shoots them?
- [ ] Image licences and permissions on file — user-supplied 18 Dec 2026: two city photos, founder portrait, logo. Confirm CDE holds the rights
- [ ] Alt text written by someone who knows the subject

## C. Brand
- [ ] Existing brand colours, logo files (SVG, light and dark versions), clear-space rules — JPEG mark received 18 Dec 2026 (500×500 white background; knocked out to transparent `public/brand/cde-mark.png`). SVG / light / dark versions still missing (docs/20); the grey mark is low-contrast on paper — confirm an ink-dark version for the header
- [ ] Are the proposed fonts (Newsreader, IBM Plex Sans and Mono) approved, or does CDE have brand fonts?
- [ ] Brand name usage: "CDE", "Capital Dipor-Exzie", "CDE Group"? Which appears where?
- [ ] Favicon and app icon — can be generated from `public/brand/cde-mark.png` now; regenerate when the vector logo arrives

## D. Content
- [ ] Final copy for each page (or confirmation that the team edits existing text)
- [ ] Confirmed figures for the proof band (and sources); only confirmed facts are published
- [ ] Service descriptions, who each is for, process steps, FAQs (client team to supply or approve)
- [ ] Case studies or engagements allowed to be shown, and how anonymised
- [ ] Team bios and approved photos
- [ ] Legal pages: privacy, cookies, terms, regulatory disclosures, fraud awareness
- [ ] Migration scope: which blog articles carry over, which are retired
- [ ] Office addresses, phone numbers and emails as they should appear
- [x] Founder/partner statement for home: portrait RECEIVED 18 Dec 2026 — byte-identical to the live team-page photo, so the subject is Dipo Adagbada (`public/images/founder-dipo-adagbada.jpg`, 828×1024). Name and role confirmed: Founder/Senior Business Consultant. **Variant A APPROVED by CDE 18 Dec 2026, "almost two decades" confirmed** — copy ready in `content/founder-statement-drafts.md`
- [ ] Do NOT migrate theme demo content: /our-team/ "Marcus Lee" and "Priya Kumar" (Unsplash stock) and the homepage testimonial "Nevinee Acotanza" are template demos, not real people (found 18 Dec 2026)
- [ ] "Why CDE" three-point copy for home (home blueprint item 4)
- [ ] Approved testimonial quote with attribution — or confirmation to omit (home blueprint item 9)
- [ ] Confirm all 33 Editorials are approved to migrate and to be quoted on home (home blueprint item 8, docs/13)

## E. Scope decisions
- [ ] French in the first release? (affects routing, CMS fields and layout testing)
- [ ] CMS choice: Sanity or Payload
- [ ] CRM: HubSpot, Attio or none at launch
- [ ] Analytics: Plausible or PostHog
- [ ] Booking tool: Cal.com or the existing one
- [ ] Insights: gated downloads or newsletter sign-up at launch?
- [ ] Client login or portal: confirm out of scope
- [ ] Dark mode: confirm out of scope for first release

## F. Access and ownership
- [ ] Domain registrar and DNS access; Vercel and CMS account owners
- [ ] Email provider details for forms
- [ ] Search Console and analytics access on the current site
- [ ] Export of WordPress content and the full list of live URLs (for redirects)

## G. Questions for the project owner
1. Is there an existing brand guideline or logo pack, and should the colours and fonts above follow it?
2. Which two or three pages matter most to the director, so they get the most polish first?
3. Which sites does the director personally admire? (Helps calibrate tone against the benchmark set.)
4. Who approves copy and regulatory wording, and how long does that take?
5. Are there launch constraints (events, announcements) that fix a date?

## I. From the live-site audit (docs/15)
- [ ] Real office addresses (the site shows three different ones) and which appear in the footer — footer city/address block removed 18 Dec 2026 (user decision) until CDE confirms wording; re-add per docs/21 §3
- [ ] Public email address (the footer link target is a placeholder) and one monitored inbox for forms
- [ ] Phone numbers, hours and the time zone for hours
- [ ] Which team profiles are real (two use stock-style photos and placeholder links); approved photos and bios
- [ ] Which testimonials and client logos are genuine and approved (company names and permission)
- [ ] Real social profile URLs, or remove
- [ ] Official brand name usage (C.D-E, CDE, Capital Dipor-Exzie, CDE Tech)
- [ ] Yoruba tagline in the title tag: wording, meaning, keep or retire — now a signature-system element (DESIGN.md): needs confirmed wording + English translation before it ships in the footer, 404 and email signatures
- [ ] Hero sports metaphor ("Catch. Run. Touch Down."): keep, change or retire
- [ ] "Business Valuation" button: what it is and where it leads
- [ ] "Affiliates": content or remove
- [ ] Service names (cards and pages differ)

## J. Booking and calls to action (docs/12)
- [x] Decided 17 Dec 2026: 30-minute consultation is the standard; 15-minute quick introduction optional; 5-minute offer retired
- [ ] Is the consultation free? (affects button and reassurance wording)
- [ ] Final primary button label, used everywhere
- [ ] Who takes calls, in which cities, and available hours with time zone
- [ ] Video platform or phone for calls
- [ ] Messaging channel such as WhatsApp for first contact: yes or no
- [ ] Booking tool: Cal.com (recommended start) or a tool CDE already pays for
- [ ] Promised response time for enquiries (only if it can be kept)

## K. Editorials (docs/13)
- [ ] **Provenance of each of the 33 posts**: does CDE own or may it republish each one, and who really wrote it (owner says the shown authors do not match). The 30 editorials were imported in full on the owner's instruction (2 Jan 2027) with a neutral "CDE" byline; per-post authorship/ownership is still to be confirmed before any personal byline is shown (docs/13 section 3, step 0)
- [x] Import the 30 editorials in full from the WordPress REST API: done 2 Jan 2027 (30 posts, full bodies, original dates/slugs, 15 images with alt text); vacancies excluded
- [ ] Route naming: docs/06 and docs/13 say `/insights/`, but the built and shipped site uses `/editorials/` everywhere (nav, canonicals, sitemap). Redirect targets in `data/blog-redirects.csv` were aligned to `/editorials/` on 2 Jan 2027 — confirm, then update the docs tables
- [ ] Final topic list (8 to 10) and whether Global Outlook is a series page
- [ ] Which 8 to 10 posts get the editorial pass first
- [ ] Publishing cadence
- [ ] Newsletter sign-up: yes or no
- [x] WordPress admin access: not required (decided 17 Dec 2026); 33 public posts can be copied from the published pages if needed
- [ ] Confirm the three vacancies are closed or open and move them to Careers

## L. Fonts (docs/14)
- [ ] Are the finalists acceptable to the director after the type test
- [ ] Is a paid typeface an option for CDE (a decision, with licence terms checked with the foundry)
- [ ] Final tagline or short sentences to use in the type test

## M. Brand assets (docs/20)
- [ ] Original vector logo files and any brand guideline (the live site has only a PNG)
- [ ] Is a symbol or monogram wanted
- [ ] Final name usage; registered company name as displayed
- [ ] Real social profile URLs
- [ ] One-sentence brand description for metadata

## N. Legal and compliance (docs/21)
- [ ] Confirm the company record status (the register showed an active strike-off proposal and an overdue confirmation statement when read) and resolve it before launch
- [ ] Registered office and any trading address to display
- [ ] Nigerian entity details if one operates
- [ ] Adviser review of regulated-activity and financial-promotion wording
- [ ] Privacy notice, cookie policy, terms, accessibility statement, complaints and fraud wording
- [ ] Nigerian data-regulator registration question
- [ ] Named contact for data requests

## O. Operations (docs/22)
- [ ] Who owns the domain, DNS, hosting and CMS accounts
- [ ] Email sending domain and DNS access for SPF, DKIM, DMARC
- [ ] Who publishes and who approves content; staff handover training
- [ ] Uptime and incident contact

## P. Structure/build prompt (24 Dec 2026) — conflicts and questions
Conflicts between the pasted build prompt and the user's later explicit decisions (built per the later decision until confirmed):
- [ ] Prompt §3 asks for hero caption "Fig. 01 / London", progress ticks and a visible pause button — the user explicitly removed all of these on 18 Dec 2026 ("just the two pics interchanging only", "no need to add pause or play button"). **Built: no caption, no controls.** Confirm the prompt text is stale
- [ ] Prompt §5 lists a London↔Lagos route line with live clocks as signature detail (1) — the user banned tagging the company as operating between two cities and removed the route/clocks on 18 Dec 2026. **Built: signature (2) only** (mono labels, hairlines, numbered sections 01/02/03). Confirm

Questions from prompt §7 (do not guess):
- [ ] Do Editorials (home §6) and Blog (home §8) show different content or the same? (built as separate sections with distinct placeholders until answered)
- [ ] What exactly is the "Subsection of Core Services": service details, process/how-it-works, or packages? (built as a detail band per core service + link to SMEs packages)
- [ ] Is Careers staying anywhere on the site? (currently: footer only, out of the main menu)
- [ ] Package names, prices and inclusions for SMEs — never invent a price
- [ ] The full Institutional service list (beyond Data Gathering, Foreign Company set-up) and the Capital service list
- [ ] Partner and affiliate logos, with permission to show them (clearly labelled placeholder row until supplied)
- [ ] Free or paid consultation, and the exact brand lock-up ("C.D-E" in header, full legal name in footer until confirmed)
- [ ] Who approves copy and legal wording

## Q. Decisions made (do not re-open)

**Colour inversion — owner, 27 Dec 2026.** Main background changes from off-white (paper) to the dark navy (`ink` #0A1628), paired with the existing yellow-family accent `gold` #B8893B (no new palette). Owner answered both setup questions:
- [x] Band rhythm: **navy bands + one light band** — page and sections are navy, alternate bands use `ink-2` (`.section--alt`), Editorials §6 is the single paper (`.section--light`) contrast band, footer stays navy with a hairline separation.
- [x] Accent: **existing gold #B8893B** (5.77:1 on navy — already verified, no palette change).
- Implemented: `color-scheme: dark`, navy body, paper headings, gold primary buttons, brass labels, two new tokens `error-on-dark`/`success-on-dark` (the light pair fails on navy). Recorded in docs/02 §1–§3, §5. Class changes: `section--paper-2` → `section--alt`; `.section--ink`/`on-dark` removed (navy is the default context now).

## R. Premium upgrade (Jan 2027) — placeholders added by the internal-page redesign
Every interior page was redesigned into 5–6 distinctive sections. New visible placeholders introduced (all render as marked TODO blocks, nothing invented):
- [ ] **About** — approved headline, positioning statement, who-we-are copy, figures band (3 figures + sources, docs/18), four history milestones (year + title + line), mission/vision/values wording, legal-entity confirmation
- [ ] **Team** — team-page intro line, leadership intro, founder bio (Dipo Adagbada, docs/09 D), three team-member slots (name/role/bio/photo), culture copy
- [ ] **SMEs** — SMEs intro copy, per-service "what is included" lists (3 × 3), package names/prices/inclusions (docs/09 P — never invent a price)
- [ ] **Institutional** — intro copy, descriptions for Data Gathering and Foreign Company Set-Up, full service list (reserved frame, docs/09 P)
- [ ] **Capital** — intro copy, descriptions for both named services, risk information + full service list (reserved legal frame, docs/21)
- [ ] **Editorials** — intro line, editorial policy copy (docs/09 P, docs/13)
- [ ] **Contact** — intro line, confirmed contact details/hours, office address confirmation (TODO(legal))
- [ ] **Book** — who takes the calls + hours (docs/09 J), "who it is for" copy, booking-tool embed slot (TODO(tech), docs/09 J)
- [ ] **Careers** — whether careers stays on the site, what-we-look-for qualities, vacancies or closing statement (docs/09 P)
- [ ] **Closing CTA band** — appears on every interior page; heading/note are functional defaults ("Speak to the team" / "30 minutes, at a time that works for you."), flag if the owner wants different wording

## H. Items that need re-checking before use
- Library versions, CMS and tool pricing, and licence terms (GSAP, fonts) were not verified for this pack. Check on the day of installation.
- Browser support claims (scroll-driven animations, View Transitions) should be checked against current support tables before relying on them.
- The proposed palette and fonts are a recommendation, not an approved brand.
