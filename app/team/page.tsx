import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

// Team (build prompt §4): real people only — photo, name, role, short bio.
// No stock people, ever. Dipo Adagbada is confirmed (docs/09 D); everyone
// else is TODO(content) until CDE supplies names, roles, bios and photos.
// latin-ext font subset is loaded (lib/fonts.ts) so accented names render.

export const metadata: Metadata = {
  title: "Team",
  description:
    "The people behind C.D-E. TODO(content): approved meta description for the team page.",
  alternates: { canonical: "/team/" },
};

export default function TeamPage() {
  return (
    <main id="main">
      <header className="page-hero">
        <div className="container-page">
          <p className="label">Team</p>
          <h1>The people behind {`C.D-E`}</h1>
          <p className="page-hero-lead">
            TODO(content): approved intro line for the team page.
          </p>
        </div>
      </header>

      <Reveal as="section" className="section">
        <div className="container-page">
          <ul className="team-grid">
            <li className="team-card">
              <div className="team-photo">
                <Image
                  src="/images/founder-dipo-adagbada.jpg"
                  alt="Dipo Adagbada"
                  width={828}
                  height={1024}
                  sizes="(min-width: 64rem) 25vw, (min-width: 48rem) 50vw, 100vw"
                />
              </div>
              <div className="team-meta">
                <h2>Dipo Adagbada</h2>
                <p className="label">Founder / Senior Business Consultant</p>
                <p className="team-bio">
                  TODO(content): short approved bio for Dipo Adagbada
                </p>
              </div>
            </li>

            {[0, 1, 2].map((i) => (
              <li key={i} className="team-card team-card--placeholder">
                <div className="team-photo team-photo--empty" aria-hidden="true" />
                <div className="team-meta">
                  <h2>TODO(content): name</h2>
                  <p className="label">TODO(content): role</p>
                  <p className="team-bio">TODO(content): short approved bio</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="flag">
            TODO(content): confirmed team list, photos and bios — no stock
            photography is used (docs/09 D)
          </p>

          <p>
            <Link className="btn btn--secondary" href="/contact/">
              Contact us
            </Link>
          </p>
        </div>
      </Reveal>
    </main>
  );
}
