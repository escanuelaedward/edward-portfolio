import type { CaseEvidence, CaseFile } from '../lib/case-file-types';

function neutralEvidence(lab: string, count: number, source: string): CaseEvidence[] {
  return Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(2, '0');
    return {
      id: `${lab.toUpperCase()}-${number}`,
      src: `/evidence/${lab}/evidence-${number}.jpeg`,
      alt: `Original coursework evidence ${index + 1} from ${lab.toUpperCase()}; the source document does not provide an image-specific caption.`,
      caption: `Original coursework evidence ${index + 1}. Image-specific caption unavailable in the source document.`,
      source,
    };
  });
}

const lab01Evidence = neutralEvidence('lab01', 8, 'LAB01 Evidence Supplement');
const lab02Evidence = neutralEvidence('lab02', 16, 'LAB02 Cyber SPOT Report');
const lab04Evidence = neutralEvidence('lab04', 12, 'LAB04 Cyber SPOT Report');
const lab10Evidence = neutralEvidence('lab10', 6, 'LAB10 Cyber SPOT Report');

const lab05Captions = [
  'Reflected XSS Execution Under Low Security',
  'Database Account Enumeration via UNION Injection',
  'Extraction of Database Usernames and Password Hashes',
  'Verification of EdwardEscanuela_S1.txt File Creation',
  'Reflected XSS Payload Variation Confirmation',
  'Confirmation of Backend Access and Elevated Database Privileges',
  'Repeated Extraction of Database Credentials via UNION Injection',
  'Verification of EdwardEscanuela_S2.txt File Creation',
] as const;
const lab05Evidence: CaseEvidence[] = lab05Captions.map((caption, index) => ({
  id: `LAB05-FIG-${String(index + 1).padStart(2, '0')}`,
  src: `/evidence/lab05/figure-${String(index + 1).padStart(2, '0')}.jpeg`,
  alt: `Original LAB05 screenshot: ${caption}.`,
  caption,
  source: 'LAB05 Cyber SPOT Report',
}));

const lab06Captions = [
  'Deep Scan results with multiple threats moved to Quarantine',
  'Win32: Malware-gen at the top of the scan results',
  'Deep Scan report file opened in Notepad',
  'FileSystemShield report view',
  'Quarantine empty after cleanup',
  'Scheduled scan edward_s1_DeepScan configured for daily execution at 6:00 PM',
  'Deep Scan results including the documented Trojan',
  'Documented Trojan in Quarantine',
] as const;
const lab06Evidence: CaseEvidence[] = lab06Captions.map((caption, index) => ({
  id: `LAB06-FIG-${String(index + 1).padStart(2, '0')}`,
  src: `/evidence/lab06/figure-${String(index + 1).padStart(2, '0')}.jpeg`,
  alt: `Original LAB06 screenshot: ${caption}.`,
  caption,
  source: 'LAB06 Cyber SPOT Report',
}));

export const caseFiles: readonly CaseFile[] = [
  {
    id: 'case-lab01', number: '01', lab: 'LAB01', slug: 'lab01',
    title: 'Network Exposure & Vulnerability Assessment',
    category: 'Network / Vulnerability Assessment', filters: ['network'],
    sourceDocument: 'content/sources/case-files/LAB01-Cyber-SPOT-Report.docx',
    supplementalSource: 'content/sources/case-files/LAB01-Evidence-Supplement.docx',
    tools: ['Network and OS scanning', 'Vulnerability scanning', 'Antivirus scanning', 'Firewall review'],
    archiveSummary: 'Network and operating-system scans documented exposed remote-access and file-sharing services, an SMB-related vulnerability, antivirus findings, and firewall review in a training scenario.',
    metadata: [
      { label: 'Classification', value: 'Unclassified (Training)' }, { label: 'Report type', value: 'Cyber SPOT Report' },
      { label: 'DTG', value: '251830Z JAN 26' }, { label: 'Report ID', value: 'CS-001' },
      { label: 'Reporting unit', value: 'SOC Tier 1 Blue Team (scenario label)' }, { label: 'Incident ID', value: 'N/A' },
    ],
    sections: [
      { id: 'summary', heading: 'Event Summary / BLUF', paragraphs: ['Multiple internal systems were observed exposing remote access and file sharing services during network scans. One system showed a confirmed vulnerability and active malware, indicating a high security risk.'] },
      { id: 'environment', heading: 'Location / Environment', paragraphs: ['Corporate WAN'], items: ['Observed IP: 100.16.16.50', 'Observed IP: 100.20.9.25', 'Observed IP: 100.30.10.238'] },
      { id: 'activity', heading: 'Activity Observed', paragraphs: ['Stealth network scans identified open ports and operating system details on internal hosts. A vulnerability scan confirmed an SMB vulnerability on one system. Antivirus scans detected Trojan malware on a Windows server.'], animationType: 'scan' },
      { id: 'assessment', heading: 'Initial Assessment', paragraphs: ['High concern.', 'Operating systems, exposed services, confirmed vulnerabilities, and active malware increase the risk of unauthorized access and system compromise.'] },
      { id: 'actions', heading: 'Actions Taken', items: ['Network and operating system scans were completed on identified systems.', 'Vulnerability scans were performed on exposed SMB services.', 'Antivirus scans were executed on affected Windows systems to identify active malware.', 'Firewall configurations were reviewed to confirm exposed services.'] },
      { id: 'recommendations', heading: 'Recommended Next Action', items: ['Escalate findings to system administrators for remediation', 'Reduce attack surface by disabling non-essential services', 'Apply host-based firewall restrictions', 'Continue monitoring and perform follow up scans after changes are made'] },
      { id: 'evidence', heading: 'Original Evidence', evidence: lab01Evidence, sourceNote: 'The Cyber SPOT report contains no embedded images. These eight original captures come from the separate LAB01 evidence supplement; its only text caption is not sufficient to map every image safely.' },
    ],
  },
  {
    id: 'case-lab02', number: '02', lab: 'LAB02', slug: 'lab02',
    title: 'Hashing, Integrity & GPG Encryption',
    category: 'Cryptography / Data Protection', filters: ['crypto'],
    sourceDocument: 'content/sources/case-files/LAB02-Cyber-SPOT-Report.docx',
    tools: ['MD5', 'SHA-1', 'SHA-256', 'GPG'],
    archiveSummary: 'Hash comparisons established and rechecked file-integrity baselines; GPG key generation, public-key exchange, encryption, and decryption demonstrated protected communication in a Linux virtual lab.',
    metadata: [
      { label: 'Classification', value: 'Unclassified (Training)' }, { label: 'Report type', value: 'Cyber SPOT Report' },
      { label: 'DTG', value: '20260130Z' }, { label: 'Reporting unit', value: 'SOC Tier 1 Blue Team (scenario label)' }, { label: 'Incident ID', value: 'N/A' },
    ],
    sections: [
      { id: 'summary', heading: 'Event Summary / BLUF', paragraphs: ['Hashing and encryption techniques were used in a Linux virtual environment to verify file integrity and protect message confidentiality. File changes were detected through hash comparisons, and secure communication was confirmed through successful encryption and decryption.'] },
      { id: 'environment', heading: 'Location / Environment', paragraphs: ['Linux virtual lab environment consisting of TargetLinux01 and TargetLinux02 systems.'] },
      { id: 'activity', heading: 'Activity Observed', paragraphs: ['Text files were created and analyzed using cryptographic hashing tools. MD5 and SHA 1 hash values were generated to establish an integrity baseline. Stored hash files were used to verify that the files had not been modified. The files were then changed, and new hash values were generated. The new hash values differed from the originals, confirming that file modifications were detected through hashing.', 'Additional integrity checks were performed using SHA 256 during applied learning activities. A new file was created, hashed, verified, modified, and rehashed. Hash verification confirmed integrity before modification and confirmed changes after modification, demonstrating the effectiveness of stronger hashing algorithms.', 'Public key encryption activities were performed using GPG. Key pairs were generated for multiple user accounts, and public keys were exported, transferred, and imported into user keyrings. Encrypted files were created using recipient public keys, producing unreadable ciphertext. The encrypted files were successfully decrypted by the intended recipients using their private keys, confirming secure communication.'], animationType: 'hash' },
      { id: 'assessment', heading: 'Initial Assessment', paragraphs: ['Low concern. All activity occurred in a controlled training environment. Actions performed were expected and demonstrated correct use of hashing and encryption tools with no indication of malicious behavior.'] },
      { id: 'actions', heading: 'Actions Taken', items: ['Created test files for integrity and encryption testing.', 'Generated and stored MD5, SHA 1, and SHA 256 hash values.', 'Verified hash values before and after file modification.', 'Generated GPG public and private key pairs for multiple users.', 'Exported, transferred, and imported public keys between systems.', 'Encrypted files using recipient public keys.', 'Decrypted files using corresponding private keys to verify confidentiality.'] },
      { id: 'recommendations', heading: 'Recommended Next Action', paragraphs: ['No immediate action is required. Continue using strong hashing algorithms such as SHA 256 or higher in real world environments and maintain proper key management practices for secure communications.'] },
      { id: 'evidence', heading: 'Original Evidence', evidence: lab02Evidence, sourceNote: 'Sixteen images are embedded after the report text without image-specific captions. Neutral exhibit labels preserve source order without guessing at image contents.' },
    ],
  },
  {
    id: 'case-lab04', number: '04', lab: 'LAB04', slug: 'lab04',
    title: 'vsftpd Backdoor Exploitation',
    category: 'Offensive Security / System Exploitation', filters: ['offensive'],
    sourceDocument: 'content/sources/case-files/LAB04-Cyber-SPOT-Report.docx',
    tools: ['Zenmap', 'Nessus', 'Metasploit', 'iptables'],
    archiveSummary: 'A controlled virtual-lab exercise documented discovery of exposed services, identification of the vsftpd backdoor, a Metasploit shell with root verification, a persistence demonstration, firewall review, and logging-based detection.',
    metadata: [
      { label: 'Classification', value: 'Unclassified Training' }, { label: 'Report type', value: 'Cyber SPOT Report' },
      { label: 'Report ID', value: 'CYBR_LAB04' }, { label: 'DTG', value: '12 FEB 2026, approximately 1600–1900 local' },
      { label: 'Reporting unit', value: 'SOC Tier 1 Training Environment' }, { label: 'Incident ID', value: 'N/A — Controlled Lab' },
    ],
    sections: [
      { id: 'summary', heading: 'Event Summary / BLUF', paragraphs: ['A vulnerable Linux system at 172.30.0.55 was found to have many open services and a known backdoor in the vsftpd FTP service. The system was successfully exploited using Metasploit, which resulted in full root access without needing a password. After exploitation, a new user account was created and firewall logging was enabled to detect attack traffic. The system was highly exposed and would be at serious risk in a real world network.'] },
      { id: 'environment', heading: 'Location / Environment', paragraphs: ['The activity took place inside the controlled virtual lab environment.'], items: ['Kali Linux attacker system at 172.30.0.7', 'Metasploitable Linux target system at 172.30.0.55', 'TargetWindows02 scanning host', 'Analyst Windows workstation'] },
      { id: 'activity', heading: 'Activity Observed', paragraphs: ['A Zenmap intense scan was first performed against 172.30.0.55. The scan showed many open ports including FTP on port 21, SSH on port 22, Telnet on port 23, HTTP on port 80, Samba on ports 139 and 445, MySQL on port 3306, PostgreSQL on port 5432, VNC on port 5900, and Apache Tomcat on port 8180. The number of open services showed that the system had a very large attack surface.', 'A Nessus vulnerability scan identified several critical vulnerabilities. One finding was Plugin ID 55523, identifying the vsftpd Smiley Face Backdoor and its hidden shell on TCP port 6200.', 'The report describes using the vsftpd backdoor Metasploit module to open a command shell session. The whoami command confirmed root-level access.', 'After access, a new user account named eviltwinskippy was created to demonstrate that the system could be modified. The home directory was listed to confirm creation.', 'iptables output showed all chains set to ACCEPT with no filtering rules configured.', 'A logging rule was inserted to monitor TCP port 6200. System logs showed entries labeled Remote Hack, confirming that traffic from the exercise was detected.'], animationType: 'exploit' },
      { id: 'assessment', heading: 'Initial Assessment', paragraphs: ['Concern Level: High', 'The report assesses the outdated services, absent firewall restrictions, and vsftpd backdoor as serious risks in a real network.'] },
      { id: 'actions', heading: 'Actions Taken', items: ['Performed network scanning to identify open services', 'Performed vulnerability scanning to identify known weaknesses', 'Exploited the vsftpd backdoor using Metasploit', 'Verified root access using whoami', 'Enumerated network interfaces using ifconfig', 'Created a new user account to demonstrate persistence', 'Reviewed firewall rules using iptables', 'Inserted a logging rule to monitor port 6200', 'Monitored system logs to confirm detection of exploit traffic'] },
      { id: 'recommendations', heading: 'Recommended Next Action', items: ['Remove the compromised vsftpd version and install a verified legitimate version', 'Apply regular patch management and updates', 'Disable unnecessary services such as Telnet and rsh', 'Configure firewall rules to restrict inbound traffic', 'Enable continuous logging and monitoring', 'Audit user accounts after any confirmed compromise'] },
      { id: 'evidence', heading: 'Original Evidence', evidence: lab04Evidence, sourceNote: 'The report lists Zenmap ports, Nessus findings, root verification, account creation, firewall configuration, and detection logs as screenshot topics, but its twelve appended images are not individually captioned. Neutral labels avoid assigning unsupported meanings.' },
    ],
  },
  {
    id: 'case-lab05', number: '05', lab: 'LAB05', slug: 'lab05',
    title: 'DVWA Web Application Exploitation',
    category: 'Web Application Security', filters: ['web', 'offensive'],
    sourceDocument: 'content/sources/case-files/LAB05-Cyber-SPOT-Report.docx',
    tools: ['DVWA', 'MySQL', 'PuTTY'],
    archiveSummary: 'A DVWA exercise under Low security settings documented reflected XSS, SQL injection, database-account and hash exposure, backend access evidence, server-side file creation, command injection, and source-recommended countermeasures.',
    metadata: [
      { label: 'Classification', value: 'Unclassified (Training)' }, { label: 'Report type', value: 'Cyber SPOT Report' },
      { label: 'DTG', value: '20260224Z' }, { label: 'Reporting unit', value: 'UNG Cybersecurity Virtual Lab Environment' }, { label: 'Incident ID', value: 'LAB05-DVWA-EXP-001' },
    ],
    sections: [
      { id: 'summary', heading: 'Event Summary / BLUF', paragraphs: ['This lab demonstrated exploitation of a vulnerable web application using reflected Cross-Site Scripting (XSS), SQL injection, credential hash extraction, file creation through SQL injection, and command injection. Under Low security settings, the application allowed execution of client-side scripts, extraction of privileged database information, and direct modification of server files.'] },
      { id: 'environment', heading: 'Environment', paragraphs: ['The lab environment consisted of Damn Vulnerable Web Application (DVWA) running on a Debian Linux server with a MySQL backend database. Testing was performed from a Windows Server workstation, and PuTTY was used to verify backend file creation and system interaction.'] },
      { id: 'xss', heading: 'Reflected Cross-Site Scripting (XSS)', paragraphs: ['A JavaScript payload submitted through the input field executed and generated the browser alert documented in Figure 1. A second payload produced the alert documented in Figure 5.', 'The report attributes this behavior to failure to sanitize and encode user input, allowing the browser to interpret input as executable JavaScript.'], evidence: [lab05Evidence[0], lab05Evidence[4]], animationType: 'web' },
      { id: 'sql-injection', heading: 'SQL Injection and Database Enumeration', paragraphs: ['A UNION-based SQL injection returned the database account root@localhost.', 'Further UNION-based injections retrieved usernames and hashed passwords from the mysql.user system table. The report documents repeated retrieval and backend interaction evidence, and identifies the application’s root database account as increasing impact.'], evidence: [lab05Evidence[1], lab05Evidence[2], lab05Evidence[5], lab05Evidence[6]] },
      { id: 'hashing', heading: 'Purpose of Hashing in a Database', paragraphs: ['The source report explains that databases store fixed-length password hashes instead of plaintext credentials, while noting that weak or unsalted hashes may still be subject to offline cracking attempts.'] },
      { id: 'file-creation', heading: 'Server File Creation via SQL Injection', paragraphs: ['The report documents creation and verification of EdwardEscanuela_S1.txt using INTO OUTFILE, with the contents “test 123.”', 'A second file, EdwardEscanuela_S2.txt, was created and verified with the documented contents “successful hack.” The report connects repeatable file creation to excessive FILE-level database privileges.'], evidence: [lab05Evidence[3], lab05Evidence[7]] },
      { id: 'command-injection', heading: 'Command Injection Impact', paragraphs: ['During testing, command concatenation techniques executed additional system-level commands through unsanitized input. The report states that the server processed multiple commands in sequence, confirming command injection capability in the controlled exercise.'] },
      { id: 'countermeasures', heading: 'Recommended Security Countermeasures', items: ['Implement parameterized queries to prevent SQL injection.', 'Enforce strict input validation and output encoding to prevent XSS and command injection.', 'Apply the principle of least privilege and avoid using the root database account.', 'Remove FILE writing permissions from application database users.', 'Use strong salted hashing algorithms.', 'Deploy a Web Application Firewall to detect injection attempts.', 'Conduct regular security testing and code reviews.'] },
      { id: 'conclusion', heading: 'Conclusion', paragraphs: ['The report concludes that insecure input handling and excessive privileges enabled XSS, SQL injection, credential exposure, and server modification under DVWA Low security settings, reinforcing secure coding and privilege-management practices.'] },
    ],
  },
  {
    id: 'case-lab06', number: '06', lab: 'LAB06', slug: 'lab06',
    title: 'Malware Detection & Remediation',
    category: 'Malware / Endpoint Security', filters: ['defensive'],
    sourceDocument: 'content/sources/case-files/LAB06-Cyber-SPOT-Report.docx',
    tools: ['AVG Business Security', 'Deep Scan', 'File Shield', 'Quarantine'],
    archiveSummary: 'AVG Business Security deep scans documented malware and Trojan findings, quarantine and removal, protection configuration, scheduled scans, and reporting limitations encountered during the controlled exercise.',
    metadata: [
      { label: 'Classification', value: 'Unclassified Training' }, { label: 'Report type', value: 'Cyber SPOT Report' },
      { label: 'Report ID', value: 'CYBR_LAB06' }, { label: 'DTG', value: '28 FEB 2026' },
      { label: 'Reporting unit', value: 'SOC Tier 1 Training Environment' }, { label: 'Incident ID', value: 'LAB06-AVG-MALWARE-001' },
    ],
    sections: [
      { id: 'summary', heading: 'Event Summary / BLUF', paragraphs: ['A Windows Server system (TargetWindows02) was scanned for malware using AVG Business Security. A Deep Scan detected multiple threats including generic malware, Potentially Unwanted Programs, and Trojan files. Real-time File Shield protection was used while extracting infected archive files. Detected threats were moved to Quarantine and permanently deleted; scheduled scans were created.'] },
      { id: 'environment', heading: 'Location / Environment', paragraphs: ['The activity took place inside the controlled virtual lab environment.'], items: ['vWorkstation (lab access workstation)', 'TargetWindows02 (Windows Server 2016 target system)'] },
      { id: 'activity', heading: 'Activity Observed', paragraphs: ['AVG protection components were enabled and virus definitions updated before scanning. Scan exceptions were removed before a Deep Scan.', 'The first documented generic malware finding was Win32: Malware-gen at C:\\Helix\\IR\\bin\\cryptcat.exe; the documented action was movement to Quarantine.', 'The FileSystemShield report header appeared, but expected detailed detection entries did not populate during repeated attempts. The report identifies this as a lab reporting issue because triggered threats remained visible in Quarantine.', 'After a lab reset and another Deep Scan, the first documented Trojan was Win32: Trojan-gen in NetBuster.exe at C:\\Windows\\2; it was moved to Quarantine.', 'Quarantined threats were permanently deleted and scheduled scans were configured for the two lab sections.'], evidence: lab06Evidence, animationType: 'malware', sourceNote: 'The text references Figures 9–11, but only Figures 1–8 are embedded in the source document. Missing figures are intentionally omitted.' },
      { id: 'assessment', heading: 'Initial Assessment', paragraphs: ['Concern Level: Medium', 'The report identifies scan exceptions as a primary risk and states that AVG detected and quarantined threats after those exceptions were removed.'] },
      { id: 'actions', heading: 'Actions Taken', items: ['Enabled protection components and updated virus definitions', 'Removed scan exceptions to allow full folder scanning', 'Ran Deep Scan and documented the first generic malware finding', 'Verified threats moved to Quarantine', 'Reviewed Deep Scan and FileSystemShield report output', 'Deleted quarantined threats and verified Quarantine was empty', 'Created the Section 1 daily scheduled scan', 'Reset the environment and repeated Section 2 applied-learning steps', 'Documented the first Trojan finding', 'Created the Section 2 daily scheduled scan'] },
      { id: 'recommendations', heading: 'Recommended Next Action', items: ['Avoid excluding large folders unless there is a verified reason', 'Keep virus definitions updated and verify real-time protection is enabled', 'Use scheduled scans daily and review scan logs regularly', 'Review Quarantine before deletion in case of false positives', 'Maintain patching, least-privileged access, and log monitoring'] },
    ],
  },
  {
    id: 'case-lab10', number: '10', lab: 'LAB10', slug: 'lab10',
    title: 'Snort IDS Detection & Rule Configuration',
    category: 'Defensive Security / IDS', filters: ['defensive'],
    sourceDocument: 'content/sources/case-files/LAB10-Cyber-SPOT-Report.docx',
    tools: ['Snort', 'Snorby', 'Nessus', 'vi'],
    archiveSummary: 'A controlled IDS exercise documented Snort configuration, Snorby monitoring, Nessus-generated traffic, alert and signature analysis, a custom SSH detection rule, and validation that the rule triggered.',
    metadata: [
      { label: 'Classification', value: 'Unclassified Training' }, { label: 'Report type', value: 'Cyber SPOT Report' },
      { label: 'Report ID', value: 'CYBR_LAB10' }, { label: 'DTG', value: '11 APR 2026' },
      { label: 'Reporting unit', value: 'SOC Tier 1 Training Environment' }, { label: 'Incident ID', value: 'LAB10-IDS-001' },
    ],
    sections: [
      { id: 'summary', heading: 'Event Summary / BLUF', paragraphs: ['A Linux-based Intrusion Detection System (Snort) was configured and tested to monitor network traffic. A Nessus vulnerability scan against TargetIDS generated traffic that Snort detected and presented in Snorby. A custom rule created to detect SSH connection attempts successfully triggered an alert.'] },
      { id: 'environment', heading: 'Location / Environment', paragraphs: ['The activity took place inside the controlled virtual lab environment.'], items: ['vWorkstation', 'TargetWindows02', 'TargetIDS'] },
      { id: 'activity', heading: 'Activity Observed', paragraphs: ['The HOME_NET variable was modified to match the lab network, the Snort rules directory was reviewed, and the system was rebooted to apply configuration changes.', 'Snorby displayed alerts generated while Nessus scanned TargetIDS, including scanning activity, database probing, and remote-access attempts.', 'A custom rule in local.rules detected SSH connection attempts on port 22 and triggered during validation.'], animationType: 'ids' },
      { id: 'assessment', heading: 'Initial Assessment', paragraphs: ['Concern Level: Medium', 'The report states that the IDS detected scans and connection attempts generated in the lab and performed as expected when properly configured.'] },
      { id: 'actions', heading: 'Actions Taken', items: ['Opened a remote session to TargetIDS using SSH', 'Used sudo -i in the lab scenario', 'Edited the Snort configuration and updated HOME_NET', 'Reviewed rule files and rebooted to apply changes', 'Accessed Snorby to monitor alerts', 'Launched a Nessus scan targeting the IDS system', 'Observed and documented alerts', 'Exported the Snorby report as PDF', 'Created and validated a custom SSH detection rule'] },
      { id: 'signatures', heading: 'Signature Analysis (Researched)', paragraphs: ['ET TFTP Outbound TFTP Read Request — the report describes unauthenticated TFTP read traffic as potentially indicating unauthorized file transfer.', 'ET SCAN Potential SSH Scan OUTBOUND — the report associates scanning for SSH on port 22 with reconnaissance.', 'ET POLICY Suspicious inbound to MSSQL port 1433 — the report associates suspicious inbound database traffic with possible attempts to access or attack Microsoft SQL Server.'] },
      { id: 'recommendations', heading: 'Recommended Next Action', items: ['Ensure IDS rules are properly configured for the network environment', 'Regularly update Snort signatures', 'Monitor and investigate suspicious alerts', 'Limit exposure of SSH and database-service ports', 'Use IDS alongside firewalls and intrusion-prevention systems', 'Tune rules and thresholds to reduce false positives'] },
      { id: 'evidence', heading: 'Original Evidence', evidence: lab10Evidence, sourceNote: 'Six images are appended without image-specific captions. Neutral labels preserve their source order without guessing at image contents.' },
    ],
  },
] as const;

export function findCaseFile(slug: string | null) {
  return caseFiles.find((caseFile) => caseFile.slug === slug) ?? null;
}
