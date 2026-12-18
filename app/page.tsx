// Home page. Blueprint (10 items, trust layer included): docs/06 §3.
// Item 1 (hero) built 18 Dec 2026; items 2-10 follow in the homepage phase.
import { Hero } from "@/components/sections/Hero";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <section className="section container-page">
        <p className="label">
          TODO(content): home items 2-10 — build per docs/06 §3 blueprint
        </p>
      </section>
    </main>
  );
}
