import { projects } from "../data/profile";
import { Icon } from "./Icon";
import { KeepHyphens } from "./KeepHyphens";
import { ProjectLink } from "./ProjectLink";
import { ProjectPanel } from "./ProjectPanel";
import { Section } from "./Section";
import { TermList } from "./TermList";

const featured = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);

export function Projects() {
  return (
    <Section id="projects" title="Projects" statement="A few projects worth a closer look." heading="above">
      <ul className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
        {featured.map((p, i) => (
          <li key={p.slug} className={`rise ${i === 0 ? "md:col-span-2" : ""}`}>
            <ProjectLink slug={p.slug} className="project">
              <ProjectPanel project={p} wide={i === 0} />
              <div className={`mt-6 ${i === 0 ? "md:grid md:grid-cols-2 md:gap-x-6" : ""}`}>
                <h3 className="text-h3 max-w-[22ch]">{p.title}</h3>
                <div className={i === 0 ? "mt-3 md:mt-1" : "mt-3"}>
                  <p className="max-w-[56ch] text-gray-light">{p.oneLiner}</p>
                  <TermList items={p.tech} className="mt-3 text-sm text-gray" />
                  <span className="project-cue mt-4 inline-flex items-center gap-1 text-paper">
                    View case study <Icon name="chevron" className="size-4" />
                  </span>
                </div>
              </div>
            </ProjectLink>
          </li>
        ))}
      </ul>

      <h3 className="text-h3 mt-20 sm:mt-24">More work</h3>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {rest.map((p) => (
          <li key={p.slug}>
            <ProjectLink slug={p.slug} className="row">
              <span className="min-w-0 md:grid md:flex-1 md:grid-cols-2 md:gap-x-6">
                <span className="block font-medium">{p.title}</span>
                <span className="mt-1 block text-gray-light md:mt-0">
                  <KeepHyphens text={p.subtitle} />
                </span>
              </span>
              <Icon name="chevron" className="row-cue" />
            </ProjectLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
