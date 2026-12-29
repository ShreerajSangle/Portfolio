import { useState, type MouseEvent, type PointerEvent } from "react";
import { cyclistsByHour as data } from "../data/evidence";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const HOURS = 24;
const max = Math.max(...data.flat());

const clock = (hour: number) => `${String(hour).padStart(2, "0")}:00`;
const cell = (hour: number) => ({
  x: `${(hour / HOURS) * 100}%`,
  width: `${100 / HOURS}%`,
  height: "100%",
  rx: 3,
});
const count = (n: number) => n.toLocaleString("en-IE");

/**
 * A week of cycling, one cell per hour. Point at or tap a cell to read it;
 * the day buttons and the hour slider do the same from a keyboard.
 */
export function WeekChart() {
  const [day, setDay] = useState(1);
  const [hour, setHour] = useState(8);

  function pick(e: MouseEvent<SVGSVGElement>, d: number) {
    const box = e.currentTarget.getBoundingClientRect();
    const h = Math.floor(((e.clientX - box.left) / box.width) * HOURS);
    setDay(d);
    setHour(Math.min(HOURS - 1, Math.max(0, h)));
  }

  const reading = `${count(data[day][hour])} cyclists an hour`;

  return (
    <div className="week">
      <p className="col-span-2 mb-4">
        <span className="text-h3 block tabular-nums">{reading}</span>
        <span className="text-gray-light tabular-nums">
          {DAYS[day]}, {clock(hour)}
        </span>
      </p>

      {data.map((row, d) => (
        <div key={DAYS[d]} className="contents">
          <button
            type="button"
            aria-pressed={d === day}
            aria-label={`${DAYS[d]}, ${count(row[hour])} an hour at ${clock(hour)}`}
            onClick={() => setDay(d)}
            className="week-day"
          >
            {DAYS[d].slice(0, 3)}
          </button>
          <svg
            aria-hidden="true"
            width="100%"
            height="100%"
            className="week-row"
            onClick={(e) => pick(e, d)}
            onPointerMove={(e: PointerEvent<SVGSVGElement>) => e.pointerType === "mouse" && pick(e, d)}
          >
            {row.map((n, h) => (
              <rect key={h} {...cell(h)} fillOpacity={(0.08 + 0.92 * (n / max)).toFixed(2)} className="week-cell" />
            ))}
            {d === day && <rect {...cell(hour)} className="week-pick" />}
          </svg>
        </div>
      ))}

      <span />
      <input
        type="range"
        min={0}
        max={HOURS - 1}
        value={hour}
        onChange={(e) => setHour(Number(e.target.value))}
        aria-label="Hour of day"
        aria-valuetext={`${DAYS[day]}, ${clock(hour)}: ${reading}`}
        className="week-hour"
      />
      <span />
      <p aria-hidden="true" className="flex justify-between text-sm text-gray tabular-nums">
        <span>00:00</span>
        <span>12:00</span>
        <span>23:00</span>
      </p>
    </div>
  );
}
