# Capability source provenance

Phase 9 derives claims from the approved centralized data and provenance records for Case Files, Projects, Education, and Experience. Evidence labels describe provenance, not proficiency. `MULTI-SOURCE` means that two or more distinct source types support a record; it does not mean advanced ability.

| Capability | Evidence used | Observed actions / tools | Boundary |
|---|---|---|---|
| Network Discovery & Service Enumeration | LAB01, LAB04, CYBR 3510 | Nmap/Zenmap scanning, service enumeration, exposure documentation | Controlled academic networks; no production administration or professional scan claimed. |
| Vulnerability Assessment Workflow | LAB01, LAB04, vsftpd project | Nmap/Zenmap/Nessus findings and documented review | Deliberately vulnerable coursework hosts; no professional assessment claimed. |
| Controlled Service Exploitation | LAB04, vsftpd project | Metasploit shell, root check, persistence/firewall/log review | Authorized virtual lab only; no penetration-testing engagement claimed. |
| Controlled Web Vulnerability Testing | LAB05, DVWA project, CYBR 3410 | Reflected XSS, UNION SQL injection, file creation and command-injection impact | DVWA Low security coursework; no production application test claimed. |
| IDS Alert & Rule Validation | LAB10, CSCI 4650 | Snort HOME_NET, Snorby alert review, custom SSH rule validation | Academic IDS exercise; no production SOC or detection-engineering role claimed. |
| Malware Detection & Remediation Exercise | LAB06 | Antivirus/deep scans, finding review, quarantine/removal, scheduled scans | Coursework endpoint exercise; no enterprise response or reverse engineering claimed. |
| Hash Integrity & GPG Data Protection | LAB02 | MD5/SHA-1/SHA-256 comparisons; GPG key exchange, encryption and decryption | Academic exercise; no production key management or crypto design claimed. |
| Python Task Automation | Daily Quote Notifier, CSCI 1411 | Python, JSON, CSV, notification fallback, Scheduled Tasks, PowerShell helper | Small local utility and coursework; no production automation-engineering claim. |
| Machine-Learning Anomaly Demonstration | Stuxnet anomaly project, CYBR 2050 | Generated data, scikit-learn Isolation Forest, Matplotlib output | Simulation using an existing algorithm; no real Stuxnet detection or deployed model claimed. |
| Collaborative Web Development | Hawks Brew repository/history | Bounded HTML/CSS/JavaScript/localStorage contributions | Group project; Edward is not presented as sole author. |
| Structured Cybersecurity Lab Documentation | Six Case Files and original reports | Procedures, observations, exhibits, countermeasures, conclusions | Academic lab reporting; not professional incident or SOC reporting. |
| Customer Communication & Service Operations | Approved four-record employment data | Customer requests, service/product explanation, prioritization and operations | Transferable experience; not professional IT helpdesk or cybersecurity work. |

## Cross-application graph

- Case Files: LAB01, LAB02, LAB04, LAB05, LAB06, LAB10 and the archive root.
- Projects: `metasploit-vsftpd`, `dvwa-web-vulnerabilities`, `stuxnet-anomaly-demo`, `daily-quote-notifier`, and `hawks-brew`.
- Education: CYBR 3510, CYBR 3410, CSCI 4650, CSCI 1411, and CYBR 2050. Course records provide study context only unless another source establishes practical action.
- Experience: the approved employment timeline supports only the transferable capability record.

## Considered but omitted

- **Wireshark / packet-capture analysis:** investigated, but the six published Case File records and approved project records do not establish a direct Wireshark artifact. It is not published as a standalone capability.
- **OpenVAS:** appears only in weaker résumé material, while direct published assessment evidence establishes Nessus. Omitted from the matrix.
- **Java proficiency:** transcript programming courses and older résumé exposure do not establish a public direct artifact or bounded observed action. Omitted as a tool claim.
- **VirtualBox proficiency:** virtual lab context exists, but hypervisor operation is not itself sufficiently evidenced as a meaningful capability record.
- **Professional cybersecurity/SOC/IT support:** no employment source establishes these roles; explicitly not claimed.
- **Certifications and proficiency levels:** no verified earned certification or objective rating source; omitted.
- **ProsperAI:** excluded by publication and security policy.

## Sources inspected

- `src/data/case-files.ts` and `docs/CASE-FILE-SOURCES.md`
- `src/data/projects.ts` and `docs/PROJECT-SOURCES.md`
- `src/data/academics.ts` and `docs/EDUCATION-SOURCES.md`
- `src/data/employment.ts` and `docs/EXPERIENCE-SOURCES.md`
- Existing private source workflow only through the already-audited derived data; no private document or repository locator is bundled into Phase 9.

## Privacy

Only public-safe record labels, slugs, and approved claims enter `src/data/capabilities.ts`. No student identifiers, transcript identifiers, private repository URLs, local source paths, credentials, contact fields, logs, or private automation details are included.
