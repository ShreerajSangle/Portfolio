import type { Project } from "../data/profile";

type ProjectPanelProps = { project: Project; wide?: boolean };

/** The project's colour field, carrying its headline result when it has one. */
export function ProjectPanel({ project, wide = false }: ProjectPanelProps) {
  return (
    <div data-panel className={`panel ${wide ? "panel-wide" : ""}`}>
      <div aria-hidden="true" className={`panel-fill bg-linear-to-tr ${project.gradient}`} />
      {project.headlineMetric && <p className="panel-metric">{project.headlineMetric}</p>}
    </div>
  );
}
