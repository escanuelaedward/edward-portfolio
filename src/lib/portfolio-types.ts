export const nodeIds = ['identity', 'experience', 'case-files', 'projects', 'education', 'capabilities'] as const;
export type NodeId = (typeof nodeIds)[number];

export type ContentStatus = 'verified' | 'awaiting-source';

export interface LinkRecord {
  label: string;
  href: string | null;
  status: ContentStatus;
}

export interface PortfolioNode {
  id: NodeId;
  systemLabel: string;
  navigationLabel: string;
  heading: string;
  purpose: string;
  status: ContentStatus;
  recordCount?: number;
}

export interface ProfileRecord {
  name: string;
  role: string;
  institution: string;
  degree: string;
  expectedGraduation: string;
  about: string | null;
  links: { email: LinkRecord; github: LinkRecord; linkedin: LinkRecord; resume: LinkRecord };
}

export interface PortfolioData {
  profile: ProfileRecord;
  nodes: readonly PortfolioNode[];
  achievements: readonly { id: string; title: string; institution: string; term: string; status: ContentStatus }[];
}
