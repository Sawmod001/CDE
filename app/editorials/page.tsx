import type { Metadata } from "next";
import { EditorialIndex } from "@/components/sections/EditorialIndex";

// Editorials index (build prompt §4): filter by topic; article template at
// /editorials/[slug]/. Empty until owner sign-off (docs/13).

export const metadata: Metadata = {
  title: "Editorials",
  description:
    "Analysis and outlook from C.D-E. TODO(content): approved meta description.",
  alternates: { canonical: "/editorials/" },
};

export default function EditorialsPage() {
  return (
    <main id="main">
      <header className="page-hero">
        <div className="container-page">
          <p className="label">Editorials</p>
          <h1>Thinking from the desk</h1>
          <p className="page-hero-lead">
            Analysis, outlook and notes from C.D-E. TODO(content): approved
            intro line.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container-page">
          <EditorialIndex />
        </div>
      </section>
    </main>
  );
}
