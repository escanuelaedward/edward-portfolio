# Academic source provenance

Phase 8 uses the May 27, 2026 unofficial transcript as the controlling academic record. Both transcript exports remain under `content/sources/education/` and are never served from `public/`.

## Sources

- `Unofficial-Transcript-2026-05-27.pdf` — SHA-256 `590ED2B9EDB570346F75B8C662BD1DFA931E4B50929F23B9CF733301DD73DD44`
- `Unofficial-Transcript-2025-04-16.pdf` — SHA-256 `446E717C7643F01DFCDA3D3AB3800B771E8029349209DE984C59DCDCCB19DA98`
- `Applied-Cybersecurity-Stuxnet-Project-Phase2.pdf` — SHA-256 `B4C14C92D160A87C556D677303C05110FE2E6AAB8B47944C25B87F4EE03FF6A9`
- Current academic identity/expected date comparison: `content/sources/experience/Edward-Escanuela-Technical-Resume-2026.docx`.
- Case File and Project provenance: `CASE-FILE-SOURCES.md` and `PROJECT-SOURCES.md`.

## Academic profile

- Institution: University of North Georgia.
- Current program: Bachelor of Science.
- Major: Cybersecurity.
- Status: in progress, established by the transcript’s Fall 2026 in-progress courses and the current resume.
- Expected graduation: May 2027. This date is not printed on the transcript; it comes from the May 2026 resume and existing approved profile.
- College text is omitted. The transcript uses an abbreviated college label that is unnecessary to the portfolio.

## GPA and credit fields

- Total Institution GPA: 2.94.
- Overall GPA: 2.94.
- Total Transfer: 0.000 hours and 0.00 GPA. The interface displays zero transfer hours, not a misleading “transfer GPA.”
- GPA is displayed only with the transcript’s institutional and overall labels. No GPA was recalculated.

## Terms and courses

- Thirteen term sections are represented: Fall 2021 through Fall 2026, with the terms actually present in the transcript rather than fabricated entries for every season.
- Forty transcript line items are represented, including repeated attempts and withdrawals.
- Fall 2026 is explicitly in progress and has no grades.
- `W` records are labelled withdrawn. The Spring 2022 `F` and Spring 2024 `D` attempts are labelled not completed because the transcript’s passed-hour totals exclude them. Later repeated attempts remain separate records.
- The transcript records zero transfer coursework; no transfer course records are invented.

## Recognition

- Dean’s List is verified as an “Additional Standing” for Fall 2025 on the May 2026 transcript.
- The interface states only that verified fact. Eligibility criteria are not supplied by the transcript and are not inferred.

## Evidence relationships

- CYBR 2050 Applied Cybersecurity → AI / Cybersecurity Stuxnet Anomaly Demo. The relationship is supported by the separately retained source filename/title `App. Cyber. Project - AI & Stuxnet Worm - Phase 2` and the public project source.
- No Case File document contains a course code/title in its body or DOCX metadata. Therefore Phase 8 intentionally creates no course → Case File mapping rather than guessing that the reports belong to CSCI 3250 or another course.
- The Hawks Brew milestone establishes the group project and contributors but does not identify CSCI 3000; no course mapping is shown.

## Source differences

- The April 2025 transcript ends after Fall 2024 and lists Spring/Summer/Fall 2025 as courses in progress. The May 2026 transcript supersedes those states with recorded outcomes and adds Spring/Fall 2026.
- The April 2025 resume previously listed an expected August 2027 date, while the current May 2026 resume lists May 2027. The current source controls, and the conflict remains documented in `EXPERIENCE-SOURCES.md`/source history.

## Privacy decisions

The public data model excludes student ID, birth date, transcript header identity fields, account information, addresses, administrative identifiers, and the transcript document itself. Only institution, program/major, academic terms, course facts, transcript-labelled GPA fields, zero transfer hours, recognition, and the supported expected date are exposed.
