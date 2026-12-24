import type { Metadata } from "next";

// Careers (build prompt §2): not in the page list and out of the main menu;
// kept reachable from the footer until the owner confirms (docs/09 P).

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers at C.D-E. TODO(content): approved meta description.",
  alternates: { canonical: "/careers/" },
};

export default function CareersPage() {
  return (
    <main id="main">
      <header className="page-hero">
        <div className="container-page">
          <p className="label">Careers</p>
          <h1>Working with {`C.D-E`}</h1>
          <p className="page-hero-lead">
            TODO(content): confirm whether careers stays on the site, and
            supply the current vacancies or a closing statement (docs/09 P,
            docs/15).
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container-page">
          <p className="flag">
            TODO(content): vacancies or a permanent message for this page
          </p>
        </div>
      </section>
    </main>
  );
}
