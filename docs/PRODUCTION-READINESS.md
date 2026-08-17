# Production readiness

Audit date: 2026-08-16. This document records local release preparation only; no deployment, provider configuration, analytics, commit, or push was performed.

## Build and preview

```sh
npm install
npm run typecheck
npm run build
npm run preview
```

The deployable output is `dist/`. Validate that directory through an HTTP static server rather than opening `index.html` from the filesystem.

## Routing and hosting assumptions

The site uses dependency-free URL hashes. Public states include:

- `#home`
- `#app/identity` and `#app/identity/recruitment`
- `#app/experience`
- `#app/case-files` and `#app/case-files/{lab-slug}`
- `#app/projects` and `#app/projects/{project-slug}`
- `#app/education` and `#app/education/course/{course-slug}`
- `#app/capabilities` and `#app/capabilities/{capability-slug}`

Because the route follows `#`, a static host does not need application-route rewrites. The current Vite build emits root-relative `/assets`, `/evidence`, and `/resume` URLs, so it assumes deployment at a domain root. A subdirectory deployment requires an intentionally configured Vite `base` and a fresh route/asset validation pass.

Recommended hosting behavior:

- HTTPS, which enables the modern Clipboard API; the UI retains a safe unavailable state when copying is unsupported.
- Correct MIME types for JavaScript, CSS, SVG, images, and the public PDF.
- Long immutable caching for fingerprinted `assets/`, but revalidation or short caching for `index.html`.
- Security headers selected at deployment time after testing required Google Fonts, WebGL, mail, GitHub, and LinkedIn navigation.

## Public metadata

`index.html` contains the approved portfolio title and description, viewport and theme metadata, SVG favicon, Open Graph title/description/type, and Twitter summary metadata. A canonical URL is intentionally absent until a production domain is approved. No social-preview image is declared because no approved public preview asset exists.

## Privacy constraints

The public build contains only the approved identity and contact information documented in `IDENTITY-SOURCES.md`. The sanitized public resume is `public/resume/edward-escanuela-resume.pdf` (69,302 bytes; SHA-256 `550FA022DEA1D0EC16DC35528CAE423EB8C776E7AD6A9C73DA465C906FDA417E`).

Private DOCX/PDF provenance under `content/sources/` is not copied into `dist` and is excluded from Vite's watcher. Those files are nevertheless tracked in this repository. The repository must remain private unless those source documents undergo a separate repository-publication review and are removed from public history as appropriate. Publishing `dist` does not publish them.

The production scan found no phone number, precise address/ZIP, student identifier, transcript identifier value, private email, citizenship/work-authorization data, credentials, local filesystem path, private repository URL, ProsperAI/job-bot data, or private source document in `dist`.

## Validation summary

- Production routes, direct refresh, Back/Forward, handoff restoration, and Disconnect were exercised from a local Vite preview.
- Representative layouts at 1440, 1024, 820, 768, and 390 CSS pixels produced no document or application-shell horizontal overflow in the audited routes.
- Semantic WebGL fallback navigation opened the same application architecture. The headless test environment did not provide a real GPU-backed WebGL context.
- Case File report-index entries were checked across all six reports. Active destinations remained one-to-one; programmatic targets now remain aligned while lazy evidence changes layout.
- Experience presents four verified records in a semantic newest-to-oldest chronology. Native application scrolling requires no selector, wheel capture, touch-drag handling, or active-record synchronization.
- The Dean's List recognition dialog remained viewport-contained, keyboard closable, and rendered its complete SVG trophy.
- Clipboard failure no longer throws or reports false success; the public email remains visible and usable as a mail link.
- No production source maps are emitted. Every node application and the WebGL renderer remain lazy chunks.
- Globe entry preloads only the selected application. The prepared shell remains inert and hidden during target/breach, then overlaps the transform-only globe handoff without exposing its Suspense fallback.

## Accepted limitations and final manual checks

- `NetworkGlobe` is intentionally lazy but remains approximately 899 kB minified / 240 kB gzip. Removing the warning safely would require architectural or visual tradeoffs, so no rewrite was made.
- Test the globe on at least one real GPU-backed desktop browser at maximum zoom, several rotations, multiple DPR values, and with WebGL disabled. Automated production QA exercised the fallback because its browser environment did not expose WebGL.
- Click LinkedIn in a normal browser. LinkedIn rejected automated availability checks even though the published URL is structurally correct.
- Confirm the final HTTPS origin, canonical URL decision, cache rules, security headers, and social-preview strategy before deployment.
- Re-run the build, privacy scan, external-link check, and complete recruiter journey against the actual candidate deployment before making it public.
