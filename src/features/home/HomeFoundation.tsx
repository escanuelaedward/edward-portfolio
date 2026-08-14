import { portfolio } from '../../data/portfolio';
import { WhoamiTerminal } from './WhoamiTerminal';

export function HomeFoundation({ reducedMotion }: { reducedMotion: boolean }) {
  const { nodes } = portfolio;
  return (
    <main id="main-content">
      <section className="hero" id="home" aria-labelledby="page-title">
        <WhoamiTerminal reducedMotion={reducedMotion} />

        <section className="network-placeholder" aria-labelledby="network-title">
          <div className="network-ring" aria-hidden="true"><div className="network-core" /></div>
          <div className="network-copy">
            <span className="eyebrow">NETWORK INTERFACE // PHASE 03 PENDING</span>
            <h2 id="network-title">Network layer standing by.</h2>
            <p>The interactive network map initializes in Phase 3. Conventional navigation and semantic content remain available at every stage.</p>
          </div>
        </section>
      </section>

      <section className="records" aria-labelledby="records-title">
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
