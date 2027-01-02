import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { ImageFrame } from "@/components/sections/ImageFrame";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/sections/SectionHead";
import { brand } from "@/content/site";

// Team (build prompt §4): real people only — photo, name, role, short bio.
// No stock people, ever. Dipo Adagbada is confirmed (docs/09 D); everyone
// else is TODO(content) until CDE supplies names, roles, bios and photos.
// latin-ext font subset is loaded (lib/fonts.ts) so accented names render.
// Band rhythm: navy + one alt band + exactly ONE light band (culture).

export const metadata: Metadata = {
  title: "Team",
  description:
    "The people behind C.D-E. TODO(content): approved meta description for the team page.",
  alternates: { canonical: "/team/" },
};

export default function TeamPage() {
  return (
    <ViewTransition>
      <main id="main">
        <PageHero
          label="Team"
          heading="The people behind C.D-E"
          lead="TODO(content): approved intro line for the team page."
          crumb={{ name: "Team", href: "/team/" }}
        />

        {/* 01 — Founder feature: large portrait beside the profile */}
        <Reveal as="section" className="section">
          <div className="container-page">
            <SectionHead
              label="01 / Leadership"
              heading="The founder"
              note="TODO(content): approved intro for the leadership section."
            />
            <div className="profile-feature">
              <ImageFrame
                src="/images/founder-dipo-adagbada.jpg"
                alt="Dipo Adagbada"
                width={828}
                height={1024}
                sizes="(min-width: 64rem) 38vw, 100vw"
              />
              <div className="profile-body">
                <h2 className="profile-name">Dipo Adagbada</h2>
                <p className="label">Founder / Senior Business Consultant</p>
                <p className="profile-bio">
                  TODO(content): short approved bio for Dipo Adagbada
                </p>
                <p className="flag">TODO(content): confirmed bio — docs/09 D</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 02 — The rest of the team (alt band) */}
        <Reveal as="section" className="section section--alt">
          <div className="container-page">
            <SectionHead
              label="02 / The team"
              heading="TODO(content): heading for the team grid"
              note="TODO(content): confirmed team list, roles and photos — no stock photography is used (docs/09 D)."
            />
            <ul className="team-grid">
              {[0, 1, 2].map((i) => (
                <li key={i} className="team-card team-card--placeholder">
                  <div
                    className="team-photo team-photo--empty"
                    aria-hidden="true"
                  />
                  <div className="team-meta">
                    <h2>TODO(content): name</h2>
                    <p className="label">TODO(content): role</p>
                    <p className="team-bio">TODO(content): short approved bio</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* 03 — Working here: the ONE light band */}
        <Reveal as="section" className="section section--light grain">
          <div className="container-page split-section">
            <p className="label">03 / Working here</p>
            <div className="split-body">
              <h2 className="statement">
                TODO(content): what it is like to work with {brand.lockup}.
              </h2>
              <p className="text-lead">
                TODO(content): one paragraph on the culture of the team, from
                the owner.
              </p>
              <p className="flag">TODO(content): culture copy — docs/09 D</p>
            </div>
          </div>
        </Reveal>

        <CtaBand />
      </main>
    </ViewTransition>
  );
}
