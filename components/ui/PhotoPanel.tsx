"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Full-height hero photo panel with crossfade slideshow (CDE direction,
// 18 Dec 2026): 1s crossfade, ~6s hold (7s cycle), slow settle from a slight
// zoom. No caption, no Fig. numbers, no city names, no progress lines —
// just the photographs interchanging (user direction 18 Dec 2026).
// The only control is a text-free pause button, revealed on hover/focus
// (WCAG 2.2.2 requires a way to stop auto-motion).
// Reduced motion: first image only, no controls. Without JS: first image only.

export type PanelImage = {
  src: string;
  alt: string;
};

const CYCLE_MS = 7000;

function PauseIcon() {
  return (
    <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
      <rect x="1" y="1" width="3" height="12" fill="currentColor" />
      <rect x="8" y="1" width="3" height="12" fill="currentColor" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
      <path d="M2 1l9 6-9 6z" fill="currentColor" />
    </svg>
  );
}

export function PhotoPanel({
  images,
  label = "Photographs",
  sizes = "(min-width: 64rem) 45vw, 100vw",
}: {
  images: PanelImage[];
  label?: string;
  sizes?: string;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduced || paused || images.length < 2) return;
    const id = window.setInterval(
      () => setActive((a) => (a + 1) % images.length),
      CYCLE_MS,
    );
    return () => window.clearInterval(id);
  }, [reduced, paused, images.length]);

  // Reduced motion: the first image only, nothing moves.
  if (reduced) {
    return (
      <div className="photo-panel">
        <div className="photo-panel-frame">
          <figure className="photo is-active">
            <Image
              src={images[0].src}
              alt={images[0].alt}
              fill
              sizes={sizes}
              preload
              fetchPriority="high"
            />
          </figure>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`photo-panel${paused ? " is-paused" : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="photo-panel-frame">
        {images.map((img, i) => (
          <figure
            key={img.src}
            className={`photo${i === active ? " is-active" : ""}`}
            aria-hidden={i === active ? undefined : "true"}
          >
            <Image
              src={img.src}
              alt={i === active ? img.alt : ""}
              fill
              sizes={sizes}
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : undefined}
              loading={i === 0 ? undefined : "lazy"}
            />
          </figure>
        ))}

        {/* Text-free pause control; hidden until hover or keyboard focus */}
        <button
          type="button"
          className="photo-pause"
          aria-pressed={paused}
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      </div>
    </div>
  );
}
