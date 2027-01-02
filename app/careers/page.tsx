import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/sections/SectionHead";
import { Tenets } from "@/components/sections/Tenets";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";

// Careers (build prompt §2): not in the page list and out of the main menu;
// kept reachable from the footer until the owner confirms (docs/09 P).
// Band rhythm: navy statement + alt band (what we look for) + ONE light
// band (openings) + closing CTA. No vacancies are invented (rule 6).

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers at C.D-E. TODO(content): approved meta description.",
  alternates: { canonical: "/careers/" },
};

const TENETS = [
  {
    index: "01",
    title: "TODO(content): quality we look for",
    text: "TODO(content): one line on the standard the team holds to.",
  },
  {
    index: "02",
    title: "TODO(content): quality we look for",
    text: "TODO(content): one line on how the team works with clients.",
  },
  {
    index: "03",
    title: "TODO(content): quality we look for",
    text: "TODO(content): one line on how the team works with each other.",
  },
];

export default function CareersPage() {
  return (
    <ViewTransition>
      <main id="main">
        <PageHero
          label="Careers"
          heading={`Working with C.D-E`}
          lead="TODO(content): confirm whether careers stays on the site, and supply the current vacancies or a closing statement (docs/09 P, docs/15)."
          crumb={{ name: "Careers", href: "/careers/" }}
        />

        {/* Statement */}
        <Reveal as="section" className="section">
          <div className="container-page split-section">
            <p className="label">01 / Working here</p>
            <div className="split-body">
              <h2 className="statement">
                Small team, high standards, real client work.
              </h2>
              <p className="text-lead">
                TODO(content): what it is like to work at CDE, in the owner&apos;s
                words.
              </p>
            </div>
          </div>
        </Reveal>

        {/* What we look for — alt band */}
        <Reveal as="section" className="section section--alt">
          <div className="container-page">
            <SectionHead
              label="02 / What we look for"
              heading="How the team works"
              note="TODO(content): approved qualities, in the owner's words."
            />
            <Tenets items={TENETS} />
          </div>
        </Reveal>

        {/* Openings — the ONE light band */}
        <Reveal as="section" className="section section--light grain">
          <div className="container-page">
            <SectionHead
              label="03 / Openings"
              heading="Current vacancies"
              note="TODO(content): confirmed vacancies or a permanent closing message for this page (docs/09 P)."
            />
            <PlaceholderFrame label="Reserved">
              <p>TODO(content): approved vacancy list, or a closing statement.</p>
            </PlaceholderFrame>
          </div>
        </Reveal>

        <CtaBand
          heading="Send an introduction"
          note="TODO(content): what to send and where to send it."
          primary={{ label: "Contact us", href: "/contact/" }}
          secondary={null}
        />
      </main>
    </ViewTransition>
  );
}
