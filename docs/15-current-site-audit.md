# 15. Current site (cde.ac): what is there, what to carry forward, what to confirm

Observed 17 December 2026 by reading the live pages (some page reads came from a cache dated a few days earlier, so re-check anything that matters). This is an inventory for the build team, not a critique; its purpose is to make sure the new site keeps what works and fills what is open.

## 1. Platform and theme

- WordPress (generator tag reads "WordPress 7.2"), theme directory `pro-portfolio`, a cookie-consent plugin (CookieAdmin), and a slider plugin path (`/uploads/slider2/`). No page builder visible.
- Page title tag: "C.D-E – Ojúse láti dáàbò bò" (appears to be Yoruba; confirm wording and meaning).
- Footer credit: "Developed by CDE Tech", linking to wordpress.org.
- Visual style: a stock theme layout: hero slider, a grid of six identical service cards with one repeated icon, a testimonial block, a client logo strip, footer with empty "Affiliates" heading. The look is the theme's, which is the main reason a custom design will stand out.

- Brand and legal observations (details in docs/20 and docs/21): one raster logo (PNG), no favicon, no social sharing image, no meta description; no privacy, cookie, terms or accessibility links; no company legal name, registration number or registered office in the footer; footer icons link to generic social home pages. Public records list the company as CAPITAL DIPOR EXZIE LIMITED, number 15976368, with one director, Oladipupo Adagbada.

## 2. Navigation and pages

| Item | URL | Notes |
|---|---|---|
| Home | `/` | Sections below |
| Why CDE? | `/why-cde/` | Ten short support areas (access to capital, training, regulatory support, market access, co-working, shell company set-up, innovation support, financial incentives, networking, ecosystem), a "Talk To Us" link, a banner |
| Our Team | `/our-team/` | Three named people with photos and short bios |
| Editorials | `/blog/` | 33 posts; see docs/13 |
| Contact Us (button) | `/contact-us/` | Four-field form and contact details |
| Services (six) | `/offshore-registration/`, `/business-introduction-services/`, `/private-equity/`, `/strategic-planning/`, `/sme-incubation/`, `/business-exits/` | Short pages of about 600 to 700 words each, same template |
| Categories | `/category/editorials/`, `/category/vacancies/`, `/category/global-outlook/` | |
| Quick links "Team" | no link | In the footer |

## 3. Home page sequence (today)

1. Header: logo, Home, Why CDE?, Our Team, Editorials, "Contact Us".
2. Hero slider: banner "5 MINS CONSULTATION FREE", headline "YOUR BUSINESS IS OUR BUSINESS.", subline "Catch. Run. Touch Down.", button "Business Valuation" (no destination yet).
3. Services: six cards (Offshore Registration, Business Introduction, Equity Financing, Business Strategy, SME Incubation, Business Exit), each "Find Out How".
4. Editorials: tagline "Based on in-depth research, backed by data." with six items.
5. Portfolio: five client logos (no names in the markup).
6. Testimonial: one quote (Business Introduction, textile market entry).
7. "2026 Global Outlook": three articles.
8. "Why Us?": short paragraph on auditing workflows, fractional operations management and strategy restructuring.
9. Affiliates: heading only.
10. Footer: quick links, contact, four social icons, copyright.

## 4. What to carry forward (strengths)

- **The six services** and their names (confirm final naming; "Equity Financing" and "Private Equity", "Business Strategy" and "Strategic Planning" currently differ between card and page).
- **The editorial archive** (33 pieces, current data, clear point of view) and the **Global Outlook** series.
- **The free short consultation** as a conversion idea (docs/12).
- **The London and Lagos presence**: live vacancies in Lagos (fund management and business development) and London (internship).
- **Testimonial and client logos**, once names and permissions are confirmed.
- **Why Us / Why CDE** themes: ecosystem support, regulatory support, market access, shell company set-up, co-working, which are a richer story than the cards show.
- Tone of the headline copy: direct and energetic. The new site can keep the confidence and sharpen the specifics.

## 4a. Content mapping to the new site

| Today | New |
|---|---|
| Hero slider | Single strong hero (to be specified) |
| Six identical cards | Numbered service index rows |
| Editorials (list of cards) | Insights library with topics and Global Outlook series |
| Vacancies inside the blog feed | Careers section |
| Testimonial and logos | Proof band, only confirmed items |
| Why CDE page (ten short blocks) | About page with principles, ecosystem map, offices and team |
| Contact form only | `/book/` flow plus enquiry form |

## 5. Items to confirm before anything is carried over

The content below needs a decision or a source document from CDE. The build must not invent replacements.

| Item | What was seen | Needed |
|---|---|---|
| Office addresses | The contact page lists "188 Hood Avenue, Floor 3", "72 Kingsway Road, Office 5" and, in the footer and sidebar, "23 Miller Court, Conway" | The real office address(es) for London and Lagos, and how they should appear |
| Email | Displays "admin@cde.ac" and "corporate@cde.ac"; the footer link's target is a placeholder address (support@example.com) | Which address is public; one monitored inbox for the form |
| Phone | +44 7796 191619, shown twice | Confirm; add Lagos number if any; add WhatsApp if wanted |
| Hours | "9 AM to 6 PM" | Time zone (London or Lagos) and days |
| Team | Dipo Adagbada (Founder, Senior Business Consultant) plus two further profiles (Marcus Lee, Priya Kumar) using stock-style photos and placeholder social links | Who the real team is, approved photos, bios and links. Confirm whether the two additional profiles are real people |
| Testimonials | One on the home page (Nevinee Acotanza, Chief Operating Officer) and a different one on the Private Equity page (Emma Johnson, Chief Investment Officer) | Which are genuine and approved for publication, with company names |
| Client logos | Five logos, unnamed | Names and permission to show them |
| Social links | Point to the generic home pages of Facebook, Twitter, YouTube, Instagram | The real CDE profiles, or remove |
| Brand name | "C.D-E", "CDE", "Capital Dipor-Exzie", "CDE Tech" appear | The official name usage on the site, in legal text and in the footer |
| Tagline | Yoruba phrase in the title tag; sports metaphor "Catch. Run. Touch Down." on the hero | Keep either? Yoruba wording and translation if kept |
| Business Valuation | Hero button with no destination | What it is and where it should lead |
| Affiliates | Empty heading on every page | Content or remove |
| Author names | Posts carry the account name "capitaldipor" and other names; the owner says they do not match | Provenance and real authorship per post (docs/13 section 3, step 0) |
| Imagery | Stock photos; one image is named like a screenshot | Real photography brief (docs/09) |
| Service naming | Card names differ from page titles | Final names |

## 6. Technical notes for the migration

- Old URLs are listed in docs/06 and `data/blog-redirects.csv`.
- Export posts, categories, users and media via the WordPress REST API (docs/13).
- The existing cookie-consent categories (necessary, functional, analytical, advertising, unclassified) tell us trackers may be present; list what is actually used before writing the new cookie notice.
- Page copy for the six services is short and generic in places; plan a copy pass with CDE (each page needs who it is for, process, a typical engagement, and a FAQ).
- Search Console and analytics for the live site should be checked before launch to protect the pages that already rank.
