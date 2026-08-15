export type CaseFilter = 'offensive' | 'defensive' | 'network' | 'web' | 'crypto';
export type CaseAnimation = 'scan' | 'hash' | 'exploit' | 'web' | 'malware' | 'ids';

export interface CaseEvidence {
  id: string;
  src: string;
  alt: string;
  caption: string;
  source: string;
}

export interface CaseSection {
  id: string;
  heading: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  evidence?: readonly CaseEvidence[];
  animationType?: CaseAnimation;
  sourceNote?: string;
}

export interface CaseFile {
  id: string;
  number: string;
  lab: string;
  slug: string;
  title: string;
  category: string;
  filters: readonly CaseFilter[];
  sourceDocument: string;
  supplementalSource?: string;
  tools: readonly string[];
  archiveSummary: string;
  metadata: readonly { label: string; value: string }[];
  sections: readonly CaseSection[];
}
