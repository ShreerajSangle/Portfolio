import type { MouseEvent, ReactNode } from "react";
import { flushSync } from "react-dom";
import { Link, useNavigate } from "react-router-dom";

type ProjectLinkProps = { slug: string; className?: string; children: ReactNode };

/**
 * A link to a case study. Where the browser supports it, the project's lead
 * proof moves into place on the next page; everywhere else, and with reduced
 * motion, it is an ordinary link.
 */
export function ProjectLink({ slug, className, children }: ProjectLinkProps) {
  const navigate = useNavigate();
  const to = `/projects/${slug}`;

  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    e.preventDefault();
    e.currentTarget.closest("[data-project]")?.querySelector("[data-panel]")?.classList.add("project-panel");
    document.startViewTransition(() => flushSync(() => navigate(to)));
  }

  return (
    <Link to={to} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
