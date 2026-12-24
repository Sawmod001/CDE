"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Reveal (build prompt §5): sections animate in once, at ~85% into view,
 * 500–800ms, transform + opacity only. Children stagger 60–120ms via
 * --i (max 6 items — callers cap the index). Reduced motion and no-JS
 * both render the content visible immediately (CSS handles both guards).
 */
export function Reveal({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "ul";
  /** Extra delay in ms on top of the base reveal (entrance choreography). */
  delay?: number;
  id?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-inview");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            io.unobserve(entry.target); // once only
          }
        }
      },
      { rootMargin: "0px 0px -15% 0px" }, // fires at ~85% into the viewport
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      id={id}
      className={`reveal ${className}`.trim()}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
