/**
 * SectionHead: mono label, serif heading, optional note, optional action
 * pushed to the right on wide screens (docs/04 section head). Server
 * component — used by every interior page so section openings stay
 * consistent.
 */
export function SectionHead({
  label,
  heading,
  note,
  action,
  id,
}: {
  label: string;
  heading: string;
  note?: string;
  /** Element(s) aligned to the right of the heading from lg up. */
  action?: React.ReactNode;
  id?: string;
}) {
  return (
    <header
      className={`section-head${action ? " section-head--row" : ""}`}
      id={id}
    >
      <div>
        <p className="label">{label}</p>
        <h2>{heading}</h2>
        {note ? <p className="section-head-note">{note}</p> : null}
      </div>
      {action}
    </header>
  );
}
