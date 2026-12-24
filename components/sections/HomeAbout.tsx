import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

// Home section 2 — About Us, short paragraph (build prompt §3).
// One heading, one short paragraph, link "About us". Copy from the owner:
// TODO(content) — never invented.

export function HomeAbout() {
  return (
    <Reveal as="section" className="section section--paper-2" delay={0}>
      <div className="container-page split-section">
        <p className="label">01 / About us</p>
        <div className="split-body">
          <h2>TODO(content): short heading approved by CDE</h2>
          <p className="text-lead">
            TODO(content): one short paragraph from the owner describing what
            CDE does and for whom.
          </p>
          <p>
            <Link className="btn btn--link" href="/about/">
              About us <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </div>
    </Reveal>
  );
}
