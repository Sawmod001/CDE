import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { SectionHead } from "@/components/sections/SectionHead";
import { ServiceBlock } from "@/components/sections/ServiceBlock";

// Capital page (build prompt §4): investment and capital-market services,
// one block each (second on the alt band for rhythm). Regulated-style
// content: no performance promises, no "guaranteed", no unsupported
// statistics. Every claim flagged TODO(legal) for compliance review before
// launch. Risk information is a reserved placeholder on the ONE light band.

export const metadata: Metadata = {
  title: "Capital",
  description:
    "Investment and capital market services from C.D-E. TODO(legal): compliance review pending.",
  alternates: { canonical: "/capital/" },
};

const BLOCKS = [
  {
    id: "investment-services",
    index: "01",
    title: "Investment services",
    description:
      "TODO(content): approved description of the investment service. TODO(legal): no performance promises or unsupported statistics.",
    legalFlag: true,
  },
  {
    id: "capital-market-services",
    index: "02",
    title: "Capital market services",
    description:
      "TODO(content): approved description of the capital market service. TODO(legal): no performance promises or unsupported statistics.",
    legalFlag: true,
  },
];

export default function CapitalPage() {
  return (
    <ViewTransition>
      <main id="main">
        <PageHero
          label="Capital"
          heading="Investment and capital market services"
          lead="TODO(content): approved intro copy for the Capital page. TODO(legal): all wording reviewed for regulated-content compliance."
          crumb={{ name: "Capital", href: "/capital/" }}
          image={{
            src: "/images/lagos-skyline-sunset.jpg",
            alt: "A city skyline at sunset seen across the water",
            width: 450,
            height: 900,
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

        {/* Risk information — reserved, the ONE light band */}
        <Reveal as="section" className="section section--light grain">
          <div className="container-page">
            <SectionHead
              label="03 / Risk information"
              heading="Before you invest"
              note="TODO(legal): risk information and disclosures, reviewed by a compliance adviser before launch (docs/21)."
            />
            <PlaceholderFrame label="Reserved — legal">
              <p>
                TODO(legal): approved risk warnings, regulatory disclosures
                and the full Capital service list.
              </p>
            </PlaceholderFrame>
          </div>
        </Reveal>

        <CtaBand />
      </main>
    </ViewTransition>
  );
}
