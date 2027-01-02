import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/sections/SectionHead";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { contact } from "@/content/site";

// Booking page (build prompt §2): "Book a consultation" goes here from
// everywhere; 30-minute consultation is the standard (docs/12, decided
// 17 Dec 2026). Never say "free" unless the owner confirms (docs/09 J).
// TODO(tech): embed the booking tool once chosen (Cal.com recommended,
// docs/09 J) — until then the page explains the consultation and offers
// the contact form as the working route. Band rhythm: navy steps band +
// ONE light band (who it is for) + alt booking panel last.

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Book a 30-minute consultation with C.D-E. TODO(content): approved meta description.",
  alternates: { canonical: "/book/" },
};

const STEPS = [
  {
    title: "Pick a time.",
    text: "TODO(tech): booking calendar appears here once the booking tool is chosen.",
  },
  {
    title: "Tell us about the business.",
    text: "A few lines about where you are and what you are weighing up.",
  },
  {
    title: "Talk it through.",
    text: "30 minutes with the team, focused on what is useful to you.",
  },
];

export default function BookPage() {
  return (
    <ViewTransition>
      <main id="main">
        <PageHero
          label="Booking"
          heading="Book a consultation"
          lead="A 30-minute conversation about your business and where we can help."
          crumb={{ name: "Book a consultation", href: "/book/" }}
          image={{
            src: "/images/london-golden-hour.jpg",
            alt: "A ferris wheel and office buildings in golden evening light",
            width: 736,
            height: 1308,
            sizes: "(min-width: 64rem) 40vw, 100vw",
          }}
        />

        {/* What to expect */}
        <Reveal as="section" className="section">
          <div className="container-page split-section">
            <p className="label">01 / How it works</p>
            <div className="split-body">
              <h2>What to expect</h2>
              <ol className="steps-list">
                {STEPS.map((step, i) => (
                  <li
                    key={i}
                    style={{ "--i": Math.min(i, 5) } as React.CSSProperties}
                  >
                    <strong>{step.title}</strong> {step.text}
                  </li>
                ))}
              </ol>
              <p className="flag">
                TODO(content): confirm who takes the calls, available hours and
                what to prepare (docs/09 J)
              </p>
            </div>
          </div>
        </Reveal>

        {/* Who it is for — the ONE light band */}
        <Reveal as="section" className="section section--light grain">
          <div className="container-page split-section">
            <p className="label">02 / Who it is for</p>
            <div className="split-body">
              <h2 className="statement">
                Founders and small businesses weighing up a decision.
              </h2>
              <p className="text-lead">
                TODO(content): who the consultation is for, and what a good
                outcome looks like afterwards.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Booking panel — alt band, crop marks around the panel (docs/19 §5) */}
        <Reveal as="section" className="section section--alt">
          <div className="container-page">
            <SectionHead
              label="03 / Choose a time"
              heading="The booking calendar"
              note="TODO(tech): embed the booking tool here once it is chosen (docs/09 J)."
            />
            <div className="booking-panel cropped">
              <PlaceholderFrame label="Reserved — booking tool">
                <p>
                  TODO(tech): the calendar embeds here; until it does, contact
                  the team and we will find a time.
                </p>
              </PlaceholderFrame>
              <p>
                <Link className="btn btn--primary" href={contact.email.href}>
                  Contact us to book
                </Link>
              </p>
            </div>
          </div>
        </Reveal>
      </main>
    </ViewTransition>
  );
}
