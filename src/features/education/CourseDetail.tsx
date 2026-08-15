import { findTerm } from '../../data/academics';
import type { CourseRecord } from '../../lib/academic-types';

export function CourseDetail({ course, titleRef, onClose, onProject }: { course: CourseRecord; titleRef: React.RefObject<HTMLHeadingElement | null>; onClose: () => void; onProject: (slug: string) => void }) {
  const term = findTerm(course.termId);
  return <aside className="course-detail" aria-labelledby="course-detail-title">
    <div className="course-detail-top"><span>COURSE NODE // ACTIVE</span><button type="button" onClick={onClose}>Close record ×</button></div>
    <p>{course.area ?? 'Academic Record'}</p><h2 id="course-detail-title" tabIndex={-1} ref={titleRef}>{course.code}</h2><h3>{course.title}</h3>
    <dl><div><dt>TERM</dt><dd>{term?.label}</dd></div><div><dt>CREDITS</dt><dd>{course.credits.toFixed(3)}</dd></div><div><dt>STATUS</dt><dd>{course.status.replace('-',' ')}</dd></div>{course.grade && <div><dt>TRANSCRIPT GRADE</dt><dd>{course.grade}</dd></div>}</dl>
    <p className="course-detail-note">This record reproduces transcript facts only; no unsourced course description is added.</p>
    {course.relation && <div className="course-relation"><span>RELATED PROJECT // VERIFIED</span><strong>{course.relation.label}</strong><button type="button" onClick={() => onProject(course.relation!.target)}>Open project record →</button></div>}
  </aside>;
}
