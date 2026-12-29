import { Link } from "react-router-dom";
import { services, skillGroups } from "../data/profile";
import { Icon } from "./Icon";
import { Section } from "./Section";
import { TermList } from "./TermList";

export function Skills() {
  return (
    <Section id="skills" title="Skills" statement="A toolkit spanning AI, full-stack, and data." heading="above">
      <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g.title} className="rise">
            <h3 className="text-h4">{g.title}</h3>
            <TermList items={g.items} className="mt-2 text-gray-light" />
            <p className="mt-5 text-sm text-gray">See it in</p>
            <ul className="mt-1 divide-y divide-line border-y border-line">
              {g.evidence.map((e) => (
                <li key={e.label}>
                  <Link to={e.to} className="evidence-link">
                    <span className="min-w-0">
                      <span className="block font-medium">{e.label}</span>
                      <span className="block text-sm text-gray-light">{e.shows}</span>
                    </span>
                    <Icon name="chevron" className="row-cue size-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="text-h3 mt-20">What I can help with</h3>
      <ul className="mt-8 grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
        {services.map((s) => (
          <li key={s.title}>
            <h4 className="font-medium">{s.title}</h4>
            <p className="mt-2 max-w-[56ch] text-gray-light">{s.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
