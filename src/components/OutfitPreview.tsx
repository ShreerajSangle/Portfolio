import { useState } from "react";
import { outfits } from "../data/evidence";
import { Choices, Swap } from "./Choices";
import { Garment } from "./Garment";

/** Outfits from Closet IQ's engine, laid out as clothes. */
export function OutfitPreview() {
  const [selected, setSelected] = useState(0);
  const outfit = outfits[selected];
  return (
    <div className="preview">
      <Swap
        selected={selected}
        items={outfits.map((o, i) => (
          <p key={i}>
            <span className="text-h3 block tabular-nums">{o.score} out of 100</span>
            <span className="preview-note">{o.suits}</span>
          </p>
        ))}
      />
      <ul role="list" key={selected} className="outfit swap-in">
        {outfit.items.map((item) => (
          <li key={item.name}>
            <Garment shape={item.shape} color={item.color} />
            <span className="block">{item.name}</span>
          </li>
        ))}
      </ul>
      <Choices
        label="Outfit"
        selected={selected}
        onSelect={setSelected}
        options={outfits.map((o) => ({
          name: `${o.items[0].name} with ${o.items[2].name}, ${o.score} out of 100`,
          content: (
            <>
              <svg aria-hidden="true" viewBox="0 0 48 18" className="h-4.5 w-12">
                {o.items.map((item, i) => (
                  <circle key={i} cx={9 + i * 10} cy="9" r="8" fill={item.color} className="swatch" />
                ))}
              </svg>
              <span className="tabular-nums">{o.score}</span>
            </>
          ),
        }))}
      />
    </div>
  );
}
