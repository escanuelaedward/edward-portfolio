import { useRef, useState } from 'react';
import type { CaseEvidence } from '../../lib/case-file-types';
import { EvidenceDialog } from './EvidenceDialog';

export function EvidenceExhibit({ evidence, eager = false }: { evidence: CaseEvidence; eager?: boolean }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => { setOpen(false); window.requestAnimationFrame(() => trigger.current?.focus()); };
  return <figure className="evidence-exhibit">
    <button ref={trigger} type="button" onClick={() => setOpen(true)} aria-label={`Inspect ${evidence.id}: ${evidence.caption}`}>
      <img src={evidence.src} alt={evidence.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      <span aria-hidden="true">INSPECT EVIDENCE ↗</span>
    </button>
    <figcaption><span>{evidence.id}</span><strong>{evidence.caption}</strong><small>SOURCE // {evidence.source}<br />EVIDENCE // ORIGINAL CAPTURE</small></figcaption>
    {open && <EvidenceDialog evidence={evidence} onClose={close} />}
  </figure>;
}
