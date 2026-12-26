# Asif Muhammed K · Portfolio

The Frappe and ERPNext portfolio lives at `/`. The software engineer portfolio lives at `/fullstack/`. Both are pre-rendered with React 19 and TypeScript, then hydrated in the browser. Vite builds the assets for GitHub Pages.

## Local development

Use Node.js 24 and npm. From the repository root run `npm ci` and `npm run dev`.

| Command | What it does |
| --- | --- |
| `npm run check` | Checks TypeScript and runs Oxlint |
| `npm run build` | Checks the source, renders both pages, and updates their production bundles |
| `npm test` | Builds the site and checks the rendered pages, local links, images and CVs |
| `npm run preview` | Serves the latest build on localhost |

## Editing the site

- Update the contact links, Frappe apps and work history in [data.ts](src/data.ts). Edit the software engineer projects and experience in [data2.ts](src/data2.ts).
- [Work.tsx](src/Work.tsx) contains the short project introductions. [ProjectArt.tsx](src/ProjectArt.tsx) draws the illustrative project previews. The storefront and website previews use the actual images in `shots/`.
- [SystemMap.tsx](src/SystemMap.tsx) connects six ERPNext projects on the main page and three SaaS products, the marketplace integrations and two stores on the software engineer page. Each card opens the corresponding project. The center links to architecture. The layout and motion are in [system-map.css](src/system-map.css).
- Edit the architecture diagrams and deployment notes in [archData.ts](src/archData.ts).
- [Intro.tsx](src/Intro.tsx) contains the header, hero and metrics. [styles.css](src/styles.css) defines the themes. The separate intro, sections and responsive styles live alongside it.
- Edit page metadata in [render.tsx](src/render.tsx). Social cards live in `visuals/`. The [hero notes](visuals/NOTES.md) include the original artwork prompt. Geist and Geist Mono use the [SIL Open Font License](fonts/OFL.txt).

## Publishing

This repository serves GitHub Pages directly from its root. Run `npm test` after changes and review the local preview. Include the generated `index.html`, `fullstack/index.html` and `assets/portfolio-*` files with the source when publishing. The build stages its work in the ignored `.build/` directory and only replaces the two HTML entries and its own bundles. The standalone Ruwaqi guide and both CVs remain separate.
