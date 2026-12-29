import { profile, projects, type Project } from "../data/profile";
import { Icon } from "./Icon";
import { KeepHyphens } from "./KeepHyphens";
import { ProjectLink } from "./ProjectLink";
import { ProjectLinks } from "./ProjectLinks";
import { ProofFigure } from "./ProofFigure";
import { Section } from "./Section";
import { TermList } from "./TermList";

const sizes = {
  large: "(min-width: 75rem) 44rem, (min-width: 64rem) 60vw, 90vw",
  half: "(min-width: 75rem) 33rem, (min-width: 48rem) 45vw, 90vw",
  full: "90vw",
};

const proven = projects.filter((p) => p.lead);
const rest = projects.filter((p) => !p.lead);

function ProjectCard({ project }: { project: Project }) {
  const story = [
    ["Problem", project.problem],
    ["What I did", project.contribution],
    ["Result", project.result],
  ];
  return (
    <article data-project className={`project project-${project.layout} rise`}>
      <header>
        <h3 className="text-h3">
          <ProjectLink slug={project.slug} className="project-title">
            {project.title}
          </ProjectLink>
        </h3>
        <p className="mt-2 text-gray-light">{project.oneLiner}</p>
      </header>

      <div className="project-proof">
        <ProofFigure lead proof={project.lead!} gradient={project.gradient} sizes={sizes[project.layout]} />
      </div>

      <div>
        <dl className="project-story">
          {story.map(([term, text]) => (
            <div key={term}>
              <dt className="text-sm text-gray">{term}</dt>
              <dd className={term === "Result" ? "" : "text-gray-light"}>{text}</dd>
            </div>
          ))}
        </dl>
        <TermList items={project.tech} className="mt-5 text-sm text-gray" />
        <p className="mt-3 flex flex-wrap gap-x-6">
          <ProjectLink slug={project.slug} className="link tap cue gap-1">
            Case study<span className="sr-only">: {project.title}</span> <Icon name="chevron" className="size-4" />
          </ProjectLink>
          <ProjectLinks project={project} />
        </p>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects" statement="Design with purpose, build with rigor." heading="above">
      <p className="text-lead -mt-4 max-w-[65ch] text-gray-light sm:-mt-6">{profile.summary}</p>

      <div className="projects mt-12 sm:mt-16">
        {proven.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>

      <ul className="mt-16 border-y border-line lg:mt-20">
        {rest.map((p) => (
          <li key={p.slug}>
            <ProjectLink slug={p.slug} className="row">
              <span className="min-w-0 md:grid md:flex-1 md:grid-cols-2 md:gap-x-6">
                <span className="block font-medium">{p.title}</span>
                <span className="mt-1 block text-gray-light md:mt-0">
                  <KeepHyphens text={p.oneLiner} />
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
