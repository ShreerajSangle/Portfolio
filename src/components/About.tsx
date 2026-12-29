import { interests, profile, services } from "../data/profile";
import { Section } from "./Section";
import { TermList } from "./TermList";

export function About() {
  return (
    <Section id="about" title="About" statement="Design with purpose, build with rigor.">
      <div className="max-w-[65ch] space-y-5 text-gray-light">
        <p className="text-paper">{profile.summary}</p>
        <p>{profile.grounding}</p>
        <p>{profile.goal}</p>
      </div>

      <h3 className="text-h4 mt-14">What I can help with</h3>
      <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
        {services.map((s) => (
          <li key={s.title}>
            <h4 className="font-medium">{s.title}</h4>
            <p className="mt-2 text-gray-light">{s.description}</p>
          </li>
        ))}
      </ul>

      <h3 className="text-h4 mt-14">Also into</h3>
      <TermList items={interests} className="mt-2 text-gray-light" />
    </Section>
  );
}
