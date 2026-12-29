import { useState } from "react";
import { amazonForecast, amazonPrice, horizons } from "../data/evidence";
import { Swap } from "./Choices";

const MIN = 130;
const MAX = 215;
const at = (price: number) => `${((price - MIN) / (MAX - MIN)) * 100}%`;
const usd = (n: number) => `$${n.toFixed(2)}`;
const name = (days: number) => `${days} ${days === 1 ? "day" : "days"}`;

/** The project's Amazon forecast: one range per horizon, on one price scale. */
export function HorizonPreview() {
  const [selected, setSelected] = useState(0);
  return (
    <div className="week horizon">
      <div className="col-span-2 mb-4">
        <Swap
          selected={selected}
          items={amazonForecast.map((f) => (
            <p key={f.days}>
              <span className="text-h3 block tabular-nums">
                {usd(f.price)} in {name(f.days)}
              </span>
              <span className="preview-note tabular-nums">
                Amazon, likely between {usd(f.low)} and {usd(f.high)}
              </span>
            </p>
          ))}
        />
      </div>

      {amazonForecast.map((f, i) => (
        <div key={f.days} className="contents">
          <button type="button" aria-pressed={i === selected} onClick={() => setSelected(i)} className="week-day">
            {name(f.days)}
          </button>
          <svg aria-hidden="true" width="100%" height="100%" className="week-row" onClick={() => setSelected(i)}>
            <rect width="100%" height="100%" fillOpacity="0" />
            <rect x={at(amazonPrice)} width="2" height="100%" className="fill-gray" />
            <rect
              x={at(f.low)}
              y="30%"
              width={`${((f.high - f.low) / (MAX - MIN)) * 100}%`}
              height="40%"
              rx="6"
              className={i === selected ? "horizon-bar horizon-bar-on" : "horizon-bar"}
            />
            <circle cx={at(f.price)} cy="50%" r="5" className="fill-paper" />
          </svg>
        </div>
      ))}

      <span />
      <svg aria-hidden="true" width="100%" height="28" className="horizon-axis">
        <text x="0" y="20">
          ${MIN}
        </text>
        <text x={at(amazonPrice)} y="20" textAnchor="middle">
          Price that day
        </text>
        <text x="100%" y="20" textAnchor="end">
          ${MAX}
        </text>
      </svg>

      <dl className="col-span-2 mt-5 grid grid-cols-2 gap-6 border-t border-gray-dark pt-4 tabular-nums">
        <div>
          <dt className="preview-note text-sm">Typical error in testing</dt>
          <dd className="text-h4 mt-1">{usd(horizons[selected].rmse)}</dd>
        </div>
        <div>
          <dt className="preview-note text-sm">Direction right</dt>
          <dd className="text-h4 mt-1">{horizons[selected].direction}%</dd>
        </div>
      </dl>
    </div>
  );
}
