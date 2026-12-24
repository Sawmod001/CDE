import type { Metadata } from "next";
import { ServiceBlock } from "@/components/sections/ServiceBlock";
import { Breadcrumb } from "@/components/seo/Breadcrumb";

// Institutional page (build prompt §4): separate service blocks, each with
// its own anchor, description and enquiry button. Two named by the owner;
// the rest of the list is TODO(content).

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
  {
    id: "more-services",
    index: "03",
    title: "More institutional services",
    description:
      "TODO(content): the full Institutional service list from CDE — this block expands when the list is confirmed.",
  },
];

export default function InstitutionalPage() {
  return (
    <main id="main">
      <header className="page-hero">
        <div className="container-page">
          <p className="label">Institutional</p>
          <h1>Services for institutions setting up and operating across borders</h1>
          <p className="page-hero-lead">
            Data gathering, foreign company set-up and related institutional
            services. TODO(content): approved intro copy.
          </p>
        </div>
        <Breadcrumb
          items={[{ name: "Institutional", href: "/institutional/" }]}
        />
      </header>

      {BLOCKS.map((block) => (
        <ServiceBlock key={block.id} block={block} />
      ))}
    </main>
  );
}
