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

## Phase 2 interaction layer

- The boot sequence is a client-side state machine capped at 2.5 seconds. Completion is stored in `sessionStorage`, so it plays once per browser session and home navigation never replays it.
- The WHOAMI command router is a pure predefined-command mapping. It cannot execute shell or arbitrary code; unavailable destinations reveal the existing semantic placeholder records.
- Navigation visibility responds to scroll direction while preserving ordinary anchor links and a mobile disclosure control.
- Pointer perspective and tethered movement are progressive visual enhancements. Keyboard, touch, and reduced-motion operation do not depend on them.

## Phase 3 network visualization

- `features/network/` owns deterministic geometry generation, the React Three Fiber scene, and the DOM interaction/accessibility layer.
- Horizontal data bands use one custom-colored `BufferGeometry` rather than one mesh per fragment. Facing-aware shader opacity establishes front/side/rear depth without post-processing.
- Six HTML buttons are projected over their matching 3D node positions. A separate stable semantic node index remains available for keyboard, touch, SEO, and fallback use.
- Globe selection currently invokes a single pending-endpoint callback and semantic-section navigation. Phase 4 can replace that boundary with breach transitions without changing scene geometry.
- WebGL capability detection and a React error boundary both resolve to a stylized two-dimensional network fallback; canvas is never the only navigation path.
- The renderer is lazy-loaded, capped at 1.6 device pixel ratio, and changes to demand rendering when off-screen, hidden, or reduced-motion is active. No bloom or post-processing passes are used.
- All packet routes and latency labels are explicitly simulated; the site performs no visitor network inspection or IP collection.

## Accessibility and fallback

All core facts and navigation use semantic HTML outside the future canvas. Keyboard navigation, focus visibility, reduced motion, touch layouts, and WebGL fallback are architectural requirements rather than final polish tasks.
