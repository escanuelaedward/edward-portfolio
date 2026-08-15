import { useEffect, useRef, useState } from 'react';
import { capabilities, findCapability } from '../../data/capabilities';
import type { CapabilityFilter, CapabilityRecord } from '../../lib/capability-types';
import { usePortfolioSystem } from '../system/PortfolioSystem';
import { CapabilityDetail } from './CapabilityDetail';
import { EvidenceMatrix } from './EvidenceMatrix';

type Phase='sources'|'connecting'|'ready';
const sessionKey='edward-portfolio:capabilities-initialized';
const fromHash=()=>findCapability(window.location.hash.match(/^#app\/capabilities\/([^/]+)$/)?.[1]??null);

export default function CapabilitiesApplication(){
  const{reducedMotion,requestApplicationHandoff}=usePortfolioSystem();
  const initialized=reducedMotion||sessionStorage.getItem(sessionKey)==='true';
  const[phase,setPhase]=useState<Phase>(initialized?'ready':'sources');
  const[filter,setFilter]=useState<CapabilityFilter>('all');
  const[selected,setSelected]=useState<CapabilityRecord|null>(()=>fromHash());
  const titleRef=useRef<HTMLHeadingElement>(null);const detailRef=useRef<HTMLHeadingElement>(null);const originId=useRef<string|null>(null);const restore=useRef(false);
  useEffect(()=>{window.requestAnimationFrame(()=>titleRef.current?.focus({preventScroll:true}));},[]);
  useEffect(()=>{if(initialized)return;const timers=[window.setTimeout(()=>setPhase('connecting'),220),window.setTimeout(()=>{setPhase('ready');sessionStorage.setItem(sessionKey,'true');},720)];return()=>timers.forEach(window.clearTimeout);},[initialized]);
  useEffect(()=>{if(selected)window.requestAnimationFrame(()=>detailRef.current?.focus({preventScroll:true}));else if(restore.current){restore.current=false;window.requestAnimationFrame(()=>document.querySelector<HTMLButtonElement>(`[data-capability-id="${originId.current}"]`)?.focus({preventScroll:true}));}},[selected]);
  useEffect(()=>{const change=()=>{const next=fromHash();if(!next&&selected)restore.current=true;setSelected(next);};window.addEventListener('popstate',change);return()=>window.removeEventListener('popstate',change);},[selected]);
  const inspect=(record:CapabilityRecord,origin:HTMLButtonElement)=>{originId.current=origin.dataset.capabilityId??record.id;const depth=(Number(window.history.state?.portfolioDepth)||0)+1;window.history.pushState({portfolioNode:'capabilities',capabilityDetail:true,capabilitiesBaseEntry:true,portfolioDepth:depth,portfolioNetworkOrigin:Boolean(window.history.state?.portfolioNetworkOrigin)},'',`#app/capabilities/${record.slug}`);setSelected(record);};
  const close=()=>{restore.current=true;if(window.history.state?.capabilitiesBaseEntry)window.history.back();else{window.history.replaceState({portfolioNode:'capabilities',portfolioDepth:window.history.state?.portfolioDepth,portfolioNetworkOrigin:Boolean(window.history.state?.portfolioNetworkOrigin)},'','#app/capabilities');setSelected(null);}};
  const handoff=(node:'case-files'|'projects'|'education'|'experience',detail:string|undefined,label:string)=>{sessionStorage.setItem(sessionKey,'true');requestApplicationHandoff(node,detail,`Opening supporting record: ${label}`);};
  return <div className={`capabilities-application capabilities-${phase}`}>
    <header className="capabilities-header"><div><span className="eyebrow">CAPABILITIES.NODE // EVIDENCE MATRIX</span><h1 id="application-title" tabIndex={-1} ref={titleRef}>Evidence<br/>Matrix</h1><p>Capability records verified from approved source material.</p></div><dl><div><dt>RECORDS</dt><dd>{String(capabilities.length).padStart(2,'0')}</dd></div><div><dt>SOURCE TYPES</dt><dd>04</dd></div><div><dt>PROFESSIONAL CYBERSECURITY EXPERIENCE</dt><dd>NOT CLAIMED</dd></div></dl></header>
    <div className="capability-init" role="status" aria-live="polite"><span>SOURCES // {phase==='sources'?'RESOLVING':'VERIFIED'}</span><span>RELATIONSHIPS // {phase==='ready'?'CONNECTED':'LINKING'}</span><span>MATRIX // {phase==='ready'?'INTERACTIVE':'INITIALIZING'}</span></div>
    {selected?<CapabilityDetail record={selected} titleRef={detailRef} onClose={close} onHandoff={handoff}/>:<EvidenceMatrix filter={filter} onFilter={setFilter} onInspect={inspect}/>} 
    <footer className="capabilities-boundary"><strong>CLAIM POLICY // EVIDENCE TYPE, NOT PROFICIENCY</strong><p>Lab, project, course, and employment records describe provenance. They are not ratings and do not imply professional cybersecurity employment.</p></footer>
  </div>;
}
