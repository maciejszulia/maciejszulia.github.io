# maciejszulia.github.io architecture

This document describes the architecture of the personal site in the arc42 layout. For setup and commands, start with the [project README](../../README.md).

## 1 Introduction and goals

The repository holds a personal site: a React 19 application in TypeScript, built with Vite, prerendered into two static HTML pages (English at `/`, Polish at `/pl/`) and published on GitHub Pages at <https://maciejszulia.github.io/>.

Goals:

| Priority | Goal | Where it shows |
|---|---|---|
| 1 | A recruiter sees within seconds who the author is, what runs in production and how the author works | Hero, numbers, "Work" and "Method" sections in `src/App.tsx` |
| 2 | The content is in the HTML and readable without JavaScript | `scripts/prerender.mjs`; checks in `test/dist.test.mjs` in `test/dist.test.mjs` |
| 3 | The look shows front-end craft without slowing the start | Motion, Lenis, view transitions and a WebGL shader, loaded on conditions ([ADR 0007](adr/0007-conditional-animations-and-webgl.md)) |
| 4 | Every push to `main` is live without manual steps | `.github/workflows/deploy.yml` |
| 5 | The page prints as an A4 document | `@media print` in `src/index.css` |

Stakeholders: the page owner, who edits the content, and recruiters, who read it.

## 2 Constraints

- Hosting: GitHub Pages, static files only; no server-side code.
- Toolchain: Node.js 22 in CI, npm, Vite 8, TypeScript 6, React 19 (`package.json`).
- The repository name makes it a GitHub user site served from the domain root, so `vite.config.ts` sets no `base`.
- No asset from another host: fonts, scripts and images are served from the site itself ([ADR 0008](adr/0008-self-hosted-fonts.md)).
- License: none; the README states that no license is granted.

## 3 Context and scope

```mermaid
%%{init: {"flowchart": {"curve": "stepAfter"}, "themeVariables": {"fontFamily": "Helvetica, Arial, sans-serif"}}}%%
flowchart LR
    O["Page owner"] -->|"git push to main"| GH["GitHub repository"]
    GH -->|"triggers"| GA["GitHub Actions (deploy.yml)"]
    GA -->|"uploads dist/"| GP["GitHub Pages"]
    R["Reader (browser)"] -->|"HTTPS GET / or /pl/"| GP
    R -->|"follows profile links"| EXT["LinkedIn, GitHub, GitLab"]
```

| Neighbour | Interface |
|---|---|
| GitHub Actions | Runs `npm install`, `npm run lint`, `npm run build`, `npm test`, then `actions/upload-pages-artifact` and `actions/deploy-pages`. |
| GitHub Pages | Serves the built `dist/` folder. |
| Profile sites | Plain links in the hero and the contact section. |

## 4 Solution strategy

- All text lives in `src/content.ts` in an `en` and a `pl` version ([ADR 0001](adr/0001-cv-content-as-typescript-constant.md)).
- The build prerenders one HTML page per language and the client hydrates it ([ADR 0005](adr/0005-prerendered-language-versions.md)).
- Tailwind CSS 4 with OKLCH tokens styles two themes and the print layout ([ADR 0006](adr/0006-tailwind-css-4-instead-of-sass.md)).
- Effects load in steps and only where they help ([ADR 0007](adr/0007-conditional-animations-and-webgl.md)).
- Fonts are self-hosted from Fontsource packages ([ADR 0008](adr/0008-self-hosted-fonts.md)).
- GitHub Actions builds, checks and deploys to Pages on every push to `main` ([ADR 0003](adr/0003-pages-deploy-with-lint-gate.md)).

## 5 Building block view

```mermaid
%%{init: {"flowchart": {"curve": "stepAfter"}, "themeVariables": {"fontFamily": "Helvetica, Arial, sans-serif"}}}%%
flowchart TB
    CT["src/content.ts (en, pl)"] --> APP["src/App.tsx (sections)"]
    APP --> FX["src/fx.tsx (Motion components)"]
    APP --> ART["src/art.tsx (SVG illustrations)"]
    APP --> LIB["src/lib.ts (hooks, formatting)"]
    FX --> HC["src/HeroCanvas.tsx (lazy WebGL)"]
    APP --> ES["src/entry-server.tsx (renderToString)"]
    ES --> PR["scripts/prerender.mjs"]
    APP --> MT["src/main.tsx (hydrateRoot)"]
```

| Block | Responsibility |
|---|---|
| `src/content.ts` | Every text of the page in `en` and `pl`, the links and the section order. |
| `src/App.tsx` | Renders the hero, numbers, work, method, open source, stack, experience, education and languages, contact and footer from one `Content` object. |
| `src/fx.tsx` | Components with behaviour: card glow and tilt, counters, navigation with the sliding highlight, scroll progress, theme switch, method line, timeline axis, `HeroBackground`. |
| `src/lib.ts` | `useReveal` (`IntersectionObserver`), `useSmoothScroll` (Lenis), number formatting, navigation ids. |
| `src/HeroCanvas.tsx` | The WebGL background: one fragment shader on a full-screen quad. |
| `src/art.tsx` | SVG illustrations of the booking site and the reception panel. |
| `src/index.css` | Tailwind import, fonts, theme tokens, texture, reveal, marquee, view transition and print rules. |
| `src/entry-server.tsx`, `scripts/prerender.mjs` | Build-time rendering of `dist/index.html` and `dist/pl/index.html` with the head tags. |
| `index.html` | Document template: the inline theme script, the `<!--head-->` and `<!--app-->` markers. |
| `test/` | `node --test` checks of `dist/` and of the README. |
| `public/` | `og.png`, `robots.txt`, `sitemap.xml`, `favicon.svg`. |

## 6 Runtime view

Main scenario: a reader opens the page.

```mermaid
%%{init: {"sequence": {"rightAngles": true}, "themeVariables": {"fontFamily": "Helvetica, Arial, sans-serif"}}}%%
sequenceDiagram
    actor Reader
    participant Browser
    participant Pages as GitHub Pages
    participant App as React app
    Reader->>Browser: open https://maciejszulia.github.io/
    Browser->>Pages: GET / (or /pl/)
    Pages-->>Browser: prerendered HTML, CSS, fonts
    Browser->>Browser: head script sets data-theme and the js class
    Browser->>Pages: GET start-up JavaScript
    Browser->>App: hydrateRoot(#root)
    App->>Browser: reveal sections, count up numbers
    App->>Pages: GET Motion features, Lenis (no reduced motion)
    App->>Pages: GET WebGL chunk (wide screen with hover, idle)
    Reader->>App: click the theme switch
    App->>Browser: view transition with a circular mask, save the theme
    Reader->>Browser: click PL or EN
    Browser->>Pages: GET the other page (cross-document view transition)
```

## 7 Deployment view

| Step | Where | Evidence |
|---|---|---|
| Trigger | Push to `main` or manual `workflow_dispatch` | `.github/workflows/deploy.yml`, `on:` |
| Build | `ubuntu-latest`, Node.js 22: `npm install`, `npm run lint`, `npm run build`, `npm test` | `.github/workflows/deploy.yml`, `package.json` |
| Publish | `actions/configure-pages@v4`, `actions/upload-pages-artifact@v3` with `./dist`, `actions/deploy-pages@v4` in the `github-pages` environment | `.github/workflows/deploy.yml` |
| Local | `npm run dev`, `npm run preview` | README, "Run locally" |

## 8 Crosscutting concepts

- Theming: OKLCH tokens as CSS variables on `:root[data-theme]`, mapped into Tailwind with `@theme inline`; without JavaScript, `prefers-color-scheme` selects the tokens.
- Progressive enhancement: the prerendered HTML hides nothing; reveal styles apply only under the `js` class, and the head script removes the class if the app has not started after 4 s.
- Motion and accessibility: `prefers-reduced-motion: reduce` turns off animations, Lenis, WebGL and view transitions; decorative elements (`canvas`, marquee copy, illustrations) are `aria-hidden`.
- Responsiveness: layouts work from a width of 360px; the section links in the navigation appear from 1024px.
- Printing: `@media print` gives a light A4 document of two pages without navigation and effects.
- Search metadata: per-language title, description, canonical, hreflang, Open Graph and schema.org `Person`; `robots.txt` and `sitemap.xml`.
- Quality gate: ESLint (`eslint.config.js`), `tsc -b`, and `npm test` (`test/dist.test.mjs`, `test/readme.test.mjs`).

## 9 Architecture decisions

- [ADR 0001: CV content as one TypeScript constant](adr/0001-cv-content-as-typescript-constant.md) (amended)
- [ADR 0002: Vite, React and TypeScript single-page app](adr/0002-vite-react-typescript-spa.md) (superseded)
- [ADR 0003: GitHub Pages deploy with a lint gate](adr/0003-pages-deploy-with-lint-gate.md) (amended)
- [ADR 0004: Theme by body class, stored in localStorage](adr/0004-theme-class-and-localstorage.md) (superseded)
- [ADR 0005: Prerendered pages for two language versions](adr/0005-prerendered-language-versions.md)
- [ADR 0006: Tailwind CSS 4 instead of Sass](adr/0006-tailwind-css-4-instead-of-sass.md)
- [ADR 0007: Animations and WebGL with conditional loading](adr/0007-conditional-animations-and-webgl.md)
- [ADR 0008: Self-hosted fonts](adr/0008-self-hosted-fonts.md)

## 10 Quality requirements

| Quality | Scenario | Measure |
|---|---|---|
| Performance | A reader on a phone opens the page | Lighthouse mobile performance at least 90 (95 for `/` on 2026-11-25) |
| Accessibility | A reader uses a screen reader or the keyboard | Lighthouse accessibility 100; skip link, visible focus, labelled controls |
| Findability | A search engine reads the page | Lighthouse SEO 100; content in the HTML |
| Robustness | JavaScript fails to load | The whole content is visible; checks in `test/dist.test.mjs` |
| Deployability | The owner pushes a change to `main` | The workflow checks and publishes it without manual steps |

## 11 Risks and technical debt

- `tsconfig.app.json` sets `"strict": false`, so the type check misses null and implicit-any errors.
- The deploy workflow runs `npm install`, not `npm ci`, so CI can resolve versions other than `package-lock.json`.
- `src/assets/` and `public/icons.svg` are template leftovers that no code imports.
- Lighthouse in headless Chromium measures the page without the WebGL background (no hover-capable pointer).
- The two-page print layout fits the current content; longer content can need a third page.

### Open questions

- None.

## 12 Glossary

| Term | Definition |
|---|---|
| Prerender | Rendering the React tree to HTML at build time, one file per language. |
| Hydration | `hydrateRoot` attaching React to the prerendered HTML without re-creating it. |
| OKLCH | A perceptual colour space; the theme tokens use it. |
| Lenis | A smooth-scrolling library. |
| JSON-LD | JSON for Linked Data; the schema.org `Person` block in each page. |
