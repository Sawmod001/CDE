# 13. Editorials (blog): migration and article template

## 1. What exists today

Observed on cde.ac/blog/ (called "Editorials" in the navigation):

| Fact | Detail |
|---|---|
| Volume | **33 posts** across 4 pages (10, 10, 10, 3). URL pattern for pages: `/blog/page/N/` |
| Date range | 1 April 2026 to 3 December 2026 (about 8 months; roughly one piece a week during the busiest months) |
| Post URLs | Sit at the site root: `cde.ac/<slug>/` (not under `/blog/`) |
| Authors | Shown as "capitaldipor" on most posts; "Chikaodinaka J.O" on several; one post credits "Chikaodinaka J.O & Dipo Adagbada". Many titles begin with "Dipo Adagbada –" or "Dipo Adagbada:" |
| Categories | Not shown on the cards. The site has at least Editorials, Vacancies and Global Outlook (category URLs `/category/editorials/`, `/category/vacancies/`, `/category/global-outlook/`) |
| Vacancies | 3 job postings are published as blog posts (2 in Lagos, 1 in London) and appear in the same feed |
| Article page | About 650 words, one block of five paragraphs, a header image, byline with avatar, no subheadings, no body images, no table, no pull quote, no reading time, no related articles, no share, no call to action; ends with a comment form. Tags are present (for example "startups", "senior management") |
| Listing | Single list of cards: thumbnail, title, author, date, truncated excerpt, "Know More" |
| Content value | Substantive: current figures (for example funding totals for African startups in 2026), practical frameworks, a recurring "Global Outlook" series, and a clear point of view |

The opportunity: the editorial archive is CDE's strongest asset for credibility and search. The new site can present it as a research library, with structure that is currently missing.

## 2. Target structure

```
/insights/                        index (featured, filters, search later)
/insights/<slug>/                 article
/insights/topic/<topic>/          topic landing pages (later)
/insights/series/global-outlook/  series page (recurring)
/careers/                         vacancies list
/careers/<slug>/                  vacancy page
```

### Taxonomy
- **Type** (one): Editorial, Global Outlook, (Vacancy is a separate content type and leaves the feed)
- **Topic** (one or more): Cash flow, Fundraising and capital, Exits, Operations and cost, AI and technology adoption, Compliance and regulation, Customer and markets, People and talent, Macro and global outlook, Africa and Europe
- **Region**: Africa, Europe, Both (optional)
- Keep the topic list short (8 to 10). Topics are written once by the editors, not free-typed.

## 3. Migration plan

> **Status (2 Jan 2027):** the 30 editorials (categories Editorials + Global Outlook) are imported in full into `content/editorials.ts` — complete bodies, original titles, dates and slugs — by `scripts/fetch-wp-posts.mjs` (REST export) + `scripts/import-editorials.mjs`. All 15 inline images are self-hosted in `public/images/editorials/` with written alt text. The 3 vacancies are excluded from the feed (separate content type, pending docs/09 K). The byline stays the neutral "CDE" and the provenance hold below still governs per-post confirmation.

**0. Provenance hold (new).** The project owner has said the authors shown on the posts do not match the owner's name and that the posts may not be CDE's own. Public records list a single company director, Oladipupo Adagbada (matching "Dipo Adagbada" on the team page), but the author names on the posts include the account name "capitaldipor" and "Chikaodinaka J.O", whose role at CDE is unknown. **No article is published on the new site until CDE confirms, per post, that CDE owns or may republish it and who the real author is.** `data/blog-redirects.csv` has a `provenance` column (all `to_confirm`). Posts that fail the check are not migrated; their old URLs redirect to `/insights/` instead of a new article. A single search for one article title in quotation marks found no exact match elsewhere, which proves little; a proper check compares each article against the wider web and against CDE's own records.

1. **Export.** WordPress admin access is not required: the posts are public, and with only 33 of them the text and images can be copied from the published pages (or from the public REST API if it is enabled). If a full export is wanted later, use the REST API (`/wp-json/wp/v2/posts`, `categories`, `tags`, `users`, `media`). Sanity's migration course uses the REST API rather than the WXR file, recommends application-password authentication with `context=edit` to receive raw block markup, pages through results (100 per page) and notes that security plugins can block API access. [verified: Sanity course]
2. **Import order:** authors, categories, tags, media, then posts (references must exist first). Use deterministic IDs and `createOrReplace` so the import can be re-run. [verified]
3. **Body conversion:** prefer the raw Gutenberg block markup to Portable Text; log any unhandled block types; check inline images and any shortcodes individually. [verified]
4. **Images:** upload each featured and inline image to the CMS, keep the WordPress ID as a reference, write alt text, and record the original file name. Apply the same grading and aspect ratios (3:2 cards, 16:10 featured).
5. **Authors:** until CDE confirms, the byline on migrated posts is the neutral "CDE" (no personal names, no "capitaldipor"). After confirmation, set the real author per post and remove the "Dipo Adagbada –" prefix from titles when the author field carries it. Keep a record of the original titles for redirects and search.
6. **Dates:** store original published and modified dates; show "Published" and "Updated" on pages.
7. **Vacancies:** move the 3 postings to the Vacancy type; mark closed ones as closed rather than deleting them (keeps the URL alive and tells search engines why it is gone).
8. **Redirects:** `data/blog-redirects.csv` lists all 33 old paths and the proposed new paths (same slug under `/insights/` or `/careers/`). Keeping slugs identical is the lowest-risk option. Category and pagination URLs are listed in docs/06. Test all of them after deploy.
9. **Editorial pass (recommended, not every post):** pick the 8 to 10 strongest pieces and give them subheadings, a short "Key points" box, one pull quote and a chart or table where the data supports it. The rest migrate as they are and can be improved later.
10. **Quality checks:** word counts match, no broken images, headings in order, meta titles and descriptions filled, canonical URLs set, structured data valid.

## 4. Article template

Layout (desktop, 12 columns): body at columns 3 to 10, text measure 40rem. Margin column (columns 11 to 12) holds sidenotes. Mobile: single column.

| Part | Spec |
|---|---|
| Header | Topic label (mono), title (`text-h1`, serif 300, balanced), standfirst (lead, 1 to 2 sentences), byline (author portrait 40px, name, role), published date, reading time ("6 min read") |
| Cover image | 16:10 below the header, mask reveal on load; caption and credit; alt text |
| Reading progress bar | 2px at top, per docs/11 section 7 |
| Key points | Optional boxed list of 3 bullets at the start (hairline above and below, no background box) |
| Body | Serif or sans? Use the body font at `text-body`, line height 1.65, 40rem measure; h2 in serif 300 with generous space above (`xl`) and `m` below; numbered section anchors for long pieces |
| Pull quote | Serif 300 at `text-h3`, hanging opening quote mark, gold-d rule on paper (gold on ink) |
| Data | Designed tables and a single chart style with direct labels; source line under every figure |
| Sidenotes | Desktop margin notes in `text-small` muted for sources and definitions; on mobile they collapse inline into a "Note" disclosure |
| Author box | Portrait, short bio, link to other pieces by this author |
| End call to action | Ink band: one sentence tied to the article's topic, primary button "Book a consultation" |
| Next and related | Next piece as a large row link; two related pieces by topic |
| Share | "Copy link" and email; no social widgets that load third-party scripts |
| Sticky mobile bar | Primary CTA only after 40% scroll, dismissible for the session |

SEO and sharing: `Article` structured data with author and dates, canonical URL, Open Graph image generated from the title, descriptive meta description (not the truncated excerpt), breadcrumb.

Print: a clean print stylesheet (no header or footer chrome, URL shown after links in `text-small`).

Comments: not carried over; the comment form is removed. Contact the author via the CTA instead.

## 5. Index page

- Featured piece (cols 1 to 7) plus two stacked (cols 8 to 12), then a three-column grid.
- Topic chips as filters (server-rendered, URL-based, for example `/insights/?topic=cash-flow`), no JavaScript-only filtering.
- Each card: image 3:2, topic label, title, date, reading time. Excerpts written by editors (about 20 words) instead of truncated text.
- Pagination with numbered links (server-rendered) or a "Load more" that also updates the URL.
- A recurring **Global Outlook** band at the top or in the sidebar: current issue and archive.
- Newsletter sign-up: optional; confirm with CDE (see docs/09).

## 6. Content operations

- A simple editorial checklist in the CMS: title, standfirst, topic, author, cover with alt text, key points, call to action variant, SEO fields.
- Statistics in articles should cite a source and a date; the CMS `Statistic` type can hold figures reused across pages.
- Publishing cadence is a decision for CDE; the template should work whether it is weekly or monthly.
