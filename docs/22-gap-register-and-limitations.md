# 22. Gap register and limitations

A full read of the pack against what a finished, premium, launch-ready site needs. Status: **Covered** (spec exists and is usable), **Partial** (some spec, more needed), **Missing** (nothing yet), **Input** (needs information or an asset from CDE, then the spec follows).

## 1. Gap register

| # | Area | Status | Where | What is missing or next |
|---|---|---|---|---|
| 1 | Design tokens, fluid type and spacing, contrast | Covered | `styles/`, docs/01 to 03 | Re-run after the font decision |
| 2 | Layout and responsive patterns | Covered | docs/03 | Verify on real devices |
| 3 | Components | Covered | docs/04 | Build and review states |
| 4 | Motion and craft | Covered | docs/05, 11, 17 | Real-device performance test |
| 5 | Decoration system | Covered | docs/19, `assets/decor` | Check in the browser at several sizes |
| 6 | Hero | Covered (brief) | docs/16 | **Input:** director's concept and headline; photographs |
| 7 | Photography and image licensing | Partial | docs/16 | **Input:** who shoots or licenses; releases |
| 8 | **Logo and brand assets** | **Missing** | docs/20 | **Input:** vector logo, favicon set, OG image, name usage |
| 9 | **Legal entity details, privacy, cookies, terms, accessibility statement** | **Missing** | docs/21 | **Input:** adviser-written texts; company record status |
| 10 | **Regulatory and financial-promotion review** | **Missing** | docs/21 section 5 | **Input:** compliance adviser |
| 11 | Booking and calls to action | Covered (30-minute standard) | docs/12 | **Input:** video platform, hours, who takes calls, tool choice |
| 12 | Blog migration and article template | Covered | docs/13 | **Input:** provenance and authorship confirmation |
| 13 | Content (copy for pages, services, FAQs, case studies) | Missing | docs/06 | **Input:** CDE copy or a copy sprint |
| 14 | Team page content and photos | Input | docs/15 | Real people, bios, photos |
| 15 | Testimonials and client logos | Input | docs/15 | Names, permission |
| 16 | Statistics and data | Planned (later) | docs/18 | **Input:** verified figures and sources |
| 17 | Analytics and business intelligence | Planned (later) | docs/18 | Tool choice, dashboard needs |
| 18 | SEO and migration | Covered | docs/06, 13 | Search Console data for current rankings |
| 19 | Local SEO (Google Business Profile for offices) | Missing | none | Requires a real, staffed business address; decide after address confirmation |
| 20 | Email deliverability (SPF, DKIM, DMARC for the domain; sender domain for booking and form emails) | Missing | docs/07 mentions Resend only | **Input:** who controls DNS; configure before launch or confirmations land in spam |
| 21 | Domain, DNS, hosting accounts and ownership | Input | docs/09 F | Who owns what; avoid accounts in an individual's name |
| 22 | CMS roles, permissions, editorial workflow, staff training | Missing | docs/07 mentions roles briefly | Define who publishes, who approves; short training and handover |
| 23 | Backup, uptime monitoring, error alerts, incident contact | Partial | docs/07 (Sentry) | Add uptime check and a named contact |
| 24 | Performance on Nigerian and mid-range Android networks | Partial | docs/07, 11 | Test on throttled Slow 4G; see section 3 |
| 25 | Browser and device support policy | Missing | none | Define (see section 3) |
| 26 | Site search | Deferred | none | Add after launch if content volume justifies |
| 27 | Newsletter and email list | Input | docs/09 K | Decide; needs consent flow and a provider |
| 28 | Careers and application handling | Partial | docs/06 | Application form or email? Data retention |
| 29 | Press and media page | Missing | none | Only if CDE has press items |
| 30 | Languages (French) | Deferred | docs/09 E | Decide; affects routing and CMS |
| 31 | Accessibility testing with real users and assistive tech | Partial | docs/08 | Schedule manual passes |
| 32 | Error pages (404, 500), maintenance page | Partial | docs/19 (404 idea) | Build and write copy |
| 33 | Print styles | Partial | docs/13 | Articles and legal pages |
| 34 | Social profiles and sharing | Input | docs/20 | URLs; OG template |
| 35 | Launch plan, rollback, post-launch monitoring | Covered | docs/07 section 9 | Dates are CDE's |
| 36 | Governance: who approves copy and images; sign-off steps | Input | docs/09 G | Name the approver |
| 37 | Risk register | Missing | none | See section 4 |
| 38 | Version control, environments, CI, secrets handling | Partial | docs/07 | Create repository, branch rules, preview environments |
| 39 | Documentation for CDE staff (how to edit, publish, book, read analytics) | Missing | none | Write at handover |
| 40 | Test plan and acceptance criteria | Partial | docs/08 | Convert checklist into signed-off acceptance list |

## 2. Things that were never mentioned but must exist (summary)

1. A vector logo, favicon and sharing image.
2. Legal entity details in the footer, a privacy notice, cookie policy, terms and an accessibility statement.
3. A compliance review of how the services are described.
4. A confirmed, current company record.
5. Email authentication so the site's emails reach inboxes.
6. A named owner for the domain, hosting and CMS accounts.
7. Real content for every page, from a person who can stand behind it.
8. Permission for every photograph, testimonial, client logo and statistic.
9. A plan for what happens after launch: monitoring, updates, who edits what.

## 3. Practical rules added by this review

**Network realism (Lagos and mobile).** Part of the audience will browse on mid-range Android phones over variable mobile connections. [judgement; not measured for CDE's visitors] Therefore:
- Budget the first load of the home page at about 1 MB transferred or less, with the hero image under 200 KB.
- Test in Chrome DevTools with the Slow 4G profile and 4x CPU throttle, and on a real mid-range Android phone.
- Load fonts as WOFF2 subsets (`latin` and `latin-ext`), at most 4 files above the fold.
- No auto-playing video; images in AVIF or WebP with explicit sizes; defer all third-party scripts.
- Serve through a CDN with edge caching; check the nearest edge locations to Lagos for the chosen host before committing.
- Provide a lightweight, useful page if scripts fail (core content without JavaScript).

**Browser support policy (proposal).** Last two major versions of Chrome, Edge, Safari and Firefox; Samsung Internet; iOS Safari two latest majors; Android Chrome. Features used progressively (scroll-driven animation, view transitions) must degrade gracefully.

**Email.** Use a dedicated sending subdomain (for example `mail.cde.ac`) with SPF, DKIM and DMARC records set up before launch; test confirmation emails to Gmail, Outlook and Yahoo. [standard practice]

## 4. Risk register (starter)

| Risk | Impact | Mitigation |
|---|---|---|
| Company record issue (strike-off notice or overdue filing) | Credibility, legal | CDE confirms and resolves before launch; legal footer matches the register |
| Regulated-activity or financial-promotion exposure | Legal | Adviser review; neutral wording; disclaimers |
| Migrated articles whose ownership is unclear | Copyright | Provenance check before each post is published |
| Unverified statistics | Credibility | Source and verified-on date required; no orphan numbers |
| Logo not available as vector | Brand quality | Obtain original or commission a redraw |
| No real photography | Looks generic | Commission or license early; placeholders until then |
| Stock-style team photos migrating by mistake | Credibility | Team content only from CDE-supplied files |
| Slow performance on mobile networks | Conversion, SEO | Budgets and throttled testing |
| Emails landing in spam | Missed enquiries | SPF, DKIM, DMARC, test sends |
| Single person holds all accounts | Continuity | Company-owned accounts, documented access |
| Copy never arrives | Launch delay | Copy sprint with CDE; `TODO(content)` blocks tracked |
| Scope growth (all 12 techniques, funding tracker) | Delay | Priority order in docs/17 and docs/18 |

## 5. Limitations of this pack and of the research behind it

Be clear about what this work can and cannot claim.

- **Not seen on a real device.** The style tile was rendered in a desktop browser engine at two widths. No physical phone, no assistive technology, no slow network test has been run.
- **No real content.** Copy, photographs, figures, team, testimonials and logo are placeholders or unseen.
- **Logo never viewed.** The tools could not open the logo file, so the logo design is unknown to this pack.
- **Fonts not all rendered.** Fontshare candidates could not be loaded in this environment; only Newsreader and IBM Plex were rendered.
- **Pinterest not browsed.** The search terms are suggestions; no boards were viewed. Pinterest images cannot be used on the site.
- **Some sources not opened.** A LinkedIn page for the director was blocked to automated reading; Nielsen Norman Group duration figures and the Cal.com React components were not read; Fontshare's own licence text was not read.
- **Legal material is orientation, not advice.** Items in docs/21 are summaries from guidance pages and a vendor article, not statutes or legal opinions.
- **Public records may change.** The Companies House pages were read on 17 December 2026; they can differ from the current register.
- **Rate limits.** Research tools were rate-limited at points; some pages were read from stored copies a few hours old.
- **Library versions, prices and browser-support claims** are not verified; the AI tool must check them at install time.
- **Design judgement is labelled.** Where a recommendation is our judgement rather than a measured fact, docs mark it as such.
- **The AI-made-look risk is reduced, not removed.** It depends on real content, real photography and human art direction.

## 6. How to use this register

Before each phase in docs/00, check the rows for that phase. A row marked **Input** is a blocker for that part of the build: ask CDE, do not invent. Update statuses as inputs arrive.
