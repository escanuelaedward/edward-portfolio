import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type PointerEvent } from 'react';
import { portfolio } from '../../data/portfolio';
import { routeTerminalCommand } from '../../lib/terminal-router';
import { SystemPanel } from '../../components/SystemPanel';
import { usePortfolioSystem } from '../system/PortfolioSystem';

interface HistoryEntry { id: number; command: string; lines: readonly string[]; emphasis?: boolean }
interface WhoamiTerminalProps { reducedMotion: boolean; networkReady: boolean }

export function WhoamiTerminal({ reducedMotion, networkReady }: WhoamiTerminalProps) {
  const { requestNodeAccess } = usePortfolioSystem();
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ pointerId: -1, x: 0, y: 0 });
  const announcedNetwork = useRef(false);
  const entryId = useRef(Date.now());

  useEffect(() => {
    if (!networkReady || announcedNetwork.current) return;
    announcedNetwork.current = true;
    setHistory((current) => [...current, {
      id: ++entryId.current,
      command: 'initializing network map...',
      lines: ['nodes ............. 06', 'connection ........ secure', 'interface ......... ready'],
    }]);
  }, [networkReady]);

  const setTransform = (x: number, y: number, rotateX = 0, rotateY = 0) => {
    panelRef.current?.style.setProperty('--terminal-x', `${x}px`);
    panelRef.current?.style.setProperty('--terminal-y', `${y}px`);
    panelRef.current?.style.setProperty('--terminal-rx', `${rotateX}deg`);
    panelRef.current?.style.setProperty('--terminal-ry', `${rotateY}deg`);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType === 'touch' || drag.current.pointerId >= 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 3;
    const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -3;
    setTransform(0, 0, rotateX, rotateY);
  };

  const startDrag = (event: PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    drag.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    panelRef.current?.classList.add('is-dragging');
  };

  const dragPanel = (event: PointerEvent<HTMLButtonElement>) => {
    if (drag.current.pointerId !== event.pointerId) return;
    const x = Math.max(-28, Math.min(28, event.clientX - drag.current.x));
    const y = Math.max(-24, Math.min(24, event.clientY - drag.current.y));
    setTransform(x, y);
  };

  const releasePanel = (event: PointerEvent<HTMLButtonElement>) => {
    if (drag.current.pointerId !== event.pointerId) return;
    drag.current.pointerId = -1;
    panelRef.current?.classList.remove('is-dragging');
    setTransform(0, 0);
  };

  const nudgePanel = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (reducedMotion || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const x = event.key === 'ArrowLeft' ? -20 : event.key === 'ArrowRight' ? 20 : 0;
    const y = event.key === 'ArrowUp' ? -20 : event.key === 'ArrowDown' ? 20 : 0;
    setTransform(x, y);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const normalized = command.trim();
    if (!normalized) return;
    const result = routeTerminalCommand(normalized);
    setCommand('');
    if (result === 'clear') { setHistory([]); return; }
    setHistory((current) => [...current.slice(-3), { id: ++entryId.current, command: normalized, lines: result.lines, emphasis: result.emphasis }]);
    if (result.target) window.setTimeout(() => requestNodeAccess(result.target!, 'terminal', result.detail), result.emphasis ? 650 : 100);
  };

  return (
    <div className="terminal-perspective" ref={panelRef} onPointerMove={handlePointerMove} onPointerLeave={() => drag.current.pointerId < 0 && setTransform(0, 0)}>
      <div data-ambient-glitch="terminal">
      <SystemPanel label="Interactive WHOAMI terminal" className="whoami ambient-glitch-target">
        <button className="terminal-grip" type="button" aria-label="Gently move terminal; use arrow keys or drag" onPointerDown={startDrag} onPointerMove={dragPanel} onPointerUp={releasePanel} onPointerCancel={releasePanel} onKeyDown={nudgePanel} onKeyUp={() => setTransform(0, 0)} onBlur={() => setTransform(0, 0)}>
          <span aria-hidden="true">SYS_PANEL // WHOAMI</span><span aria-hidden="true">⠿</span>
        </button>
        <div className="terminal-identity">
          <p className="prompt" aria-hidden="true">&gt; whoami</p>
          <h1 id="page-title" className="ambient-glitch-target" data-ambient-glitch="name"><span data-glitch-text="Edward">Edward</span><span data-glitch-text="Escanuela">Escanuela</span></h1>
          <p className="role">{portfolio.profile.role}</p>
          <dl>
            <div><dt>Institution</dt><dd>{portfolio.profile.institution}</dd></div>
            <div><dt>Degree</dt><dd>{portfolio.profile.degree}</dd></div>
            <div><dt>Expected</dt><dd>{portfolio.profile.expectedGraduation}</dd></div>
          </dl>
        </div>
        <div className="terminal-history" aria-live="polite" aria-label="Terminal output">
          {history.map((entry) => <div className={entry.emphasis ? 'terminal-entry is-emphasis' : 'terminal-entry'} key={entry.id}><p>&gt; {entry.command}</p>{entry.lines.map((line, index) => <span key={`${entry.id}-${index}`}>{line || '\u00a0'}</span>)}</div>)}
        </div>
        <form className="terminal-form" onSubmit={submit}>
          <label htmlFor="terminal-command">Command</label><span aria-hidden="true">&gt;</span>
          <input id="terminal-command" value={command} onChange={(event) => setCommand(event.target.value)} autoComplete="off" spellCheck="false" placeholder="type help" />
          <button type="submit">Run</button>
        </form>
        <p className="status"><span aria-hidden="true" /> Status: online</p>
      </SystemPanel>
      </div>
    </div>
  );
}
