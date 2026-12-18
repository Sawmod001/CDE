# 21. Legal, compliance and trust pages

**This is a build specification and a flag list, not legal advice.** CDE should have a qualified adviser confirm each point. Findings below come from public records and guidance pages opened during research (17 December 2026); stored copies of some pages were a few hours old.

## 1. What the live site shows today

- No privacy policy, cookie policy, terms or accessibility links in the footer. The only policy-related link is the cookie plugin credit.
- No company legal name, registration number or registered office address in the footer. The only address shown there is "23 Miller Court, Conway"; the contact page lists two others.
- A cookie banner exists (Customize, Reject All, Save My Preferences, Accept All) with categories Necessary, Functional, Analytical, Advertisement, Unclassified.
- A contact form collects names, emails and messages, so personal data is processed.

## 2. Company record (public, Companies House)

| Item | Public record |
|---|---|
| Registered name | CAPITAL DIPOR EXZIE LIMITED |
| Company number | 15976368 |
| Type | Private limited company, incorporated 24 September 2024 |
| Registered office | Flat 4, 9 Morland Avenue, Croydon, England, CR0 6EA |
| Officers | One director listed: Oladipupo Adagbada (appointed 24 September 2024); this matches the "Dipo Adagbada" shown on the team page, to be confirmed by CDE |
| SIC codes | 70229 (management consultancy other than financial management), 82990 (other business support services), 84130 (regulation of and contribution to more efficient operation of businesses) |
| Filing status as shown on the page read | The company overview showed it as active with **an active proposal to strike off**, and a confirmation statement marked overdue (last made 23 September 2025; next due 7 October 2026) |

Why this matters for the website: the new site will display the company's legal details publicly, and visitors, investors and partners can check the same register. **CDE should confirm the current status with whoever handles its filings before launch**, and resolve any outstanding filing, because a strike-off notice, if live, would affect the business and the credibility of the site. The page may have changed since it was read; check the register directly (find-and-update.company-information.service.gov.uk, company 15976368).

Also note: the site refers to Lagos operations and vacancies. If a Nigerian entity trades there, its registration details (CAC) need to appear too. Nothing about a Nigerian entity was found in this research.

## 3. Mandatory website information (UK company)

From the guidance page read: every UK limited company website must show, easily visible and legible:
- full registered company name (including "Limited" or "Ltd")
- company registration number
- registered office address
- the part of the UK where it is registered (England and Wales)

If the site advertises services (Electronic Commerce Regulations), also show: a geographic address where the business is established, an email address plus another contact method, a VAT number if registered, and any professional body or regulator details where relevant. Missing details can be an offence under the Companies Act 2006 with fines for the company and each officer in default (the guidance page cites up to £1,000 plus daily fines).

**Build:** a legal block in the footer on every page and a full "Company information" section on the legal page:

```
Capital Dipor Exzie Limited. Registered in England and Wales, company number 15976368.
Registered office: Flat 4, 9 Morland Avenue, Croydon, England, CR0 6EA.   (confirm; see below)
```
Wording and the registered office address must match the Companies House record exactly. If CDE wants public-facing addresses to differ from the registered office (for example a London trading office), show both: "Registered office" and "Office". Do not publish a home address publicly unless CDE decides to; if the registered office is a residential flat, CDE may consider using a business address for the register.

## 4. Pages to build

| Page | Required? | Notes |
|---|---|---|
| Privacy notice | Yes (contact form, booking, analytics, careers) | UK GDPR; also covers Nigeria Data Protection Act if Nigerian residents' data is processed |
| Cookie policy and preferences | Yes | Granular choices; Reject as easy as Accept |
| Terms of use / website disclaimer | Recommended | States that content is general information, not advice |
| Regulatory and risk statement | Check with adviser | See section 5 |
| Accessibility statement | Recommended (a legal requirement for UK public bodies; good practice for firms) | WCAG 2.2 AA target, known gaps, contact |
| Complaints procedure | Check with adviser | |
| Fraud and impersonation warning | Recommended for any firm dealing in funding | "We never ask for money to release funds..." to be written by CDE |
| Company information | Yes | Section 3 |
| Careers privacy notice | Yes if applications are taken | Retention period, who sees applications |
| Modern slavery or other statements | Only if thresholds apply; ask adviser | |

## 5. Financial promotion and regulated-activity flag

CDE markets "Private equity" and "equity financing", introductions to investors, business exits, and has posted a fund-management trainee role. UK law restricts who may communicate an invitation or inducement to engage in investment activity: under section 21 of the Financial Services and Markets Act 2000 a person may do so only if they are an authorised person, if an authorised person has approved the promotion, or if an exemption applies (FCA page read). The company's registered SIC codes describe management consultancy and business support, not financial services.

**Action for CDE (not for the build team):** get written advice from a qualified compliance adviser or solicitor on (a) whether any of CDE's activities are regulated, (b) whether any page wording counts as a financial promotion, (c) what disclaimers and approvals are needed, and (d) whether a regulator or register reference must be displayed. Until then:
- the AI tool must not write claims about returns, performance, guaranteed outcomes or investment suitability;
- service copy describes advisory, introductions and support, in neutral terms;
- every service page carries a short placeholder disclaimer slot (`TODO(compliance)`).

## 6. Cookies, consent and data protection

**UK:** privacy notice needed for personal data; consent is generally needed for non-essential cookies, with some low-risk analytics permitted without consent where people are told and can opt out (guidance page read; confirm current rules with an adviser).

**Nigeria (NDPA 2023, per a vendor summary; not the statute):** consent must be freely given, specific, informed and unambiguous; privacy notice contents include the controller's name, address and contact, lawful basis, purposes, recipients, rights, retention and the right to complain to the regulator; cross-border transfers need adequate protection or another valid mechanism; breaches likely to cause high risk are notified within 72 hours; cookie banners need opt-in before non-essential cookies and equal prominence for reject; fines can reach ₦10 million or 2% of annual gross revenue for major-importance organisations and ₦2 million or 2% for others. **Check whether CDE must register with the Nigerian regulator as a controller of major importance** (thresholds in the summary include operating in sectors such as finance).

**Build rules**
- No tracking or non-essential cookie before consent, except a cookieless analytics setup that has been reviewed.
- Banner: visible without scrolling, categories, Reject equal to Accept, "Change preferences" link in the footer.
- Record consent (timestamp, version, choices) for forms that include a marketing opt-in; never pre-tick.
- Data processing agreements with Resend, the CMS, analytics, booking tool and CRM; list processors and regions in the privacy notice; document cross-border transfers (EU, UK, US, Nigeria).
- Retention periods: enquiries, bookings and job applications (for example, delete unsuccessful applications after a stated period).
- A named contact for data requests.

## 7. Testimonials, case studies and claims

- Publish only testimonials from real, named, consenting people with a company name; keep the written consent. UK rules ban fake or misleading reviews (the guidance page cites the DMCC Act, in force 6 April 2025).
- Case studies: client permission and anonymisation rules in writing.
- Statistics: source, date and definition for each (docs/18).
- No "best", "leading" or "guaranteed" claims unless provable.
- Photographs: model and location releases; stock licence covering website use.

## 8. Footer layout for legal information

Ink band, `text-small` in muted-dark, four lines maximum: company legal line, registered office, regulatory or disclaimer line (when confirmed), links (Privacy, Cookies, Terms, Accessibility, Company information, Change cookie preferences). Never lower than 13px, contrast 4.5:1 (muted-dark on ink is 6.15:1).

## 9. Open items

- [ ] Confirm status of the company record and resolve any filing issue
- [ ] Exact registered name and address to display, and any trading address
- [ ] Nigerian entity details (name, CAC number) if one operates
- [ ] Compliance adviser sign-off on regulated-activity and promotion wording
- [ ] Privacy notice, cookie policy and terms written by CDE's adviser (the build supplies the pages and layout)
- [ ] NDPC registration question for Nigeria
- [ ] Complaints and fraud wording
- [ ] Who is the named data contact
