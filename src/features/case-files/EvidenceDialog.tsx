import { useEffect, useRef } from 'react';
import type { CaseEvidence } from '../../lib/case-file-types';

export function EvidenceDialog({ evidence, onClose }: { evidence: CaseEvidence; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.dataset.evidenceOpen = 'true';
    closeRef.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); onClose(); }
      if (event.key === 'Tab') { event.preventDefault(); closeRef.current?.focus(); }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => { delete document.body.dataset.evidenceOpen; window.removeEventListener('keydown', handleKey, true); };
  }, [onClose]);

  return <div className="evidence-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="evidence-dialog" role="dialog" aria-modal="true" aria-labelledby="evidence-dialog-title" aria-describedby="evidence-dialog-caption">
      <header><span>{evidence.id} // ORIGINAL EVIDENCE</span><button ref={closeRef} type="button" onClick={onClose}>CLOSE ×</button></header>
      <div className="evidence-dialog-image"><img src={evidence.src} alt={evidence.alt} /></div>
      <footer><strong id="evidence-dialog-title">{evidence.id}</strong><p id="evidence-dialog-caption">{evidence.caption}</p><span>SOURCE // {evidence.source}</span></footer>
    </section>
  </div>;
}
