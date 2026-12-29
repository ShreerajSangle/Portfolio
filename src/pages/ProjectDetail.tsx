import { Link, useParams } from "react-router-dom";
import { Icon } from "../components/Icon";
import { ProjectLink } from "../components/ProjectLink";
import { ProjectPanel } from "../components/ProjectPanel";
import { TermList } from "../components/TermList";
import { projects } from "../data/profile";
import { NotFound } from "./NotFound";

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return <NotFound />;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="wrap pt-24 pb-20 sm:pt-28 sm:pb-28">
      <Link to="/#projects" className="link tap -ml-3 gap-1 px-3">
        <Icon name="back" className="size-4" /> Back to projects
      </Link>

      <header className="mt-6">
        <h1 className="text-title max-w-[20ch]">{project.title}</h1>
        <p className="text-lead mt-4 max-w-[52ch] text-gray-light">{project.subtitle}</p>
      </header>

      <div className="project-panel mt-10 sm:mt-14">
        {project.image ? (
          <img {...project.image} fetchPriority="high" className="h-auto w-full rounded-panel" />
        ) : (
          <ProjectPanel project={project} wide />
        )}
      </div>

      <div className="mt-12 grid grid-cols-1 gap-x-16 gap-y-12 sm:mt-16 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <div className="max-w-[65ch]">
          <p className="text-lead">{project.description}</p>
          {project.results && (
            <>
              <h2 className="text-h4 mt-12">Results</h2>
              <ul className="bullets mt-4 text-gray-light">
                {project.results.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className="space-y-10">
          <div>
            <h2 className="text-h4">Tech</h2>
            <TermList items={project.tech} className="mt-3 text-gray-light" />
          </div>
          {project.links && (
            <div>
              <h2 className="text-h4">Links</h2>
              <ul className="mt-1">
                {project.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noreferrer" className="link tap gap-1">
                      {l.label} <Icon name="external" className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <nav aria-label="Next project" className="mt-20 border-y border-line sm:mt-28">
        <ProjectLink slug={next.slug} className="row py-8">
          <span className="min-w-0">
            <span className="block text-gray-light">Next project</span>
            <span className="text-h3 mt-1 block">{next.title}</span>
          </span>
          <Icon name="chevron" className="row-cue size-6" />
        </ProjectLink>
      </nav>
    </article>
  );
}
