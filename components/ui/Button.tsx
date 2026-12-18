import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "link";

type ButtonProps = {
  children: ReactNode;
  /** Internal path or anchor. Renders next/link when present, <button> otherwise. */
  href?: string;
  variant?: Variant;
  /** Append the → glyph (link variant only; travels 4px on hover). */
  arrow?: boolean;
  type?: "button" | "submit";
  className?: string;
  ariaLabel?: string;
};

/**
 * Button (docs/04). One primary per band; label is a verb phrase.
 * Server component — no client JS unless the page adds behaviour.
 */
export function Button({
  children,
  href,
  variant = "primary",
  arrow = false,
  type = "button",
  className,
  ariaLabel,
}: ButtonProps) {
  const classes = ["btn", `btn--${variant}`, className].filter(Boolean).join(" ");
  const content = (
    <>
      {children}
      {arrow && variant === "link" ? (
        <span className="btn-arrow" aria-hidden="true">
          {" →"}
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} aria-label={ariaLabel}>
      {content}
    </button>
  );
}
