import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { contact } from "@/content/site";

// Booking page (build prompt §2): "Book a consultation" goes here from
// everywhere; 30-minute consultation is the standard (docs/12, decided
// 17 Dec 2026). Never say "free" unless the owner confirms (docs/09 J).
// TODO(tech): embed the booking tool once chosen (Cal.com recommended,
// docs/09 J) — until then the page explains the consultation and offers
// the contact form as the working route.

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Book a 30-minute consultation with C.D-E. TODO(content): approved meta description.",
  alternates: { canonical: "/book/" },
};

export default function BookPage() {
  return (
    <main id="main">
      <header className="page-hero">
        <div className="container-page">
          <p className="label">Booking</p>
          <h1>Book a consultation</h1>
          <p className="page-hero-lead">
            A 30-minute conversation about your business and where we can
            help.
          </p>
        </div>
      </header>

      <Reveal as="section" className="section">
        <div className="container-page split-section">
          <p className="label">01 / How it works</p>
          <div className="split-body">
            <h2>What to expect</h2>
            <ol className="steps-list">
              <li>
                <strong>Pick a time.</strong> TODO(tech): booking calendar
                appears here once the booking tool is chosen.
              </li>
              <li>
                <strong>Tell us about the business.</strong> A few lines about
                where you are and what you are weighing up.
              </li>
              <li>
                <strong>Talk it through.</strong> 30 minutes with the team,
                focused on what is useful to you.
              </li>
            </ol>
            <p className="flag">
              TODO(content): confirm who takes the calls, available hours and
              time zone (docs/09 J)
            </p>

            <div className="hero-buttons">
              <Link className="btn btn--primary" href="/contact/">
                Contact us to book
              </Link>
              <a className="btn btn--link" href={contact.email.href}>
                {contact.email.label}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </main>
  );
}
