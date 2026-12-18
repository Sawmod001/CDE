# 08. Quality checklist

Run before calling any page done, and in full before launch. Tick each item and keep evidence (screenshots, reports).

## Design fidelity
- [ ] Only tokens used; no arbitrary pixel, colour or font values
- [ ] One left edge per page; blocks align to the grid (check with `?grid`)
- [ ] Section padding from `section` / `section-lg`; spacing follows docs/03 section 5
- [ ] Headlines light serif (300/400), never bold; body Plex Sans 400
- [ ] Gold only as accent (about 5%); no gold text on paper; no gold focus on paper
- [ ] Alternating bands create rhythm; no two ink bands adjacent
- [ ] One signature moment per page; everything else quiet
- [ ] No shadows, gradients, glass, big radii, emoji, stock handshakes or globes
- [ ] Photography graded consistently, alt text written, art-directed crops on mobile
- [ ] No placeholder copy or invented facts; every `TODO(content)` listed in docs/09

## Responsive
- [ ] 320, 360, 390, 414, 768, 1024, 1280, 1440, 1920 checked: no horizontal scroll, no clipped text
- [ ] Phone landscape (for example 844×390) usable; hero not broken
- [ ] Header, mobile menu and footer behave per docs/03 section 7
- [ ] Safe-area insets respected (notched phones)
- [ ] Tables become stacked rows on phones
- [ ] 200% browser zoom and 400% zoom reflow (WCAG 1.4.10) work
- [ ] Text spacing override (line-height 1.5, paragraph 2x, letter 0.12em, word 0.16em) causes no loss

## Accessibility (WCAG 2.2 AA)
- [ ] One `h1` per page; heading levels in order; landmarks (`header`, `nav`, `main`, `footer`)
- [ ] Skip link works; focus visible everywhere; focus order logical; focus not obscured by sticky header (2.4.11)
- [ ] All interactive targets at least 44px (24px absolute minimum); 8px spacing
- [ ] Contrast met (see docs/02 table); UI boundaries 3:1
- [ ] Forms: labels, `autocomplete`, error summary, `aria-invalid`, `aria-describedby`; no CAPTCHA that needs puzzle solving (3.3.8)
- [ ] No drag-only interactions (2.5.7); no re-entering previously entered data (3.3.7)
- [ ] Images: meaningful `alt`, decorative `alt=""`; SVGs have titles where meaningful
- [ ] Menus, dialogs, accordions, tabs keyboard operable with correct ARIA (Radix defaults kept)
- [ ] `prefers-reduced-motion` honoured in CSS and JS; no auto-play over 5s without a pause
- [ ] `lang` attributes set; link text unique and descriptive; PDFs tagged and titled
- [ ] axe-core zero serious or critical issues; manual screen reader pass (VoiceOver, TalkBack)

## Performance (mobile, throttled)
- [ ] LCP < 2.5s, INP < 200ms, CLS < 0.1 (lab, then field data after launch)
- [ ] LCP element server-rendered, not lazy, not hidden by JS
- [ ] First-load JS within budget; animation libs only where used
- [ ] Images sized with `sizes`, AVIF/WebP, aspect ratios set
- [ ] Fonts: `next/font`, no layout jump when blocked
- [ ] No third-party script blocking render; Cal.com and maps load on interaction
- [ ] Animations run at 60fps at 4x CPU throttle

## SEO and migration
- [ ] Unique title and description per page; canonical; Open Graph image
- [ ] Structured data validates (Rich Results Test)
- [ ] `sitemap.xml`, `robots.txt` correct; staging is `noindex`, production is not
- [ ] Every old URL has a 301 (test table); no redirect chains; no soft 404s
- [ ] Internal links point to final URLs; images have descriptive file names
- [ ] Search Console and analytics verified; sitemap submitted at launch

## Security and privacy
- [ ] Security headers present; CSP enforced
- [ ] Form: server validation, Turnstile verified, rate limit, no stack traces in errors
- [ ] No secrets in repo or client bundle; `.env.example` complete
- [ ] Cookie notice with equal Accept and Reject; analytics only per consent
- [ ] Privacy, cookies, terms, regulatory and fraud awareness pages live and linked in footer
- [ ] Dependency audit clean or documented

## Functionality
- [ ] Enquiry form works end to end (email received, CRM entry, auto-reply, success state)
- [ ] Booking embed loads on click and works on mobile
- [ ] 404 page helpful; no console errors; no broken links (link checker run)
- [ ] CMS: editors can publish and see live preview; revalidation works; alt text required

## Contrast check script (re-run if any colour changes)

```python
def lum(h):
    h = h.lstrip("#"); r,g,b = [int(h[i:i+2],16)/255 for i in (0,2,4)]
    f = lambda c: c/12.92 if c <= 0.03928 else ((c+0.055)/1.055)**2.4
    return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b)
def ratio(a,b):
    la,lb = sorted((lum(a),lum(b)), reverse=True)
    return (la+0.05)/(lb+0.05)
pairs = {"ink/paper":("#0A1628","#F5F3EE"), "gold-d/paper":("#7A5716","#F5F3EE"),
         "gold-d/paper-2":("#7A5716","#ECE9E1"), "brass/ink":("#C9973F","#0A1628"),
         "gold/ink":("#B8893B","#0A1628"), "muted/paper":("#566070","#F5F3EE")}
for k,(a,b) in pairs.items(): print(f"{k}: {ratio(a,b):.2f}")
```
Thresholds: 4.5 normal text, 3.0 large text and UI components.

## Tools
Lighthouse (Chrome DevTools or CI), axe DevTools, WebAIM contrast checker, PageSpeed Insights (field data), Rich Results Test, Search Console, Playwright, BrowserStack or real devices (at least one mid-range Android and one iPhone).
