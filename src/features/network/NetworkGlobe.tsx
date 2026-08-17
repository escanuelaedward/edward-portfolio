import { Canvas } from '@react-three/fiber';
import { Component, useCallback, useEffect, useRef, useState, type ErrorInfo, type FocusEvent, type PointerEvent, type ReactNode } from 'react';
import type { NodeId } from '../../lib/portfolio-types';
import { portfolio } from '../../data/portfolio';
import { NetworkScene, type RotationController } from './NetworkScene';
import { usePortfolioSystem } from '../system/PortfolioSystem';
import { AmbientGlitchTelemetry } from './AmbientGlitchTelemetry';
import { GlobeSingularityOverlay } from './GlobeSingularityOverlay';
import { useGlobeSingularity } from './useGlobeSingularity';

interface NetworkGlobeProps {
  reducedMotion: boolean;
  onReady: () => void;
}

interface BoundaryProps { children: ReactNode; fallback: ReactNode; onError: () => void }
interface BoundaryState { failed: boolean }

class WebGLBoundary extends Component<BoundaryProps, BoundaryState> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Network visualization unavailable; using semantic fallback.', error, info.componentStack);
    this.props.onError();
  }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) || canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(context);
  } catch { return false; }
}

function NodeIndex({ onSelect, compact = false }: { onSelect: (id: NodeId) => void; compact?: boolean }) {
  const [keyboardActive, setKeyboardActive] = useState(false);
  const leaveIndex = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setKeyboardActive(false);
  };
  return <div className={compact ? 'network-node-index is-compact' : 'network-node-index'} data-keyboard-active={keyboardActive} onFocusCapture={() => setKeyboardActive(true)} onBlurCapture={leaveIndex} aria-label="Portfolio network nodes">
    {portfolio.nodes.map((node, index) => <button type="button" key={node.id} onClick={() => onSelect(node.id)}>
      <span>0{index + 1}</span>{node.systemLabel}
    </button>)}
  </div>;
}

function NetworkFallback({ onSelect }: { onSelect: (id: NodeId) => void }) {
  return <div className="network-fallback" role="group" aria-label="Two-dimensional network globe fallback and portfolio nodes">
    <div className="fallback-sphere" role="img" aria-label="Stylized two-dimensional network globe">{Array.from({ length: 17 }, (_, index) => <i key={index} />)}</div>
    <p>WEBGL // UNAVAILABLE<br /><span>Semantic network interface active</span></p>
    <NodeIndex onSelect={onSelect} compact />
  </div>;
}

export function NetworkGlobe({ reducedMotion, onReady }: NetworkGlobeProps) {
  const { stage, activeNodeId, requestNodeAccess } = usePortfolioSystem();
  const region = useRef<HTMLDivElement>(null);
  const nodeElements = useRef<Partial<Record<NodeId, HTMLButtonElement>>>({});
  const targetElement = useRef<HTMLDivElement>(null);
  const rotation = useRef<RotationController>({ deltaX: 0, deltaY: 0, velocityX: 0, velocityY: 0, dragging: false, zoom: 1, zoomTarget: 1 });
  const pointer = useRef({ id: -1, x: 0, y: 0, time: 0, startX: 0, startY: 0, startedAt: 0 });
  const [supported] = useState(hasWebGL);
  const [active, setActive] = useState(true);
  const [hovered, setHovered] = useState<NodeId | null>(null);
  const [interacted, setInteracted] = useState(false);
  const [, requestInteractionFrame] = useState(0);
  const [ambient, setAmbient] = useState('NETWORK STATUS  ·  STABLE');
  const [failed, setFailed] = useState(!supported);
  const resetGlobe = useCallback(() => {
    rotation.current = { deltaX: 0, deltaY: 0, velocityX: 0, velocityY: 0, dragging: false, zoom: 1, zoomTarget: 1 };
    pointer.current.id = -1;
    setHovered(null);
    setInteracted(false);
    setAmbient('NETWORK STATUS  ·  STABLE');
    requestInteractionFrame((frame) => (frame + 1) % 1000);
  }, []);
  const singularity = useGlobeSingularity({ disabled: reducedMotion || failed || !supported || stage !== 'network', onReset: resetGlobe });

  useEffect(() => {
    const element = region.current;
    if (!element) return;
    const updateVisibility = (visible: boolean) => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => updateVisibility(entry.isIntersecting), { rootMargin: '120px' });
    const visibility = () => setActive(!document.hidden && element.getBoundingClientRect().bottom > -120 && element.getBoundingClientRect().top < innerHeight + 120);
    observer.observe(element);
    document.addEventListener('visibilitychange', visibility);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', visibility); };
  }, []);

  useEffect(() => { if (failed) onReady(); }, [failed, onReady]);

  useEffect(() => {
    const element = region.current;
    if (!element) return;
    const wheelZoom = (event: WheelEvent) => {
      if (stage !== 'network' || singularity.inputLocked) return;
      event.preventDefault();
      setInteracted(true);
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1;
      const delta = Math.max(-180, Math.min(180, event.deltaY * unit));
      const next = rotation.current.zoomTarget * Math.exp(-delta * .00125);
      rotation.current.zoomTarget = Math.max(.86, Math.min(1.16, next));
      if (reducedMotion) {
        rotation.current.zoom = rotation.current.zoomTarget;
        requestInteractionFrame((frame) => (frame + 1) % 1000);
      }
    };
    element.addEventListener('wheel', wheelZoom, { passive: false });
    return () => element.removeEventListener('wheel', wheelZoom);
  }, [reducedMotion, singularity.inputLocked, stage]);

  const selectNode = (id: NodeId) => {
    if (singularity.inputLocked) return;
    const node = portfolio.nodes.find((item) => item.id === id);
    setInteracted(true);
    setAmbient(`TARGET ${node?.systemLabel ?? id.toUpperCase()}  ·  SESSION REQUESTED`);
    requestNodeAccess(id, 'globe');
  };

  const pointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (stage !== 'network' || singularity.inputLocked) return;
    if ((event.target as HTMLElement).closest('button')) return;
    setInteracted(true);
    const now = performance.now();
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY, time: now, startX: event.clientX, startY: event.clientY, startedAt: now };
    rotation.current.dragging = true;
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* Synthetic events and older touch engines may not expose capture. */ }
  };

  const pointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--cursor-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--cursor-y', `${event.clientY - rect.top}px`);
    if (pointer.current.id !== event.pointerId) return;
    const dx = event.clientX - pointer.current.x;
    const dy = event.clientY - pointer.current.y;
    const elapsed = Math.max(16, performance.now() - pointer.current.time);
    rotation.current.deltaX += dx;
    rotation.current.deltaY += dy;
    rotation.current.velocityX = reducedMotion ? 0 : dx * .0042 * Math.min(1, 24 / elapsed);
    rotation.current.velocityY = reducedMotion ? 0 : dy * .0034 * Math.min(1, 24 / elapsed);
    pointer.current.x = event.clientX;
    pointer.current.y = event.clientY;
    pointer.current.time = performance.now();
    if (reducedMotion) requestInteractionFrame((frame) => (frame + 1) % 1000);
  };

  const pointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointer.current.id !== event.pointerId) return;
    const rect = event.currentTarget.getBoundingClientRect();
    singularity.registerRelease({
      travelX: event.clientX - pointer.current.startX,
      travelY: event.clientY - pointer.current.startY,
      duration: performance.now() - pointer.current.startedAt,
      velocityX: rotation.current.velocityX,
      velocityY: rotation.current.velocityY,
      centerX: rect.left + rect.width / 2,
      centerY: rect.top + rect.height / 2,
    });
    pointer.current.id = -1;
    rotation.current.dragging = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const fallback = <NetworkFallback onSelect={selectNode} />;

  return <section className="network-visualization" aria-labelledby="network-title" aria-describedby="network-instructions">
    <div className="sr-only">
      <h2 id="network-title">Interactive portfolio network globe</h2>
      <p id="network-instructions">Drag or swipe to rotate the network globe. Select a portfolio node to probe its pending application endpoint. Keyboard users can use the portfolio node controls following the visualization.</p>
    </div>
    <div className={`globe-region stage-${stage} singularity-${singularity.phase} ${hovered ? 'is-locked' : ''} ${activeNodeId ? 'has-selection' : ''}`} ref={region} onPointerDownCapture={(event) => { if (!(event.target as HTMLElement).closest('button') && !singularity.inputLocked) setInteracted(true); }} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp}>
      {!interacted && <p className="globe-hint" aria-hidden="true"><span>DRAG // ROTATE</span><span>SELECT // BREACH</span></p>}
      <div className="network-pointer" aria-hidden="true" />
      <div className="globe-diagnostics ambient-glitch-target" data-ambient-glitch="diagnostic" aria-hidden="true"><span>NET // ONLINE</span><span>NODES // 06</span><span>SIM_TRAFFIC // {reducedMotion ? 'PAUSED' : 'ACTIVE'}</span><AmbientGlitchTelemetry /></div>
      {supported && !failed ? <WebGLBoundary fallback={fallback} onError={() => setFailed(true)}>
        <Canvas
          className="network-canvas"
          camera={{ position: [0, 0, 3.64], fov: 42, near: .1, far: 20 }}
          dpr={[1, 1.6]}
          frameloop={active && !reducedMotion && stage !== 'application' && stage !== 'disconnecting' ? 'always' : 'demand'}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          fallback={fallback}
          onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); onReady(); }}
        >
          <NetworkScene reducedMotion={reducedMotion} active={active} rotation={rotation} nodeElements={nodeElements} targetElement={targetElement} hoveredNodeId={hovered} onRoute={setAmbient} stage={stage} activeNodeId={activeNodeId} singularityPhase={singularity.phase} singularityDirection={singularity.direction} />
        </Canvas>
        <div className="globe-node-layer">
          {portfolio.nodes.map((node) => <button
            key={node.id}
            ref={(element) => { if (element) nodeElements.current[node.id] = element; }}
            type="button"
            className={`${activeNodeId === node.id ? 'globe-node is-selected' : 'globe-node'} ${activeNodeId && activeNodeId !== node.id ? 'is-dimmed' : ''}`}
            onPointerEnter={() => setHovered(node.id)}
            onPointerLeave={() => setHovered(null)}
            onFocus={() => setHovered(node.id)}
            onBlur={() => setHovered(null)}
            onClick={() => selectNode(node.id)} disabled={stage !== 'network'}
          ><span className="globe-node-core" aria-hidden="true" /><span className="globe-node-label">{node.systemLabel}</span></button>)}
        </div>
      </WebGLBoundary> : fallback}
      <div className="target-reticle" ref={targetElement} aria-hidden="true">
        <svg viewBox="0 0 48 48" focusable="false"><path d="M17 5H5v12M31 5h12v12M43 31v12H31M17 43H5V31"/><circle cx="24" cy="24" r="2"/></svg>
        <div className="target-readout"><span>TARGET ACQUIRED</span><strong>{hovered ? portfolio.nodes.find((node) => node.id === hovered)?.systemLabel : ''}</strong></div>
      </div>
      <p className="ambient-event" aria-live="polite">{ambient}</p>
    </div>
    <GlobeSingularityOverlay phase={singularity.phase} center={singularity.center} />
    <NodeIndex onSelect={selectNode} />
  </section>;
}
