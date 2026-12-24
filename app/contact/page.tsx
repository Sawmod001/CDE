import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/sections/ContactForm";
import { contact, legal } from "@/content/site";

// Contact Us (build prompt §4): short form with validation, spam protection
// and confirmation email (see components/sections/ContactForm.tsx and
// app/api/enquiry/route.ts); booking link; email, phone and office details.

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact C.D-E — send an enquiry or book a consultation. TODO(content): approved meta description.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <main id="main">
      <header className="page-hero">
        <div className="container-page">
          <p className="label">Contact us</p>
          <h1>Start with a short conversation</h1>
          <p className="page-hero-lead">
            Send us a message or book a 30-minute consultation.
            TODO(content): approved intro line.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container-page contact-grid">
          <div className="contact-main">
            <ContactForm />
          </div>

          <aside className="contact-aside" aria-label="Other ways to reach us">
            <div className="contact-block">
              <p className="label">Book a consultation</p>
              <p>30 minutes, at a time that works for you.</p>
              <Link className="btn btn--primary" href="/book/">
                {contact.ctaLabel}
              </Link>
            </div>

            <div className="contact-block">
              <p className="label">Email and phone</p>
              <p>
                <a href={contact.email.href}>{contact.email.label}</a>
                <br />
                <a href={contact.phone.href}>{contact.phone.label}</a>
              </p>
              <p className="flag">
                TODO(content): confirm contact details and hours with CDE
              </p>
            </div>

            <div className="contact-block">
              <p className="label">Office</p>
              <p>{legal.registeredOffice}</p>
              <p className="flag">
                TODO(legal): confirm which office address is shown here
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
