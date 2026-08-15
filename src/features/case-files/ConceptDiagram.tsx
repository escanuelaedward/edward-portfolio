import type { CaseAnimation } from '../../lib/case-file-types';

const labels: Record<CaseAnimation, readonly string[]> = {
  scan: ['SOURCE', 'SERVICE', 'REVIEW'],
  hash: ['INPUT', 'DIGEST', 'VERIFY'],
  exploit: ['SERVICE', 'CONTROLLED PATH', 'SESSION'],
  web: ['REQUEST', 'TRAINING APP', 'RESPONSE'],
  malware: ['FILE', 'DETECTION', 'QUARANTINE'],
  ids: ['PACKET', 'RULE', 'ALERT'],
};

export function ConceptDiagram({ type }: { type: CaseAnimation }) {
  return <aside className={`concept-diagram concept-${type}`} aria-label={`Decorative ${type} concept model; not original evidence`}>
    <span>CONCEPT MODEL // DECORATIVE</span>
    <div aria-hidden="true">{labels[type].map((label, index) => <span key={label} data-step={index}>{label}</span>)}</div>
  </aside>;
}
