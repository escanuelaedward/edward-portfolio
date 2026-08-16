import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import { employmentRecords, employmentYears } from '../../data/employment';
import { usePortfolioSystem } from '../system/PortfolioSystem';
import { EmploymentSignal } from './EmploymentSignal';

type AxisPhase = 'horizontal' | 'scanning' | 'folding' | 'vertical';
const axisSessionKey = 'edward-portfolio:experience-axis';

export default function ExperienceApplication() {
  const { reducedMotion, requestApplicationHandoff } = usePortfolioSystem();
  const initialized = reducedMotion || sessionStorage.getItem(axisSessionKey) === 'true';
  const [phase, setPhase] = useState<AxisPhase>(initialized ? 'vertical' : 'horizontal');
  const [activeId, setActiveId] = useState(employmentRecords[0].id);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const recordRefs = useRef<Record<string, HTMLElement | null>>({});
  const wheelRef = useRef<HTMLElement>(null);
  const wheelButtonsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const wheelPositionRef = useRef(0);
  const wheelVelocityRef = useRef(0);
  const wheelTargetRef = useRef<number | null>(null);
  const wheelFrameRef = useRef(0);
  const wheelLastInputRef = useRef(0);
  const wheelMoveContentRef = useRef(false);
  const activeIdRef = useRef(employmentRecords[0].id);
  const wheelPointerRef = useRef({ id: -1, y: 0, position: 0, lastY: 0, lastTime: 0 });
  const wheelDrivenScrollRef = useRef(false);
  const wheelDrivenTimerRef = useRef(0);

  useEffect(() => { window.requestAnimationFrame(() => titleRef.current?.focus({ preventScroll: true })); }, []);
  useEffect(() => {
    if (initialized) return;
    const timers = [window.setTimeout(() => setPhase('scanning'), 260), window.setTimeout(() => setPhase('folding'), 690), window.setTimeout(() => { setPhase('vertical'); sessionStorage.setItem(axisSessionKey, 'true'); }, 1020)];
    return () => timers.forEach(window.clearTimeout);
  }, [initialized]);
  const scrollToRecord = useCallback((index: number) => {
    const record = employmentRecords[index];
    if (!record) return;
    recordRefs.current[record.id]?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  }, [reducedMotion]);

  const paintWheel = useCallback((position: number) => {
    wheelButtonsRef.current.forEach((button, index) => {
      if (!button) return;
      const offset = index - position;
      const distance = Math.min(3, Math.abs(offset));
      button.style.setProperty('--wheel-y', `${offset * 88}px`);
      button.style.setProperty('--wheel-scale', `${Math.max(.72, 1 - distance * .11)}`);
      button.style.setProperty('--wheel-opacity', `${Math.max(.2, 1 - distance * .3)}`);
      button.style.setProperty('--wheel-tilt', `${offset * -10}deg`);
      button.style.zIndex = `${10 - Math.round(distance)}`;
    });
  }, []);

  const selectNearest = useCallback((position: number) => {
    const record = employmentRecords[Math.round(position)];
    if (record && activeIdRef.current !== record.id) {
      activeIdRef.current = record.id;
      setActiveId(record.id);
    }
  }, []);

  const runWheel = useCallback(() => {
    if (wheelFrameRef.current) return;
    let last = performance.now();
    const animate = (now: number) => {
      const delta = Math.min((now - last) / 1000, .034);
      last = now;
      let position = wheelPositionRef.current;
      let velocity = wheelVelocityRef.current;
      let target = wheelTargetRef.current;
      if (target === null && now - wheelLastInputRef.current > 90) target = wheelTargetRef.current = Math.round(position);
      if (target === null) velocity *= Math.exp(-4.2 * delta);
      else velocity += ((target - position) * 150 - velocity * 24.5) * delta;
      position += velocity * delta;
      const maximum = employmentRecords.length - 1;
      if (position <= 0) { position = 0; velocity = Math.max(0, velocity); }
      if (position >= maximum) { position = maximum; velocity = Math.min(0, velocity); }
      wheelPositionRef.current = position;
      wheelVelocityRef.current = velocity;
      paintWheel(position);
      selectNearest(position);
      if (target !== null && Math.abs(target - position) < .0015 && Math.abs(velocity) < .018) {
        wheelPositionRef.current = target;
        wheelVelocityRef.current = 0;
        wheelTargetRef.current = null;
        paintWheel(target);
        selectNearest(target);
        wheelFrameRef.current = 0;
        if (wheelMoveContentRef.current) {
          wheelMoveContentRef.current = false;
          scrollToRecord(target);
          window.clearTimeout(wheelDrivenTimerRef.current);
          wheelDrivenTimerRef.current = window.setTimeout(() => { wheelDrivenScrollRef.current = false; }, 700);
        }
        return;
      }
      wheelFrameRef.current = requestAnimationFrame(animate);
    };
    wheelFrameRef.current = requestAnimationFrame(animate);
  }, [paintWheel, scrollToRecord, selectNearest]);

  const settleWheel = useCallback((target: number, moveContent: boolean) => {
    const bounded = Math.max(0, Math.min(employmentRecords.length - 1, target));
    if (moveContent) window.clearTimeout(wheelDrivenTimerRef.current);
    wheelDrivenScrollRef.current = moveContent || wheelDrivenScrollRef.current;
    wheelMoveContentRef.current = moveContent || wheelMoveContentRef.current;
    if (reducedMotion) {
      wheelPositionRef.current = bounded;
      wheelVelocityRef.current = 0;
      wheelTargetRef.current = null;
      paintWheel(bounded);
      selectNearest(bounded);
      if (moveContent) scrollToRecord(bounded);
      wheelDrivenScrollRef.current = false;
      return;
    }
    wheelTargetRef.current = bounded;
    wheelVelocityRef.current *= .35;
    runWheel();
  }, [paintWheel, reducedMotion, runWheel, scrollToRecord, selectNearest]);

  useEffect(() => { paintWheel(wheelPositionRef.current); return () => { cancelAnimationFrame(wheelFrameRef.current); window.clearTimeout(wheelDrivenTimerRef.current); }; }, [paintWheel]);
  useEffect(() => {
    if (phase !== 'vertical') return;
    const root = document.querySelector<HTMLElement>('.application-shell');
    if (!root) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (wheelDrivenScrollRef.current) return;
      const rootTop = root.getBoundingClientRect().top;
      const readingLine = rootTop + Math.min(220, root.clientHeight * .3);
      let index = 0;
      employmentRecords.forEach((record, candidate) => {
        const element = recordRefs.current[record.id];
        if (element && element.getBoundingClientRect().top <= readingLine) index = candidate;
      });
      if (employmentRecords[index].id !== activeIdRef.current) settleWheel(index, false);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    root.addEventListener('scroll', schedule, { passive: true });
    update();
    return () => { root.removeEventListener('scroll', schedule); cancelAnimationFrame(frame); };
  }, [phase, settleWheel]);

  useEffect(() => {
    const element = wheelRef.current;
    if (!element || phase !== 'vertical') return;
    const onWheel = (event: WheelEvent) => {
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1;
      const delta = Math.max(-120, Math.min(120, event.deltaY * unit));
      const atStart = wheelPositionRef.current <= .001 && delta < 0;
      const atEnd = wheelPositionRef.current >= employmentRecords.length - 1 - .001 && delta > 0;
      if (atStart || atEnd) return;
      event.preventDefault();
      if (reducedMotion) {
        settleWheel(Math.round(wheelPositionRef.current + Math.sign(delta)), true);
        return;
      }
      wheelDrivenScrollRef.current = true;
      window.clearTimeout(wheelDrivenTimerRef.current);
      wheelMoveContentRef.current = true;
      wheelTargetRef.current = null;
      wheelLastInputRef.current = performance.now();
      wheelVelocityRef.current = Math.max(-5.25, Math.min(5.25, wheelVelocityRef.current + delta * .018));
      runWheel();
    };
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => element.removeEventListener('wheel', onWheel);
  }, [phase, reducedMotion, runWheel, settleWheel]);

  const navigate = useCallback((id: string) => {
    if (phase !== 'vertical') { setPhase('vertical'); sessionStorage.setItem(axisSessionKey, 'true'); }
    const index = employmentRecords.findIndex((record) => record.id === id);
    if (index >= 0) settleWheel(index, true);
  }, [phase, settleWheel]);

  const moveWheel = (direction: number) => settleWheel(Math.round(wheelPositionRef.current) + direction, true);
  const wheelPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse') return;
    wheelDrivenScrollRef.current = true;
    window.clearTimeout(wheelDrivenTimerRef.current);
    cancelAnimationFrame(wheelFrameRef.current);
    wheelFrameRef.current = 0;
    wheelTargetRef.current = null;
    wheelVelocityRef.current = 0;
    wheelPointerRef.current = { id: event.pointerId, y: event.clientY, position: wheelPositionRef.current, lastY: event.clientY, lastTime: performance.now() };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const wheelPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (wheelPointerRef.current.id !== event.pointerId) return;
    const now = performance.now();
    const position = Math.max(0, Math.min(employmentRecords.length - 1, wheelPointerRef.current.position + (wheelPointerRef.current.y - event.clientY) / 88));
    const elapsed = Math.max(16, now - wheelPointerRef.current.lastTime);
    wheelVelocityRef.current = Math.max(-4.5, Math.min(4.5, (wheelPointerRef.current.lastY - event.clientY) / 88 / (elapsed / 1000)));
    wheelPointerRef.current.lastY = event.clientY;
    wheelPointerRef.current.lastTime = now;
    wheelPositionRef.current = position;
    paintWheel(position);
    selectNearest(position);
  };
  const wheelPointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    if (wheelPointerRef.current.id !== event.pointerId) return;
    wheelPointerRef.current.id = -1;
    wheelMoveContentRef.current = true;
    wheelTargetRef.current = Math.round(wheelPositionRef.current);
    runWheel();
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };
  const handoff = useCallback((node: 'case-files' | 'projects', announcement: string) => {
    sessionStorage.setItem(axisSessionKey, 'true');
    requestApplicationHandoff(node, undefined, announcement);
  }, [requestApplicationHandoff]);

  return <div className={`experience-application axis-${phase}`}>
    <header className="experience-header">
      <span className="eyebrow">EXPERIENCE.NODE // EMPLOYMENT RECORD</span>
      <h1 id="application-title" tabIndex={-1} ref={titleRef}>Employment Timeline</h1>
      <p>Verified customer service, hospitality, sales, and operations experience.</p>
      <dl><div><dt>RECORDS</dt><dd>04</dd></div><div><dt>RANGE</dt><dd>2021 → PRESENT</dd></div><div><dt>AXIS</dt><dd>{phase === 'vertical' ? 'VERTICAL / ACTIVE' : 'INITIALIZING'}</dd></div></dl>
    </header>

    <section className="experience-intro" aria-labelledby="chronology-title">
      <div className="experience-intro-status" role="status" aria-live="polite"><span id="chronology-title">CHRONOLOGY // {phase === 'horizontal' ? 'LOADING RECORDS' : phase === 'scanning' ? 'SCANNING EMPLOYMENT SIGNAL' : phase === 'folding' ? 'REORIENTING AXIS' : 'AXIS READY'}</span></div>
      <div className="horizontal-years" aria-hidden="true">{employmentYears.slice().reverse().map((year) => <span key={year}>{year}</span>)}</div>
      <div className="horizontal-axis">
        {employmentRecords.slice().reverse().map((record) => <button type="button" key={record.id} disabled={phase === 'vertical'} style={{ '--axis-position': (record.startYear - 2021) / 5 } as CSSProperties} onClick={() => navigate(record.id)} aria-label={`View ${record.employer}, ${record.dateLabel}`}><i /><span>{record.employer}</span></button>)}
      </div>
      <p>Boundary years overlap where the verified year-only ranges overlap.</p>
    </section>

    <div className="employment-layout">
      <aside className="employment-rail" aria-label="Employment timeline navigation">
        <div className="employment-rail-head"><span>CURRENT / 2026</span><strong>{employmentRecords.find((record) => record.id === activeId)?.employer}</strong></div>
        <nav className={`employment-wheel${reducedMotion ? ' is-reduced-motion' : ''}`} ref={wheelRef} aria-label="Employment record wheel" aria-describedby="employment-wheel-help" tabIndex={0} onKeyDown={(event) => { if (event.key === 'ArrowDown') { event.preventDefault(); moveWheel(1); } else if (event.key === 'ArrowUp') { event.preventDefault(); moveWheel(-1); } else if (event.key === 'Home') { event.preventDefault(); settleWheel(0, true); } else if (event.key === 'End') { event.preventDefault(); settleWheel(employmentRecords.length - 1, true); } }} onPointerDown={wheelPointerDown} onPointerMove={wheelPointerMove} onPointerUp={wheelPointerUp} onPointerCancel={wheelPointerUp}>
          <span className="sr-only" id="employment-wheel-help">Use the mouse wheel, swipe, arrow keys, or record buttons to select an employment record. Scrolling past either end returns to normal page scrolling.</span>
          <div className="employment-wheel-center" aria-hidden="true" />
          {employmentRecords.map((record, index) => {
            const offset = index;
            const distance = Math.min(3, Math.abs(offset));
            return <button ref={(element) => { wheelButtonsRef.current[index] = element; }} type="button" key={record.id} aria-current={activeId === record.id ? 'true' : undefined} onClick={() => navigate(record.id)} style={{ '--wheel-y': `${offset * 88}px`, '--wheel-scale': Math.max(.72, 1 - distance * .11), '--wheel-opacity': Math.max(.2, 1 - distance * .3), '--wheel-tilt': `${offset * -10}deg`, zIndex: 10 - Math.round(distance) } as CSSProperties}><i aria-hidden="true" /><span><b>{record.startYear}</b>{record.employer}</span><em>{activeId === record.id ? 'SELECTED' : record.dateLabel}</em></button>;
          })}
        </nav>
      </aside>
      <div className="employment-records">
        {employmentRecords.map((record, index) => <section className="employment-record" data-employment-id={record.id} ref={(element) => { recordRefs.current[record.id] = element; }} aria-labelledby={`${record.id}-title`} key={record.id}>
          <div className="employment-record-index"><span>EMPLOYMENT // {String(index + 1).padStart(2, '0')}</span><span>{record.current ? 'SIGNAL // ACTIVE' : 'RECORD // VERIFIED'}</span></div>
          <div className="employment-record-heading"><p>{record.context}</p><h2 id={`${record.id}-title`}>{record.employer}</h2><h3>{record.role}</h3><time>{record.dateLabel}</time></div>
          <p className="employment-summary">{record.summary}</p>
          <div className="employment-record-grid"><section><span>RESPONSIBILITIES</span><ul>{record.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></section><EmploymentSignal type={record.interaction} /></div>
          <div className="employment-capabilities"><span>TRANSFERABLE CAPABILITIES</span><ul>{record.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul></div>
        </section>)}
        <section className="experience-vector" aria-labelledby="next-vector-title"><span>◇ NEXT VECTOR // CAREER DIRECTION</span><h2 id="next-vector-title">Cybersecurity / Information Technology</h2><p>This marker represents Edward’s intended direction—not an employment record. Technical work is documented separately.</p><div><button type="button" onClick={() => handoff('case-files', 'Opening technical evidence archive')}>View technical evidence →</button><button type="button" onClick={() => handoff('projects', 'Opening built projects')}>View built projects →</button></div></section>
      </div>
    </div>
  </div>;
}
