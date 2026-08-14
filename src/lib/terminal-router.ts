import { portfolio } from '../data/portfolio';
import type { NodeId } from './portfolio-types';

export interface TerminalResult {
  lines: readonly string[];
  target?: NodeId;
  emphasis?: boolean;
}

const routes: Record<string, { target: NodeId; label: string }> = {
  identity: { target: 'identity', label: 'Identity records' },
  about: { target: 'identity', label: 'Identity records' },
  education: { target: 'education', label: 'Education records' },
  experience: { target: 'experience', label: 'Experience records' },
  projects: { target: 'projects', label: 'Project records' },
  skills: { target: 'capabilities', label: 'Capability records' },
  casefiles: { target: 'case-files', label: 'Case files' },
  contact: { target: 'identity', label: 'Contact channels' },
  resume: { target: 'identity', label: 'Resume' },
};

export function routeTerminalCommand(input: string): TerminalResult | 'clear' {
  const normalized = input.trim().toLowerCase().replace(/\s+/g, ' ');
  const aliases: Record<string, string> = {
    'case files': 'casefiles',
    'case-files': 'casefiles',
    'case_files': 'casefiles',
    capabilities: 'skills',
  };
  const command = aliases[normalized] ?? normalized;

  if (command === 'clear') return 'clear';
  if (command === 'help') return { lines: ['Available: help, whoami, identity, about, education, experience, projects, skills, casefiles, contact, resume, clear'] };
  if (command === 'whoami') return { lines: [portfolio.profile.name.toUpperCase(), portfolio.profile.role, portfolio.profile.institution] };
  if (command === 'sudo hire') return { lines: ['usage: sudo hire edward'] };
  if (command === 'sudo hire edward') {
    return {
      lines: ['[sudo] requesting elevated privileges...', '', 'checking qualifications...', 'checking availability...', 'checking contact channels...', '', 'ACCESS GRANTED', '', 'excellent choice.', 'Contact channels are awaiting source data. Opening the recruitment state…'],
      target: 'identity',
      emphasis: true,
    };
  }
  if (command === 'ping edward') return { lines: ['Reply from EDWARD: online — latency < 1ms', 'Portfolio interface is operational.'] };

  const route = routes[command];
  if (route) return { lines: [`${route.label} selected.`, 'Verified content is pending source material. Opening placeholder…'], target: route.target };
  if (!command) return { lines: [] };
  return { lines: [`command not found: ${command}`, "Type 'help' for available commands."] };
}
