"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Full-height hero photo panel with crossfade slideshow (CDE direction,
// 18 Dec 2026): 1s crossfade, ~6s hold (7s cycle), slow settle from a slight
// zoom. No caption, no Fig. numbers, no city names, no progress lines, and
// NO pause/play control (user direction 18 Dec 2026) — just the photographs
// interchanging.
// Reduced motion: first image only. Without JS: first image only.

export type PanelImage = {
  src: string;
  alt: string;
};

const CYCLE_MS = 7000;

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
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduced || images.length < 2) return;
    const id = window.setInterval(
      () => setActive((a) => (a + 1) % images.length),
      CYCLE_MS,
    );
    return () => window.clearInterval(id);
  }, [reduced, images.length]);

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
      className="photo-panel"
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
      </div>
    </div>
  );
}
