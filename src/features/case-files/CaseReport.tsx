import { useEffect, useRef, useState } from 'react';
import { caseFiles } from '../../data/case-files';
import type { CaseFile } from '../../lib/case-file-types';
import { ConceptDiagram } from './ConceptDiagram';
import { EvidenceExhibit } from './EvidenceExhibit';

export function CaseReport({ caseFile, onArchive, onSelect, titleRef, reducedMotion }: { caseFile: CaseFile; onArchive: () => void; onSelect: (caseFile: CaseFile) => void; titleRef: React.RefObject<HTMLHeadingElement | null>; reducedMotion: boolean }) {
  const [activeSection, setActiveSection] = useState(caseFile.sections[0].id);
  const reportRoot = useRef<HTMLDivElement>(null);
  const caseIndex = caseFiles.findIndex((item) => item.id === caseFile.id);
  const previous = caseFiles[(caseIndex - 1 + caseFiles.length) % caseFiles.length];
  const next = caseFiles[(caseIndex + 1) % caseFiles.length];

  useEffect(() => {
    const root = document.querySelector('.application-shell');
    const sections = reportRoot.current?.querySelectorAll<HTMLElement>('.case-report-section');
    if (!root || !sections?.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection((visible.target as HTMLElement).dataset.section ?? caseFile.sections[0].id);
    }, { root, rootMargin: '-18% 0px -62% 0px', threshold: [0, .2, .6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [caseFile]);

  const goToSection = (sectionId: string) => document.getElementById(`${caseFile.slug}-${sectionId}`)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });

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
      {caseFile.sections.map((section) => <section className="case-report-section" id={`${caseFile.slug}-${section.id}`} data-section={section.id} key={section.id} aria-labelledby={`${caseFile.slug}-${section.id}-heading`}>
        <span className="case-section-code">{caseFile.lab} // {section.id.toUpperCase()}</span>
        <h2 id={`${caseFile.slug}-${section.id}-heading`}>{section.heading}</h2>
        {section.paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
        {section.animationType && <ConceptDiagram type={section.animationType} />}
        {section.sourceNote && <p className="source-limitation"><strong>SOURCE NOTE</strong>{section.sourceNote}</p>}
        {section.evidence && <div className="evidence-grid">{section.evidence.map((evidence, index) => <EvidenceExhibit evidence={evidence} eager={section.id !== 'evidence' && index === 0} key={evidence.id} />)}</div>}
      </section>)}
      <footer className="case-report-pagination">
        <button type="button" onClick={() => onSelect(previous)}><span>Previous record</span><strong>← {previous.lab}</strong></button>
        <button type="button" onClick={onArchive}><span>Return</span><strong>Case archive</strong></button>
        <button type="button" onClick={() => onSelect(next)}><span>Next record</span><strong>{next.lab} →</strong></button>
      </footer>
    </article>
  </div>;
}
