import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { coreServices } from "@/content/site";

// SMEs page (build prompt §4): page intro; core services section (the three
// services, each with a detail block); packages subsection with a price table.
// Prices and inclusions are TODO(content) — never invent a price.
// No "most popular" badge unless the owner says so.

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
    <main id="main">
      <header className="page-hero">
        <div className="container-page">
          <p className="label">SMEs</p>
          <h1>Support that fits how small businesses actually run</h1>
          <p className="page-hero-lead">
            Core services and packaged support for small and medium
            businesses. TODO(content): approved intro copy for the SMEs page.
          </p>
        </div>
        <Breadcrumb items={[{ name: "SMEs", href: "/smes/" }]} />
      </header>

      {/* Core services, each with a detail block (anchored from the home page) */}
      <div className="service-detail">
        {coreServices.map((service, i) => (
          <Reveal
            as="section"
            key={service.slug}
            id={service.slug}
            className="section service-block"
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

      {/* Packages subsection — price table */}
      <Reveal as="section" className="section section--paper-2" id="packages">
        <div className="container-page">
          <header className="section-head">
            <p className="label">Packages</p>
            <h2>Packages and pricing</h2>
            <p className="section-head-note">
              TODO(content): package names, prices and inclusions confirmed by
              CDE — no price is published until it is confirmed
            </p>
          </header>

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
    </main>
  );
}
