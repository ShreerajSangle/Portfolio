import { useState } from "react";
import { experience } from "../data/profile";
import { Icon } from "./Icon";
import { Section } from "./Section";

export function Experience() {
  // The current role starts open; the rest show employer, role and dates.
  const [open, setOpen] = useState(() => experience.map((_, i) => i === 0));
  const allOpen = open.every(Boolean);

  return (
    <Section id="experience" title="Experience" statement="Grounded in real operational and analytical work.">
      <div className="divide-y divide-line border-y border-line">
        {experience.map((e, i) => (
          <details
            key={e.company}
            open={open[i]}
            onToggle={(event) => {
              const isOpen = event.currentTarget.open;
              setOpen((prev) => (prev[i] === isOpen ? prev : prev.map((v, j) => (j === i ? isOpen : v))));
            }}
            className="role"
          >
            <summary>
              <span className="min-w-0 flex-1">
                <h3 className="text-h4">{e.company}</h3>
                <span className="mt-1 block text-gray-light">{e.role}</span>
                <span className="mt-1 block text-sm text-gray tabular-nums">
                  {e.period}, {e.location}
                </span>
              </span>
              <Icon name="plus" className="role-cue" />
            </summary>
            <ul className="bullets pb-8 text-gray-light">
              {e.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setOpen(experience.map(() => !allOpen))}
        className="link tap mt-3 -ml-3 px-3"
      >
        {allOpen ? "Hide all details" : "Show all details"}
      </button>
    </Section>
  );
}
