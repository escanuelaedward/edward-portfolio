import { createPortal } from 'react-dom';
import type { CSSProperties } from 'react';
import type { SingularityPhase } from './useGlobeSingularity';

interface GlobeSingularityOverlayProps {
  phase: SingularityPhase;
  center: { x: number; y: number };
}

export function GlobeSingularityOverlay({ phase, center }: GlobeSingularityOverlayProps) {
  if (phase === 'idle') return null;
  return createPortal(
    <div className={`globe-singularity-overlay is-${phase}`} style={{ '--singularity-local-x': `${center.x}px`, '--singularity-local-y': `${center.y}px` } as CSSProperties} aria-hidden="true">
      <div className="globe-singularity"><i /><b /></div>
      <p>{phase === 'unstable' || phase === 'runaway' ? 'ROTATIONAL LIMIT EXCEEDED' : phase === 'blackout' ? 'CONNECTION LOST // SINGULARITY' : ''}</p>
    </div>,
    document.body,
  );
}
