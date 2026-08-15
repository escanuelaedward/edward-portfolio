import { academicAreas, featuredCourses } from '../../data/academics';
import type { CourseRecord } from '../../lib/academic-types';

export function CourseNetwork({ activeId, onSelect }: { activeId: string | null; onSelect: (course: CourseRecord, origin: HTMLButtonElement) => void }) {
  return <section className="course-network" aria-labelledby="course-network-title">
    <header><span>ACADEMIC NETWORK // PORTFOLIO ORGANIZATION</span><h2 id="course-network-title">Course relationships</h2><p>Areas organize transcript records for this portfolio; they are not official university concentrations.</p></header>
    <div className="course-network-map">
      <div className="degree-core" aria-hidden="true"><span>DEGREE PATH</span><strong>B.S.</strong><b>CYBERSECURITY</b></div>
      {academicAreas.map((area, areaIndex) => {
        const courses = featuredCourses.filter((item) => item.area === area);
        return <section className={`course-area area-${areaIndex + 1}`} aria-labelledby={`area-${areaIndex}`} key={area}>
          <h3 id={`area-${areaIndex}`}>{area}</h3><p>{String(courses.length).padStart(2,'0')} COURSE NODES</p>
          <div>{courses.map((item) => <button type="button" key={item.id} data-course-id={item.id} aria-pressed={activeId === item.id} onClick={(event) => onSelect(item,event.currentTarget)}><i aria-hidden="true" /><span><b>{item.code}</b>{item.title}</span><em>{item.status === 'in-progress' ? 'IN PROGRESS' : item.relation ? 'LINKED EVIDENCE' : 'TRANSCRIPT RECORD'}</em></button>)}</div>
        </section>;
      })}
    </div>
  </section>;
}
