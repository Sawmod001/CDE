> **STATUS: SUPERSEDED (18 Dec 2026).** The authoritative home blueprint is `docs/06-pages-and-content.md` §3 (Home). This file is kept for history only — do not build from it.

# 03 — The complete homepage

Design target: **a complete pitch in one screen** (Principle 01), then a deliberate
descent where each section does exactly one job.

**Page length:** 9 chapters. No more.
**Every section answers one question a visitor is actually asking.**

---

## Chapter map

| # | Chapter | Surface | Question it answers | Primary action |
|---|---|---|---|---|
| 0 | Header + proof bar | ink → transparent | "Who is this?" | — |
| 1 | **Hero** | INK | "What do you do and why should I care?" | **Book the 300-second call** |
| 2 | Corridor proof strip | INK | "Where do you operate? Are you real?" | — |
| 3 | **Services ledger** | BONE | "Can you solve my problem?" | See the service |
| 4 | Method (4 stations) | INK | "What actually happens if I hire you?" | — |
| 5 | Why CDE — 3 pillars | BONE | "Why you and not a local firm?" | — |
| 6 | Proof — testimonial + numbers | BONE | "Has this worked for someone like me?" | — |
| 7 | Editorial / thinking | BONE | "Do these people actually know things?" | Read an article |
| 8 | Founder | INK | "Who is accountable?" | — |
| 9 | **Final CTA** | INK | "What do I do next?" | **Book the 300-second call** |
| 10 | Footer | INK | "How do I reach you?" | — |

Only **one** copper-filled button per chapter. Two maximum in the hero (primary copper + ghost).

---

## 0 · Header

```
┌──────────────────────────────────────────────────────────────────────┐
│  ⟨mark⟩ CDE        Services  Why CDE  Insights  About      [ Book a call ]│
└──────────────────────────────────────────────────────────────────────┘
```

- **Height:** 72 px desktop / 60 px mobile. `position: sticky`, `backdrop-filter: blur(12px)`.
- **States:** transparent over the ink hero (bone text) → on scroll past 40 px, becomes
  `ink-900 / 88%` with a hairline bottom border. Transition 200 ms.
- **Nav:** 4 items only. `Services` opens a **CSS anchor-positioned popover** listing the six
  services with their index numbers — not a mega-menu.
- **Right:** one copper `Book a call` button (compact, `--radius-sm`).
- **Mobile:** mark + hamburger. Drawer slides from the right, full height, `ink-900`,
  focus-trapped, `Escape` closes, body scroll locked. The copper CTA is pinned to the drawer bottom.
- **Active state:** a 1 px copper underline 6 px below the label, drawn on hover/focus.
- Skip link: `Skip to content`, first element in DOM.

**Announcement bar (optional, above header, 36 px):**
`● Now taking Q1 2027 advisory slots` — dismissible, remembered in `localStorage`.
Only shown when there is something true to say. Never a rotating carousel.

---

## 1 · Hero — "a complete pitch in one screen"

Everything below must be visible at **1440 × 900 without scrolling** *and* at **390 × 844**
on a phone. That is the acceptance test.

```
┌────────────────────────────────────────────────────────────────────────┐
│  eyebrow (mono, copper)                                                │
│  ─────────────────────────────────────────────────────────────────     │
│                                                                        │
│  H1 — max 16 characters per line, 3 lines:                            │
│  "We build the structure                                            │
│   African & European founders                                          │
│   scale ON."            ← "ON" in display italic, copper               │
│                                                                        │
│  lead (46ch): Capital, market entry, structure and exit —              │
│  handled by one team from Lagos to London.                             │
│                                                                        │
│  [ Book your 300-second call ]   [ See how we work → ]                  │
│   ▲ copper, 52px tall            ▲ ghost, hairline border              │
│                                                                        │
│  ───────────────── corridor line ──────────────────────────────        │
│  LON ●────────────── LGW ───────────── NYC ───────────── DXB           │
│                                                                        │
│  proof row (mono, ink-400):  6 services · 33 published briefings ·     │
│  4 markets · 15+ years combined                                       │
└────────────────────────────────────────────────────────────────────────┘
```

### Decisions
- **H1 replaces the slogan.** "YOUR BUSINESS IS OUR BUSINESS" is a rally cry, not a pitch —
  a stranger cannot act on it. The slogan survives as the **eyebrow**: `YOUR BUSINESS IS OUR BUSINESS` set in mono caps, 13 px, copper.
- **Context (the lead) sits directly under H1** — Principle 01 requires context above the fold.
- **Proof is in the hero** — Principle 05. The proof row is data, not logos: real numbers only.
  Client logos move to Chapter 2 once we have real ones.
- **One obvious button.** Copper, 52 px tall, 24 px horizontal padding, label =
  *the actual offer*: `Book your 300-second call`.
  (Naming rule: the CTA says what happens, never "Learn More" or "Explore More".)
- **The corridor line** is the hero's only ornament and carries the geography claim visually.

### Hero visual
Right half (desktop ≥1280): a single photograph, `4/5`, ink-treated, sitting on the ink field
with a hairline frame — or, if no real photo exists yet, **omit it entirely**.
A text-only hero with the corridor line is stronger than a stock photo.

### Motion (see docs/05)
1. 0 ms — eyebrow fades in (180 ms)
2. 80 ms — H1 reveals word-by-word from a clip mask, 60 ms stagger
3. 320 ms — lead + buttons fade up 12 px
4. 480 ms — corridor line draws, node travels to first station (700 ms)
5. 900 ms — proof row fades in
Total choreography ≤ 1.1 s. Reduced-motion: everything static, visible immediately.

### Mobile hero
- Stack: eyebrow → H1 (`--step-4`) → lead → **full-width copper CTA** → ghost link → corridor line (vertical or shortened to 3 stations) → proof row 2×2.
- CTA sits in the **thumb zone**, ≥ 56 px tall, `width: 100%`.
- No cookie banner may overlap it (see §8).

---

## 2 · Corridor proof strip

Full-bleed `ink-800`, 96 px tall. The one-liner that makes the firm feel real:

```
London  ·  Lagos  ·  New York  ·  Dubai          —— hairline ——  "One team. Four time zones."
```

- Four city names in mono caps, each with a local time (live, `Intl.DateTimeFormat`, updates every 60 s — cheap, and it *proves* the claim).
- Hairline separators. No flags (flags are political noise).
- If/when client logos are approved, they become a second row here — monochrome, `bone-300`.

---

## 3 · Services ledger — the signature interaction

**Replaces six identical cards** (Principle 02: decide what the eye sees first).

```
┌─────────────────────────────────────────────────────────────────────┐
│  eyebrow  WHAT WE DO                                                │
│  H2  Six ways in. One team through the whole run.                   │
│                                                                      │
│  01 ── Offshore Registration            Company formation,           │
│       └────────────────────────────────  banking, compliance    [→]  │
│  02 ── Business Introduction            Warm access to partners,     │
│       └────────────────────────────────  investors and buyers    [→]  │
│  03 ── Equity Financing                 Capital without debt,        │
│       └────────────────────────────────  plus the strategy behind it [→]│
│  04 ── Business Strategy                Direction, objectives,       │
│       └────────────────────────────────  and the path to them    [→]  │
│  05 ── SME Incubation                   Space, mentorship,          │
│       └────────────────────────────────  network and funding     [→]  │
│  06 ── Business Exit                    Selling, transfer or wind-up │
│       └────────────────────────────────  without losing value    [→]  │
└─────────────────────────────────────────────────────────────────────┘
```

### Rules
- Rows, not cards. Each row: **index (mono) → title (display, `--step-3`) → one-line outcome (body, ink-500) → arrow**.
- Row height 104 px desktop / auto mobile. Separated by `--border` hairlines.
- **One row is active at a time.** Hover/focus inverts the whole row to `ink-900` with
  `bone-100` text; the index turns copper; the arrow translates 6 px right.
- The active row's outcome text expands from 1 line to 2 (height transition 320 ms).
- **The row is a single `<a>`** covering the whole area — one tab stop, not three.
- Mobile: rows are `<details>`-style accordions OR plain links (choose links — simpler, faster).
  If accordion, the first one open by default.
- Section ends with a ghost link: `All services →` → `/services/`.

**Why this beats the old grid:** the eye lands on `01`, then walks. Hierarchy is structural,
not decorative. It also makes the six services read as a *lifecycle* rather than a menu.

---

## 4 · Method — "what actually happens if I hire you"

INK chapter. The corridor line becomes the stepper.

```
  ─────── ● ────────────── ○ ────────────── ○ ────────────── ○ ──────
  01 Diagnose              02 Design         03 Execute        04 Hand over
  We audit your            We build the      We run it with    You keep the
  workflows and            structure, the    your team,        framework —
  find the real            capital route,    not around it.    and we're a
  constraint.              the market plan.                   call away.
```

- Four stations, mono indices, display titles, 34-character descriptions.
- Only the station nearest the viewport centre is copper-filled; the rest are hollow rings.
  Driven by `IntersectionObserver` — no scroll listeners.
- Below: a single line of copy — *"Most firms stop at the plan. We stay until it runs."*
- No CTA here. This chapter's job is confidence, not conversion.

---

## 5 · Why CDE — three pillars (not ten)

The live site dumps **ten equal paragraphs**. Ten equal things means none of them matters.

**Cut to three.** The other seven fold into the three or move to `/why-cde/`.

```
┌───────────────────────────┬───────────────────────────┬───────────────────────────┐
│  01  Access to capital    │  02  Regulatory ease      │  03  Market access        │
│                           │                           │                           │
│  Debt-for-equity and      │  The rules that           │  Introductions into       │
│  third-party funding,     │  stall founders,          │  London, Lagos,           │
│  structured so growth     │  translated into          │  New York and Dubai —     │
│  doesn't cost you         │  a checklist you          │  warm, not cold.          │
│  the company.             │  can actually run.        │                           │
│                           │                           │                           │
│  [ image 3/2 ]            │  [ image 3/2 ]            │  [ image 3/2 ]            │
└───────────────────────────┴───────────────────────────┴───────────────────────────┘
```

- Display headline, 46-character body, one image each with a fixed `3/2` ratio.
- Cards are **not boxed** — separated by hairline verticals only.
- A `View all ten capabilities →` ghost link takes the rest to `/why-cde/`.
- Mobile: single column, images `16/9`, hairlines become horizontal.

---

## 6 · Proof — testimonial at the point of doubt

Principle 05: *proof sits exactly where the worry lives.* The worry here is
"will they actually deliver?" — so proof comes **immediately after the claims**, before editorial.

```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                      │
│  "  Their settling wouldn't have been easy without their            │
│     expertise. We hit the ground running on day one. "               │
│                                                                      │
│  ── portrait · Name · Role, Company · Engagement date                │
│                                                                      │
│  ───────────────────────────────────────────────────────────────     │
│  4      6      33       15+                                          │
│  exits  markets briefings years     ← tabular numerals, hairline top │
└─────────────────────────────────────────────────────────────────────┘
```

- **One** testimonial, set large (`--step-2`, display), with real name/role/company and a
  real engagement context. Not three small ones.
- If a client refuses a name: use the company + sector, or **don't publish it**. An anonymous
  quote is worth nothing.
- Stats row: 4 numbers, `--step-4`, `tabular-nums`, each with a mono label beneath.
  Numbers must be true and defensible. If a number can't be defended, remove it.
- **Replace** `MODERN – THEMES / Nevinee Acotanza` immediately.

---

## 7 · Editorial / thinking

This is CDE's strongest asset (33 real articles) and its E-E-A-T engine.

```
  eyebrow  BRIEFINGS
  H2  Based on in-depth research, backed by data.
                                    [ All briefings → ]

  ┌────────────────────────────┐  ┌────────────────────────────┐  ┌──────────────────┐
  │  [ 3:2 image ]             │  │  [ 3:2 image ]             │  │  LATEST          │
  │  EDITORIALS · 4 Dec 2026   │  │  GLOBAL OUTLOOK · 28 Sep   │  │  ──────────      │
  │  The Cash Flow Survival    │  │  Your Cloud Vendor Might   │  │  text-only list  │
  │  Blueprint for African     │  │  Be the Biggest Risk to    │  │  of 4 more with  │
  │  and European Founders.    │  │  Your Startup.             │  │  dates + cats    │
  │  Read →                   │  │  Read →                    │  │                  │
  └────────────────────────────┘  └────────────────────────────┘  └──────────────────┘
```

- **2 featured cards + 1 text-only list.** Not a 6-up grid — hierarchy again.
- Cards: category chip (mono, uppercase), date, title at `--step-2`, `Read →`.
- Images `3/2`, lazy, fixed aspect box.
- Category chips are links to `/insights/{category}/`.
- **Delete the "Vacancies" posts from the homepage** — job listings are not thought
  leadership and they dilute the section. They live at `/careers/`.

---

## 8 · Founder — accountability

INK chapter. The single most trust-building element available and it is currently buried.

```
┌──────────────────────────┬──────────────────────────────────────────────┐
│  [ portrait 4/5, ink-    │  eyebrow  WHO IS ACCOUNTABLE                 │
│    treated, hairline     │                                              │
│    frame ]               │  H2  Dipo Adagbada                          │
│                          │  Founder & Senior Business Consultant        │
│                          │                                              │
│                          │  body (46ch): Two decades of structuring     │
│                          │  capital, market entry and exits across      │
│                          │  Africa and Europe. Every engagement is      │
│                          │  reviewed by him.                            │
│                          │                                              │
│                          │  [ LinkedIn ]   [ Read his briefings → ]      │
└──────────────────────────┴──────────────────────────────────────────────┘
```

- **No stock photos. No Marcus Lee. No Priya Kumar** unless real people with real
  roles and real photos exist. If only Dipo exists, show only Dipo — one real face
  beats three fake ones.
- Full team, if any, lives at `/team/`.

---

## 9 · Final CTA

INK, full-bleed, `--section-y` padding, the loudest moment on the page.

```
  ┌──────────────────────────────────────────────────────────────────┐
  │                                                                   │
  │     300 SECONDS.          ← --step-6, display, bone-100           │
  │     Free.                 ← --step-6, display, copper             │
  │                                                                   │
  │     One call. Twenty minutes of straight answers on structure,    │
  │     capital, market entry or exit. No deck, no obligation.        │
  │                                                                   │
  │     [ Book your 300-second call ]   ·  or call +44 7796 191619    │
  │                                                                   │
  └──────────────────────────────────────────────────────────────────┘
```

- **Consolidate the offer.** Today the site says "5 MINS CONSULTATION FREE!!" *and*
  "300 SECONDS!" — pick **one name everywhere**: *the 300-second call*.
- Copper button, `min-height: 56px`, `min-width: 260px`.
- Phone number as a `tel:` link beside it, `bone-400` — a real alternative for people who won't book.
- The `300 SECONDS` line uses `--step-6` — this is the only place that step is used.

---

## 10 · Footer

```
┌──────────────────────────────────────────────────────────────────────┐
│  ⟨mark⟩ CDE                                                          │
│  Ojúse láti dáàbò bò                                   ← mono, bone-400│
│                                                                       │
│  Services        Company          Insights         Contact            │
│  Offshore        Why CDE          Editorials        +44 7796 191619   │
│  Introduction    Team             Global Outlook    corporate@cde.ac  │
│  Equity          Careers          Vacancies         London · Lagos    │
│  Strategy        Contact                             New York · Dubai │
│  Incubation                                                          │
│  Exit                                                                │
│                                                                       │
│  ─────────────────────────────────────────────────────────────────    │
│  © 2026 CDE. All rights reserved.   Privacy · Terms · Cookies · Sitemap│
│  Registered in England & Wales, no. 00000000                          │
└──────────────────────────────────────────────────────────────────────┘
```

- Four columns desktop → 2 → 1 (accordion headers on mobile).
- **Affiliates column deleted** (it is empty today).
- **Every link real.** No `#`. If a social profile does not exist, remove the icon.
- Legal row must include **Privacy Policy** (does not exist today — see §8).
- Company registration number + VAT if available: this is a trust signal for a firm
  handling equity. If unavailable, omit rather than invent.

---

## 8 · Consent & cookie banner (replaces CookieAdmin)

- **Bottom sheet, not a modal.** 240 px max height on mobile, `ink-900`, hairline top border.
- Buttons: `Accept all` (copper) · `Reject all` (ghost) · `Manage` (text link).
  All three the same visual weight except copper on the primary — no dark patterns.
- **Loaded after `load` event**, injected as a deferred module. Never render-blocking.
- Preference stored in `localStorage`, re-shown only if policy version changes.
- Links to the new `/privacy-policy/`.
- **Acceptance test:** the banner must never cover the hero CTA at any viewport ≤ 430 px.

---

## 9 · Build-order for the homepage

1. Tokens + grid + type scale (docs/02) — **nothing else until this is signed off**
2. Header + skip link + focus states
3. Hero, static, no motion — pass the "one screen" test at 1440×900 and 390×844
4. Services ledger (the interaction that defines the site)
5. Method stepper
6. Remaining chapters in order
7. Motion layer last (docs/05) — never during layout
8. Consent banner + legal pages

---

## 10 · Acceptance checklist

- [ ] Hero fits in one screen at 1440×900 **and** 390×844 with no scroll
- [ ] Exactly one copper button visible per chapter (two in hero: primary + ghost)
- [ ] No `#` links anywhere in the page
- [ ] No placeholder/demo copy survives (`MODERN – THEMES`, `Marcus Lee`, `Priya Kumar`, "This section encourages…")
- [ ] Every `<img>` has `width`/`height` → CLS 0
- [ ] Every section has exactly one `h2`; the page has exactly one `h1`
- [ ] Squint test: hero has one obvious focal point
- [ ] Tab through the whole page: focus is always visible, order is logical, no traps
- [ ] Works with JS disabled (content readable, links working) — motion is the only casualty
- [ ] LCP image ≤ 160 KB, preloaded, `fetchpriority="high"`
