# Implementation architecture

## Stack

- React 19.2.8 with TypeScript 7.0.2 and Vite 8.1.5.
- Plain modern CSS for the foundation and interface effects; no animation framework is used.
- React Three Fiber / Three.js provides a lazy progressive enhancement over a semantic HTML fallback.
- Static hosting target (Cloudflare Pages, Netlify, or Vercel); no server runtime is required for core content.

## Boundaries

- `data/`: source-of-truth records; missing facts are explicit `null` or `awaiting-source` values.
- `lib/`: domain types, application state, and framework-independent helpers.
- `features/`: behavior and presentation grouped by portfolio application.
- `components/`: shared UI primitives.
- `hooks/`: browser capability and accessibility adapters.
- `styles/`: design tokens, global foundation, and later feature styles.
- `assets/`: supplied images/documents only; evidence is never generated.

`PortfolioSystemProvider` owns application lifecycle, history, focus restoration, and cross-application handoffs. Each node application owns a distinct interaction model while consuming shared records from `data/`.

## Phase 2 interaction layer

- The boot sequence is a client-side state machine capped at 2.5 seconds. Completion is stored in `sessionStorage`, so it plays once per browser session and home navigation never replays it.
- The WHOAMI command router is a pure predefined-command mapping. It cannot execute shell or arbitrary code; unavailable destinations reveal the existing semantic placeholder records.
- Navigation visibility responds to scroll direction while preserving ordinary anchor links and a mobile disclosure control.
- Pointer perspective and tethered movement are progressive visual enhancements. Keyboard, touch, and reduced-motion operation do not depend on them.
- `features/home/AmbientGlitch.tsx` currently owns one randomized 8–20 second home-only scheduler for visual review. It activates short CSS-only decorative layers on the name, WHOAMI frame, or network diagnostics and cancels itself during boot, terminal input, lifecycle transitions, applications/dialogs, document hiding, and reduced motion. The scheduler publishes its actual next timestamp to a tiny external subscription store; only the aria-hidden `GLT` diagnostic child rerenders on a 400ms countdown interval. Development builds encode hold reasons in that line (`T/A/X/V/R/M`); production collapses every hold to `GLT // --`.

## Phase 3 network visualization

- `features/network/` owns deterministic geometry generation, the React Three Fiber scene, and the DOM interaction/accessibility layer.
- Horizontal data bands use one custom-colored `BufferGeometry` rather than one mesh per fragment. Facing-aware shader opacity establishes front/side/rear depth without post-processing.
- Six HTML buttons are projected over their matching 3D node positions. A separate stable semantic node index remains available for keyboard, touch, SEO, and fallback use.
- Globe selection currently invokes a single pending-endpoint callback and semantic-section navigation. Phase 4 can replace that boundary with breach transitions without changing scene geometry.
- WebGL capability detection and a React error boundary both resolve to a stylized two-dimensional network fallback; canvas is never the only navigation path.
- The renderer is lazy-loaded, capped at 1.6 device pixel ratio, and changes to demand rendering when off-screen, hidden, or reduced-motion is active. No bloom or post-processing passes are used.
- All packet routes and latency labels are explicitly simulated; the site performs no visitor network inspection or IP collection.

## Phase 4 application lifecycle

- `PortfolioSystemProvider` is the sole owner of node access state: `network → targeting → breaching → entering → application → disconnecting → returning`. It also owns deterministic timers, transition locking, announcements, focus origin/restoration, and history coordination.
- Every activation surface calls the same `requestNodeAccess(nodeId, source)` API. The WebGL and two-dimensional fallback paths share the identical application architecture.
- Application deep links use dependency-free hashes (`#app/case-files`, `#app/projects`, and equivalents). Browser Back disconnects, Forward restores the shell, and direct/refresh entry opens the initialized shell without replaying boot or breach.
- `ApplicationShell` is structural and data-driven. Phase 4 renders only one accurate pending-content placeholder per node; future phases can supply node-specific modules inside this boundary.
- Normal entry takes 1.28 seconds and return takes 820 milliseconds. Reduced-motion entry/return take 180/170 milliseconds and suppress the camera fly-through.
- The selected globe node is rotated toward the camera, unrelated activity is dimmed, four restrained network arcs converge, and the existing scene scales past the viewport. No post-processing or additional particle systems are used.

## Accessibility and fallback

All core facts and navigation use semantic HTML outside the future canvas. Keyboard navigation, focus visibility, reduced motion, touch layouts, and WebGL fallback are architectural requirements rather than final polish tasks.

## Phase 5 case-file archive

- `data/case-files.ts` is the centralized typed content layer for all six source-audited coursework records; presentation components do not contain report claims.
- `features/case-files/` supplies the archive, report reader, lightweight concept diagrams, and evidence dialog. The module is lazy-loaded only for `CASE_FILES.NODE`, leaving the other application placeholders unchanged.
- Detail hashes extend the Phase 4 strategy (`#app/case-files/lab04`). Browser Back returns a retrieved report to the archive, Forward restores it, and direct detail entry mounts the report without boot or breach replay.
- Original DOCX files are retained under `content/sources/case-files/`. Their unmodified embedded raster assets are served from `public/evidence/`; provenance, SHA-256 hashes, and source limitations are recorded in `CASE-FILE-SOURCES.md`.
- Report section tracking uses reading-position geometry. Programmatic section targets are re-aligned with `ResizeObserver` while native-lazy evidence changes the report height, then released as soon as the reader supplies manual scroll input. No report animation library, additional canvas, or runtime document parser was added.

## Phase 6 repository uplink

- `data/projects.ts` is the centralized typed content layer for five repository-audited records. `features/projects/` provides a lightweight directory, detail reader, and CSS-only source-path diagrams; the module is lazy-loaded only for `PROJECTS.NODE`.
- Project detail hashes extend the existing strategy (`#app/projects/daily-quote-notifier`). Detail state is restored directly on refresh and maintains directory-level Back/Forward behavior.
- History entries carry a small `portfolioDepth` value. Global Disconnect can therefore return to the network across directory, detail, and handoff entries without assuming a fixed number of history records.
- `requestApplicationHandoff(nodeId, detail, announcement)` is the reusable provider boundary for application-to-application navigation. Phase 6 uses it for Projects → LAB04/LAB05 without remounting the network or replaying breach.
- Repository links remain ordinary secure external anchors. No GitHub SDK, API polling, code highlighter, animation package, or additional canvas was added.

## Phase 7 employment timeline

- `data/employment.ts` is the centralized typed source of four verified employment records. Original comparison resumes remain private build-time provenance under `content/sources/experience/`; none are served publicly.
- `features/experience/ExperienceApplication.tsx` renders the four centralized employment records directly in verified newest-to-oldest order. Dates, roles, responsibilities, transferable capabilities, and provenance remain part of each semantic record.
- Experience uses ordinary application-shell scrolling with a decorative chronology line. It has no selector state, scroll synchronization, wheel capture, pointer physics, `IntersectionObserver`, or animation-frame loop.
- Boundary-year overlap remains visible because ranges are not converted into artificial non-overlapping months. Decorative workflow signals are CSS-only and explicitly labelled as concept models.
- The Phase 6 application-handoff API now accepts an optional detail segment, allowing the career-direction marker to open the Case Files or Projects base application without returning to the globe.

## Phase 8 academic network

- `data/academics.ts` centralizes the transcript-derived profile, 13 terms, 40 course attempts, organizational areas, one supported project relationship, and verified recognition. Private transcript PDFs remain under `content/sources/education/` and are not served.
- `features/education/` provides two complementary semantic views: a curated HTML/CSS course network and a complete chronological record using native table semantics with a mobile card presentation. No graph, transcript-parser, or animation runtime ships to visitors.
- Course detail hashes (`#app/education/course/cybr2050-f25`) preserve Back/Forward and application-handoff origin. Closing a detail restores focus to its course control where practical.
- A 760ms local identity/linking state settles the network on first session entry. Session storage suppresses replay; reduced motion begins ready.
- Fall 2025 Dean’s List is an accessible dialog with a stationary coherent inline SVG trophy, focus trapping, Escape closure, restoration, and a short cup-anchored DOM/CSS confetti burst that replays on each intentional activation. Gold remains isolated to recognition UI.

## Phase 9 evidence matrix

- `data/capabilities.ts` and `lib/capability-types.ts` define twelve evidence-backed capability records across seven areas. Provenance types describe source strength, never proficiency.
- Capability details route through `#app/capabilities/{slug}` and use the shared handoff API for Case Files, Projects, Education, and transferable Experience evidence.

## Phase 10 public identity

- `data/public-identity.ts` is the single public contact/identity source. Identity derives portfolio counts from centralized records and routes recruitment entry through `#app/identity/recruitment`.
- `sudo hire edward`, `contact`, and `resume` remain predefined terminal commands. They cannot execute arbitrary shell input. The resume route opens recruitment, where a sanitized public PDF provides separate view and download actions.

## Phase 11 release architecture

- Projected node coordinates are the single source for both DOM node controls and the SVG target lock. The ordinary pointer indicator remains separate, so DPR and container offsets cannot desynchronize target acquisition.
- Hash parsing lives in `lib/system-routes.ts`, keeping non-component utilities out of the React provider module and preserving Fast Refresh boundaries.
- Vite ignores private `content/sources/**` files during development watching. Production assets come only from `public/` and compiled runtime data; private provenance filenames were removed from bundled Case File records.
- WebGL rendering changes to demand mode while an application is active or disconnecting. The globe retains state for return transitions without continuously rendering behind application content.
- Destination application modules begin loading at access intent and mount inert behind the target/breach layers. The same cached import promise feeds React `lazy`, preserving per-application chunks while preventing a visible Suspense fallback during reveal.
- The breach handoff uses one transform/opacity path: the viewport-sized globe wrapper no longer animates layout dimensions, the prepared application surface emerges beneath it during `entering`, and the shell continues from partial to full opacity without restarting an entrance keyframe.
