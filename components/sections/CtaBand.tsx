import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { contact } from "@/content/site";

/**
 * CtaBand: the closing call-to-action band on interior pages (docs/19 §5 —
 * headline left, actions right, meridian arcs at the right edge at 8%,
 * dropped below 768px). One primary button per band (docs/04); the default
 * primary is the site-wide "Book a consultation" → /book/ (docs/12).
 * The default note is functional copy that already ships on the contact
 * page — nothing here is invented.
 */
export function CtaBand({
  heading = "Speak to the team",
  note = "30 minutes, at a time that works for you.",
  tone,
  primary = { label: contact.ctaLabel, href: contact.ctaHref },
  secondary = { label: "Contact us", href: "/contact/" },
}: {
  heading?: string;
  note?: string;
  /** Put the band on the alternate (ink-2) surface. */
  tone?: "alt";
  primary?: { label: string; href: string };
  /** Pass null to render a single action. */
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <Reveal
      as="section"
      className={`section cta-band${tone === "alt" ? " section--alt" : ""}`}
    >
      <div className="container-page cta-inner">
        <div className="cta-copy">
          <p className="label">Next step</p>
          <h2>{heading}</h2>
          <p className="cta-note">{note}</p>
        </div>
        <div className="cta-actions">
          <Link className="btn btn--primary" href={primary.href}>
            {primary.label}
          </Link>
          {secondary ? (
            <Link className="btn btn--secondary" href={secondary.href}>
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
      <span className="decor decor-meridian cta-arcs" aria-hidden="true" />
    </Reveal>
  );
}
