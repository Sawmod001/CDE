"use client";

import { useEffect, useState } from "react";

// Rotating typewriter lead (home hero, Jan 2027): types a statement,
// holds it, deletes it character by character, then types the next one,
// in a seamless loop. No animation library — plain timers (rule 5, no
// unnecessary dependencies).
//
// Accessibility: the animated text is aria-hidden (mid-word text is noise
// for screen readers); an .sr-only span carries all statements as static
// text. prefers-reduced-motion renders the first statement statically
// with no caret (also the no-JS state, since effects never run).
// Layout: an invisible sizer holding the longest statement reserves the
// exact height at every width, so rotating text never shifts the buttons
// below (CLS < 0.1). Font: var(--font-mono) — one-line switch to
// var(--font-display) for the serif voice.

const HOLD_MS = 2600; // long enough to read the full statement
const DELETE_MS = 34; // smooth, consistent, slightly faster than typing
const TYPE_BASE_MS = 62; // natural typing rhythm
const TYPE_JITTER_MS = 20; // human variation per character
const PUNCT_PAUSE_MS = 170; // beat after "." and ","
const GAP_MS = 320; // breath with only the caret before the next line

export function Typewriter({
  phrases,
  className = "",
}: {
  phrases: readonly string[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(() => phrases[0].length);
  const [phase, setPhase] = useState<"hold" | "delete" | "type">("hold");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const phrase = phrases[index];
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (phase === "hold") {
      timer = setTimeout(() => setPhase("delete"), HOLD_MS);
    } else if (phase === "delete") {
      if (length > 0) {
        timer = setTimeout(() => setLength((l) => l - 1), DELETE_MS);
      } else {
        timer = setTimeout(() => {
          setIndex((i) => (i + 1) % phrases.length);
          setPhase("type");
        }, GAP_MS);
      }
    } else if (length < phrase.length) {
      const prev = length > 0 ? phrase[length - 1] : "";
      const punct = prev !== "" && /[.,]/.test(prev) ? PUNCT_PAUSE_MS : 0;
      timer = setTimeout(
        () => setLength((l) => l + 1),
        TYPE_BASE_MS + Math.random() * TYPE_JITTER_MS + punct,
      );
    } else {
      timer = setTimeout(() => setPhase("hold"), 0);
    }

    return () => clearTimeout(timer);
  }, [phrases, index, length, phase]);

  // Longest statement by character count: in monospace that is also the
  // tallest at any width, so it reserves the exact height for the block.
  const sizer = phrases.reduce((a, b) => (b.length > a.length ? b : a));

  return (
    <p
      className={["text-lead typewriter font-medium", className]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="typewriter-sizer" aria-hidden="true">
        {sizer}
      </span>
      <span className="typewriter-text" aria-hidden="true">
        {phrases[index].slice(0, length)}
        <span className="typewriter-caret" />
      </span>
      <span className="sr-only">{phrases.join(" ")}</span>
    </p>
  );
}
