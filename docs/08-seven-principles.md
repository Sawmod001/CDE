> **STATUS: NUMBERING SUPERSEDED (18 Dec 2026).** The authoritative acceptance checklist is `docs/08-quality-checklist.md`. The principles below may be referenced, but where they conflict with `DESIGN.md` or `docs/00`–`docs/22`, the pack wins.

# 08 — The seven principles, turned into acceptance criteria

*Source: `seven-principle-checklist (1).pdf` — "The seven-principle premium site checklist" (by Crawford).
The original text is reproduced faithfully in the WEAK/STRONG columns; the CDE column is
the build's acceptance test.*

> "These are not seven separate tricks. They are one skill wearing seven hats, all doing the
> same job: controlling where the visitor looks and what they feel while they look.
> The weak site is not ugly because the designer had no eye. Every one of these decisions
> just got left to chance."

That is exactly the diagnosis of cde.ac. Score today: **0 of 7 hold up** (see docs/01 §4).

---

## 01 · The hero section — *a complete pitch in one screen*

**WEAK** — Vague headline, no context, proof buried below the fold, and a soft link instead
of a button. The visitor lands with no idea what this is or why to trust it.

**STRONG** — Headline, context, proof and one obvious action, all visible without scrolling.
The visitor could decide from this screen alone, even if they never scroll.

### CDE acceptance criteria
- [ ] **Fits without scrolling at 1440 × 900 AND at 390 × 844.** Screenshot both; measure.
- [ ] Headline says what the firm does for whom — *not* a slogan.
      `YOUR BUSINESS IS OUR BUSINESS` demotes to the eyebrow; the H1 becomes a real claim.
- [ ] Context (a 46-character lead) sits directly under the H1.
- [ ] Proof is inside the hero: real numbers (`6 services · 33 briefings · 4 markets · 15+ years`).
- [ ] **One** obvious action: `Book your 300-second call` — copper, 52 px tall, outcome-named.
- [ ] No cookie banner covers the action at any viewport ≤ 430 px.
- [ ] The visitor can decide without scrolling. Test: show the screenshot to someone for
      3 seconds, hide it, ask "what does this company do and what should you click?".

---

## 02 · Visual hierarchy — *decide what the eye sees first*

**WEAK** — Everything the same size and weight, so the eye has nowhere to land and the page
reads as one grey block of noise.

**STRONG** — The most important thing is biggest and boldest, then each step down is quieter.
Squint at it and you can still tell what leads.

### CDE acceptance criteria
- [ ] Six identical service cards become **one numbered ledger** — the index leads, the eye walks 01→06.
- [ ] Ten equal "Why CDE" paragraphs become **three pillars**; the rest move to `/why-cde/`.
- [ ] Editorial section is **2 featured cards + 1 list**, not a 6-up grid.
- [ ] Exactly one `Display` (`--step-4` or larger) per section. Two competing = fix it.
- [ ] The copper CTA is the highest-salience object in its chapter — copper appears ≤ 2× per viewport.
- [ ] **Squint test:** blur the page to 20 % — one focal point must remain obvious per chapter.
- [ ] Type steps strictly decrease: `--step-6 → 5 → 4 → 3 → 2 → 1 → 0 → -1`. No orphan sizes.

---

## 03 · Whitespace — *space is what looks expensive*

**WEAK** — Every gap filled because empty space feels wasted. Nothing breathes, nothing
stands out, and the page reads as busy and amateur.

**STRONG** — Generous padding round the text and real gaps between sections. When a section
feels off, the answer is more space, not more stuff.

### CDE acceptance criteria
- [ ] Section spacing comes only from `--section-y` (`clamp(4.5rem, 2.5rem + 7vw, 9rem)`).
      No custom values anywhere.
- [ ] Inner spacing uses the 4/8/12/16/24/32/48/64 scale — no other numbers exist.
- [ ] Body measure capped at 68ch; headlines at 22 ch — long lines are a whitespace failure.
- [ ] Chapter changes (ink ↔ bone) get `--section-y` **plus** a hairline, never a butt joint.
- [ ] Density audit: any section whose content-to-air ratio exceeds ~60 % gets a section removed or split, not squeezed.
- [ ] **Rule of thumb applied:** when a review says "this feels off", the fix is *more space*.

---

## 04 · Contrast and colour — *the biggest visible upgrade*

**WEAK** — Light grey text that strains the eye, and a key button that blends into everything
around it. A button people cannot see may as well not exist.

**STRONG** — Text reads comfortably, the palette stays calm, and the one action you most want
clicked is the highest-contrast thing on the page.

### CDE acceptance criteria
- [ ] Every text pair computed and asserted ≥ 4.5:1 (≥3:1 for large/graphical). Values in docs/02 §3.6.
- [ ] Lighthouse colour-contrast failures = **0** (today: failing).
- [ ] The palette is calm: ink + bone + **one** accent. No teal gradient, no pink CTA.
- [ ] Copper (`#E08A4B`) is the *only* saturated colour on the site, so it is automatically
      the highest-salience object wherever it appears — at **7.3:1** with its ink label.
- [ ] CTA label contrast ≥ 4.5:1 in **both** surfaces (7.3:1 on ink and on bone).
- [ ] `ink-400` (4.6:1) never used below 16 px.
- [ ] `prefers-contrast: more` strengthens borders and secondary text.
- [ ] Colour is never the sole carrier of meaning (errors also get an icon + text).

---

## 05 · Social proof placement — *put it at the point of doubt*

**WEAK** — A testimonials page nobody clicks, or a wall of quotes parked far from any
decision. The proof exists but does no work.

**STRONG** — Logos in the hero, the testimonial next to the price, the review score on the
thing being decided. Proof sits exactly where the worry lives.

### CDE acceptance criteria
- [ ] **Proof in the hero:** the stats row (`6 · 33 · 4 · 15+`) sits above the fold.
- [ ] **Testimonial immediately after the service claims** (Chapter 6), not in a sidebar or a
      separate page — because *that* is where the doubt lives.
- [ ] One large, fully attributed quote: real name, role, company, engagement context.
      **Anonymous quotes are not published** — an unattributed testimonial is worthless.
- [ ] **Founder face** appears as proof of accountability (Chapter 8).
- [ ] Numbers are defensible. If a stat can't be defended in a client call, delete it.
- [ ] **Delete** `MODERN – THEMES / Nevinee Acotanza` and the Unsplash team cards —
      they are demo data and they *destroy* trust rather than build it.
- [ ] Where the decision is made (the booking form), repeat one proof line directly beside it.

---

## 06 · Typography — *restraint reads as control*

**WEAK** — Four or five fonts fighting each other and a decorative face on the body text.
Zero consistency, and nobody can read it comfortably.

**STRONG** — One or two fonts across the whole site, a clear size order that matches the
hierarchy, and clean readable body text. Personality stays in the headline.

### CDE acceptance criteria
- [ ] **Exactly two families:** Instrument Serif (display) + Inter (body/UI).
      Labels use Inter with `tabular-nums` + uppercase + tracking — **not** a third family.
- [ ] Font payload ≤ 100 KB, self-hosted, latin subset, metric-matched fallback → CLS 0.
- [ ] One documented fluid scale (`--step--2` … `--step-6`); no ad-hoc `font-size` anywhere.
- [ ] Line-height and tracking per role are fixed in docs/02 §4.3 and not varied per page.
- [ ] Body ≤ 68ch, headlines ≤ 22 ch, `text-wrap: balance` on headings.
- [ ] Personality lives in the display face, used at most once per section, with the italic
      used **once per section maximum** for a single word.
- [ ] The Yoruba tagline appears in the footer descriptor — **not** in `<title>`.

---

## 07 · Mobile — *where most of them actually land*

**WEAK** — Built and checked on a big monitor, bolted onto mobile at the end. Text too small,
buttons too close, things spilling off the edge.

**STRONG** — Checked on a real phone, held in one hand, before it ships. You can read without
zooming and tap the main button with your thumb cleanly.

### CDE acceptance criteria
- [ ] **Designed mobile-first**, not adapted. The hero is composed at 390 px before 1440 px.
- [ ] Verified on a **real device** (not an emulator) before every release — hero, ledger, drawer, booking.
- [ ] Zero horizontal scroll at **320 px** and at **400 % text zoom**.
- [ ] Every `<img>` has intrinsic dimensions → **CLS 0** (today: 22 of 30 missing).
- [ ] Touch targets ≥ 44 × 44 px; adjacent targets ≥ 8 px apart.
- [ ] Primary CTA is `width: 100%`, ≥ 56 px tall, inside the thumb zone.
- [ ] Uppercase/letter-spaced eyebrows wrap cleanly at 320 px (the current
      `5 MINS CONSULTATION FREE!!` overflows).
- [ ] Cookie banner is a bottom sheet ≤ 240 px and never covers the hero CTA.
- [ ] Drawer: focus-trapped, `Escape` closes, background `inert`, body scroll locked.
- [ ] Landscape 844 × 390 works without forcing a vertical scroll trap.

---

## The seven, on one page

| # | Principle | CDE's single hardest test | Status today |
|---|---|---|---|
| 01 | Hero | Can someone decide in 3 seconds without scrolling? | ✗ |
| 02 | Hierarchy | Squint test — does one thing lead? | ✗ |
| 03 | Whitespace | Is `--section-y` the only section gap? | ~ |
| 04 | Contrast | Is the CTA the most salient object, ≥4.5:1? | ✗ |
| 05 | Proof | Is the testimonial next to the claim it supports? | ✗ |
| 06 | Typography | Are there exactly two families? | ✗ |
| 07 | Mobile | Does it work one-handed on a real phone at 320 px? | ✗ |

---

# Beyond the seven — the wider principle set

The seven are the *visible* layer. These are the ones underneath, all of which the current
site violates and the rebuild encodes as rules.

## A. Cognitive laws

| Law | What it says | How CDE encodes it |
|---|---|---|
| **Hick's Law** | More choices = slower decision | One CTA per chapter; 4 nav items, not 9; booking form = 4 fields |
| **Miller's Law** | ~7 ± 2 chunks in working memory | Footer 4 columns × ≤6 items; ledger 6 rows; pillars 3 |
| **Jakob's Law** | Users prefer your site to work like ones they know | Standard header/footer, familiar card grammar, no novel navigation |
| **Fitts's Law** | Bigger + closer = faster to hit | 52–56 px CTA, thumb-zone placement, whole ledger row is one hit area |
| **Von Restorff** | The odd one out is remembered | Copper is the only saturated colour — it *is* the isolation effect |
| **Doherty Threshold** | Response < 400 ms keeps users engaged | Static HTML, ≤60 KB JS, transforms only, INP ≤ 200 ms |
| **Gestalt proximity** | Near things are grouped | Hairline + spacing do all the grouping — no boxes, no shadows |
| **Gestalt continuity** | The eye follows a line | The corridor line literally leads the eye through the page |
| **Aesthetic–usability** | Beautiful things are assumed to work | Whitespace, type scale and photography carry perceived quality |
| **Peak–end rule** | Experience = peak + ending | Peak = the ledger inversion; ending = the `300 SECONDS.` band + footer |
| **Recognition over recall** | Seeing beats remembering | Services shown as a list, not hidden in a menu; proof shown, not claimed |
| **Serial position** | First + last are remembered | Hero first, `300 SECONDS.` last, everything else in between |

## B. Conversion architecture

1. **One conversion event:** *the 300-second call.* Every chapter points at it. Nothing else competes.
2. **Name the offer, not the verb.** `Book your 300-second call` beats `Learn More` /
   `Explore More` / `Submit` — the current site uses all three.
3. **Consolidate the offer.** Today: `5 MINS CONSULTATION FREE!!` *and* `300 SECONDS!`.
   Pick one name, use it everywhere, never change it.
4. **Repeat the CTA at the moment of doubt** — after services, after proof, in the footer.
   Sticky bottom bar on mobile for service + contact pages.
5. **Reduce the ask.** 4 fields. Everything else happens on the call.
6. **Give an alternative path:** `or call +44 7796 191619` beside every booking button.
   Some people will never fill a form.
7. **Error prevention > error recovery.** Inline validation on blur, clear required markers,
   no silent failures, `role="alert"` on failure.
8. **Measure the funnel:** hero CTA → form open → submit → success. Four events, that's all.

## C. Trust architecture (specific to CDE)

CDE sells equity, offshore structures and ownership transfers. Trust is the conversion variable.

| Signal | Action |
|---|---|
| **Real people** | Founder photo + bio; only real team members; no stock faces |
| **Real address** | Fix the contradiction (footer vs contact page) and publish one verified address |
| **Real registration** | Company number + VAT in the footer if they exist — never invent one |
| **Real proof** | Named testimonials, defensible numbers, case outcomes |
| **Editorial authority** | 33 articles → keep publishing; proper bylines, dates, `Article` schema |
| **Regulatory language** | State what is and isn't regulated; add a disclaimer on offshore/equity pages |
| **Privacy** | `/privacy/`, `/terms/`, `/cookies/` live at launch — **currently missing entirely** |
| **Contact reality** | Working form, monitored inbox, response-time expectation stated |
| **Consistency** | One offer name, one address, one phone, one logo, one voice — everywhere |

## D. Content principles

- **Write for the visitor's problem, not the firm's org chart.** "Offshore Registration" is
  the firm's word; "Set up a company where the tax and rules work for you" is the visitor's.
- **One idea per paragraph.** 68ch measure, 2–4 sentences.
- **Front-load the value.** First sentence of every section must survive being read alone.
- **Delete, don't decorate.** The strongest edit available to this site is removal:
  demo testimonials, stock team, empty "Affiliates" column, placeholder prose, `#` links.
- **Consistency beats novelty** in copy: one voice, one offer name, one set of terms.

## E. Layout principles (research summary)

1. **Chapter, don't catalogue.** Alternating ink/bone chapters give rhythm; a single flat
   surface gives a wall. Current site: one flat teal gradient.
2. **Asymmetric editorial splits (7/5, 8/4) beat equal columns** — equal columns are the
   visual signature of "no decision was made".
3. **Rows beat cards** for lists of six or more.
4. **Hairlines beat shadows** for an institutional read.
5. **One ornament per system.** CDE's is the corridor line. Everything else is structure.
6. **Full-bleed chapters, constrained content.** Colour breaks out to the viewport edge;
   text stays at 1240 px. That contrast is what makes a page feel designed.
7. **Density tiers** (airy / normal / tight) create pace — flat density is what makes a
   page feel long even when it's short.

---

# The standard this project is held to

> Tighten these on purpose and the whole thing looks like a premium agency built it.

Every item above is a checkbox in CI or a line in a review. If a decision isn't in one of
these documents, it hasn't been made yet — make it here first, then build it.
