import { useCallback, useEffect, useRef, useState } from 'react';
import { findCaseFile } from '../../data/case-files';
import type { CaseFile } from '../../lib/case-file-types';
import { usePortfolioSystem } from '../system/PortfolioSystem';
import { CaseArchive } from './CaseArchive';
import { CaseReport } from './CaseReport';

function caseSlugFromHash() {
  return window.location.hash.match(/^#app\/case-files\/([^/]+)$/)?.[1] ?? null;
}

export default function CaseFilesApplication() {
  const { reducedMotion } = usePortfolioSystem();
  const [activeCase, setActiveCase] = useState<CaseFile | null>(() => findCaseFile(caseSlugFromHash()));
  const [retrieving, setRetrieving] = useState<CaseFile | null>(null);
  const timer = useRef<number | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const archiveOrigin = useRef<HTMLButtonElement | null>(null);

  const focusTitle = useCallback(() => window.requestAnimationFrame(() => window.requestAnimationFrame(() => titleRef.current?.focus({ preventScroll: true }))), []);

  useEffect(() => {
    titleRef.current?.setAttribute('tabindex', '-1');
    focusTitle();
  }, [activeCase, focusTitle]);

  useEffect(() => {
    const historyChange = () => {
      if (timer.current) window.clearTimeout(timer.current);
      setRetrieving(null);
      const report = findCaseFile(caseSlugFromHash());
      setActiveCase(report);
      if (!report) window.requestAnimationFrame(() => archiveOrigin.current?.focus());
    };
    window.addEventListener('popstate', historyChange);
    return () => { window.removeEventListener('popstate', historyChange); if (timer.current) window.clearTimeout(timer.current); };
  }, []);

  const openCase = (caseFile: CaseFile, origin: HTMLButtonElement) => {
    archiveOrigin.current = origin;
    const depth = (Number(window.history.state?.portfolioDepth) || 0) + 1;
    window.history.pushState({ portfolioNode: 'case-files', caseDetail: true, caseArchiveEntry: true, portfolioDepth: depth, portfolioNetworkOrigin: Boolean(window.history.state?.portfolioNetworkOrigin) }, '', `#app/case-files/${caseFile.slug}`);
    if (reducedMotion) { setActiveCase(caseFile); return; }
    setRetrieving(caseFile);
    timer.current = window.setTimeout(() => { setRetrieving(null); setActiveCase(caseFile); }, 540);
  };

  const selectCase = (caseFile: CaseFile) => {
    window.history.replaceState({ ...window.history.state, portfolioNode: 'case-files', caseDetail: true }, '', `#app/case-files/${caseFile.slug}`);
    setActiveCase(caseFile);
    document.querySelector('.application-shell')?.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const returnToArchive = () => {
    if (window.history.state?.caseArchiveEntry) window.history.back();
    else { window.history.replaceState({ portfolioNode: 'case-files' }, '', '#app/case-files'); setActiveCase(null); window.requestAnimationFrame(() => archiveOrigin.current?.focus()); }
  };

  return <div className="case-files-application">
    {activeCase ? <CaseReport caseFile={activeCase} onArchive={returnToArchive} onSelect={selectCase} titleRef={titleRef} reducedMotion={reducedMotion} /> : <CaseArchive onOpen={openCase} titleRef={titleRef} />}
    {retrieving && <div className="case-retrieval" role="status" aria-live="polite"><span>CASE_FILES.NODE // LOCAL ARCHIVE</span><p>&gt; locating record...</p><p>&gt; validating evidence...</p><p>&gt; mounting report...</p><strong>{retrieving.lab} // RECORD AVAILABLE</strong></div>}
  </div>;
}
