import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { coreServices } from "@/content/site";

// Home section 4 — Subsection of Core Services (build prompt §3).
// ASSUMPTION (docs/09 P, confirm with owner): a detail band showing what
// each core service includes, with a link to the SMEs page for packages.

export function CoreServicesDetail() {
  return (
    <Reveal as="section" className="section section--paper-2">
      <div className="container-page">
        <header className="section-head">
          <p className="label">03 / What each includes</p>
          <h2>Inside the core services</h2>
          <p className="section-head-note">
            TODO(content): approved copy for the core services subsection
          </p>
        </header>

        <dl className="detail-rows">
          {coreServices.map((service, i) => (
            <div
              key={service.slug}
              className="detail-row"
              style={{ "--i": Math.min(i, 5) } as React.CSSProperties}
            >
              <dt>
                <span className="card-index" aria-hidden="true">
                  {service.index}
                </span>
                {service.title}
              </dt>
              <dd>
                TODO(content): what this service includes — deliverables,
                cadence and who it is for.
              </dd>
            </div>
          ))}
        </dl>

        <p className="section-foot">
          <Link className="btn btn--link" href="/smes/#packages">
            See packages on SMEs <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </Reveal>
  );
}
