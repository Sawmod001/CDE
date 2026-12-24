"use client";

import Link from "next/link";

// Error boundary (build prompt §6, polish step).

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main">
      <header className="page-hero">
        <div className="container-page">
          <p className="label">Error</p>
          <h1>Something went wrong</h1>
          <p className="page-hero-lead">
            An unexpected error occurred. You can try again.
          </p>
          <div className="hero-buttons">
            <button type="button" className="btn btn--primary" onClick={reset}>
              Try again
            </button>
            <Link className="btn btn--secondary" href="/">
              Back to the home page
            </Link>
          </div>
        </div>
      </header>
    </main>
  );
}
