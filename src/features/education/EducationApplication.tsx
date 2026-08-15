import { useCallback, useEffect, useRef, useState } from 'react';
import { academicProfile, academicRecognitions, allCourses, findCourse } from '../../data/academics';
import type { AcademicRecognition, CourseRecord } from '../../lib/academic-types';
import { usePortfolioSystem } from '../system/PortfolioSystem';
import { AcademicRecord } from './AcademicRecord';
import { AcademicTimeline } from './AcademicTimeline';
import { CourseDetail } from './CourseDetail';
import { CourseNetwork } from './CourseNetwork';
import { RecognitionDialog } from './RecognitionDialog';

type EducationPhase='identity'|'linking'|'ready';
type EducationView='network'|'record';
const educationSessionKey='edward-portfolio:education-initialized';
const recognitionSessionKey='edward-portfolio:deans-list-viewed';
const courseFromHash=()=>findCourse(window.location.hash.match(/^#app\/education\/course\/([^/]+)$/)?.[1]??null);

export default function EducationApplication(){
  const{reducedMotion,requestApplicationHandoff}=usePortfolioSystem();
  const initialized=reducedMotion||sessionStorage.getItem(educationSessionKey)==='true';
  const[phase,setPhase]=useState<EducationPhase>(initialized?'ready':'identity');
  const[view,setView]=useState<EducationView>('network');
  const[selected,setSelected]=useState<CourseRecord|null>(()=>courseFromHash());
  const[recognition,setRecognition]=useState<AcademicRecognition|null>(null);
  const[suppressCelebration,setSuppressCelebration]=useState(false);
  const titleRef=useRef<HTMLHeadingElement>(null);
  const detailTitleRef=useRef<HTMLHeadingElement>(null);
  const originCourseId=useRef<string|null>(null);
  const restoreCourseFocus=useRef(false);

  useEffect(()=>{window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>{document.querySelector<HTMLElement>('.application-shell')?.scrollTo({top:0,left:0,behavior:'auto'});titleRef.current?.focus({preventScroll:true});}));},[]);
  useEffect(()=>{if(initialized)return;const timers=[window.setTimeout(()=>setPhase('linking'),240),window.setTimeout(()=>{setPhase('ready');sessionStorage.setItem(educationSessionKey,'true');},760)];return()=>timers.forEach(window.clearTimeout);},[initialized]);
  useEffect(()=>{if(selected)window.requestAnimationFrame(()=>detailTitleRef.current?.focus({preventScroll:true}));else if(restoreCourseFocus.current){restoreCourseFocus.current=false;window.requestAnimationFrame(()=>document.querySelector<HTMLButtonElement>(`[data-course-id="${originCourseId.current}"]`)?.focus({preventScroll:true}));}},[selected]);
  useEffect(()=>{const historyChange=()=>{const next=courseFromHash();if(!next&&selected)restoreCourseFocus.current=true;setSelected(next);};window.addEventListener('popstate',historyChange);return()=>window.removeEventListener('popstate',historyChange);},[selected]);

  const selectCourse=(item:CourseRecord,origin:HTMLButtonElement)=>{originCourseId.current=origin.dataset.courseId??item.id;if(selected?.id===item.id)return;const depth=(Number(window.history.state?.portfolioDepth)||0)+1;window.history.pushState({portfolioNode:'education',educationCourse:true,educationBaseEntry:true,portfolioDepth:depth,portfolioNetworkOrigin:Boolean(window.history.state?.portfolioNetworkOrigin)},'',`#app/education/course/${item.id}`);setSelected(item);};
  const closeCourse=()=>{restoreCourseFocus.current=true;if(window.history.state?.educationBaseEntry)window.history.back();else{window.history.replaceState({portfolioNode:'education',portfolioDepth:window.history.state?.portfolioDepth,portfolioNetworkOrigin:Boolean(window.history.state?.portfolioNetworkOrigin)},'','#app/education');setSelected(null);}};
  const openRecognition=(item:AcademicRecognition)=>{const viewed=sessionStorage.getItem(recognitionSessionKey)==='true';setSuppressCelebration(viewed);sessionStorage.setItem(recognitionSessionKey,'true');setRecognition(item);};
  const closeRecognition=useCallback(()=>setRecognition(null),[]);
  const openProject=(slug:string)=>{sessionStorage.setItem(educationSessionKey,'true');requestApplicationHandoff('projects',slug,'Opening related project record');};

  return <div className={`education-application education-${phase}`}>
    <header className="education-header"><div><span className="eyebrow">EDUCATION.NODE // ACADEMIC RECORD</span><h1 id="application-title" tabIndex={-1} ref={titleRef}>{academicProfile.institution}</h1><p>{academicProfile.degree} // {academicProfile.major}</p></div><dl><div><dt>STATUS</dt><dd>IN PROGRESS</dd></div><div><dt>EXPECTED</dt><dd>{academicProfile.expectedGraduation}</dd></div><div><dt>ACADEMIC NETWORK</dt><dd>{phase==='ready'?'INITIALIZED':'LINKING'}</dd></div></dl></header>
    <section className="academic-summary" aria-label="Academic summary"><div><span>DEGREE PATH</span><strong>B.S. CYBERSECURITY</strong><p>Degree not yet awarded.</p></div><div><span>INSTITUTION GPA</span><strong>{academicProfile.institutionGpa}</strong><p>Transcript label</p></div><div><span>OVERALL GPA</span><strong>{academicProfile.overallGpa}</strong><p>Transcript label</p></div><div><span>TRANSFER HOURS</span><strong>{academicProfile.transferHours}</strong><p>No transfer coursework recorded.</p></div></section>
    <div className="education-view-switch" role="group" aria-label="Choose academic view"><button type="button" aria-pressed={view==='network'} onClick={()=>setView('network')}>View // Network</button><button type="button" aria-pressed={view==='record'} onClick={()=>setView('record')}>View // Academic Record</button><span>{allCourses.length} COURSE LINE ITEMS // 13 TERMS</span></div>
    {view==='network'?<div className="education-network-layout"><CourseNetwork activeId={selected?.id??null} onSelect={selectCourse}/>{selected&&<CourseDetail course={selected} titleRef={detailTitleRef} onClose={closeCourse} onProject={openProject}/>}</div>:<div className="education-record-layout"><AcademicRecord onSelect={selectCourse}/>{selected&&<CourseDetail course={selected} titleRef={detailTitleRef} onClose={closeCourse} onProject={openProject}/>}</div>}
    <AcademicTimeline onRecognition={openRecognition}/>
    <footer className="education-source-note"><span>ACADEMIC SOURCE // UNOFFICIAL TRANSCRIPT</span><p>Portfolio organizational areas are not official university concentrations. Private transcript identifiers are not published.</p></footer>
    {recognition&&<RecognitionDialog recognition={academicRecognitions[0]} reducedMotion={reducedMotion||suppressCelebration} onClose={closeRecognition}/>} 
  </div>;
}
