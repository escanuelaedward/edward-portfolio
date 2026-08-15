# Project source provenance

Phase 6 claims were audited against repository contents at the revisions below. No live GitHub API data is displayed by the portfolio, and no stars, forks, dates, or contribution percentages are inferred. ProsperAI was excluded from the audit and public project model.

## Metasploit vsftpd Exploitation

- Source: public repository `https://github.com/escanuelaedward/metasploit-vsftpd-exploit`
- Audited revision: `baf75bbd70a8a24a1daccf4bb8ca18137c826b16`
- Files inspected: `README.md`, repository tree, and the five named images under `assets/`.
- Claims used: training context; Metasploitable/Kali environment; Zenmap, Nessus, and Metasploit workflow; controlled shell/root verification, persistence demonstration, firewall inspection, and logging review.
- Related evidence: LAB04.
- Imagery: not duplicated in Projects; the full original evidence remains in Case Files.

## DVWA Web Vulnerabilities

- Source: public repository `https://github.com/escanuelaedward/dvwa-web-vulnerabilities`
- Audited revision: `d01a30686e598db5487145bcacba7454e3b4a735`
- Files inspected: `README.md`, repository tree, and the six named images under `assets/`.
- Claims used: controlled DVWA environment; reflected XSS, SQL injection, credential-related database evidence, file creation, and command injection; Debian, MySQL, browser, and PuTTY context.
- Related evidence: LAB05.
- Imagery: not duplicated in Projects; the full original evidence remains in Case Files.

## AI / Cybersecurity Stuxnet Anomaly Demo

- Source: public repository `https://github.com/escanuelaedward/AI-Cybersecurity-Stuxnet`
- Audited revision: `ccf7618cd5b2df0ca745a858458cfe6afb87804c`
- Files inspected: `README.md`, `demo/demo_network_anomaly.py`, `requirements.txt`, and `assets/step6_ai_detects.png`.
- Claims used: NumPy-generated one-dimensional data; injected elevated interval; scikit-learn Isolation Forest; Matplotlib output; fixed random seed.
- Accuracy limitation: this is a simulated anomaly-detection demonstration. It does not detect Stuxnet, monitor live traffic, reverse engineer malware, or implement a proprietary model.
- Imagery: original generated repository output copied to `public/projects/stuxnet-anomaly-demo/anomaly-detection-output.png` without modification.

## Daily Quote Notifier

- Source: public repository `https://github.com/escanuelaedward/Daily-Quote-Notifier`
- Audited revision: `9f5c75204c175091ae6c0f484f6424bae42f4d5e`
- Files inspected: `README.md`, `daily_quote.py`, `notify.py`, `quotes.json`, `requirements.txt`, `scripts/uninstall_task.ps1`, and the sample CSV log structure.
- Claims used: random JSON quote selection; CSV timestamp logging; win10toast/plyer/console fallback; Windows Scheduled Task registration; PowerShell removal helper.
- Imagery: none available or invented.

## Hawk's Nest Coffee Brew Co.

- Source: local Git checkout supplied at `OneDrive/GroupProject/CoffeeGroupProject`; configured remote is `https://github.com/JudahRobb/CoffeeGroupProject.git`.
- Audited revision: `f5eabab0ad015fec010d017de74790b578ec08ab`.
- Visibility: the configured remote returned HTTP 404 during the Phase 6 audit, so no public repository link is rendered.
- Files inspected: tracked HTML, CSS, JavaScript, image list, remote configuration, and commit history. `Milestone1.docx` was not needed for a visible claim.
- Technologies verified: HTML, CSS, JavaScript, and browser `localStorage` for cart state.
- Collaboration: history records Judah Robbins, MishaS22, and Edward Escanuela. Edward-authored commits `6a28226`, `f051395`, and `2de1513` support the conservative contribution summary shown in the portfolio.
- Imagery: no local source asset is published because the repository is not publicly available.

## Known limitations

- Repository revision hashes are provenance records, not live update indicators.
- The two coursework repositories contain portfolio-oriented README descriptions rather than executable project code; their detailed evidence remains in the corresponding source-audited Case Files.
- Hawks Brew authorship is described from commit attribution only. No contribution percentage or sole-author claim is made.
