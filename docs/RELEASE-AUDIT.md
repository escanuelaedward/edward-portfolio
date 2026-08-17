# Release Audit

Phase 11 prepares the portfolio for deployment review. It does not deploy the site, configure a domain, add analytics, or publish a resume.

## Release candidate architecture

- React, TypeScript, and Vite provide the application shell.
- The initialized home contains the WHOAMI terminal and a lazy-loaded React Three Fiber network globe.
- `PortfolioSystemProvider` owns the shared network, breach, application, disconnect, focus, and history states.
- Six application modules are lazy-loaded: Identity, Experience, Case Files, Projects, Education, and Capabilities.
- Cross-application handoffs use the same dependency-free hash/history system as direct entry.
- WebGL is an enhancement. Semantic node controls and the two-dimensional fallback preserve every destination.
- Private source and provenance material stays outside `public/` and is excluded from Vite development watching.

## Route map

| Route | Destination |
| --- | --- |
| `#home` | Initialized network home |
| `#app/identity` | Identity overview |
| `#app/identity/recruitment` | Recruitment/contact channel |
| `#app/experience` | Employment timeline |
| `#app/case-files` | Evidence archive |
| `#app/case-files/:record` | Case report |
| `#app/projects` | Project directory |
| `#app/projects/:project` | Project detail |
| `#app/education` | Academic network |
| `#app/education/course/:course` | Course detail |
| `#app/capabilities` | Evidence matrix |
| `#app/capabilities/:capability` | Capability detail |

Direct application entry bypasses the boot and breach cinematics. Unknown nested records return to the safe parent application state; an unknown application does not produce a blank shell.

## Browser and responsive validation

The development and production builds were inspected at 1920x1080, 1440x900, 1366x768, 1024x768, 820x1180, 768x1024, 430x932, and 390x844. The final layouts do not create document-level horizontal overflow. Application content, dialogs, evidence images, navigation rails, and contact actions remain within the viewport.

The 820px Identity layout now changes axis before its large name and identity artifact can collide. Mobile keeps the WHOAMI, network, application content, and controls in a deliberate stacked composition. Interactive controls used in the home fallback and terminal meet the final minimum target-size pass.

## Visual integration

- The targeting interface now separates raw pointer feedback from projected node lock. The SVG target brackets are positioned from the selected node's Three.js projection, share the node's coordinate system, fade with facing depth, and do not intercept input.
- Network node label positioning uses the actual node-core center instead of a hard-coded visual offset.
- The globe remains large and cyan/blue dominant; its geometry, point density, and existing interaction model were preserved.
- The global shell, individual application identities, typography hierarchy, and reduced-motion alternatives were retained rather than normalized into generic cards.

## Accessibility validation

Keyboard paths cover boot skipping, navbar and terminal operation, semantic node selection, each application, application-local controls, dialogs, cross-application handoffs, recruitment links, and disconnect. Application entry and handoffs move focus to a meaningful destination; Back and dialog closure restore useful context. Focus indicators remain visible, state labels are textual, decorative SVG is hidden from assistive technology, and dialogs retain Escape/focus behavior.

Reduced-motion testing confirmed that boot, breach, application initialization, timeline transformations, evidence retrieval, trophy effects, and disconnect settle into complete usable states without relying on motion. The projected pointer reticle is suppressed in reduced-motion and hoverless contexts.

## Performance and bundle baseline

Baseline production output before Phase 11:

| Asset | Minified | Gzip |
| --- | ---: | ---: |
| Main CSS | 96.11 kB | 17.74 kB |
| Main application JS | 214.47 kB | 67.61 kB |
| NetworkGlobe | 897.81 kB | 239.68 kB |
| Case Files | 35.36 kB | 11.14 kB |
| Capabilities | 20.61 kB | 6.56 kB |
| Education | 18.60 kB | 5.15 kB |
| Projects | 14.28 kB | 4.75 kB |
| Identity | 7.35 kB | 2.62 kB |
| Experience | 6.49 kB | 2.38 kB |

The final measured table belongs in the completion report because hashes and exact sizes are build-generated. The large NetworkGlobe chunk is intentionally lazy and contains React Three Fiber plus Three.js. Import and chunk composition were reviewed; no safe meaningful reduction was found without replacing the approved globe architecture. Increasing Vite's warning threshold was deliberately avoided. WebGL now uses demand rendering while an application layer covers it, reducing background GPU work without discarding globe state.

Evidence images remain lazy-loaded where appropriate. Public assets total approximately 4.8 MB, with individual evidence files small enough to preserve legibility without an additional image pipeline.

## Development warnings

- The historical Fast Refresh invalidation was resolved by moving `parseNodeHash` out of the component module and into `src/lib/system-routes.ts`.
- Vite ignores `content/sources/**` in development because private provenance files are not runtime inputs. Public evidence remains watched.
- Three.js r185 reports a `THREE.Clock` deprecation warning from React Three Fiber internals. It is not an application error and does not affect rendering. Suppressing it or changing the approved renderer dependency solely to remove the warning was judged riskier than documenting the upstream compatibility warning.

## Assets, privacy, and claims

The public/dist audit found no source documents, source maps, local filesystem paths, phone number, street address, student or transcript identifiers, private email, citizenship/employment-authorization data, private repository URLs, ProsperAI data, job-bot data, credentials, or automation logs. Runtime Case File data no longer contains unused private source-document paths. Provenance remains repository-only.

The release includes a newly authored sanitized public resume PDF derived from the current technical resume and the audited centralized records. The original resume remains private and unchanged. No phone number is published. Academic, employment, project authorship, controlled-lab, capability-boundary, and student-identity claims remain aligned with their Phase 5-10 provenance documents.

The favicon is an original SVG `E_` system mark. Static metadata includes title, description, theme color, Open Graph, and Twitter summary fields. A canonical URL and social preview image remain unset until an approved production domain and asset exist.

## Static hosting behavior

Hash routing requires no server-side route rewriting. A static host must serve the generated `index.html` and preserve asset paths. Production preview validation uses the emitted `dist/` rather than the development server.

## Known limitations and deployment prerequisites

- The lazy Three.js chunk remains above Vite's 500 kB advisory threshold.
- The upstream `THREE.Clock` deprecation warning remains in the console until React Three Fiber adopts the newer timer API or dependency compatibility is otherwise confirmed.
- WebGL quality and timing should receive a final subjective check on Edward's target Windows/browser/GPU combinations.
- Original evidence screenshots prioritize source legibility over aggressive compression.
- Future resume revisions must repeat the documented source and privacy audit before replacing the current public artifact.
- Deployment needs an approved host, domain/canonical URL, HTTPS, and a final deployed smoke test.
- Analytics, a contact backend, ProsperAI, job-bot, and private sources are intentionally excluded.

## Approval checklist

Before deployment Edward should personally inspect the reticle at multiple globe angles, WHOAMI/globe balance, boot and repeated breach pacing, evidence screenshot readability, the Education recognition effect, recruitment usability on a phone, and the final production build on at least one integrated-GPU laptop.

## Final UX follow-up — August 16, 2026

- Application scrolling now uses a shared header-height variable, `scroll-padding-top`, and low-specificity target `scroll-margin-top`. LAB01 Original Evidence and Experience marker navigation were measured clear of the sticky session header on desktop; the mobile header supplies its own shared offset.
- Globe wheel input now updates a bounded zoom target (`0.86–1.16`) and the scene damps toward it instead of applying raw deltas. Wheel deltas are normalized and capped, page scroll is prevented only while the pointer is intentionally over the globe, and reduced-motion demand rendering receives explicit interaction frames.
- Projected reticle alignment remains exact at DPR 1 and 1.5 after zoom changes. The approved SVG architecture was retained.
- Experience uses a non-interactive newest-to-oldest chronology with normal native scrolling. Record dates and source status establish progression without a selector, observer, wheel capture, or scroll synchronization.
- Evidence exhibits give the original image more visual weight and separate caption from quieter provenance metadata. No evidence asset or caption changed.
- Project names use balanced wrapping and switch to a one-column directory earlier at intermediate widths. Decorative diagrams now say `WORKFLOW // CONCEPT MODEL`.
- Academic timeline rows are modestly closer while remaining 96px tall on mobile. Identity’s Person-section gap is smaller, and recruitment telemetry now uses public-facing channel language.
- The recruitment interface publishes a one-page, 69,302-byte sanitized PDF resume with explicit view and download actions. Its SHA-256 is `550FA022DEA1D0EC16DC35528CAE423EB8C776E7AD6A9C73DA465C906FDA417E`.

Final production sizes for the affected assets:

| Asset | Minified | Gzip |
| --- | ---: | ---: |
| Main CSS | 97.78 kB | 18.11 kB |
| Main application JS | 214.52 kB | 67.62 kB |
| Identity | 7.76 kB | 2.72 kB |
| Experience | 6.49 kB | 2.38 kB |
| NetworkGlobe | 899.02 kB | 240.07 kB |

Compared with the preceding release candidate, the globe added approximately 0.60 kB minified / 0.21 kB gzip for bounded damping, a scoped non-passive wheel listener, and reduced-motion invalidation. No production dependency was added. The accepted lazy-chunk advisory and upstream `THREE.Clock` warning remain unchanged in character.
