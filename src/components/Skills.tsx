import { skillGroups } from "../data/profile";
import { Section } from "./Section";
import { TermList } from "./TermList";

export function Skills() {
  return (
    <Section id="skills" title="Skills" statement="A toolkit spanning AI, full-stack, and data.">
      <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
        {skillGroups.map((g) => (
          <div key={g.title}>
            <h3 className="font-medium">{g.title}</h3>
            <TermList items={g.items} className="mt-2 text-gray-light" />
          </div>
        ))}
      </div>
    </Section>
  );
}
