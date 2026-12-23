# ADR 0007: Animations and WebGL with conditional loading

## Status

Superseded on 2026-12-23 by [ADR 0009](0009-static-page-with-one-small-script.md). Accepted on 2026-11-25.

## Context

The page should show front-end craft (motion, smooth scrolling, a shader background) without hurting phones, slow connections, readers who ask for reduced motion, or the start-up time.

## Decision

- Motion runs through `LazyMotion`: the `m` components render on the first pass, and the animation features (`domMax`, needed for `layoutId`) load in a separate chunk.
- Lenis loads with a dynamic `import()` and never under `prefers-reduced-motion: reduce`.
- The WebGL background (`src/HeroCanvas.tsx`, three.js and React Three Fiber, one fragment shader) is a `React.lazy` component started from `requestIdleCallback`. It loads only when all four conditions hold: the window is at least 900px wide, the pointer can hover, the reader does not ask for reduced motion, and Save-Data is off. Rendering stops while the hero is off screen or the tab is hidden.
- Reveal animations use `IntersectionObserver` and CSS that applies only under the `js` class, so the prerendered HTML hides nothing.
- `prefers-reduced-motion: reduce` turns off CSS animations, transitions, Lenis, WebGL and view transitions.

## Consequences

- Positive: 107.9 kB of JavaScript after gzip at start-up (measured on 2026-11-25); the WebGL chunk (242.1 kB) never reaches phones.
- Negative: Lighthouse in headless Chromium does not load the WebGL background, so its scores do not include it.

## Evidence

- `src/App.tsx` (`LazyMotion`), `src/motion-features.ts`, `src/lib.ts` (`useSmoothScroll`, `useReveal`), `src/fx.tsx` (`HeroBackground`), `src/HeroCanvas.tsx`.
