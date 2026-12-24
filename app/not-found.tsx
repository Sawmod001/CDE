import Link from "next/link";

// 404 (build prompt §6, polish step).

export default function NotFound() {
  return (
    <main id="main">
      <header className="page-hero">
        <div className="container-page">
          <p className="label">404</p>
          <h1>Page not found</h1>
          <p className="page-hero-lead">
            The page you were looking for is not here.
          </p>
          <div className="hero-buttons">
            <Link className="btn btn--primary" href="/">
              Back to the home page
            </Link>
            <Link className="btn btn--secondary" href="/contact/">
              Contact us
            </Link>
          </div>
        </div>
      </header>
    </main>
  );
}
