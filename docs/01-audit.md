> **STATUS: SUPERSEDED (18 Dec 2026).** The authoritative audit is `docs/15-current-site-audit.md`. This file is kept for history only — do not build from it.

# 01 — Audit of the current site (cde.ac)

*Evidence gathered 17 Dec 2026: live HTML, WordPress REST API, Lighthouse, Chromium trace, source inspection.*

---

## 1. What the firm actually is

Extracted from the live site and the REST API — this is the source of truth for content:

| | |
|---|---|
| **Name** | C.D-E. WordPress author slug is `capitaldipor`; one editorial is titled *"…THE CAPITAL DIPOR-EXZIE APPROACH"*. Working expansion: **Capital Dipo · Exzie**. Needs confirming with the client. |
| **Positioning** | Business consultancy for founders, investors and government — start-up support, capital, market entry, exits. |
| **Founder** | **Dipo Adagbada**, Founder / Senior Business Consultant. Also the byline on ~20 of 33 editorials. |
| **Base** | London. Footer: `23 Miller Court, Conway`. Contact page: `188 Hood Avenue, Floor 3` + `72 Kingsway Road, Office 5`. **These contradict each other.** |
| **Reach** | Lagos, London, New York, Dubai (stated in Business Introduction copy). |
| **Tagline (Yoruba)** | `Ojúse láti dáàbò bò` — used as the `<title>` suffix. |
| **Services (6)** | Offshore Registration · Business Introduction · Equity Financing · Business Strategy · SME Incubation · Business Exit |
| **Why CDE pillars (10)** | Access to Capital, Training & Education, Regulatory Support, Market Access, Co-Working Spaces, Shell Company Set-up, Innovation Support, Financial Incentives, Networking, Supportive Ecosystem |
| **Content engine** | **33 posts**: 25 Editorials, 5 Global Outlook, 3 Vacancies. This is a genuine asset and the strongest thing on the site. |
| **Team** | Dipo Adagbada (real photo) + **Marcus Lee** and **Priya Kumar** — both Unsplash stock photos, both with `LinkedIn / X / Dribbble` all pointing to `#`. **Almost certainly theme demo content.** |
| **Testimonial** | "MODERN – THEMES / Nevinee Acotanza / Chief Operating Officer" — **100% theme demo data**, still live on the homepage. |

---

## 2. Technical findings

### Stack
```
WordPress 7.2 · PHP 8.5.13 · LiteSpeed
Theme: pro-portfolio v1.0.1   (bought/NULL Nulled portfolio theme)
Plugins: Smart Slider 3, Contact Form 7, CookieAdmin, autopost-ai, wp-emoji
Fonts: Lato 300/400 + Lora 300/400  (Google Fonts, render-blocking CSS)
```

### Measured problems

| Problem | Evidence | Impact |
|---|---|---|
| **250 KB HTML document** | `250,624` bytes on `/`; every inner page 171–221 KB | Largest single blocker to LCP. Inline CSS + theme markup bloat. |
| **51 network requests** | Chromium network list | Below the fold assets competing with the LCP image. |
| **22 of 30 images have no `width`/`height`** | DOM audit | Guaranteed **Cumulative Layout Shift** > 0.1. |
| **No meta description** | Lighthouse SEO failure | 83/100 SEO. Snippets are scraped from body text. |
| **No `<h1>` on inner pages, heading soup on home** | Home: `H2` used for section titles *and* for the slider line "Catch. Run. Touch Down."; `H3` carries article titles | Screen-reader navigation and SEO both damaged. |
| **Links with no accessible name** | Lighthouse failure | ~2 `href="#"` links + icon-only links. |
| **Colour contrast failures** | Lighthouse failure | Teal-on-white body text. |
| **`<title>` is wrong** | `C.D-E – Ojúse láti dáàbò bò` | Brand recall + CTR. Should be `{Page} — CDE`. |
| **No privacy policy page** | `/privacy-policy/` → not found | Cookie banner is running with nothing to point at. **Legal exposure.** |
| **No `portfolio/`, no `sample-page/`** | 404 | Fine — but confirms the theme's demo pages were half-deleted. |
| **Footer credit** | `Developed by CDE Tech (wordpress.org)` | Leftover link to wordpress.org. |
| **`mailto:` mismatch** | Display `admin@cde.ac`, href `mailto:support@example.com` | Theme default, never changed. |
| **Social links** | `facebook.com/`, `twitter.com/`, `youtube.com/`, `instagram.com/` | Theme defaults. Clicking them leaves the site. |
| **Address inconsistency** | Footer vs Contact page disagree | Trust killer for a firm that handles equity and offshore structures. |
| **Cookie banner** | CookieAdmin, blocks first paint of hero on mobile | Third-party JS loaded before consent is resolved. |
| **Emoji script** | `wp-emoji-release.min.js` | 4 KB of JS doing nothing. |
| **`autopost-ai` inline-images.css** | loaded site-wide | Evidence of AI auto-posting plugin in the critical path. |

### Trace (Chromium, desktop, warm)
```
longTasks 1 · longTaskBlocking 8.5 ms · RunTask 277 ms total (747 tasks)
ParseHTML 93 ms · EvaluateScript 29 ms · Layout 9 ms
```
JS is not the main problem. **Markup weight and image hygiene are.**

---

## 3. Content findings

### Empty / thin pages
- `offshore-registration/` — **renders title + footer only. Zero body content.** It is linked from the homepage as a primary service.
- `inquiry-form/` — a raw CF7 form plus FAQ copy that answers questions nobody asked
  ("What key information should I provide in my start-up inquiry?").
- All six service pages share the same AI-shaped skeleton:
  *headline → "Discover how…" → three equal sub-headings → "Learn More" → a second headline → three more equal sub-headings.*

### Template residue that must be deleted
1. `MODERN – THEMES` / `Nevinee Acotanza` testimonial (homepage).
2. `Marcus Lee`, `Priya Kumar` team cards (Unsplash + `#` socials).
3. *"This section encourages visitors to take action, such as signing up, subscribing…"*
   — literal placeholder prose, live on `/why-cde/`.
4. *"Explore our commitment to empowering start-ups… reveals the strategic vision…"* — placeholder on `/inquiry-form/`.
5. Logo strip: `logo-5.png … logo-1.png` from the theme — **not client logos**.
6. Service icons: all six services use the *same* `services.png`.
7. `Portfolio` section on the homepage showing theme demo logos.
8. `Why Us? / Affiliates / Quick Links` footer where **Affiliates is empty** and Quick Links
   contains dead `Team` / `Editorials` / `Contact Us` entries.
9. "Sport" breadcrumb fragment above the hero slider.
10. `5 MINS CONSULTATION FREE!!` (4 exclamation marks) vs `300 SECONDS!` on Contact —
    two different names for the same offer.

### The real assets worth keeping
- **The editorial engine** — 33 substantive articles, a genuine E-E-A-T signal. Migrate all of them.
- **Dipo Adagbada** as the human face of the firm. Currently buried.
- **The 10 Why-CDE pillars** — real substance, badly presented as a 10-item wall of text.
- **The six services** — a genuinely complete lifecycle (form → fund → enter → scale → incubate → exit).
- **The Yoruba tagline** — distinctive heritage. Belongs in the identity, not in `<title>`.

---

## 4. UX findings against the seven principles

| # | Principle | Verdict |
|---|---|---|
| 01 | Hero = a complete pitch in one screen | **FAIL.** H1 is a slogan ("YOUR BUSINESS IS OUR BUSINESS"), the sub-line is a rugby metaphor ("Catch. Run. Touch Down."), a cookie banner covers the button on mobile, and there is no proof above the fold. |
| 02 | Visual hierarchy | **FAIL.** Six identical service cards, ten identical pillar paragraphs, three identical testimonial/insight blocks. Nothing leads. |
| 03 | Whitespace | **PARTIAL.** The theme has padding but no *rhythm* — sections butt together with no breathing gap and no chapter change. |
| 04 | Contrast & colour | **FAIL.** Lighthouse flags contrast. CTA is pink text on a white pill floating on a teal gradient — the button is the *least* deliberate thing on screen. |
| 05 | Social proof at the point of doubt | **FAIL.** One demo testimonial, parked below six services, next to nothing. No logos, no numbers, no case results. |
| 06 | Typography | **FAIL.** Lato + Lora from the theme, plus theme-default heading sizes; four different voices (slogan, metaphor, serif, sans) fighting. |
| 07 | Mobile | **FAIL.** 22 images with no intrinsic size → CLS; cookie banner over the hero; `5 MINS CONSULTATION FREE!!` set in wide letter-spaced caps that will overflow at 320 px. |

**Score: 0 of 7 hold up.** That is not a design problem — it is a *decisions-were-never-made* problem.
The rebuild's job is to make each of the seven deliberately.

---

## 5. What "premium" has to mean here specifically

CDE sells **trust in structurally risky things**: offshore entities, equity, ownership transfers.
A generic "clean modern SaaS" look actively hurts — it reads as a landing page, not a firm.

Premium for CDE = **institutional permanence + editorial intelligence + one sign of life.**

Three things the current site has that a premium rebuild must *not* repeat:
1. **Stock photography of strangers** as team members — replace with real people or don't show a face.
2. **Equal-weight everything** — a firm with 6 services and 10 capabilities must show judgement about what matters.
3. **Slogan-first copy** — replace "YOUR BUSINESS IS OUR BUSINESS" with a sentence that tells a stranger what happens when they hire CDE.
