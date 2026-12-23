# maciejszulia.github.io architecture

Two static HTML pages, English at `/` and Polish at `/pl/`, built from one content file and served by GitHub Pages. For setup and commands, start with the [project README](../../README.md).

## Goals

| Priority | Goal | Where it shows |
|---|---|---|
| 1 | A company owner sees what the systems do and where they already work | the board, "Systems" and "For companies" in `src/content.ts` |
| 2 | The whole content is in the HTML and readable without JavaScript | `scripts/prerender.mjs`; checks in `test/dist.test.mjs` |
| 3 | The page is light and does not move while it loads | [ADR 0009](adr/0009-static-page-with-one-small-script.md) |
| 4 | A push to `main` is live without manual steps | `.github/workflows/deploy.yml` |

## Constraints

- GitHub Pages serves static files only. The repository name makes it a user site at the domain root, so `vite.config.ts` sets no `base`.
- No asset comes from another host: fonts, script and images are served from the site itself.

## From a text to a page

1. `src/content.ts` holds every text in `en` and `pl`.
2. `src/App.tsx` turns one `Content` object into HTML; `src/entry-server.tsx` exports it for Node.js.
3. `scripts/prerender.mjs` writes `dist/index.html` and `dist/pl/index.html` and adds the title, the description, the canonical and hreflang links, the Open Graph tags, a schema.org `Person` block and the font preloads.
4. The browser loads the HTML, one stylesheet, one or two font files and one script. `src/board.ts` puts the clock on the board, checks it every 10 seconds and marks the next daily job.

## Decisions

- [ADR 0001: CV content as one TypeScript constant](adr/0001-cv-content-as-typescript-constant.md) (amended)
- [ADR 0002: Vite, React and TypeScript single-page app](adr/0002-vite-react-typescript-spa.md) (superseded)
- [ADR 0003: GitHub Pages deploy with a lint gate](adr/0003-pages-deploy-with-lint-gate.md) (amended)
- [ADR 0004: Theme by body class, stored in localStorage](adr/0004-theme-class-and-localstorage.md) (superseded)
- [ADR 0005: Prerendered pages for two language versions](adr/0005-prerendered-language-versions.md) (amended)
- [ADR 0006: Tailwind CSS 4 instead of Sass](adr/0006-tailwind-css-4-instead-of-sass.md) (superseded)
- [ADR 0007: Animations and WebGL with conditional loading](adr/0007-conditional-animations-and-webgl.md) (superseded)
- [ADR 0008: Self-hosted fonts](adr/0008-self-hosted-fonts.md) (amended)
- [ADR 0009: Static page with one small script](adr/0009-static-page-with-one-small-script.md)

## Risks

- The timetable and the screenshots describe one day. They change only with an edit of `src/content.ts` and `public/shots/`.
- The deploy workflow runs `npm install`, not `npm ci`, so CI can resolve versions other than `package-lock.json`.
