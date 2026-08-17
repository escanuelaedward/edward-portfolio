import { academicRecognitions, academicTerms } from '../../data/academics';
import type { AcademicRecognition, AcademicTerm } from '../../lib/academic-types';
import { RecognitionTrophy } from './RecognitionTrophy';

interface AcademicTimelineProps {
  onRecognition: (recognition: AcademicRecognition) => void;
  onTermSelect: (term: AcademicTerm, origin: HTMLButtonElement) => void;
}

export function AcademicTimeline({ onRecognition, onTermSelect }: AcademicTimelineProps) {
  const recognition = academicRecognitions[0];
  return <section className="academic-timeline" aria-labelledby="academic-timeline-title"><header><span>DEGREE PATH // CHRONOLOGY</span><h2 id="academic-timeline-title">Academic progression</h2></header><ol>{academicTerms.map((term,index)=><li className={term.state==='in-progress'?'is-current':''} key={term.id}><button className="academic-term-link" type="button" data-academic-term-id={term.id} onClick={(event)=>onTermSelect(term,event.currentTarget)} aria-label={`View ${term.label}, ${term.courses.length} courses, in Academic Record`}><span>{term.label}</span><i aria-hidden="true"/><em>{String(term.courses.length).padStart(2,'0')} COURSES // {term.state==='in-progress'?'IN PROGRESS':'VIEW TERM'} <b aria-hidden="true">→</b></em></button>{term.id==='fall-2025'&&<button className="recognition-artifact" type="button" onClick={()=>onRecognition(recognition)} aria-label="Open Dean's List academic recognition for Fall 2025"><RecognitionTrophy/><strong>Dean's List</strong><em>RECOGNITION // VERIFIED</em></button>}{index<academicTerms.length-1&&<span className="timeline-connector" aria-hidden="true"/>}</li>)}<li className="is-expected"><div><span>May 2027</span><i aria-hidden="true"/></div><p>EXPECTED GRADUATION // NOT YET COMPLETED</p></li></ol></section>;
}
