# 12. Calls to action and the booking flow

## 1. What exists today (observed on cde.ac)

- Header button "Contact Us" leads to a page with a 4-field form (name, email, subject, message optional).
- No scheduling tool anywhere. The offer "5 minutes consultation free" (shown on the hero and the contact page as "300 seconds, free for first callers") points to the contact form, a phone number and email addresses.
- Hero button "Business Valuation" currently links to "#" (no destination yet).
- Service pages end with "Schedule Meeting", which links to the contact page. Other "Learn More" and "Explore More" buttons have no destination.
- Articles end with a sign-off and a comment form, and no action.

The opportunity: the firm already has a strong conversion idea (a free short consultation). The new site gives it a real booking path, a clear promise, and an action at the end of every page and article.

## 2. Decisions to confirm with CDE (see docs/09)

1. **Call length (decided 17 December 2026): the standard is a 30-minute consultation.** A 15-minute quick introduction stays available as an optional second event type. The old 5-minute offer is retired (five minutes is triage, not a meeting). Still to confirm: whether the consultation is free, and whether the 15-minute option is wanted at all.
2. **Primary action label.** "Book a consultation" is used everywhere (add "free" only if CDE confirms it is free). One label, site-wide.
3. **Who takes the call**, and which cities' hours. Today's hours read "9 AM to 6 PM" with no time zone.
4. **Business valuation.** Is it a separate offer (a short valuation request) or the same booking? If separate, it needs its own short intake form and page.
5. **Channels.** Is a messaging channel (for example WhatsApp) acceptable for first contact? Many Lagos-based enquirers prefer it; decide with CDE. [judgement]

## 3. CTA hierarchy (one verb, used everywhere)

| Level | Label (placeholder) | Where |
|---|---|---|
| Primary | Book a consultation | Header (desktop), hero, end of every service page, end of every article, closing band on home, footer, mobile sticky bar |
| Secondary | Send an enquiry | Contact page form for people who do not want a call |
| Tertiary | Read the latest insights / Explore services | Text links only |

Rules:
- One primary button per band.
- The header button is visible at all times on desktop; on phones the menu holds it and a **sticky bottom bar** shows it on long pages (service pages and articles), 56px high with safe-area padding, hidden on the contact and booking pages and when the keyboard is open.
- The button label never changes between pages. Context goes in the sentence above it.
- Every CTA band has: one sentence that states the benefit, the button, one line of reassurance underneath (for example "No obligation. We reply within one working day.", only if true; add "Free" only if CDE confirms).

## 4. Where booking lives

Route `/book/` (recommended) plus `/contact/` for the enquiry form, offices and details. All primary buttons go to `/book/` or open the booking panel.

| Context | Behaviour |
|---|---|
| Desktop button click | Opens a right-hand **panel** (Radix Dialog) containing the scheduler; URL updates to `/book/` so it is shareable and the back button closes it |
| Phone button click | Navigates to `/book/` full screen (embeds in small modals are awkward on phones) |
| `/book/` page | Left column: promise, what to expect, who you will speak to (photo and name once approved), offices and time zones. Right column: scheduler. On phones: promise first, scheduler below |
| Direct links in emails and social | `/book/?topic=private-equity` pre-selects the topic |

## 5. The booking experience (step by step)

1. **Choose a call type**: large selectable rows, not a dropdown. "Consultation, 30 minutes" is pre-selected; "Quick introduction, 15 minutes" is the alternative.
2. **Pick a date and time.** Time zone detected automatically and shown clearly. Because CDE works between London and Lagos, show the slot in the visitor's zone and also a secondary line "10:00 London / 10:00 Lagos" when helpful (Lagos is UTC+1 all year; London is UTC+0 in winter and UTC+1 in summer, so the two offsets are equal in summer and differ by one hour in winter).
3. **Details** (keep to five fields): name, work email, company, area of interest (select: the six services plus "Not sure yet"), optional message. Phone optional. Consent line linking to the privacy notice.
4. **Confirm.** One primary button "Confirm booking".
5. **Confirmation screen:** date and time in the visitor's zone, who they will speak to, how it will happen (video link or phone), "Add to calendar", reschedule and cancel links, and a "What to prepare" list (three bullets).
6. **Email confirmation** (branded, plain text alternative) with the calendar invite. A reminder 24 hours before and 1 hour before. A short follow-up after the call with a link to relevant insights.

Reduce friction: no account, no password, no more than five fields, no marketing opt-in pre-ticked. [judgement; consistent with Cal.com positioning on conversion]

## 6. Technology choices

| Option | Pros | Cons |
|---|---|---|
| **Cal.com embed** (inline, floating pop-up, or element-click) [verified: Cal.com embed docs list these three types] | Free tier, quick to ship, handles time zones, reminders, rescheduling | Embedded iframe: styling is limited to theme options; scroll smoothing (Lenis) does not pass through iframes [verified] |
| **Cal.com with its React components or API** to build a custom UI | Fully branded, fits the design system | More work; check current documentation and licence terms before choosing, not verified here |
| Calendly or another tool CDE already pays for | Familiar to staff | Branding and performance vary |

Recommendation: start with the Cal.com inline embed on `/book/` and an element-click pop-up for buttons, themed in ink and paper, loaded only when the visitor interacts (never on first paint). Revisit a custom UI after launch if conversion data supports it. Keep the integration behind one component (`<BookingPanel />`) so the provider can be swapped.

Integration notes:
- Webhook from the booking tool to `/api/booking`, which creates or updates the contact in the CRM, tags the topic and source page, and emails the team.
- Server-side event for "booking confirmed" (more reliable than a browser event).
- Pre-fill name, email and topic when known (for example from the enquiry form).
- The embed iframe needs a descriptive `title`; focus must move into the panel on open and return to the triggering button on close.
- Consent: confirm whether the booking provider sets cookies and cover it in the cookie notice and privacy notice.
- Fallback: if the embed fails to load, show the enquiry form and the phone and email details right there.

## 7. Enquiry form (secondary path)

Fields: name, work email, organisation, country, area of interest, message, consent. Turnstile and a honeypot for spam. Success state with a clear next step and a response time stated only if CDE can keep it. Auto-reply email. Route to the same CRM.

## 8. Microcopy (placeholders; CDE approves final wording)

- Button: "Book a consultation".
- Promise: "A short conversation about your business and where we can help."
- Reassurance (only if true): "No obligation." Add "Free." only if CDE confirms the consultation is free.
- Below the scheduler: "Prefer to write? Send us an enquiry."
- Confirmation: "You are booked for {day}, {time}. We have sent the details to {email}."

## 9. Measurement

Events: `cta_click` (with placement), `booking_open`, `booking_confirmed` (server-side), `enquiry_submit`. Review monthly: click-to-confirm rate by placement, topic mix, no-show rate. No personal data inside analytics events.

## 10. Quality checklist for this flow

- [ ] Works with keyboard only and screen reader (focus trap, labelled iframe, return focus)
- [ ] Works on a 360px phone, including date picking
- [ ] Time zone correct and visible; tested for a visitor in Lagos and one in London, including across the clock change
- [ ] Confirmation and reminder emails render on phones and dark mode, with a plain-text version
- [ ] Booking works if scripts are slow or blocked (fallback visible)
- [ ] Every primary button across the site goes to the same place
