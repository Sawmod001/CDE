export type Tenet = {
  index: string;
  title: string;
  text: string;
};

/**
 * Tenets: mission / vision / values on the about page, "what we look for"
 * on careers. Asymmetric on wide screens — the first tenet takes half the
 * 12-column row and spans two rows (docs/03: breakpoints change structure,
 * sizes stay fluid). Items are clearly marked placeholders (rule 6).
 * Server component — the surrounding section supplies the Reveal.
 */
export function Tenets({ items }: { items: Tenet[] }) {
  return (
    <ul className="tenets">
      {items.map((item, i) => (
        <li
          key={item.index}
          className="tenet"
          style={{ "--i": Math.min(i, 5) } as React.CSSProperties}
        >
          <span className="tenet-index">{item.index}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
