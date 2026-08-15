import type { ProjectVisual } from '../../lib/project-types';

const signalLabels: Record<ProjectVisual, readonly string[]> = {
  'service-path': ['SERVICE', 'VALIDATE', 'SESSION'],
  'request-path': ['REQUEST', 'APPLICATION', 'RESPONSE'],
  anomaly: ['GENERATE', 'MODEL', 'FLAG'],
  notification: ['SELECT', 'NOTIFY', 'LOG'],
  'file-tree': ['HTML', 'CSS', 'JS'],
};

export function ProjectSignal({ type }: { type: ProjectVisual }) {
  return <div className={`project-signal project-signal--${type}`} aria-hidden="true">
    <span className="project-signal-label">CONCEPT PATH // DECORATIVE</span>
    <div className="project-signal-track">
      {signalLabels[type].map((label, index) => <span className="project-signal-node" key={label} style={{ '--signal-index': index } as React.CSSProperties}><i />{label}</span>)}
    </div>
  </div>;
}
