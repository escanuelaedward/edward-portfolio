import { SystemPanel } from '../../components/SystemPanel';
import { portfolio } from '../../data/portfolio';

export function HomeFoundation() {
  const { profile, nodes } = portfolio;
  return (
    <main id="main-content">
      <section className="hero" id="home" aria-labelledby="page-title">
        <SystemPanel label="WHOAMI preview" className="whoami">
          <span className="diagnostic">SYS_PANEL // IDENTITY</span>
          <p className="prompt" aria-hidden="true">&gt; whoami</p>
          <h1 id="page-title">{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <dl>
            <div><dt>Institution</dt><dd>{profile.institution}</dd></div>
            <div><dt>Degree</dt><dd>{profile.degree}</dd></div>
            <div><dt>Expected</dt><dd>{profile.expectedGraduation}</dd></div>
          </dl>
          <p className="status"><span aria-hidden="true" /> Status: online</p>
        </SystemPanel>

        <section className="network-placeholder" aria-labelledby="network-title">
          <div className="network-ring" aria-hidden="true"><div className="network-core" /></div>
          <div className="network-copy">
            <span className="eyebrow">NETWORK INTERFACE // PHASE 01</span>
            <h2 id="network-title">System foundation online.</h2>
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
