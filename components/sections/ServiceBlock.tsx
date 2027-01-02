import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

// One anchored service block (SMEs, Institutional, Capital pages).
// Description copy is supplied by the owner — TODO(content) where absent.
// Every Capital claim is flagged TODO(legal) for compliance review.

export type ServiceBlockData = {
  id: string;
  index: string;
  title: string;
  description: string;
  /** Extra compliance flag (Capital page) */
  legalFlag?: boolean;
};

export function ServiceBlock({
  block,
  ctaLabel = "Enquire about this service",
  tone,
}: {
  block: ServiceBlockData;
  ctaLabel?: string;
  /** Alternate the band (ink-2) for rhythm across stacked blocks. */
  tone?: "alt";
}) {
  return (
    <Reveal
      as="section"
      className={`section service-block${tone === "alt" ? " section--alt" : ""}`}
      id={block.id}
    >
      <div className="container-page split-section">
        <p className="label">
          {block.index} / {block.title}
        </p>
        <div className="split-body">
          <h2>{block.title}</h2>
          <p className="text-lead">{block.description}</p>
          {block.legalFlag ? (
            <p className="flag">TODO(legal): compliance review of all wording</p>
          ) : null}
          <p>
            <Link className="btn btn--secondary" href="/contact/">
              {ctaLabel}
            </Link>
          </p>
        </div>
      </div>
    </Reveal>
  );
}
