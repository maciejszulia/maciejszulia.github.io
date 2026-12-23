# ADR 0006: Tailwind CSS 4 instead of Sass

## Status

Superseded on 2026-12-23 by [ADR 0009](0009-static-page-with-one-small-script.md). Accepted on 2026-11-25.

## Context

The redesign needs two themes, a consistent spacing and type scale, responsive layouts from 360px and a print stylesheet. The Sass files (`src/App.scss`, the unused `src/App.css`) held one theme override and one breakpoint.

## Decision

Styles use Tailwind CSS 4 through `@tailwindcss/vite`. `src/index.css` defines the colour tokens in OKLCH as CSS variables for the dark and the light theme and maps them into Tailwind with `@theme inline`. Components use utility classes; the few shared patterns (card, button, marquee, reveal, print) are plain CSS rules in `src/index.css`. The `sass` package and both Sass-era files are removed.

## Consequences

- Positive: one stylesheet, no unused CSS in the build (Tailwind generates only used classes).
- Positive: the theme switch changes variables only; components need no theme logic.
- Negative: long class lists in `src/App.tsx`.

## Evidence

- `vite.config.ts`: `tailwindcss()` plugin.
- `src/index.css`: `@import 'tailwindcss'`, `:root[data-theme]` tokens, `@theme inline`, `@media print`.
