import { lazy, Suspense, useCallback, useState } from 'react';
import { portfolio } from '../../data/portfolio';
import { WhoamiTerminal } from './WhoamiTerminal';

const NetworkGlobe = lazy(() => import('../network/NetworkGlobe').then((module) => ({ default: module.NetworkGlobe })));

export function HomeFoundation({ reducedMotion }: { reducedMotion: boolean }) {
  const { nodes } = portfolio;
  const [networkReady, setNetworkReady] = useState(false);
  const markNetworkReady = useCallback(() => setNetworkReady(true), []);
  return (
    <main id="main-content">
      <section className="hero" id="home" aria-labelledby="page-title">
        <WhoamiTerminal reducedMotion={reducedMotion} networkReady={networkReady} />
        <Suspense fallback={<section className="network-loading" aria-label="Network visualization loading"><span>NET // INITIALIZING</span><div aria-hidden="true" /></section>}>
          <NetworkGlobe reducedMotion={reducedMotion} onReady={markNetworkReady} />
        </Suspense>
      </section>

      <section className="records" aria-labelledby="records-title" aria-label="Accessible portfolio records">
        <header><span className="eyebrow">PORTFOLIO INDEX // 06 NODES</span><h2 id="records-title">System records</h2></header>
        <div className="record-grid">
          {nodes.map((node, index) => (
            <article id={node.id} className="record-card" key={node.id}>
              <span className="record-number">0{index + 1}</span>
              <span className="node-label">{node.systemLabel}</span>
              <h3>{node.heading}</h3><p>{node.purpose}</p>
              <span className="pending">Source data pending</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
