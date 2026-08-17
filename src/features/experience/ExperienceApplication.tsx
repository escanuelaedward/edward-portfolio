import { useCallback, useEffect, useRef } from 'react';
import { employmentRangeLabel, employmentRecords } from '../../data/employment';
import { usePortfolioSystem } from '../system/PortfolioSystem';
import { EmploymentSignal } from './EmploymentSignal';

export default function ExperienceApplication() {
  const { requestApplicationHandoff } = usePortfolioSystem();
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.requestAnimationFrame(() => titleRef.current?.focus({ preventScroll: true }));
  }, []);

  const handoff = useCallback((node: 'case-files' | 'projects', announcement: string) => {
    requestApplicationHandoff(node, undefined, announcement);
  }, [requestApplicationHandoff]);

  return <div className="experience-application">
    <header className="experience-header">
      <span className="eyebrow">EXPERIENCE.NODE // EMPLOYMENT RECORD</span>
      <h1 id="application-title" tabIndex={-1} ref={titleRef}>Employment History</h1>
      <p>Verified customer service, hospitality, sales, and operations experience.</p>
      <dl><div><dt>RECORDS</dt><dd>04</dd></div><div><dt>RANGE</dt><dd>{employmentRangeLabel}</dd></div><div><dt>ORDER</dt><dd>NEWEST → OLDEST</dd></div></dl>
    </header>

    <section className="experience-chronology" aria-labelledby="chronology-title">
      <header className="chronology-header">
        <span>CHRONOLOGY // VERIFIED EMPLOYMENT</span>
        <h2 id="chronology-title">Professional record</h2>
        <p>Four source-backed customer-facing roles, presented newest to oldest.</p>
      </header>
      <ol className="employment-records">
        {employmentRecords.map((record, index) => <li key={record.id}>
          <section className="employment-record" aria-labelledby={`${record.id}-title`}>
            <div className="employment-marker" aria-hidden="true"><i /><span>{String(index + 1).padStart(2, '0')}</span></div>
            <div className="employment-record-index"><time>{record.dateLabel}</time><span>{record.current ? 'SIGNAL // ACTIVE' : 'RECORD // VERIFIED'}</span></div>
            <div className="employment-record-heading"><p>{record.context}</p><h2 id={`${record.id}-title`}>{record.employer}</h2><h3>{record.role}</h3></div>
            <p className="employment-summary">{record.summary}</p>
            <div className="employment-record-grid"><section><span>RESPONSIBILITIES</span><ul>{record.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></section><EmploymentSignal type={record.interaction} /></div>
            <div className="employment-capabilities"><span>TRANSFERABLE CAPABILITIES</span><ul>{record.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul></div>
            <p className="employment-source">SOURCE // VERIFIED EMPLOYMENT RECORD</p>
          </section>
        </li>)}
      </ol>
    </section>

    <section className="experience-vector" aria-labelledby="next-vector-title"><span>◇ NEXT VECTOR // CAREER DIRECTION</span><h2 id="next-vector-title">Cybersecurity / Information Technology</h2><p>This marker represents Edward’s intended direction—not an employment record. Technical work is documented separately.</p><div><button type="button" onClick={() => handoff('case-files', 'Opening technical evidence archive')}>View technical evidence →</button><button type="button" onClick={() => handoff('projects', 'Opening built projects')}>View built projects →</button></div></section>
  </div>;
}
