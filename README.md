# keithgoode.com

Astro static site + TinaCMS editor, deployed to HostGator by GitHub Actions.

## Information Architecture
- `/` — Home
- `/articles/` — Articles
- `/case-studies/` — Case Studies
- `/about/` — About Keith
  - `/about/experience/` — Professional Experience
  - `/about/publications-and-inventions/` — Publications & Inventions (includes archived external articles)
  - `/about/speaking-and-education/` — Speaking & Education (filterable Appearances collection)
  - `/about/cv/` — Curriculum Vitae
- `/contact/` — Let's Talk (persistent CTA)

## Structure
- `content/` : all editable content (Markdown/JSON). Tina edits these files.
  - `pages/home.json`, `pages/about.md`, `pages/experience.md`, `pages/publications-and-inventions.md`, `pages/speaking-and-education.md`, `pages/cv.md`, `pages/contact.md`
  - `case-studies/`, `articles/`, `appearances/`, `archive/archived-articles.json`
- `src/content.config.ts` : content schemas (Astro). `tina/config.ts` : editor schema. Keep the two in sync.
- `src/styles/tokens.css` : brand palette and type tokens.
- `redirects/redirects.json` : old WordPress URL map. `scripts/build-htaccess.mjs` turns it into `public/.htaccess` on every build.

## Commands
- `npm install` then `npm run dev` : site only, http://localhost:4321
- `npm run tina` : site plus editor at http://localhost:4321/admin/index.html (local mode)
- `npm run check` : Astro + TypeScript check
- `npm run build` : static build to `dist/`

## Deploy secrets (GitHub > Settings > Secrets and variables > Actions)
`TINA_CLIENT_ID`, `TINA_TOKEN`, `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_SERVER_DIR`

## Notes
- Keep this repo's `node_modules` out of OneDrive sync (or move the repo outside OneDrive); it holds ~1,300 packages.
- `content/case-studies/placeholder-case-study.md` is marked `draft: true` until real case studies are added.
