"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";

// Home section 7 — Sliding logos of affiliated companies and partners
// (build prompt §3). Calm marquee, greyscale to colour on hover; static row
// under reduced motion; pause control (anything moving >5s needs one).
// PLACEHOLDER ROW until CDE supplies real logos with permission
// (TODO(content), docs/09 P) — no fake logos, ever.

const PLACEHOLDER_LOGOS = [
  "TODO(content): partner logo",
  "TODO(content): partner logo",
  "TODO(content): partner logo",
  "TODO(content): partner logo",
  "TODO(content): partner logo",
  "TODO(content): partner logo",
];

function PauseIcon({ paused }: { paused: boolean }) {
  return paused ? (
    <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
      <path d="M2 1l9 6-9 6z" fill="currentColor" />
    </svg>
  ) : (
    <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
      <rect x="1" y="1" width="3" height="12" fill="currentColor" />
      <rect x="8" y="1" width="3" height="12" fill="currentColor" />
    </svg>
  );
}

export function LogoMarquee() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const marqueeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Pause whenever the marquee is off screen (nothing moves unseen)
  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting),
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const moving = !reduced && !paused;

  return (
    <Reveal as="section" className="section logo-band">
      <div className="container-page">
        <header className="section-head section-head--row">
          <div>
            <p className="label">06 / Partners</p>
            <h2>Affiliates and partners</h2>
            <p className="section-head-note">
              TODO(content): permission confirmed — replace placeholder row
            </p>
          </div>
          <button
            type="button"
            className="marquee-toggle"
            aria-pressed={paused}
            aria-label={paused ? "Play logo animation" : "Pause logo animation"}
            onClick={() => setPaused((p) => !p)}
            hidden={reduced}
          >
            <PauseIcon paused={paused} />
          </button>
        </header>
      </div>

      <div
        ref={marqueeRef}
        className={`marquee${moving ? " is-moving" : ""}`}
        aria-label="Partner logos"
      >
        <ul className="marquee-track">
          {[...PLACEHOLDER_LOGOS, ...PLACEHOLDER_LOGOS].map((logo, i) => (
            <li key={i} className="marquee-item" aria-hidden={i >= PLACEHOLDER_LOGOS.length}>
              <span className="logo-placeholder">{logo}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
