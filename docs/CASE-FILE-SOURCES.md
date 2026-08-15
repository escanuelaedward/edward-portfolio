# Case file source provenance

Phase 5 uses original coursework documents supplied in Edward Escanuela's local OneDrive folders. Imported originals are retained under `content/sources/case-files/`; only extracted embedded images are publicly served from `public/evidence/`.

All six cases are academic exercises. Labels such as “SOC Analyst” and “SOC Tier 1” are reproduced only as source-document scenario context and do not represent employment.

## Source map

| Case | Imported source | Extracted evidence | SHA-256 |
| --- | --- | ---: | --- |
| LAB01 | `LAB01-Cyber-SPOT-Report.docx` | 0 embedded | `102DE6406BE7FAE3102A2F0507F6C15590360328B2B3E492EA58BC94BD09ED62` |
| LAB01 supplement | `LAB01-Evidence-Supplement.docx` | 8 JPEG | `93C28BE33272823322882B9F88B0A9F0564BFE9ED7DFFF86765F0B7F5E077B28` |
| LAB02 | `LAB02-Cyber-SPOT-Report.docx` | 16 JPEG | `074F2A900FE89D4F2A76CCF465BD3667196B58FFB67BD8761BA7C2B6C2276ECD` |
| LAB04 | `LAB04-Cyber-SPOT-Report.docx` | 12 JPEG | `A57131000C20FFD1C91DE1BCCA88BBB04990D76B673365148368AFC8EEF143AB` |
| LAB05 | `LAB05-Cyber-SPOT-Report.docx` | 8 JPEG | `DD655A21F0DEF5B90C5AD29AA53FBE0FA326DBEF18A288974996D437B1B30A0F` |
| LAB06 | `LAB06-Cyber-SPOT-Report.docx` | 8 JPEG | `5FF1E79D699F26DE1A2D4AC2238EE136A963FD098E5D9E6FF85E6D2790DB6E5B` |
| LAB10 | `LAB10-Cyber-SPOT-Report.docx` | 6 JPEG | `3A340E1BB382F3A1510321246116292D0B33B9233FCF19CA3A2E610EB5AA4177` |

## Evidence mapping notes

- LAB01's Cyber SPOT report contains no embedded images. The eight displayed captures are from the separate original `LAB01-Evidence-Supplement.docx`. Its single text caption does not reliably map every image, so all eight use neutral sequence labels.
- LAB02 embeds sixteen images after the report body without individual captions. They retain document order and neutral labels.
- LAB04 embeds twelve images after the report body. The report names six broad screenshot topics but does not map those topics to individual images, so the archive does not guess.
- LAB05 embeds and captions Figures 1–8. Extracted filenames follow the source figure numbers rather than ZIP media filenames.
- LAB06 embeds Figures 1–8. Its body references Figures 9–11, but those images are absent from the DOCX and are intentionally omitted.
- LAB10 embeds six images after the report body without individual captions. They retain document order and neutral labels.

## Excluded candidates

Similarly named LAB05 and LAB06 database-security documents were inspected and excluded because they concern role-based database access and disaster recovery, not the required DVWA and malware Cyber SPOT reports.

No image was generated, recreated, cropped, or assigned a technical meaning absent from its source report.
