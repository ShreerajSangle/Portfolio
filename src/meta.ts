import { profile, projects, type Project } from "./data/profile";

export const SITE_URL = "https://shreerajsangle.vercel.app";

export type RouteMeta = { title: string; description: string; path: string | null };

const list = new Intl.ListFormat("en-GB", { type: "conjunction" });

function projectMeta(p: Project): RouteMeta {
  return {
    title: `${p.title} — ${profile.name}`,
    description: `${p.oneLiner} Built with ${list.format(p.tech)}.`,
    path: `/projects/${p.slug}`,
  };
}

/** Every indexable page. The prerender step writes one HTML file for each. */
export const routes: RouteMeta[] = [
  {
    title: "Shreeraj Sangle — AI & Full-Stack Product Builder",
    description:
      "Portfolio of Shreeraj Sangle, an MSc AI graduate in Dublin building machine learning systems, full-stack apps, and data analytics and forecasting projects.",
    path: "/",
  },
  ...projects.map(projectMeta),
];

export const notFoundMeta: RouteMeta = {
  title: `Page not found — ${profile.name}`,
  description: "This page doesn't exist on Shreeraj Sangle's portfolio. Head back to the homepage to find projects, experience and contact details.",
  path: null,
};

export function metaFor(pathname: string): RouteMeta {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return routes.find((r) => r.path === clean) ?? notFoundMeta;
}
