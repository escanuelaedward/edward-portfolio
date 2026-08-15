import type { NodeId } from './portfolio-types';

export type CapabilityArea = 'Networking' | 'Security Assessment' | 'Web Security' | 'Scripting & Software' | 'Systems & Detection' | 'Documentation' | 'Transferable';
export type CapabilityFilter = 'all' | 'security' | 'networking' | 'programming' | 'systems' | 'transferable';
export type EvidenceType = 'lab' | 'project' | 'coursework' | 'work';
export type EvidenceState = 'Demonstrated' | 'Built' | 'Used in controlled lab' | 'Coursework' | 'Transferable experience';

export interface EvidenceDestination { node: NodeId; detail?: string }
export interface CapabilityEvidence { id: string; type: EvidenceType; state: EvidenceState; label: string; note: string; destination?: EvidenceDestination }
export interface CapabilityRecord {
  id: string; slug: string; name: string; area: CapabilityArea; filters: readonly CapabilityFilter[];
  summary: string; observedActions: readonly string[]; tools: readonly string[];
  evidence: readonly CapabilityEvidence[]; claimBoundary: string;
}
