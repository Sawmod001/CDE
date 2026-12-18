# 18. Statistics, analytics and business intelligence (later phase, planned now)

Status: **planned, not built in the first release.** The first release ships with placeholder statistic blocks and the data model, so real numbers can be added later without redesigning anything. This file records the plan, what we need from CDE, and the rules.

Note on interpretation: the brief for this area was cut off after "there are two different things to consider". We take the two to be (A) statistics shown to visitors on the site and (B) analytics and business intelligence for CDE's own use. If a different split was meant, edit this file.

## 1. A. Public statistics and data storytelling

Purpose: show credibility with numbers CDE can stand behind, and turn CDE's research into something visitors return to.

### What the first release includes
- `Statistic` content type in the CMS: figure, label, unit, source name, source URL, period covered, **verified-on date**, owner. A figure without a source and date cannot be published.
- `StatBand` component (ink band, 3 to 4 figures, count-up once, tabular numerals) rendering placeholders marked `TODO(content)` until real figures exist.
- A chart style guide (below) and a table style, used first inside articles.

### What comes later (phase 2)
| Module | Idea | Needs |
|---|---|---|
| Proof band with live data | Figures on the home page pulled from the CMS | Confirmed CDE figures, owner, update cadence |
| **Africa and Europe funding tracker** | A page that summarises funding totals by period and sector, citing the original data provider, with CDE's commentary | Permission to reproduce or cite data; named, licensed source; a monthly update routine |
| Interactive charts in articles | Designed line and bar charts with direct labels, accessible data table beneath | Data files per article |
| Downloadable briefings | PDF of each Global Outlook issue | Brand-styled template, compliance sign-off |
| Market snapshot strip | Small strip of macro indicators on Insights | Licensed data feed or a manual monthly update |

### Rules for every number on the site
1. Every statistic has a named source, a link and a period ("Jan to Oct 2026"). No orphan numbers.
2. "CDE research" is used only for figures CDE calculated itself; everything else is attributed to its source.
3. Figures are reviewed by the author and a second person before publication; the CMS shows the verified-on date to editors and flags anything older than 6 months.
4. Do not publish projections or performance claims for investment activity without CDE's compliance review. CDE is a UK company that markets equity financing and fund-related roles; ask CDE's compliance adviser whether financial promotion rules affect wording on service pages and statistics. (This is a flag to check, not legal advice.)
5. Do not round in a way that changes meaning; keep units and currency explicit ("US$", "£", "₦").

### Caution already found
One CDE article states that African startups raised a particular total in the first ten months of 2026. Another outlet reported a different total for the same ten months, citing the Africa: The Big Deal data (about US$2.4 billion, down 12% on the same period of 2025, published 5 November 2026). Datasets use different definitions (for example, debt and deals above a size threshold), so both can be "right" but unlabelled differences damage credibility. Before any figure from an article is reused on a page, confirm its source and definition. This is why the style tile uses "00" placeholders instead of real numbers.

### Chart and table style
- One style: ink and muted greys, gold only for the single highlighted series; direct labels at line ends, no legends where avoidable; hairline gridlines; tabular numerals; title as a sentence stating the finding; source line beneath ("Source: ..., period").
- Accessible: a data table alternative beneath or behind a disclosure; descriptive text summary; colour is never the only cue.
- Build with a light library or hand-built SVG; avoid default chart-library themes. Load on demand.

### Information needed from CDE
- [ ] Which statistics CDE can stand behind, with sources and dates
- [ ] Which, if any, are CDE's own calculations and how they were produced
- [ ] Permission and licence terms for any third-party datasets to be shown
- [ ] Who maintains the figures and how often
- [ ] Compliance review owner for financial-promotion wording
- [ ] Appetite for a funding tracker and a monthly Global Outlook briefing

## 2. B. Analytics and business intelligence (for CDE's team)

Purpose: tell CDE what is working: which pages bring enquiries, which articles attract the right visitors, where booking drops off.

### First release (light)
- Privacy-first analytics (Plausible or PostHog, cookieless configuration) with the event list in docs/07 and docs/12.
- Server-side "booking confirmed" and "enquiry submitted" events.
- Search Console and Core Web Vitals field data reviewed monthly.

### Phase 2 (a simple dashboard)
| Question | Metric | Source |
|---|---|---|
| Which content brings leads? | Enquiries and bookings by landing page and article | Analytics plus CRM |
| Is the call-to-action working? | Click-to-confirm rate by placement | Events |
| Are we found? | Impressions, clicks, top queries | Search Console |
| Is the site fast? | LCP, INP, CLS (field) | Chrome UX data or analytics |
| Where do bookings come from? | Source and topic mix | UTM and referrer |
| Are we converting after the call? | Pipeline stage by source | CRM |

Delivery: a single internal dashboard (the analytics tool's own dashboards or a lightweight page behind login), no custom BI platform until needed.

### Phase 3 (only if the data justifies it)
Pipeline analytics in the CRM, content scoring, and a quarterly report generated from these sources.

### Information needed from CDE
- [ ] Which tools the team already uses (CRM, analytics, email)
- [ ] What decisions the team wants the numbers to support
- [ ] Who sees the dashboard
- [ ] Consent and data-retention policy (UK GDPR)

## 3. What the AI tool should do now

- Build the `Statistic` type and `StatBand` with placeholders.
- Do not invent any number, source or chart data.
- Leave the funding tracker, dashboard and BI items unbuilt; keep this file as the reference.
