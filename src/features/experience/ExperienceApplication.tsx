import { useCallback, useEffect, useRef, useState } from 'react';
import { employmentRecords, employmentYears } from '../../data/employment';
import { usePortfolioSystem } from '../system/PortfolioSystem';
import { EmploymentSignal } from './EmploymentSignal';

type AxisPhase = 'horizontal' | 'scanning' | 'folding' | 'vertical';
const axisSessionKey = 'edward-portfolio:experience-axis';

export default function ExperienceApplication() {
  const { reducedMotion, requestApplicationHandoff } = usePortfolioSystem();
  const initialized = reducedMotion || sessionStorage.getItem(axisSessionKey) === 'true';
  const [phase, setPhase] = useState<AxisPhase>(initialized ? 'vertical' : 'horizontal');
  const [activeId, setActiveId] = useState(employmentRecords[0].id);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const recordRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => { window.requestAnimationFrame(() => titleRef.current?.focus({ preventScroll: true })); }, []);
  useEffect(() => {
    if (initialized) return;
    const timers = [window.setTimeout(() => setPhase('scanning'), 260), window.setTimeout(() => setPhase('folding'), 690), window.setTimeout(() => { setPhase('vertical'); sessionStorage.setItem(axisSessionKey, 'true'); }, 1020)];
    return () => timers.forEach(window.clearTimeout);
  }, [initialized]);
  useEffect(() => {
    if (phase !== 'vertical') return;
    const root = document.querySelector('.application-shell');
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveId((visible.target as HTMLElement).dataset.employmentId ?? employmentRecords[0].id);
    }, { root, rootMargin: '-22% 0px -48% 0px', threshold: [0, .2, .45, .7] });
    Object.values(recordRefs.current).forEach((record) => { if (record) observer.observe(record); });
    return () => observer.disconnect();
  }, [phase]);

  const navigate = useCallback((id: string) => {
    if (phase !== 'vertical') { setPhase('vertical'); sessionStorage.setItem(axisSessionKey, 'true'); }
    setActiveId(id);
    window.requestAnimationFrame(() => recordRefs.current[id]?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' }));
  }, [phase, reducedMotion]);
  const handoff = useCallback((node: 'case-files' | 'projects', announcement: string) => {
    sessionStorage.setItem(axisSessionKey, 'true');
    requestApplicationHandoff(node, undefined, announcement);
  }, [requestApplicationHandoff]);

  return <div className={`experience-application axis-${phase}`}>
    <header className="experience-header">
      <span className="eyebrow">EXPERIENCE.NODE // EMPLOYMENT RECORD</span>
      <h1 id="application-title" tabIndex={-1} ref={titleRef}>Employment Timeline</h1>
      <p>Verified customer service, hospitality, sales, and operations experience.</p>
      <dl><div><dt>RECORDS</dt><dd>04</dd></div><div><dt>RANGE</dt><dd>2021 → PRESENT</dd></div><div><dt>AXIS</dt><dd>{phase === 'vertical' ? 'VERTICAL / ACTIVE' : 'INITIALIZING'}</dd></div></dl>
    </header>

    <section className="experience-intro" aria-labelledby="chronology-title">
      <div className="experience-intro-status" role="status" aria-live="polite"><span id="chronology-title">CHRONOLOGY // {phase === 'horizontal' ? 'LOADING RECORDS' : phase === 'scanning' ? 'SCANNING EMPLOYMENT SIGNAL' : phase === 'folding' ? 'REORIENTING AXIS' : 'AXIS READY'}</span></div>
      <div className="horizontal-years" aria-hidden="true">{employmentYears.slice().reverse().map((year) => <span key={year}>{year}</span>)}</div>
      <div className="horizontal-axis">
        {employmentRecords.slice().reverse().map((record) => <button type="button" key={record.id} disabled={phase === 'vertical'} style={{ '--axis-position': (record.startYear - 2021) / 5 } as React.CSSProperties} onClick={() => navigate(record.id)} aria-label={`View ${record.employer}, ${record.dateLabel}`}><i /><span>{record.employer}</span></button>)}
      </div>
      <p>Boundary years overlap where the verified year-only ranges overlap.</p>
    </section>

    <div className="employment-layout">
      <aside className="employment-rail" aria-label="Employment timeline navigation">
        <div className="employment-rail-head"><span>CURRENT / 2026</span><strong>{employmentRecords.find((record) => record.id === activeId)?.employer}</strong></div>
        <div className="employment-track" aria-hidden="true">{employmentYears.map((year) => <span key={year}>{year}</span>)}</div>
        <nav>{employmentRecords.map((record) => <button type="button" key={record.id} aria-current={activeId === record.id ? 'true' : undefined} onClick={() => navigate(record.id)}><i aria-hidden="true" /><span><b>{record.startYear}</b>{record.employer}</span>{activeId === record.id && <em>ACTIVE</em>}</button>)}</nav>
      </aside>
      <div className="employment-records">
        {employmentRecords.map((record, index) => <section className="employment-record" data-employment-id={record.id} ref={(element) => { recordRefs.current[record.id] = element; }} aria-labelledby={`${record.id}-title`} key={record.id}>
          <div className="employment-record-index"><span>EMPLOYMENT // {String(index + 1).padStart(2, '0')}</span><span>{record.current ? 'SIGNAL // ACTIVE' : 'RECORD // VERIFIED'}</span></div>
          <div className="employment-record-heading"><p>{record.context}</p><h2 id={`${record.id}-title`}>{record.employer}</h2><h3>{record.role}</h3><time>{record.dateLabel}</time></div>
          <p className="employment-summary">{record.summary}</p>
          <div className="employment-record-grid"><section><span>RESPONSIBILITIES</span><ul>{record.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></section><EmploymentSignal type={record.interaction} /></div>
          <div className="employment-capabilities"><span>TRANSFERABLE CAPABILITIES</span><ul>{record.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul></div>
        </section>)}
        <section className="experience-vector" aria-labelledby="next-vector-title"><span>◇ NEXT VECTOR // CAREER DIRECTION</span><h2 id="next-vector-title">Cybersecurity / Information Technology</h2><p>This marker represents Edward’s intended direction—not an employment record. Technical work is documented separately.</p><div><button type="button" onClick={() => handoff('case-files', 'Opening technical evidence archive')}>View technical evidence →</button><button type="button" onClick={() => handoff('projects', 'Opening built projects')}>View built projects →</button></div></section>
      </div>
    </div>
  </div>;
}
