import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/sections/SectionHead";
import { EditorialIndex } from "@/components/sections/EditorialIndex";
import { editorials, topics, BYLINE, type EditorialMeta } from "@/content/editorials";

// Editorials index (build prompt §4): filter by topic; article template at
// /editorials/[slug]/. The full archive is imported from WordPress (docs/13)
// — metadata only is passed to the client index, never body text. Band
// rhythm: navy index + ONE light band (editorial policy) + closing CTA.

const posts: EditorialMeta[] = editorials.map((p) => ({
  slug: p.slug,
  title: p.title,
  summary: p.summary,
  topic: p.topic,
  date: p.date,
  readingTime: p.readingTime,
}));

export const metadata: Metadata = {
  title: "Editorials",
  description:
    "Analysis and outlook from C.D-E. TODO(content): approved meta description.",
  alternates: { canonical: "/editorials/" },
};

export default function EditorialsPage() {
  return (
    <ViewTransition>
      <main id="main">
        <PageHero
          label="Editorials"
          heading="Thinking from the desk"
          lead="Analysis, outlook and notes from C.D-E. TODO(content): approved intro line."
          crumb={{ name: "Editorials", href: "/editorials/" }}
        />

        {/* The index: topic filter + cards, server-rendered metadata */}
        <Reveal as="section" className="section">
          <div className="container-page">
            <SectionHead
              label="01 / Latest"
              heading="All editorials"
              note={`${posts.length} pieces, newest first.`}
            />
            <EditorialIndex posts={posts} topics={topics} byline={BYLINE} />
          </div>
        </Reveal>

        {/* Editorial policy — the ONE light band */}
        <Reveal as="section" className="section section--light grain">
          <div className="container-page split-section">
            <p className="label">02 / Editorial policy</p>
            <div className="split-body">
              <h2 className="statement">
                Written by the desk, published when it is ready.
              </h2>
              <p className="text-lead">
                TODO(content): how CDE approaches its editorials — what is
                covered, how often, and who reviews each piece before it is
                published.
              </p>
              <p className="flag">
                TODO(content): editorial policy wording — docs/09, docs/13
              </p>
            </div>
          </div>
        </Reveal>

        <CtaBand />
      </main>
    </ViewTransition>
  );
}
