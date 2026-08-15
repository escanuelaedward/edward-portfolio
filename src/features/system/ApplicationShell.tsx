import { lazy, Suspense, useEffect } from 'react';
import { usePortfolioSystem } from './PortfolioSystem';

const CaseFilesApplication = lazy(() => import('../case-files/CaseFilesApplication'));
const ProjectsApplication = lazy(() => import('../projects/ProjectsApplication'));
const ExperienceApplication = lazy(() => import('../experience/ExperienceApplication'));
const EducationApplication = lazy(() => import('../education/EducationApplication'));
const CapabilitiesApplication = lazy(() => import('../capabilities/CapabilitiesApplication'));
const IdentityApplication = lazy(() => import('../identity/IdentityApplication'));

export function ApplicationShell() {
  const { stage, activeNode, applicationFocusRef, requestDisconnect } = usePortfolioSystem();
  const visible = activeNode && ['entering', 'application', 'disconnecting'].includes(stage);

  useEffect(() => {
    if (stage !== 'application') return;
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape' && !document.querySelector('[role="dialog"][aria-modal="true"]')) requestDisconnect(); };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [requestDisconnect, stage]);

  if (!visible || !activeNode) return null;
  return <section className={`application-shell is-${stage}`} aria-labelledby="application-title" aria-hidden={stage !== 'application'}>
    <header className="application-session-header">
      <span>{activeNode.systemLabel}</span>
      <span>SESSION // {stage === 'disconnecting' ? 'CLOSING' : 'ACTIVE'}</span>
      <button type="button" onClick={requestDisconnect} disabled={stage !== 'application'}>← DISCONNECT</button>
    </header>
    <main className="application-placeholder" id="application-content" tabIndex={-1} ref={applicationFocusRef}>
      {activeNode.id === 'case-files' ? <Suspense fallback={<div className="case-module-loading" role="status">CASE_FILES.NODE // MOUNTING ARCHIVE...</div>}><CaseFilesApplication /></Suspense> : activeNode.id === 'projects' ? <Suspense fallback={<div className="case-module-loading" role="status">PROJECTS.NODE // ESTABLISHING UPLINK...</div>}><ProjectsApplication /></Suspense> : activeNode.id === 'experience' ? <Suspense fallback={<div className="case-module-loading" role="status">EXPERIENCE.NODE // LOADING EMPLOYMENT SIGNAL...</div>}><ExperienceApplication /></Suspense> : activeNode.id === 'education' ? <Suspense fallback={<div className="case-module-loading" role="status">EDUCATION.NODE // RESOLVING DEGREE PATH...</div>}><EducationApplication /></Suspense> : activeNode.id === 'capabilities' ? <Suspense fallback={<div className="case-module-loading" role="status">CAPABILITIES.NODE // VERIFYING SOURCES...</div>}><CapabilitiesApplication /></Suspense> : activeNode.id === 'identity' ? <Suspense fallback={<div className="case-module-loading" role="status">IDENTITY.NODE // RESOLVING PUBLIC SIGNAL...</div>}><IdentityApplication /></Suspense> : <>
        <span className="eyebrow">{activeNode.systemLabel} // APPLICATION LAYER</span>
        <div className="application-state"><span>SESSION // ACTIVE</span><span>ACCESS // GRANTED</span></div>
        <h1 id="application-title">{activeNode.heading}</h1>
        <p>Application module unavailable.</p>
        <span className="application-phase">RETURN TO NETWORK // DISCONNECT</span>
      </>}
    </main>
  </section>;
}
