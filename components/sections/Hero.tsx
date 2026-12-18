import Image from "next/image";
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { CityClocks } from "@/components/ui/CityClocks";
import { contact } from "@/content/site";

// Hero (docs/16): concept A "Two cities, one line".
// Headline chosen by CDE 18 Dec 2026 (docs/16 §3 option 5); diptych uses the
// user-supplied London/Lagos photos (4:5 cover crop). Server-rendered: headline,
// lead, button and a static route line exist without JavaScript. Motion sequence
// per docs/16 §4 is CSS-only and reduced-motion guarded in globals.css.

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
const ROUTE_D = "M60 90 C 380 -10, 820 40, 1140 270";

export function Hero() {
  return (
    <section className="hero min-h-hero" aria-labelledby="hero-heading">
      <div className="container-page hero-grid">
        <h1 id="hero-heading" className="text-display hero-headline">
          {HEADLINE.map((word, i) => (
            <span key={word + i}>
              <span className="hero-word" style={{ "--i": i } as CSSProperties}>
                <span>{word}</span>
              </span>{" "}
            </span>
          ))}
        </h1>

        <div className="hero-route">
          <svg
            className="route-line"
            viewBox="0 0 1200 360"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            aria-hidden="true"
            focusable="false"
          >
            <path d={ROUTE_D} strokeDasharray="2 6" opacity=".55" />
            <path className="draw" d={ROUTE_D} pathLength={1} />
            <circle cx="60" cy="90" r="5" fill="currentColor" stroke="none" />
            <circle cx="60" cy="90" r="14" opacity=".35" />
            <circle
              cx="1140"
              cy="270"
              r="5"
              fill="currentColor"
              stroke="none"
            />
            <circle cx="1140" cy="270" r="14" opacity=".35" />
          </svg>
          <CityClocks />
        </div>

        <div className="hero-actions">
          <p className="text-lead">{LEAD}</p>
          <div className="hero-buttons">
            <Button href={contact.ctaHref}>{contact.ctaLabel}</Button>
            <Button href="/services/" variant="link" arrow>
              Explore services
            </Button>
          </div>
        </div>

        <div className="hero-diptych cropped">
          <figure className="hero-shot">
            <div className="hero-shot-frame">
              <Image
                src="/images/london-golden-hour.jpg"
                alt="The London Eye seen from the River Thames bank at golden hour."
                fill
                sizes="(min-width: 64rem) 20vw, 100vw"
                preload
              />
            </div>
          </figure>
          <figure className="hero-shot hero-shot--offset">
            <div className="hero-shot-frame">
              <Image
                src="/images/lagos-golden-hour.jpg"
                alt="The Lekki-Ikoyi Link Bridge crossing the Lagos lagoon at golden hour, with the city skyline behind."
                fill
                sizes="(min-width: 64rem) 20vw, 100vw"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
