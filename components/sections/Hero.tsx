import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { PhotoPanel, type PanelImage } from "@/components/ui/PhotoPanel";
import { contact } from "@/content/site";

// Hero (docs/16, revised per CDE direction 18 Dec 2026):
// - headline + lead + actions on the left, one full-height photo panel
//   bleeding to the right screen edge (full-width 4:5 block on phones)
// - crossfade slideshow: 1s fade, 6s hold, slow settle from slight zoom
// - NO route line, NO clocks, NO two-city framing (CDE decision 18 Dec 2026)
// - interim images: user-supplied photos, graded by scripts/grade-images.mjs;
//   preferred subjects (Canary Wharf, Eko Bridge, a meeting frame) still to
//   be licensed or shot — logged in docs/09 B
// Server-rendered headline, lead and button; the panel is a small client leaf.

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
const LEAD = "A short conversation about your business and where we can help.";

const PANEL_IMAGES: PanelImage[] = [
  {
    src: "/images/london-graded.jpg",
    alt: "The London Eye seen from the River Thames bank at golden hour.",
    caption: "London",
  },
  {
    src: "/images/lagos-graded.jpg",
    alt: "The Lekki-Ikoyi Link Bridge crossing the Lagos lagoon at golden hour, with the city skyline behind.",
    caption: "Lagos",
  },
  {
    src: "/images/lagos-aerial-graded.jpg",
    alt: "The Lagos lagoon waterfront and skyline at sunset, seen from the air.",
    caption: "Lagos",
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
          <p className="text-lead">{LEAD}</p>
          <div className="hero-buttons">
            <Button href={contact.ctaHref}>{contact.ctaLabel}</Button>
            <Button href="/services/" variant="link" arrow>
              Explore services
            </Button>
          </div>
        </div>
      </div>

      <PhotoPanel images={PANEL_IMAGES} />
    </section>
  );
}
