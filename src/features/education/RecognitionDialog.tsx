import { useEffect, useRef } from 'react';
import type { AcademicRecognition } from '../../lib/academic-types';
import { RecognitionTrophy } from './RecognitionTrophy';

export function RecognitionDialog({ recognition, reducedMotion, onClose }: { recognition: AcademicRecognition; reducedMotion: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.dataset.recognitionOpen='true';
    dialog.current?.querySelector<HTMLButtonElement>('button')?.focus();
    const keydown=(event:KeyboardEvent)=>{if(event.key==='Escape')onClose();if(event.key==='Tab'){event.preventDefault();dialog.current?.querySelector<HTMLButtonElement>('button')?.focus();}};
    window.addEventListener('keydown',keydown);
    return()=>{delete document.body.dataset.recognitionOpen;window.removeEventListener('keydown',keydown);previous?.focus();};
  },[onClose]);
  return <div className="recognition-backdrop" role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)onClose();}}><div className="recognition-dialog" role="dialog" aria-modal="true" aria-labelledby="recognition-title" ref={dialog}><button type="button" onClick={onClose} aria-label="Close academic recognition">Close ×</button><div className="recognition-celebration"><div className="recognition-trophy-anchor"><RecognitionTrophy large/>{!reducedMotion&&<div className="recognition-confetti" aria-hidden="true">{Array.from({length:14},(_,index)=><i key={index}/>)}</div>}</div></div><span>ACADEMIC RECOGNITION // VERIFIED</span><h2 id="recognition-title">{recognition.title}</h2><strong>Fall 2025</strong><p>{recognition.description}</p><small>Source // Unofficial transcript, additional standing</small></div></div>;
}
