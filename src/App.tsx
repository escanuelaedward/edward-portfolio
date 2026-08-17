import { useCallback, useEffect, useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { BootSequence } from './features/boot/BootSequence';
import { HomeFoundation } from './features/home/HomeFoundation';
import { useReducedMotion } from './hooks/useReducedMotion';
import { ApplicationShell } from './features/system/ApplicationShell';
import { BreachOverlay } from './features/system/BreachOverlay';
import { PortfolioSystemProvider, usePortfolioSystem } from './features/system/PortfolioSystem';
import { parseNodeHash } from './lib/system-routes';

const sessionKey = 'edward-portfolio:initialized';

export function App() {
  const reducedMotion = useReducedMotion();
  return <PortfolioSystemProvider reducedMotion={reducedMotion}><PortfolioExperience reducedMotion={reducedMotion} /></PortfolioSystemProvider>;
}

function PortfolioExperience({ reducedMotion }: { reducedMotion: boolean }) {
  const { stage, announcement } = usePortfolioSystem();
  const [initialized, setInitialized] = useState(() => sessionStorage.getItem(sessionKey) === 'true' || Boolean(parseNodeHash()));
  const finishBoot = useCallback(() => {
    sessionStorage.setItem(sessionKey, 'true');
    setInitialized(true);
  }, []);
  const networkLocked = stage !== 'network';

  useEffect(() => {
    document.body.dataset.systemStage = stage;
    return () => { delete document.body.dataset.systemStage; };
  }, [stage]);

  return <>
    {!initialized && <BootSequence onComplete={finishBoot} reducedMotion={reducedMotion} />}
    <div className={`site-shell system-${stage} ${initialized ? 'is-initialized' : ''}`} aria-hidden={!initialized || networkLocked} inert={networkLocked || undefined}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader initialized={initialized} />
      <HomeFoundation reducedMotion={reducedMotion} ambientGlitchEnabled={initialized && stage === 'network'} ambientGlitchHoldReason={stage === 'application' ? 'A' : 'X'} />
      <footer><span>EDWARDES­CANUELA.COM</span><span>INTERFACE // INITIALIZED</span></footer>
    </div>
    <BreachOverlay />
    <ApplicationShell />
    <p className="sr-only" aria-live="assertive" aria-atomic="true">{announcement}</p>
  </>;
}
