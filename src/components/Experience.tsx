import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { experience, profile } from "../data/profile";
import { Icon } from "./Icon";
import { Section } from "./Section";

const roles = experience.flatMap((g) => g.roles);

export function Experience() {
  // The internships start open; the rest show employer, role and dates.
  const [open, setOpen] = useState<string[]>(experience[0].roles.map((r) => r.id));
  const allOpen = open.length === roles.length;
  const { hash, key } = useLocation();

  // A link such as /#role-lidl opens that role on arrival; onToggle records it.
  useEffect(() => {
    const role = hash.startsWith("#role-") && document.getElementById(hash.slice(1));
    if (role instanceof HTMLDetailsElement) role.open = true;
  }, [hash, key]);

  function toggle(id: string, isOpen: boolean) {
    setOpen((prev) => (prev.includes(id) === isOpen ? prev : isOpen ? [...prev, id] : prev.filter((o) => o !== id)));
  }

  return (
    <Section id="experience" title="Experience" statement="Grounded in real operational and analytical work." heading="above">
      <p className="-mt-4 max-w-[65ch] text-gray-light sm:-mt-6">{profile.grounding}</p>

      {experience.map((group) => (
        <div key={group.title} className="mt-12">
          <h3 className="text-h4">{group.title}</h3>
          <div className="mt-4 divide-y divide-line border-y border-line">
            {group.roles.map((e) => (
              <details
                key={e.id}
                id={`role-${e.id}`}
                open={open.includes(e.id)}
                onToggle={(event) => toggle(e.id, event.currentTarget.open)}
                className="role"
              >
                <summary>
                  <span className="role-head">
                    <span className="min-w-0">
                      <h4 className="text-h4">{e.role}</h4>
                      <span className="mt-1 block text-gray-light">{e.company}</span>
                    </span>
                    <span className="mt-1 text-sm text-gray tabular-nums">
                      {e.period}, {e.location}
                    </span>
                  </span>
                  <Icon name="plus" className="role-cue" />
                </summary>
                <ul className="bullets role-detail text-gray-light">
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => setOpen(allOpen ? [] : roles.map((r) => r.id))}
        className="link tap mt-3 -ml-3 px-3"
      >
        {allOpen ? "Hide all details" : "Show all details"}
      </button>
    </Section>
  );
}
