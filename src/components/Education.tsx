import { education } from "../data/profile";
import { Section } from "./Section";
import { TermList } from "./TermList";

export function Education() {
  return (
    <Section id="education" title="Education" statement="Where the toolkit came from.">
      <ul className="divide-y divide-line border-y border-line">
        {education.map((ed) => (
          <li key={ed.degree} className="py-7">
            <h3 className="text-h4">{ed.degree}</h3>
            <p className="mt-1 text-gray-light">{ed.school}</p>
            <p className="mt-1 text-sm text-gray tabular-nums">
              {ed.period}, {ed.location}
            </p>
            {ed.detail && <p className="mt-4 max-w-[60ch] text-paper">{ed.detail}</p>}
            <TermList items={ed.coursework} className="mt-4 text-gray-light" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
