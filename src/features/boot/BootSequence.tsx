import { useEffect, useState } from 'react';

interface BootSequenceProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

const bootLines = [
  'establishing connection...',
  'initializing interface...',
  'connection secured',
] as const;

export function BootSequence({ onComplete, reducedMotion }: BootSequenceProps) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const schedule = [250, 520, 790, 1120, 1540, 1760, 2500];
    const timers = schedule.map((delay, index) => window.setTimeout(() => {
      if (index === schedule.length - 1) onComplete();
      else setStage(index + 1);
    }, delay));

    return () => timers.forEach(window.clearTimeout);
  }, [onComplete, reducedMotion]);

  return (
    <div className={`boot-screen boot-stage-${stage}`} role="dialog" aria-modal="true" aria-label="Interface initialization">
      <button className="boot-skip" type="button" onClick={onComplete}>Skip initialization</button>
      <div className="boot-terminal" aria-live="polite" aria-atomic="true">
        <div className="boot-log" aria-label="System initialization status">
          {bootLines.map((line, index) => (
            <p key={line} className={stage > index ? 'is-visible' : ''} aria-hidden={stage <= index}>&gt; {line}</p>
          ))}
        </div>
        {stage >= 4 && stage < 6 && (
          <p className={`boot-welcome ${stage === 5 ? 'is-glitching' : ''}`}>WELCOME, USER.<span className="terminal-cursor" aria-hidden="true">_</span></p>
        )}
        {stage >= 6 && (
          <div className="boot-identity">
            <p>&gt; whoami</p>
            <strong>EDWARD ESCANUELA</strong>
            <span>Cybersecurity Student</span>
            <span>University of North Georgia</span>
          </div>
        )}
      </div>
    </div>
  );
}
