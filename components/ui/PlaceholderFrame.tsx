import type { ReactNode } from "react";

/**
 * PlaceholderFrame: a reserved slot with the dot-grid texture behind it
 * (docs/19 — "dot grid: behind placeholder frames"). Renders a clearly
 * marked TODO block where approved content will go — never fake content
 * (AGENTS.md rule 6). Server component.
 */
export function PlaceholderFrame({
  label = "Reserved",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <div className="placeholder-frame">
      <p className="label">{label}</p>
      {children}
    </div>
  );
}
