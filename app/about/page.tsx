import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/sections/SectionHead";
import { Tenets } from "@/components/sections/Tenets";
import { Timeline } from "@/components/sections/Timeline";
import { brand, legal } from "@/content/site";

// About Us (build prompt §4): editorial hero with imagery, who we are,
// figures, history timeline, mission/vision/values, legal entity, CTA.
// Band rhythm: navy + one alt band + exactly ONE light band (the tenets,
// with grain — docs/02 §5). All narrative text and figures are
// TODO(content) — nothing is invented (rule 6).

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Who C.D-E is, what the firm does and for whom. TODO(content): approved meta description.",
  alternates: { canonical: "/about/" },
};

const MILESTONES = [
  {
    year: "TODO",
    title: "TODO(content): milestone title",
    text: "TODO(content): one approved line about what happened.",
  },
  {
    year: "TODO",
    title: "TODO(content): milestone title",
    text: "TODO(content): one approved line about what happened.",
  },
  {
    year: "TODO",
    title: "TODO(content): milestone title",
    text: "TODO(content): one approved line about what happened.",
  },
  {
    year: "TODO",
    title: "TODO(content): milestone title",
    text: "TODO(content): one approved line about what happened.",
  },
];

const FIGURES = [
  { value: "TODO", label: "TODO(content): figure" },
  { value: "TODO", label: "TODO(content): figure" },
  { value: "TODO", label: "TODO(content): figure" },
];

const TENETS = [
  { index: "01", title: "Mission", text: "TODO(content): approved mission statement." },
  { index: "02", title: "Vision", text: "TODO(content): approved vision statement." },
  {
    index: "03",
    title: "Values",
    text: "TODO(content): approved values, in the owner's words.",
  },
];

export default function AboutPage() {
  return (
    <ViewTransition>
      <main id="main">
        <PageHero
          label="About us"
          heading="TODO(content): approved about headline"
          lead="TODO(content): one-line positioning statement from the owner."
          crumb={{ name: "About us", href: "/about/" }}
          image={{
            src: "/images/lagos-aerial-graded.jpg",
            alt: "Glass office towers seen from street level at dusk",
            width: 450,
            height: 900,
            sizes: "(min-width: 64rem) 40vw, 100vw",
          }}
        />

        {/* 01 — Who we are: oversized statement over two short paragraphs */}
        <Reveal as="section" className="section">
          <div className="container-page split-section">
            <p className="label">01 / Who we are</p>
            <div className="split-body">
              <h2 className="statement">
                TODO(content): approved positioning line in one sentence.
              </h2>
              <p className="text-lead">
                TODO(content): the firm&apos;s story, in the owner&apos;s words —
                what CDE does, and for whom.
              </p>
              <p>
                TODO(content): second paragraph — how the firm works with
                founders and small businesses.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 02 — Figures: ruler ticks along the top edge (docs/19 §5) */}
        <Reveal as="section" className="section section--alt">
          <div className="container-page">
            <span className="decor decor-ticks" aria-hidden="true" />
            <SectionHead
              label="02 / In figures"
              heading="TODO(content): heading for the figures band"
              note="TODO(content): confirmed figures with their sources — no number is published until it is confirmed (docs/18)."
            />
            <ul className="proof-row">
              {FIGURES.map((figure, i) => (
                <li
                  key={i}
                  className="proof-point"
                  style={{ "--i": Math.min(i, 5) } as React.CSSProperties}
                >
                  <span className="proof-value">{figure.value}</span>
                  <span className="proof-label">{figure.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* 03 — History */}
        <Timeline
          label="03 / Our story"
          heading="A short history"
          note="TODO(content): the firm's history in four approved milestones."
          milestones={MILESTONES}
          flag="TODO(content): confirmed dates and milestones — no date is published until confirmed"
        />

        {/* 04 — Mission, vision, values: the ONE light band */}
        <Reveal as="section" className="section section--light grain">
          <div className="container-page">
            <SectionHead
              label="04 / Mission, vision and values"
              heading="What the firm is for"
              note="TODO(content): approved mission, vision and values."
            />
            <Tenets items={TENETS} />
            <div className="section-foot">
              <p className="flag">
                TODO(content): approved wording for all three — docs/09
              </p>
            </div>
          </div>
        </Reveal>

        {/* 05 — Legal entity */}
        <Reveal as="section" className="section">
          <div className="container-page split-section">
            <p className="label">05 / Legal entity</p>
            <div className="split-body">
              <h2>The company behind {brand.lockup}</h2>
              <p>{legal.companyLine}</p>
              <p>{legal.registeredOffice}</p>
              <p className="flag">
                TODO(legal): registered office and entity details confirmed by
                the owner
              </p>
              <div className="hero-buttons">
                <Link className="btn btn--primary" href="/team/">
                  Meet the team
                </Link>
                <Link className="btn btn--secondary" href="/contact/">
                  Contact us
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        <CtaBand />
      </main>
    </ViewTransition>
  );
}
