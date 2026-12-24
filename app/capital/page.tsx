import type { Metadata } from "next";
import { ServiceBlock } from "@/components/sections/ServiceBlock";
import { Breadcrumb } from "@/components/seo/Breadcrumb";

// Capital page (build prompt §4): investment and capital-market services,
// one block each. Regulated-style content: no performance promises, no
// "guaranteed", no unsupported statistics. Every claim flagged TODO(legal)
// for compliance review before launch.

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
  {
    id: "more-capital-services",
    index: "03",
    title: "More capital services",
    description:
      "TODO(content): the full Capital service list from CDE. TODO(legal): all claims reviewed before launch.",
    legalFlag: true,
  },
];

export default function CapitalPage() {
  return (
    <main id="main">
      <header className="page-hero">
        <div className="container-page">
          <p className="label">Capital</p>
          <h1>Investment and capital market services</h1>
          <p className="page-hero-lead">
            TODO(content): approved intro copy for the Capital page.
            TODO(legal): all wording reviewed for regulated-content compliance.
          </p>
        </div>
        <Breadcrumb items={[{ name: "Capital", href: "/capital/" }]} />
      </header>

      {BLOCKS.map((block) => (
        <ServiceBlock key={block.id} block={block} />
      ))}
    </main>
  );
}
