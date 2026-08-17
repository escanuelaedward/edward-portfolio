import { Suspense, useEffect } from 'react';
import { usePortfolioSystem } from './PortfolioSystem';
import { applicationModules } from './application-modules';

const loadingLabels = {
  'case-files': 'CASE_FILES.NODE // MOUNTING ARCHIVE...',
  projects: 'PROJECTS.NODE // ESTABLISHING UPLINK...',
  experience: 'EXPERIENCE.NODE // LOADING EMPLOYMENT SIGNAL...',
  education: 'EDUCATION.NODE // RESOLVING DEGREE PATH...',
  capabilities: 'CAPABILITIES.NODE // VERIFYING SOURCES...',
  identity: 'IDENTITY.NODE // RESOLVING PUBLIC SIGNAL...',
} as const;

export function ApplicationShell() {
  const { stage, activeNode, applicationFocusRef, requestDisconnect } = usePortfolioSystem();
  const visible = activeNode && ['targeting', 'breaching', 'entering', 'application', 'disconnecting'].includes(stage);

  useEffect(() => {
    if (stage !== 'application') return;
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape' && !document.querySelector('[role="dialog"][aria-modal="true"]')) requestDisconnect(); };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [requestDisconnect, stage]);

  if (!visible || !activeNode) return null;
  const Application = applicationModules[activeNode.id];
  return <section className={`application-shell is-${stage}`} aria-labelledby="application-title" aria-hidden={stage !== 'application'} inert={stage !== 'application'}>
    <header className="application-session-header">
      <span>{activeNode.systemLabel}</span>
      <span>SESSION // {stage === 'disconnecting' ? 'CLOSING' : 'ACTIVE'}</span>
      <button type="button" onClick={requestDisconnect} disabled={stage !== 'application'}>← DISCONNECT</button>
    </header>
    <main className="application-placeholder" id="application-content" tabIndex={-1} ref={applicationFocusRef}>
      <Suspense fallback={<div className="case-module-loading" role="status">{loadingLabels[activeNode.id]}</div>}><Application /></Suspense>
    </main>
  </section>;
}
