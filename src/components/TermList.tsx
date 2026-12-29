type TermListProps = { items: readonly string[]; className?: string };

/** A real list that reads as a line of text; the commas come from CSS. */
export function TermList({ items, className = "" }: TermListProps) {
  return (
    <ul role="list" className={`term-list ${className}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
