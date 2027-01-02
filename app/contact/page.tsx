import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { contact, legal } from "@/content/site";

// Contact Us (build prompt §4): short form with validation, spam protection
// and confirmation email (see components/sections/ContactForm.tsx and
// app/api/enquiry/route.ts); booking link; email, phone and office details.
// Band rhythm: navy form band + ONE light band (office) + alt CTA band.

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact C.D-E — send an enquiry or book a consultation. TODO(content): approved meta description.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <ViewTransition>
      <main id="main">
        <PageHero
          label="Contact us"
          heading="Start with a short conversation"
          lead="Send us a message or book a 30-minute consultation. TODO(content): approved intro line."
          crumb={{ name: "Contact us", href: "/contact/" }}
        />

        {/* Form + other ways to reach us */}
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
                <p className="label">Hours</p>
                <p>TODO(content): confirmed working hours and time zone.</p>
                <p className="flag">
                  TODO(content): hours are published once confirmed
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* Office — the ONE light band */}
        <Reveal as="section" className="section section--light grain">
          <div className="container-page split-section">
            <p className="label">Office</p>
            <div className="split-body">
              <h2 className="statement">Where to find us</h2>
              <p className="text-lead">{legal.registeredOffice}</p>
              <p className="flag">
                TODO(legal): confirm which office address is shown here
              </p>
            </div>
          </div>
        </Reveal>

        <CtaBand
          tone="alt"
          heading="Thirty minutes with the team"
          secondary={null}
        />
      </main>
    </ViewTransition>
  );
}
