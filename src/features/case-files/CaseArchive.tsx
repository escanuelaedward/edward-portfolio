import { useMemo, useRef, useState } from 'react';
import { caseFiles } from '../../data/case-files';
import type { CaseFile, CaseFilter } from '../../lib/case-file-types';

const filters: readonly { id: 'all' | CaseFilter; label: string }[] = [
  { id: 'all', label: 'All' }, { id: 'offensive', label: 'Offensive' }, { id: 'defensive', label: 'Defensive' },
  { id: 'network', label: 'Network' }, { id: 'web', label: 'Web' }, { id: 'crypto', label: 'Crypto' },
];

export function CaseArchive({ onOpen, titleRef }: { onOpen: (caseFile: CaseFile, origin: HTMLButtonElement) => void; titleRef: React.RefObject<HTMLHeadingElement | null> }) {
  const [filter, setFilter] = useState<'all' | CaseFilter>('all');
  const firstButton = useRef<HTMLButtonElement>(null);
  const visibleCases = useMemo(() => filter === 'all' ? caseFiles : caseFiles.filter((caseFile) => caseFile.filters.includes(filter)), [filter]);

  return <div className="case-archive">
    <header className="case-archive-header">
      <span className="eyebrow">CASE_FILES.NODE // EVIDENCE ARCHIVE</span>
      <div className="case-classification"><span>CLASSIFICATION // COURSEWORK</span><span>ENVIRONMENT // CONTROLLED TRAINING</span></div>
      <h1 id="application-title" ref={titleRef}>Case Archive</h1>
      <p><strong>06 FEATURED RECORDS</strong> sourced from original Cyber SPOT reports and coursework evidence.</p>
    </header>
    <div className="case-filters" role="group" aria-label="Filter case archive">
      {filters.map((item) => <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => { setFilter(item.id); window.requestAnimationFrame(() => firstButton.current?.focus()); }}>{item.label}</button>)}
    </div>
    <p className="sr-only" aria-live="polite">Showing {visibleCases.length} case records.</p>
    <div className="case-dossier-grid">
      {visibleCases.map((caseFile, index) => <article className="case-dossier" key={caseFile.id}>
        <span className="case-dossier-number">{caseFile.number}</span><span className="case-dossier-lab">LAB // {caseFile.number}</span>
        <div><span>{caseFile.category}</span><span>CONTROLLED TRAINING</span></div>
        <h2>{caseFile.title}</h2>
        <p>{caseFile.archiveSummary}</p>
        <dl><dt>Tools / systems</dt><dd>{caseFile.tools.join(' / ')}</dd></dl>
        <footer><span>EVIDENCE // AVAILABLE</span><span>REPORT // VERIFIED SOURCE</span></footer>
        <button ref={index === 0 ? firstButton : undefined} className="case-open" type="button" onClick={(event) => onOpen(caseFile, event.currentTarget)}>Open case <span aria-hidden="true">↗</span></button>
      </article>)}
    </div>
  </div>;
}
