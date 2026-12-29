import type { Project } from "../data/profile";
import { Icon } from "./Icon";

/** Live site and source, opened in a new tab. */
export function ProjectLinks({ project }: { project: Project }) {
  return project.links?.map((l) => (
    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link tap gap-1">
      {l.label}
      <span className="sr-only"> for {project.title}</span>
      <Icon name="external" className="size-4" />
    </a>
  ));
}
