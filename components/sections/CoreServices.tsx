import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { coreServices } from "@/content/site";

// Home section 3 — Core services (build prompt §3): three cards, numbered
// 01/02/03, equal, same internal order: number, title, summary, link.
// Summaries are TODO(content) (content/site.ts).

export function CoreServices() {
  return (
    <Reveal as="section" className="section" id="core-services">
      <div className="container-page">
        <header className="section-head">
          <p className="label">02 / Core services</p>
          <h2>Three ways we start</h2>
          <p className="section-head-note">
            TODO(content): approved heading for the core services section
          </p>
        </header>

        <ul className="card-row">
          {coreServices.map((service, i) => (
            <li
              key={service.slug}
              className="card"
              style={{ "--i": Math.min(i, 5) } as React.CSSProperties}
            >
              <span className="card-index" aria-hidden="true">
                {service.index}
              </span>
              <h3 className="card-title">{service.title}</h3>
              <p className="card-summary">{service.summary}</p>
              <Link className="btn btn--link" href={`/smes/#${service.slug}`}>
                Learn more <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
