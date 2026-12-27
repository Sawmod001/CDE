import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

// Home section 6 — Editorials (build prompt §3): one large + two small
// cards; tag, title, one-line summary, date; "All editorials" link.
// The ONE light band on the navy page (band rhythm rule, docs/02 §5).
// No posts ship until owner sign-off (docs/13, docs/09 K) — placeholders.

type Placeholder = { tag: string; size: "large" | "small" };

const PLACEHOLDERS: Placeholder[] = [
  { tag: "Featured", size: "large" },
  { tag: "Analysis", size: "small" },
  { tag: "Outlook", size: "small" },
];

export function FeaturedEditorials() {
  return (
    <Reveal as="section" className="section section--light grain">
      <div className="container-page">
        <header className="section-head">
          <p className="label">05 / Editorials</p>
          <h2>Thinking from the desk</h2>
          <p className="section-head-note">
            TODO(content): approved heading for the editorials section
          </p>
        </header>

        <div className="editorial-grid">
          {PLACEHOLDERS.map((item, i) => (
            <article
              key={item.tag}
              className={`editorial-card editorial-card--${item.size}`}
              style={{ "--i": Math.min(i, 5) } as React.CSSProperties}
            >
              <p className="label">{item.tag}</p>
              <h3>TODO(content): editorial title</h3>
              <p className="editorial-summary">
                TODO(content): one-line summary of the piece.
              </p>
              <time className="editorial-date">TODO(content): date</time>
            </article>
          ))}
        </div>

        <p className="section-foot">
          <Link className="btn btn--link" href="/editorials/">
            All editorials <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </Reveal>
  );
}
