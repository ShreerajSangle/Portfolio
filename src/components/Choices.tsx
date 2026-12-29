import type { ReactNode } from "react";

type ChoicesProps = {
  label: string;
  options: { name: string; content: ReactNode }[];
  selected: number;
  onSelect: (index: number) => void;
};

/** The row of buttons under a preview. Arrow-free on purpose: each is an
 * ordinary button, reached with Tab and pressed with Enter or Space. */
export function Choices({ label, options, selected, onSelect }: ChoicesProps) {
  return (
    <div role="group" aria-label={label} className="choices">
      {options.map((o, i) => (
        <button
          key={o.name}
          type="button"
          aria-label={o.name}
          aria-pressed={i === selected}
          onClick={() => onSelect(i)}
          className="choice"
        >
          {o.content}
        </button>
      ))}
    </div>
  );
}

/** Shows one of several texts while keeping room for the longest, so nothing
 * below it moves when the selection changes. */
export function Swap({ items, selected }: { items: ReactNode[]; selected: number }) {
  return (
    <div className="grid">
      {items.map((item, i) => (
        <div key={i} className={`col-start-1 row-start-1 ${i === selected ? "swap-in" : "invisible"}`}>
          {item}
        </div>
      ))}
    </div>
  );
}
