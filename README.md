# Edward Escanuela — Cybersecurity Portfolio

An interactive, source-audited portfolio built with React, TypeScript, Vite, React Three Fiber, and Three.js. A network globe connects six lazy application modules:

- Identity and recruitment/contact
- Employment Experience
- Case Files and original coursework evidence
- Projects and public repository uplinks
- Education and transcript-derived academic records
- Capabilities and evidence-backed claim boundaries

The globe is progressive enhancement. Semantic navigation and a two-dimensional fallback preserve the complete application architecture when WebGL is unavailable. Application state uses dependency-free hash routes, so static hosting can serve direct links without server rewrites.

## Local development

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

Private provenance files under `content/sources/` are excluded from Vite’s development watcher and are never copied into the production build.

## Validation and production preview

```sh
npm run typecheck
npm run build
npm run preview
```

See `docs/ARCHITECTURE.md` for system design, `docs/RELEASE-AUDIT.md` for the Phase 11 audit, `docs/PRODUCTION-READINESS.md` for deployment prerequisites, and the application-specific `docs/*-SOURCES.md` files for claim provenance.

Deployment, domain configuration, and analytics remain intentionally out of scope pending approval. The recruitment interface includes a sanitized, source-audited public resume PDF; original resume documents remain private provenance.
