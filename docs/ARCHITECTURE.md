# Implementation architecture

## Stack

- React 19.2.8 with TypeScript 7.0.2 and Vite 8.1.5.
- Plain modern CSS for the foundation and interface effects. Animation libraries will be added only where Phase 2 interaction complexity justifies them.
- React Three Fiber / Three.js is deferred to Phase 3 and will be loaded as progressive enhancement over a semantic HTML fallback.
- Static hosting target (Cloudflare Pages, Netlify, or Vercel); no server runtime is required for core content.

## Boundaries

- `data/`: source-of-truth records; missing facts are explicit `null` or `awaiting-source` values.
- `lib/`: domain types, application state, and framework-independent helpers.
- `features/`: behavior and presentation grouped by portfolio application.
- `components/`: shared UI primitives.
- `hooks/`: browser capability and accessibility adapters.
- `styles/`: design tokens, global foundation, and later feature styles.
- `assets/`: supplied images/documents only; evidence is never generated.

The future application controller will hold the active node, transition state, preserved globe orientation, and cross-node target. Each node application will own a distinct interaction model while consuming shared records from `data/`.

## Accessibility and fallback

All core facts and navigation use semantic HTML outside the future canvas. Keyboard navigation, focus visibility, reduced motion, touch layouts, and WebGL fallback are architectural requirements rather than final polish tasks.
