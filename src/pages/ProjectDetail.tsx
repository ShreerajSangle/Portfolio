import { Link, useParams } from "react-router-dom";
import { Icon } from "../components/Icon";
import { ProjectLink } from "../components/ProjectLink";
import { ProjectLinks } from "../components/ProjectLinks";
import { ProofFigure } from "../components/ProofFigure";
import { TermList } from "../components/TermList";
import { projects } from "../data/profile";
import { NotFound } from "./NotFound";

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return <NotFound />;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const story = [
    ["Problem", project.problem],
    ["What I did", project.contribution],
    ["Result", project.result],
  ];

  return (
    <article className="wrap pt-24 pb-20 sm:pt-28 sm:pb-28">
      <Link to="/#projects" className="link tap -ml-3 gap-1 px-3">
        <Icon name="back" className="size-4" /> Back to projects
      </Link>

      <header className="mt-6">
        <h1 className="text-title max-w-[20ch]">{project.title}</h1>
        <p className="text-lead mt-4 max-w-[52ch] text-gray-light">{project.subtitle}</p>
        {project.links && (
          <p className="mt-4 flex flex-wrap gap-x-6">
            <ProjectLinks project={project} />
          </p>
        )}
      </header>

      {project.lead ? (
        <section
          aria-label="Summary"
          className="mt-10 grid grid-cols-1 items-start gap-x-12 gap-y-10 sm:mt-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]"
        >
          {/* Keyed, so a chart starts fresh when one case study leads to another. */}
          <ProofFigure
            key={project.slug}
            eager
            lead
            proof={project.lead}
            gradient={project.gradient}
            sizes="(min-width: 75rem) 44rem, (min-width: 64rem) 60vw, 90vw"
          />
          <div className="space-y-6">
            {story.map(([title, text]) => (
              <div key={title}>
                <h2 className="text-h4">{title}</h2>
                <p className={`mt-1 max-w-[60ch] ${title === "Result" ? "" : "text-gray-light"}`}>{text}</p>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <p className="text-lead mt-10 max-w-[60ch]">{project.description}</p>
      )}

      {project.evidence && (
        <section aria-labelledby="evidence-title" className="mt-24 sm:mt-32">
          <h2 id="evidence-title" className="text-h2">
            How it holds up
          </h2>
          <div className="mt-12 space-y-20 lg:space-y-24">
            {project.evidence.map((e) => (
              <div
                key={e.claim}
                className="rise grid grid-cols-1 items-start gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
              >
                <div>
                  <h3 className="text-h3">{e.claim}</h3>
                  <p className="mt-3 max-w-[56ch] text-gray-light">{e.detail}</p>
                </div>
                <ProofFigure
                  proof={e.proof}
                  gradient={project.gradient}
                  sizes="(min-width: 75rem) 44rem, (min-width: 64rem) 60vw, 90vw"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-20">
        <h2 className="text-h4">Built with</h2>
        <TermList items={project.tech} className="mt-2 text-gray-light" />
      </section>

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
