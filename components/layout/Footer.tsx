import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { contact, legal, services } from "@/content/site";

// Footer (docs/04 §Footer, docs/03 §7 desktop grid, docs/21 §8 legal block).
// Ink band. Exact legal wording from docs/21 — do not paraphrase.
// Omitted on purpose: social links (live URLs are theme placeholders, docs/15)
// and the Yoruba tagline (wording unconfirmed, docs/09 D).

const companyLinks = [
  { href: "/about/", label: "About" },
  { href: "/careers/", label: "Careers" },
  { href: "/contact/", label: "Contact" },
];

const insightLinks = [
  { href: "/insights/", label: "Editorials" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer on-dark">
      <div className="container-page footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand-lockup" aria-label="CDE home">
            <span className="brand-mark">
              <Image
                src="/brand/cde-mark.png"
                alt=""
                width={500}
                height={500}
                sizes="(min-width: 64rem) 28px, 24px"
              />
            </span>
            <span className="brand-word">C.D-E</span>
          </Link>
          {/* No two-city framing anywhere (user decision 18 Dec 2026) */}
          <p className="footer-desc">
            Advisory and investment firm for African and European founders and
            SMEs.
          </p>
          {/* Office lines removed 18 Dec 2026 (user decision): no city/address
              block until CDE confirms what to show — re-add per docs/21 §3. */}
          {/* One primary per band; footer row of the primary table, docs/12 */}
          <div className="footer-cta">
            <Button href={contact.ctaHref}>{contact.ctaLabel}</Button>
          </div>
        </div>

        <div className="footer-groups">
          <nav className="footer-group" aria-labelledby="footer-services">
            <h2 id="footer-services">Services</h2>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}/`}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-group" aria-labelledby="footer-insights">
            <h2 id="footer-insights">Insights</h2>
            <ul>
              {insightLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-group" aria-labelledby="footer-company">
            <h2 id="footer-company">Company</h2>
            <ul>
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-group" aria-labelledby="footer-legal">
            <h2 id="footer-legal">Legal</h2>
            <ul>
              {legal.links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Mandatory company information, docs/21 §3 and §8: max 4 lines, 4.5:1 */}
      <div className="container-page">
        <div className="footer-legal">
          <p>{legal.companyLine}</p>
          <p>{legal.registeredOffice}</p>
          <div className="footer-legal-links">
            {legal.links.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <a href="#cookie-preferences">Change cookie preferences</a>
          </div>
        </div>

        <div className="footer-base">
          <span>© {year} Capital Dipor Exzie Limited.</span>
          <span>
            <a href={contact.phone.href}>{contact.phone.label}</a>
            {" · "}
            <a href={contact.email.href}>{contact.email.label}</a>
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
