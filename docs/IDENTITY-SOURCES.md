# Identity source provenance

Phase 10 publishes only professional information verified by approved portfolio sources. The centralized public bundle record is `src/data/public-identity.ts`.

| Public field | Source | Published value / decision |
|---|---|---|
| Name | All current resumes and approved profile | Edward Escanuela |
| Professional identity | Approved WHOAMI/profile and current technical resume context | Cybersecurity Student; no professional cybersecurity title |
| Institution / program | Current technical resume, current transcript-derived Education data | University of North Georgia; B.S. Cybersecurity; In Progress |
| Expected graduation | May 2026 technical resume and approved Education profile | May 2027. The older April 2025 resume said August 2027; the current source controls. |
| Introduction | Approved Case Files, Projects, Education, Capabilities, and identity data | Two sentences limited to student status, controlled labs, source-backed projects, coursework, and career direction. |
| Career direction | Approved Experience `NEXT VECTOR` | Cybersecurity / Information Technology. These are directions, not current employment. |
| Region | Current 2026 resumes | Georgia, USA. Resume city and ZIP are intentionally generalized. |
| Email | Current technical and sales resumes | `escanuelaedward@gmail.com` |
| LinkedIn | Current technical resume | `https://www.linkedin.com/in/edwardescanuela` |
| GitHub | Current technical resume and verified public project repositories | `https://github.com/escanuelaedward` |
| Resume | Current technical resume plus approved Phase 5–9 centralized records | A newly authored sanitized public PDF is published at `/resume/edward-escanuela-resume.pdf`. The original DOCX remains private and unchanged. |

## Evidence snapshot

Counts are read at runtime from `src/data/portfolio.ts`; they are not duplicated in identity copy. Employment range is derived from `src/data/employment.ts`. Academic status comes from the approved public identity record, which is sourced from Phase 8.

## Conflicts and boundaries

- The older 2025 resume listed an August 2027 expectation; the current May 2026 resume and approved Education source use May 2027.
- Resume job titles and dates have documented conflicts handled by Phase 7; Identity does not restate employer detail.
- The Identity employment snapshot derives from centralized employment data and now ends in 2026. Edward's August 16, 2026 direct correction supersedes the public resume source's outdated Crocs “Present” status.
- The current technical resume contains broader self-reported skills. Identity does not turn them into specialties or claims; Capabilities remains authoritative.
- No source establishes professional cybersecurity employment, availability dates, relocation preference, employment authorization, or citizenship. None is published.

## Privacy exclusions

The public application intentionally excludes phone number, city/ZIP, street address, student and transcript identifiers, birth date, citizenship, employment authorization, private email, private repository data, source-document paths, application-profile data, credentials, and ProsperAI information. The public PDF uses only the approved generalized region, public contact channels, centralized portfolio claims, and documented employment/academic facts. The original résumé files were not copied to `public/`.

## Public resume generation

- Reproducible sanitized source: `content/release/public-resume.html`.
- Public artifact: `public/resume/edward-escanuela-resume.pdf` — one page, 69,302 bytes, SHA-256 `550FA022DEA1D0EC16DC35528CAE423EB8C776E7AD6A9C73DA465C906FDA417E`.
- The technical resume supplied identity, education, public-contact, and project context. Current centralized Case Files, Projects, Experience, Education, and Capabilities records control wording where they provide stronger audited evidence; Edward's August 16, 2026 employment correction controls the Crocs end date.
- Phone, Lavonia/city detail, ZIP, Dahlonega location detail, private identifiers, and unsupported broad skills were removed. Controlled-lab and simulated-data boundaries are explicit.

## Sources inspected

- `content/sources/experience/Edward-Escanuela-Technical-Resume-2026.docx`
- `content/sources/experience/Edward-Escanuela-General-Sales-Resume-2026.docx`
- `content/sources/experience/Edward-Escanuela-Resume-2025.docx` for conflict comparison
- `src/data/portfolio.ts`, `src/data/academics.ts`, `src/data/employment.ts`, `src/data/capabilities.ts`, and `src/data/projects.ts`
- `docs/EXPERIENCE-SOURCES.md`, `docs/EDUCATION-SOURCES.md`, `docs/CAPABILITY-SOURCES.md`, and `docs/PROJECT-SOURCES.md`
