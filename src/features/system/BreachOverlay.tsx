import { usePortfolioSystem } from './PortfolioSystem';

const sequence = ['> probing endpoint...', '> negotiating session...', '> enumerating records...'] as const;

export function BreachOverlay() {
  const { stage, activeNode, breachStep } = usePortfolioSystem();
  if (!activeNode || !['targeting', 'breaching', 'entering'].includes(stage)) return null;
  return <div className={`breach-overlay is-${stage}`} aria-hidden="true">
    <div className="breach-target"><span>◎ TARGET ACQUIRED</span><strong>{activeNode.systemLabel}</strong></div>
    <div className="breach-status">
      <span>PORTFOLIO INTERFACE // LOCAL SIMULATION</span>
      {sequence.map((line, index) => <p key={line} data-visible={breachStep > index}>{line}</p>)}
      <strong data-visible={breachStep >= 4}>ACCESS GRANTED</strong>
    </div>
    <div className="breach-terminal-status"><span>&gt; target {activeNode.systemLabel}</span><span>&gt; establishing session...</span>{breachStep >= 4 && <span>&gt; access granted</span>}</div>
  </div>;
}
