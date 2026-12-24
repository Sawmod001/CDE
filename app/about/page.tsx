import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { brand, legal } from "@/content/site";

// About Us (build prompt §4): short story, what CDE does and for whom,
// approach, legal entity details, links to Team and Contact.
// All narrative text is TODO(content) — nothing invented (rule 6).

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Who C.D-E is, what the firm does and for whom. TODO(content): approved meta description.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <main id="main">
      <header className="page-hero">
        <div className="container-page">
          <p className="label">About us</p>
          <h1>TODO(content): approved about headline</h1>
          <p className="page-hero-lead">
            TODO(content): one-line positioning statement from the owner.
          </p>
        </div>
      </header>

      <Reveal as="section" className="section">
        <div className="container-page split-section">
          <p className="label">01 / Our story</p>
          <div className="split-body">
            <h2>The short story</h2>
            <p className="text-lead">
              TODO(content): the firm&apos;s story, in the owner&apos;s words.
            </p>
            <p>
              TODO(content): second paragraph — what CDE does, and for whom.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section section--paper-2">
        <div className="container-page split-section">
          <p className="label">02 / Approach</p>
          <div className="split-body">
            <h2>How we work</h2>
            <p className="text-lead">
              TODO(content): the approach — how CDE works with founders and
              SMEs.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section">
        <div className="container-page split-section">
          <p className="label">03 / Legal entity</p>
          <div className="split-body">
            <h2>The company behind {brand.lockup}</h2>
            <p>{legal.companyLine}</p>
            <p>{legal.registeredOffice}</p>
            <p className="flag">
              TODO(legal): registered office and entity details confirmed by
              the owner
            </p>
            <div className="hero-buttons">
              <Link className="btn btn--primary" href="/team/">
                Meet the team
              </Link>
              <Link className="btn btn--secondary" href="/contact/">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </main>
  );
}
