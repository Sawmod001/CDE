import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "./SectionHead";

export type Milestone = {
  year: string;
  title: string;
  text: string;
};

/**
 * Timeline: history rows — mono year, serif milestone, hairline rules
 * (docs/04 detail pattern). Every entry is a clearly marked placeholder:
 * dates and milestones are never invented (AGENTS.md rule 6). Server
 * component; the section reveals once via Reveal.
 */
export function Timeline({
  label,
  heading,
  note,
  milestones,
  flag,
}: {
  label: string;
  heading: string;
  note?: string;
  milestones: Milestone[];
  flag?: string;
}) {
  return (
    <Reveal as="section" className="section">
      <div className="container-page">
        <SectionHead label={label} heading={heading} note={note} />
        <ol className="timeline">
          {milestones.map((milestone, i) => (
            <li
              key={i}
              className="timeline-item"
              style={{ "--i": Math.min(i, 5) } as React.CSSProperties}
            >
              <p className="timeline-year">{milestone.year}</p>
              <div className="timeline-body">
                <h3>{milestone.title}</h3>
                <p>{milestone.text}</p>
              </div>
            </li>
          ))}
        </ol>
        {flag ? (
          <div className="section-foot">
            <p className="flag">{flag}</p>
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}
