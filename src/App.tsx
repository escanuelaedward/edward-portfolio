import { useCallback, useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { BootSequence } from './features/boot/BootSequence';
import { HomeFoundation } from './features/home/HomeFoundation';
import { useReducedMotion } from './hooks/useReducedMotion';

const sessionKey = 'edward-portfolio:initialized';

export function App() {
  const reducedMotion = useReducedMotion();
  const [initialized, setInitialized] = useState(() => sessionStorage.getItem(sessionKey) === 'true');
  const finishBoot = useCallback(() => {
    sessionStorage.setItem(sessionKey, 'true');
    setInitialized(true);
  }, []);

  return <>
    {!initialized && <BootSequence onComplete={finishBoot} reducedMotion={reducedMotion} />}
    <div className={initialized ? 'site-shell is-initialized' : 'site-shell'} aria-hidden={!initialized}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader initialized={initialized} />
      <HomeFoundation reducedMotion={reducedMotion} />
      <footer><span>EDWARDES­CANUELA.COM</span><span>INTERFACE // INITIALIZED</span></footer>
    </div>
  </>;
}
