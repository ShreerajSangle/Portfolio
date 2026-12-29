import { useState } from "react";
import { personas } from "../data/evidence";
import { Choices, Swap } from "./Choices";
import { Icon } from "./Icon";

/** SoulSense's persona picker, redrawn. */
export function PersonaPreview() {
  const [selected, setSelected] = useState(0);
  return (
    <div className="preview">
      <Swap
        selected={selected}
        items={personas.map((p) => (
          <p key={p.name}>
            <span className="text-h3 block">{p.name}</span>
            <span className="preview-note">{p.role}</span>
          </p>
        ))}
      />
      <div className="my-auto py-8">
        <Swap
          selected={selected}
          items={personas.map((p) => (
            <p key={p.name} className="preview-quote">
              &ldquo;{p.quote}&rdquo;
            </p>
          ))}
        />
      </div>
      <Choices
        label="Companion"
        selected={selected}
        onSelect={setSelected}
        options={personas.map((p) => ({
          name: p.name,
          content: (
            <>
              <Icon name={p.icon} className="size-6" />
              <span className="whitespace-nowrap">{p.name}</span>
            </>
          ),
        }))}
      />
    </div>
  );
}
