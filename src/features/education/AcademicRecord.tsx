import { academicTerms } from '../../data/academics';
import type { CourseRecord } from '../../lib/academic-types';

export function AcademicRecord({ onSelect }: { onSelect: (course: CourseRecord, origin: HTMLButtonElement) => void }) {
  return <section className="academic-record" aria-labelledby="academic-record-title"><header><span>VIEW // ACADEMIC RECORD</span><h2 id="academic-record-title">Transcript-derived history</h2><p>All 40 line items are represented, including repeated attempts and withdrawals.</p></header>
    <div className="term-records">{academicTerms.slice().reverse().map((term) => <section className="term-record" key={term.id} aria-labelledby={`${term.id}-title`}><div className="term-record-head"><div><span>{term.state === 'in-progress' ? 'CURRENT COURSEWORK' : 'RECORDED TERM'}</span><h3 id={`${term.id}-title`}>{term.label}</h3></div><div><span>TERM GPA</span><strong>{term.termGpa ?? 'NOT YET RECORDED'}</strong></div></div><div className="course-table-wrap"><table><thead><tr><th>Course</th><th>Title</th><th>Credits</th><th>Status</th><th>Grade</th><th><span className="sr-only">Inspect</span></th></tr></thead><tbody>{term.courses.map((item) => <tr key={item.id}><td>{item.code}</td><td>{item.title}</td><td>{item.credits.toFixed(3)}</td><td>{item.status.replace('-',' ')}</td><td>{item.grade ?? '—'}</td><td><button type="button" data-course-id={item.id} onClick={(event) => onSelect(item,event.currentTarget)} aria-label={`Inspect ${item.code} ${item.title}`}>Inspect</button></td></tr>)}</tbody></table></div></section>)}</div>
  </section>;
}
