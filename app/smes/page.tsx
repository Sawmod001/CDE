import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/sections/SectionHead";
import { coreServices } from "@/content/site";

// SMEs page (build prompt §4): page hero with imagery; core services
// section (the three services, each with a detail block, alternating band
// tone for rhythm); packages subsection with a price table on the ONE
// light band. Prices and inclusions are TODO(content) — never invent a
// price. No "most popular" badge unless the owner says so.

export const metadata: Metadata = {
  title: "SMEs",
  description:
    "Core services and packaged support for small and medium businesses from C.D-E.",
  alternates: { canonical: "/smes/" },
};

const PACKAGES = [
  { name: "TODO(content): package name", price: "TODO(content): price" },
  { name: "TODO(content): package name", price: "TODO(content): price" },
  { name: "TODO(content): package name", price: "TODO(content): price" },
];

export default function SmesPage() {
  return (
    <ViewTransition>
      <main id="main">
        <PageHero
          label="SMEs"
          heading="Support that fits how small businesses actually run"
          lead="Core services and packaged support for small and medium businesses. TODO(content): approved intro copy for the SMEs page."
          crumb={{ name: "SMEs", href: "/smes/" }}
          image={{
            src: "/images/lagos-golden-hour.jpg",
            alt: "Aerial view of a city skyline and bridge at sunset",
            width: 736,
            height: 1308,
            sizes: "(min-width: 64rem) 40vw, 100vw",
          }}
        />

        {/* Core services, each with a detail block (anchored from the home page) */}
        <div className="service-detail">
          {coreServices.map((service, i) => (
            <Reveal
              as="section"
              key={service.slug}
              id={service.slug}
              className={`section service-block${i === 1 ? " section--alt" : ""}`}
              delay={i * 60}
            >
              <div className="container-page split-section">
                <p className="label">
                  {service.index} / {service.title}
                </p>
                <div className="split-body">
                  <h2>{service.title}</h2>
                  <p className="text-lead">{service.summary}</p>
                  <ul className="tick-list">
                    <li>TODO(content): what is included</li>
                    <li>TODO(content): what is included</li>
                    <li>TODO(content): what is included</li>
                  </ul>
                  <p>
                    <Link className="btn btn--link" href="#packages">
                      See packages{" "}
                      <span className="btn-arrow" aria-hidden="true">→</span>
                    </Link>
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Packages subsection — price table on the ONE light band */}
        <Reveal
          as="section"
          className="section section--light grain"
          id="packages"
        >
          <div className="container-page">
            <SectionHead
              label="04 / Packages"
              heading="Packages and pricing"
              note="TODO(content): package names, prices and inclusions confirmed by CDE — no price is published until it is confirmed"
            />
            <table className="price-table">
              <thead>
                <tr>
                  <th scope="col">Package</th>
                  <th scope="col">Price</th>
                  <th scope="col">What is included</th>
                  <th scope="col">
                    <span className="sr-only">Action</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {PACKAGES.map((pkg, i) => (
                  <tr key={i}>
                    <td data-label="Package">{pkg.name}</td>
                    <td data-label="Price" className="price-cell">
                      {pkg.price}
                    </td>
                    <td data-label="What is included">
                      TODO(content): inclusions list
                    </td>
                    <td data-label="Action">
                      <Link className="btn btn--primary" href="/book/">
                        Book a consultation
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <CtaBand />
      </main>
    </ViewTransition>
  );
}
