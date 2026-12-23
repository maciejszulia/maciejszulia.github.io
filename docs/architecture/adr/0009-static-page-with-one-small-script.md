# ADR 0009: Static page with one small script

## Status

Accepted (2026-12-23). Supersedes [ADR 0006](0006-tailwind-css-4-instead-of-sass.md) and [ADR 0007](0007-conditional-animations-and-webgl.md). Amends [ADR 0005](0005-prerendered-language-versions.md) (no hydration, one theme) and [ADR 0008](0008-self-hosted-fonts.md) (one typeface).

## Context

The site was written again from an empty page. Its reader changed: a company owner who looks for someone to automate work, not a recruiter. That reader needs to see what the systems do, in plain words. Animations, a WebGL background and a theme switch cost 107.9 kB of start-up JavaScript and said nothing about the systems.

## Decision

- React renders the page at build time only. `scripts/prerender.mjs` writes the HTML; the client build has no React in it.
- `src/main.ts` starts `src/board.ts`, the only code in the browser. It shows the time in Olsztyn on the board and marks the next daily job.
- The board copies a Polish information road sign: a blue field, a white inner frame and Overpass, an open typeface drawn after highway lettering.
- One stylesheet, `src/index.css`, in plain CSS with custom properties. One light theme.
- The font files that the first screen needs are preloaded, and the clock line has a fixed height, so the layout does not move while the page loads.

## Consequences

- Positive: the start-up script weighs less than 5 kB; `test/dist.test.mjs` fails above that.
- Positive: the page is complete without JavaScript; the board is then a plain timetable.
- Negative: the timetable is written by hand. When a job moves to another hour, `src/content.ts` needs an edit.
- Negative: no dark theme and no print stylesheet.

## Evidence

- `src/main.ts`, `src/board.ts`, `src/index.css`, `scripts/prerender.mjs`, `test/board.test.mjs`, `test/dist.test.mjs`.
