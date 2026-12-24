import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

// Home section 5 — About Us continued (build prompt §3): second short
// paragraph plus two or three proof points. Proof points are TODO(content);
// no invented numbers, ever.

const PROOF_POINTS = ["TODO(content)", "TODO(content)", "TODO(content)"];

export function HomeAboutContd() {
  return (
    <Reveal as="section" className="section">
      <div className="container-page split-section">
        <p className="label">04 / Approach</p>
        <div className="split-body">
          <h2>TODO(content): short heading for the continued about text</h2>
          <p className="text-lead">
            TODO(content): second short paragraph from the owner — how CDE
            works with founders and SMEs.
          </p>

          <ul className="proof-row">
            {PROOF_POINTS.map((point, i) => (
              <li
                key={i}
                className="proof-point"
                style={{ "--i": Math.min(i, 5) } as React.CSSProperties}
              >
                <span className="proof-value">{point}</span>
                <span className="proof-label">
                  TODO(content): supporting line
                </span>
              </li>
            ))}
          </ul>

          <p>
            <Link className="btn btn--link" href="/about/">
              Read our story <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </div>
    </Reveal>
  );
}
