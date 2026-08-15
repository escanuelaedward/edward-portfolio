import { useEffect, useRef, useState } from 'react';
import { publicIdentity } from '../../data/public-identity';
import { portfolio } from '../../data/portfolio';
import { employmentRecords } from '../../data/employment';
import type { NodeId } from '../../lib/portfolio-types';
import { usePortfolioSystem } from '../system/PortfolioSystem';
import { ContactChannel } from './ContactChannel';
import { IdentityArtifact } from './IdentityArtifact';

type Phase='resolving'|'connecting'|'ready';
const sessionKey='edward-portfolio:identity-initialized';
const recruitmentHash=()=>/^#app\/identity\/(?:recruitment|contact)$/.test(window.location.hash);
const signal=(id:NodeId)=>portfolio.nodes.find((item)=>item.id===id)!;

export default function IdentityApplication(){
 const{reducedMotion,requestApplicationHandoff,stage}=usePortfolioSystem();const directRecruitment=recruitmentHash();const initialized=reducedMotion||directRecruitment||sessionStorage.getItem(sessionKey)==='true';
 const[phase,setPhase]=useState<Phase>(initialized?'ready':'resolving');const[recruitment,setRecruitment]=useState(directRecruitment);const titleRef=useRef<HTMLHeadingElement>(null);const recruitmentRef=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{if(!recruitment)window.requestAnimationFrame(()=>titleRef.current?.focus({preventScroll:true}));},[]);
 useEffect(()=>{if(!recruitment||stage!=='application')return;const timer=window.setTimeout(()=>{recruitmentRef.current?.focus({preventScroll:true});recruitmentRef.current?.scrollIntoView({block:'start',behavior:'auto'});},160);return()=>window.clearTimeout(timer);},[recruitment,stage]);
 useEffect(()=>{if(initialized)return;const timers=[window.setTimeout(()=>setPhase('connecting'),210),window.setTimeout(()=>{setPhase('ready');sessionStorage.setItem(sessionKey,'true');},680)];return()=>timers.forEach(window.clearTimeout);},[initialized]);
 useEffect(()=>{const change=()=>{const next=recruitmentHash();setRecruitment(next);window.requestAnimationFrame(()=>next?recruitmentRef.current?.focus({preventScroll:true}):titleRef.current?.focus({preventScroll:true}));};window.addEventListener('popstate',change);return()=>window.removeEventListener('popstate',change);},[]);
 const openRecruitment=()=>{if(!recruitment){const depth=(Number(window.history.state?.portfolioDepth)||0)+1;window.history.pushState({...window.history.state,portfolioNode:'identity',identityRecruitment:true,portfolioDepth:depth},'','#app/identity/recruitment');setRecruitment(true);}window.requestAnimationFrame(()=>{recruitmentRef.current?.focus({preventScroll:true});recruitmentRef.current?.scrollIntoView({behavior:reducedMotion?'auto':'smooth',block:'start'});});};
 const handoff=(node:NodeId,label:string)=>requestApplicationHandoff(node,undefined,`Opening ${label}`);
 const years=`${Math.min(...employmentRecords.map((item)=>item.startYear))} → ${employmentRecords.some((item)=>item.current)?'PRESENT':Math.max(...employmentRecords.map((item)=>item.endYear??item.startYear))}`;
 const snapshots=[{node:'capabilities' as const,label:'Capabilities',value:`${signal('capabilities').recordCount} VERIFIED RECORDS`},{node:'projects' as const,label:'Projects',value:`${String(signal('projects').recordCount).padStart(2,'0')} SOURCE RECORDS`},{node:'case-files' as const,label:'Case Files',value:`${String(signal('case-files').recordCount).padStart(2,'0')} COURSEWORK DOSSIERS`},{node:'education' as const,label:'Education',value:'B.S. CYBERSECURITY // IN PROGRESS'},{node:'experience' as const,label:'Experience',value:years}];
 return <div className={`identity-application identity-${phase}`}>
  <header className="identity-header"><div><span className="eyebrow">IDENTITY.NODE // PERSONAL SIGNAL</span><h1 id="application-title" tabIndex={-1} ref={titleRef}><span>Edward</span><span>Escanuela</span></h1><p>{publicIdentity.role} // {publicIdentity.region}</p></div><IdentityArtifact/></header>
  <div className="identity-resolution" role="status" aria-live="polite"><span>IDENTITY // {phase==='ready'?'RESOLVED':'RESOLVING'}</span><span>EVIDENCE NETWORK // {phase==='ready'?'CONNECTED':'LINKING'}</span><span>RECRUITMENT CHANNEL // AVAILABLE</span></div>
  <main className="identity-body"><section className="identity-intro" aria-labelledby="identity-intro-title"><span>01 // PERSON</span><h2 id="identity-intro-title">Learning. Building. Applying.</h2>{publicIdentity.introduction.map((item)=><p key={item}>{item}</p>)}<dl><div><dt>Institution</dt><dd>{publicIdentity.institution}</dd></div><div><dt>Program</dt><dd>{publicIdentity.program}</dd></div><div><dt>Status</dt><dd>{publicIdentity.academicStatus}</dd></div><div><dt>Expected</dt><dd>{publicIdentity.expectedGraduation}</dd></div></dl></section>
  <section className="career-direction" aria-labelledby="career-title"><span>02 // CAREER DIRECTION</span><h2 id="career-title">Working toward the next layer</h2><p>This describes direction, not current professional cybersecurity employment.</p><ul>{publicIdentity.careerDirection.map((item)=><li key={item}>{item}</li>)}</ul><button type="button" onClick={openRecruitment}>Open recruitment channel →</button></section></main>
  <section className="identity-signals" aria-labelledby="signals-title"><header><span>03 // VERIFIED SIGNALS</span><h2 id="signals-title">Evidence snapshot</h2><p>Live counts and status from the portfolio’s centralized records.</p></header><div>{snapshots.map((item)=><button type="button" key={item.node} onClick={()=>handoff(item.node,item.label)}><span>{item.label}</span><strong>{item.value}</strong><i>Inspect node →</i></button>)}</div></section>
  <ContactChannel headingRef={recruitmentRef} active={recruitment}/>
 </div>;
}
