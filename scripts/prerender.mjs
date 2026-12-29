// Runs after `vite build`. Writes one finished HTML file per page, plus
// 404.html, sitemap.xml and robots.txt, so every URL has its own content and
// metadata before any script runs and unknown URLs get a real 404 from the host.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssr = join(root, "dist-ssr");

const { render, routes, notFoundMeta, SITE_URL } = await import(pathToFileURL(join(ssr, "entry-server.js")).href);

const template = await readFile(join(dist, "index.html"), "utf8");
const font = (await readdir(join(dist, "assets"))).find((f) => /^geist-latin.*\.woff2$/.test(f));
if (!font) throw new Error("Prerender: the Geist font file is missing from dist/assets.");

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`Prerender: ${pattern} not found in index.html.`);
  return html.replace(pattern, () => value);
}

function page(url, { title, description, path }) {
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta name="robots" content="${path ? "index, follow" : "noindex"}" />`,
    path && `<link rel="canonical" href="${SITE_URL}${path}" />`,
    path && `<meta property="og:url" content="${SITE_URL}${path}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`,
  ];
  const html = replaceOnce(template, /<!--route-meta-->[\s\S]*<!--\/route-meta-->/, head.filter(Boolean).join("\n    "));
  return replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${render(url)}</div>`);
}

for (const meta of routes) {
  const file = join(dist, meta.path === "/" ? "index.html" : `${meta.path}.html`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(meta.path, meta));
}
await writeFile(join(dist, "404.html"), page("/404", notFoundMeta));

const urls = routes.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc></url>`).join("\n");
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

await rm(ssr, { recursive: true });
console.log(`Prerendered ${routes.length} pages and 404.html.`);
