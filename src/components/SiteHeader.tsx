import { portfolio } from '../data/portfolio';

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Edward Escanuela, return home">Edward Escanuela</a>
      <nav aria-label="Primary navigation">
        <ul>
          {portfolio.nodes.map((node) => <li key={node.id}><a href={`#${node.id}`}>{node.navigationLabel}</a></li>)}
        </ul>
      </nav>
    </header>
  );
}
