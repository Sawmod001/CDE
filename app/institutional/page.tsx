import type { Metadata } from "next";
import { ViewTransition } from "react";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceBlock } from "@/components/sections/ServiceBlock";
import { SectionHead } from "@/components/sections/SectionHead";

// Institutional page (build prompt §4): page hero with imagery; two named
// service blocks (second on the alt band for rhythm); the rest of the
// service list is a reserved placeholder on the ONE light band until CDE
// confirms it (docs/09 P). Nothing invented (rule 6).

export const metadata: Metadata = {
  title: "Institutional",
  description:
    "Data gathering, foreign company set-up and related institutional services from C.D-E.",
  alternates: { canonical: "/institutional/" },
};

const BLOCKS = [
  {
    id: "data-gathering",
    index: "01",
    title: "Data Gathering",
    description:
      "TODO(content): approved description of the data gathering service.",
  },
  {
    id: "foreign-company-set-up",
    index: "02",
    title: "Foreign Company Set-Up",
    description:
      "TODO(content): approved description of the foreign company set-up service.",
  },
];

export default function InstitutionalPage() {
  return (
    <ViewTransition>
      <main id="main">
        <PageHero
          label="Institutional"
          heading="Services for institutions setting up and operating across borders"
          lead="Data gathering, foreign company set-up and related institutional services. TODO(content): approved intro copy."
          crumb={{ name: "Institutional", href: "/institutional/" }}
          image={{
            src: "/images/london-graded.jpg",
            alt: "A ferris wheel on the river at sunset, framed by office buildings",
            width: 736,
            height: 1308,
            sizes: "(min-width: 64rem) 40vw, 100vw",
          }}
        />

        {/* Named service blocks — second on the alt band */}
        {BLOCKS.map((block, i) => (
          <ServiceBlock
            key={block.id}
            block={block}
            tone={i === 1 ? "alt" : undefined}
          />
        ))}

        {/* Reserved slot for the rest of the list — the ONE light band */}
        <Reveal as="section" className="section section--light grain">
          <div className="container-page">
            <SectionHead
              label="03 / More services"
              heading="The full institutional service list"
              note="TODO(content): the complete Institutional service list from CDE — this section expands when the list is confirmed (docs/09 P)."
            />
            <PlaceholderFrame label="Reserved">
              <p>TODO(content): confirmed service list, each with its own anchor.</p>
            </PlaceholderFrame>
          </div>
        </Reveal>

        <CtaBand />
      </main>
    </ViewTransition>
  );
}
