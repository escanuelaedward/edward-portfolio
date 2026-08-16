import { useCallback, useEffect, useRef, useState } from 'react';
import { caseFiles } from '../../data/case-files';
import type { CaseFile } from '../../lib/case-file-types';
import { ConceptDiagram } from './ConceptDiagram';
import { EvidenceExhibit } from './EvidenceExhibit';

export function CaseReport({ caseFile, onArchive, onSelect, titleRef, reducedMotion }: { caseFile: CaseFile; onArchive: () => void; onSelect: (caseFile: CaseFile) => void; titleRef: React.RefObject<HTMLHeadingElement | null>; reducedMotion: boolean }) {
  const [activeSection, setActiveSection] = useState(caseFile.sections[0].id);
  const reportRoot = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const navigationTarget = useRef<string | null>(null);
  const caseIndex = caseFiles.findIndex((item) => item.id === caseFile.id);
  const previous = caseFiles[(caseIndex - 1 + caseFiles.length) % caseFiles.length];
  const next = caseFiles[(caseIndex + 1) % caseFiles.length];

  useEffect(() => {
    const root = document.querySelector('.application-shell');
    if (!root) return;
    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const rootRect = root.getBoundingClientRect();
      const readingLine = rootRect.top + Math.min(180, root.clientHeight * .22);
      let current = caseFile.sections[0].id;
      caseFile.sections.forEach((section) => {
        const element = sectionRefs.current[section.id];
        if (element && element.getBoundingClientRect().top <= readingLine) current = section.id;
      });
      setActiveSection(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(updateActiveSection); };
    root.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    updateActiveSection();
    return () => { root.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); cancelAnimationFrame(frame); };
  }, [caseFile]);

  const alignSection = useCallback((sectionId: string, behavior: ScrollBehavior) => {
    const root = document.querySelector<HTMLElement>('.application-shell');
    const section = sectionRefs.current[sectionId];
    if (!root || !section) return;
    const offset = (root.querySelector<HTMLElement>('.application-session-header')?.offsetHeight ?? 56) + 16;
    const top = root.scrollTop + section.getBoundingClientRect().top - root.getBoundingClientRect().top - offset;
    root.scrollTo({ top, behavior });
  }, []);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.application-shell');
    const report = reportRoot.current;
    if (!root || !report || typeof ResizeObserver === 'undefined') return;
    let frame = 0;
    const observer = new ResizeObserver(() => {
      if (!navigationTarget.current || frame) return;
      frame = requestAnimationFrame(() => { frame = 0; if (navigationTarget.current) alignSection(navigationTarget.current, 'auto'); });
    });
    const release = () => { navigationTarget.current = null; };
    const releaseKeys = (event: KeyboardEvent) => { if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) release(); };
    observer.observe(report);
    root.addEventListener('wheel', release, { passive: true });
    root.addEventListener('touchstart', release, { passive: true });
    root.addEventListener('pointerdown', release, { passive: true });
    root.addEventListener('keydown', releaseKeys);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); root.removeEventListener('wheel', release); root.removeEventListener('touchstart', release); root.removeEventListener('pointerdown', release); root.removeEventListener('keydown', releaseKeys); };
  }, [alignSection, caseFile]);

  const goToSection = (sectionId: string) => {
    navigationTarget.current = sectionId;
    setActiveSection(sectionId);
    alignSection(sectionId, reducedMotion ? 'auto' : 'smooth');
  };

  return <div className="case-report-layout" ref={reportRoot}>
    <aside className="case-rail" aria-label="Case and report navigation">
      <button className="case-archive-return" type="button" onClick={onArchive}>← Case archive</button>
      <label htmlFor="mobile-case-select">Active record</label>
      <select id="mobile-case-select" value={caseFile.slug} onChange={(event) => onSelect(caseFiles.find((item) => item.slug === event.target.value)!)}>
        {caseFiles.map((item) => <option value={item.slug} key={item.id}>{item.lab} — {item.title}</option>)}
      </select>
      <nav aria-label="Case records"><span>CASE INDEX</span>{caseFiles.map((item) => <button key={item.id} type="button" aria-current={item.id === caseFile.id ? 'page' : undefined} onClick={() => onSelect(item)}><span>{item.number}</span>{item.lab}</button>)}</nav>
      <nav className="report-index" aria-label="Report sections"><span>REPORT INDEX</span>{caseFile.sections.map((section, index) => <button key={section.id} type="button" aria-current={section.id === activeSection ? 'location' : undefined} onClick={() => goToSection(section.id)}><span>{String(index + 1).padStart(2, '0')}</span>{section.heading}</button>)}</nav>
    </aside>
    <article className="case-report">
      <header className="case-report-header">
        <span>CYBER SPOT REPORT</span><span>{caseFile.lab} // VERIFIED SOURCE</span>
        <p>COURSEWORK // CONTROLLED TRAINING ENVIRONMENT</p>
        <h1 id="application-title" ref={titleRef}>{caseFile.title}</h1>
        <dl>{caseFile.metadata.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
      </header>
      {caseFile.sections.map((section) => <section className="case-report-section" id={`${caseFile.slug}-${section.id}`} data-section={section.id} ref={(element) => { sectionRefs.current[section.id] = element; }} key={section.id} aria-labelledby={`${caseFile.slug}-${section.id}-heading`}>
        <span className="case-section-code">{caseFile.lab} // {section.id.toUpperCase()}</span>
        <h2 id={`${caseFile.slug}-${section.id}-heading`}>{section.heading}</h2>
        {section.paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
        {section.animationType && <ConceptDiagram type={section.animationType} />}
        {section.sourceNote && <p className="source-limitation"><strong>SOURCE NOTE</strong>{section.sourceNote}</p>}
        {section.evidence && <div className="evidence-grid">{section.evidence.map((evidence, index) => <EvidenceExhibit evidence={evidence} eager={section.id !== 'evidence' && index === 0} key={evidence.id} />)}</div>}
      </section>)}
      <div className="case-report-scroll-tail" aria-hidden="true" />
      <footer className="case-report-pagination">
        <button type="button" onClick={() => onSelect(previous)}><span>Previous record</span><strong>← {previous.lab}</strong></button>
        <button type="button" onClick={onArchive}><span>Return</span><strong>Case archive</strong></button>
        <button type="button" onClick={() => onSelect(next)}><span>Next record</span><strong>{next.lab} →</strong></button>
      </footer>
    </article>
  </div>;
}
