import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { Typewriter } from "@/components/motion/Typewriter";
import { PhotoPanel, type PanelImage } from "@/components/ui/PhotoPanel";
import { contact } from "@/content/site";

// Hero (docs/16, revised per CDE direction 18 Dec 2026):
// - headline + rotating typewriter lead + actions on the left, one
//   full-height photo panel bleeding to the right screen edge
//   (full-width 4:5 block on phones)
// - crossfade slideshow: 1s fade, 6s hold, slow settle from slight zoom
// - NO route line, NO clocks, NO two-city framing (CDE decision 18 Dec 2026)
// - interim images: user-supplied photos, graded by scripts/grade-images.mjs;
//   preferred subjects (Canary Wharf, Eko Bridge, a meeting frame) still to
//   be licensed or shot — logged in docs/09 B
// Server-rendered headline and button; the lead is a small client leaf
// (Typewriter) that server-renders the first statement, so nothing is
// hidden behind JavaScript.

const HEADLINE = [
  "The",
  "route",
  "between",
  "your",
  "ambition",
  "and",
  "the",
  "right",
  "capital.",
];

// Rotating lead (owner task, Jan 2027): five short value statements typed,
// held, erased and replaced in a loop. Refined from the owner's drafts —
// no dashes, no inflated claims, each anchored in what CDE actually does
// (advice, capital, decisions, foundations, growth). Edit this array to
// change the wording; edit components/motion/Typewriter.tsx for timings.
const LEAD_PHRASES = [
  "Practical advice for ambitious businesses.",
  "A clearer path to the right capital.",
  "Clarity before every major decision.",
  "Business foundations built to last.",
  "Guidance for every stage of growth.",
];

const PANEL_IMAGES: PanelImage[] = [
  {
    src: "/images/london-graded.jpg",
    alt: "The London Eye seen from the River Thames bank at golden hour.",
  },
  {
    src: "/images/lagos-aerial-graded.jpg",
    alt: "The Lagos lagoon waterfront and skyline at sunset, seen from the air.",
  },
];

export function Hero() {
  return (
    <section className="hero min-h-hero" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <h1 id="hero-heading" className="text-display hero-headline">
          {HEADLINE.map((word, i) => (
            <span key={word + i}>
              <span className="hero-word" style={{ "--i": i } as CSSProperties}>
                <span>{word}</span>
              </span>{" "}
            </span>
          ))}
        </h1>

        <div className="hero-actions">
          <Typewriter phrases={LEAD_PHRASES} />
          <div className="hero-buttons">
            <Button href={contact.ctaHref}>{contact.ctaLabel}</Button>
            {/* No /services/ index in the new sitemap (build prompt §2):
                anchors to home section 3 */}
            <Button href="#core-services" variant="link" arrow>
              Explore services
            </Button>
          </div>
        </div>
      </div>

      <PhotoPanel images={PANEL_IMAGES} />
    </section>
  );
}
