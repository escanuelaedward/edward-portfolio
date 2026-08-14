import { useEffect, useState } from 'react';
import { portfolio } from '../data/portfolio';
import { usePortfolioSystem } from '../features/system/PortfolioSystem';

export function SiteHeader({ initialized }: { initialized: boolean }) {
  const { requestNodeAccess } = usePortfolioSystem();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let previousY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      setHidden(currentY > previousY && currentY > 100 && !menuOpen);
      previousY = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  return (
    <header className={`site-header ${initialized ? 'is-ready' : ''} ${hidden ? 'is-hidden' : ''}`}>
      <a className="brand" href="#home" aria-label="Edward Escanuela, return home" onClick={() => setMenuOpen(false)}>Edward Escanuela</a>
      <button className="nav-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
        <span aria-hidden="true">{menuOpen ? 'Close' : 'Menu'}</span><span className="sr-only">Toggle navigation</span>
      </button>
      <nav id="primary-navigation" aria-label="Primary navigation" data-open={menuOpen}>
        <ul>
          {portfolio.nodes.map((node) => <li key={node.id}><a href={`#app/${node.id}`} onClick={(event) => { event.preventDefault(); setMenuOpen(false); requestNodeAccess(node.id, 'navbar'); }}>{node.navigationLabel}</a></li>)}
        </ul>
      </nav>
    </header>
  );
}
