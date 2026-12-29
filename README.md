# Shreeraj Sangle — Portfolio

Personal portfolio site for Shreeraj Sangle (AI & Full-Stack Product Builder), built with React, TypeScript, Vite, and Tailwind CSS.

## Tech stack

- **React 19 + TypeScript** — component structure
- **React Router** — routing (homepage + a case-study page per project)
- **Vite** — build tool / dev server
- **Tailwind CSS v4** — styling, driven by design tokens matching the brand palette (`src/index.css`)
- Content lives in a single typed data file (`src/data/profile.ts`) for easy editing

## Content structure

The homepage follows one fixed order, and the header, menu and footer use the same list (`src/nav.ts`):

- **Hero** and **QuickFacts** — positioning, two actions, three facts
- **Experience** — internships, then Lidl, then the remaining roles. `/#role-lidl` and similar links open that role
- **Skills** — grouped, each group linking to the project or role that shows it in use
- **Projects** — problem, contribution and result beside the proof; each links to a case study at `/projects/:slug`
- **Education**, **Contact**

## Project structure

```
src/
  components/       page sections, plus the proof pieces: ProofFigure (screenshots, recordings),
                    the interactive previews (PersonaPreview, OutfitPreview, WeekChart,
                    HorizonPreview), ResultTables, Flow
  pages/            Home, ProjectDetail, NotFound
  data/profile.ts   all site copy
  data/evidence.ts  measured results behind the charts, each with its source
  data/shots.ts     sizes of the screenshots
  assets/proof/     compressed screenshots, recordings and posters
  nav.ts            homepage sections, in order
  meta.ts           title, description and path of every page
  hooks/            useRouteMeta (head tags), useScrollManager (scroll and focus after navigation),
                    useActiveSection (current item in the header)
  index.css         design tokens and styles
  entry-server.tsx  renders pages to HTML at build time
scripts/prerender.mjs   writes one HTML file per page, 404.html, sitemap.xml, robots.txt
public/                 favicons, og-image.jpg
vercel.json             hosting config, security and cache headers
```

## Project proof

Every claim on a project needs something a visitor can inspect: a real screenshot, a recording, a measured result with its source, or a diagram drawn from the code. Add a claim only together with its `Proof` in `src/data/profile.ts`. Use demo data in captures, and check them for names, emails and keys.

The homepage previews are drawn in the site's own style from real project output in `src/data/evidence.ts`; say so in the caption. Screenshots are saved as AVIF and WebP at the widths listed in `src/data/shots.ts`, with a `-narrow` version for phones. Recordings are short, silent H.264 files that load only when played.

A project without `lead` proof is listed at the end of the section by its description alone.

## Prerendering

`npm run build` writes finished HTML for every page, so each has its own title, description and content before any script runs. A new entry in `projects` gets its page and sitemap entry automatically. There is no catch-all rewrite: any other URL gets `404.html` with a real 404 status. The CSP blocks inline styles, so avoid React's `style` prop in anything rendered at build time.

## Caching

Files under `/assets/` have a content hash in their name and are cached for a year. Icons and the share image are cached for a day. HTML is revalidated on every visit, so a new deployment is visible at once.

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build      # type-check, build and prerender → dist/
npm run preview    # preview the production build locally
npm run lint        # run oxlint
```

## Editing content

All copy, project details, experience, skills, and contact info live in `src/data/profile.ts`. Update that file — no need to touch component markup for content changes.

## Branch strategy

- `test` — active development branch; all changes land here first
- `main` — production branch; deployed automatically via Vercel's Git integration

Merge `test` → `main` only after verifying the build (`npm run build`) and manually checking the site.

## Deployment

### Vercel

The repo includes `vercel.json` so Vercel needs no manual configuration:

1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Vercel detects the Vite framework automatically (build command `npm run build`, output directory `dist`).
3. Set the **Production Branch** to `main` in Project Settings → Git, so deployments track `main` (development can still be previewed from `test` via Vercel's automatic PR/branch previews).

`vercel.json` also sets security headers (CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) on every response. The CSP allows only same-origin scripts, styles, fonts, media and requests, with no inline code — adding a third-party script, embed, analytics tool or form means updating it there first.

No environment variables are required for the Vercel build. Anything prefixed `VITE_` is compiled into the public bundle, so never put a secret in one.

## Security checks

CI runs on every push and pull request: lint and build, `npm audit` (fails on high or critical), and a [gitleaks](https://github.com/gitleaks/gitleaks) scan of the full git history.

## Notes on content

A small number of details (phone number, additional languages, the exact job title at Lidl) were not present in the source profile document and were intentionally left out or handled as safe placeholders rather than invented. Update `src/data/profile.ts` directly once confirmed.
