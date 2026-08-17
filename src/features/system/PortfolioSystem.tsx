import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type PropsWithChildren, type RefObject } from 'react';
import type { NodeId } from '../../lib/portfolio-types';
import { parseNodeHash } from '../../lib/system-routes';
import { portfolio } from '../../data/portfolio';
import { preloadApplication } from './application-modules';

export type SystemStage = 'network' | 'targeting' | 'breaching' | 'entering' | 'application' | 'disconnecting' | 'returning';
export type AccessSource = 'globe' | 'keyboard' | 'fallback' | 'navbar' | 'terminal' | 'records' | 'history';

interface PortfolioSystemValue {
  stage: SystemStage;
  activeNodeId: NodeId | null;
  activeNode: (typeof portfolio.nodes)[number] | null;
  breachStep: number;
  announcement: string;
  reducedMotion: boolean;
  applicationFocusRef: RefObject<HTMLElement | null>;
  requestNodeAccess: (nodeId: NodeId, source: AccessSource, detail?: string) => void;
  requestApplicationHandoff: (nodeId: NodeId, detail: string | undefined, announcement: string) => void;
  requestDisconnect: () => void;
}

const PortfolioSystemContext = createContext<PortfolioSystemValue | null>(null);

export function PortfolioSystemProvider({ reducedMotion, children }: PropsWithChildren<{ reducedMotion: boolean }>) {
  const directNode = useMemo(() => parseNodeHash(), []);
  const [stage, setStage] = useState<SystemStage>(directNode ? 'application' : 'network');
  const [activeNodeId, setActiveNodeId] = useState<NodeId | null>(directNode);
  const [breachStep, setBreachStep] = useState(directNode ? 4 : 0);
  const [announcement, setAnnouncement] = useState(directNode ? `${portfolio.nodes.find((node) => node.id === directNode)?.heading} application active` : 'Network interface active');
  const timers = useRef<number[]>([]);
  const transitionLocked = useRef(Boolean(directNode));
  const pushedEntry = useRef(false);
  const originFocus = useRef<HTMLElement | null>(null);
  const restoreFocusPending = useRef(false);
  const applicationFocusRef = useRef<HTMLElement | null>(null);

  const clearTimers = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  }, []);

  const later = useCallback((callback: () => void, delay: number) => {
    timers.current.push(window.setTimeout(callback, delay));
  }, []);

  const openDirect = useCallback((nodeId: NodeId) => {
    clearTimers();
    preloadApplication(nodeId);
    transitionLocked.current = true;
    pushedEntry.current = Boolean(window.history.state?.portfolioNetworkOrigin);
    setActiveNodeId(nodeId);
    setBreachStep(4);
    setStage('application');
    const node = portfolio.nodes.find((item) => item.id === nodeId);
    setAnnouncement(`${node?.heading} application active`);
  }, [clearTimers]);

  const beginDisconnect = useCallback(() => {
    if (!transitionLocked.current && stage === 'network') return;
    clearTimers();
    transitionLocked.current = true;
    restoreFocusPending.current = true;
    setStage('disconnecting');
    setAnnouncement('Disconnecting from application');
    const returnStart = reducedMotion ? 70 : 270;
    const complete = reducedMotion ? 170 : 820;
    later(() => setStage('returning'), returnStart);
    later(() => {
      setStage('network');
      setActiveNodeId(null);
      setBreachStep(0);
      transitionLocked.current = false;
      setAnnouncement('Returned to network');
    }, complete);
  }, [clearTimers, later, reducedMotion, stage]);

  const requestNodeAccess = useCallback((nodeId: NodeId, source: AccessSource, detail?: string) => {
    if (transitionLocked.current || stage !== 'network') return;
    const node = portfolio.nodes.find((item) => item.id === nodeId);
    if (!node) return;
    preloadApplication(nodeId);
    transitionLocked.current = true;
    originFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setActiveNodeId(nodeId);
    setBreachStep(0);
    setStage('targeting');
    setAnnouncement(`Opening ${node.heading}`);
    if (source !== 'history') {
      window.history.pushState({ portfolioNode: nodeId, portfolioDepth: 1, portfolioNetworkOrigin: true }, '', `#app/${nodeId}${detail ? `/${detail}` : ''}`);
      pushedEntry.current = true;
    }

    if (reducedMotion) {
      later(() => { setStage('breaching'); setBreachStep(2); }, 35);
      later(() => { setStage('entering'); setBreachStep(4); }, 90);
      later(() => { setStage('application'); setAnnouncement(`${node.heading} application active`); }, 180);
      return;
    }

    later(() => { setStage('breaching'); setBreachStep(1); }, 190);
    later(() => setBreachStep(2), 390);
    later(() => setBreachStep(3), 590);
    later(() => { setBreachStep(4); setStage('entering'); }, 760);
    later(() => { setStage('application'); setAnnouncement(`${node.heading} application active`); }, 1280);
  }, [later, reducedMotion, stage]);

  const requestApplicationHandoff = useCallback((nodeId: NodeId, detail: string | undefined, nextAnnouncement: string) => {
    if (stage !== 'application' || !activeNodeId || activeNodeId === nodeId) return;
    clearTimers();
    preloadApplication(nodeId);
    transitionLocked.current = true;
    const depth = (Number(window.history.state?.portfolioDepth) || 0) + 1;
    window.history.pushState({ portfolioNode: nodeId, portfolioDepth: depth, portfolioNetworkOrigin: Boolean(window.history.state?.portfolioNetworkOrigin), applicationHandoff: true }, '', `#app/${nodeId}${detail ? `/${detail}` : ''}`);
    setAnnouncement(nextAnnouncement);
    setStage('entering');
    later(() => {
      setActiveNodeId(nodeId);
      setBreachStep(4);
      setStage('application');
      setAnnouncement(`${portfolio.nodes.find((node) => node.id === nodeId)?.heading} application active`);
    }, reducedMotion ? 90 : 320);
  }, [activeNodeId, clearTimers, later, reducedMotion, stage]);

  const requestDisconnect = useCallback(() => {
    if (stage !== 'application') return;
    if (pushedEntry.current) {
      pushedEntry.current = false;
      window.history.go(-(Number(window.history.state?.portfolioDepth) || 1));
    } else {
      window.history.replaceState(null, '', '#home');
      beginDisconnect();
    }
  }, [beginDisconnect, stage]);

  useEffect(() => {
    const handleHistory = () => {
      const nodeId = parseNodeHash();
      if (nodeId) {
        if (nodeId !== activeNodeId || stage !== 'application') openDirect(nodeId);
      } else if (stage !== 'network') {
        beginDisconnect();
      }
    };
    window.addEventListener('popstate', handleHistory);
    return () => window.removeEventListener('popstate', handleHistory);
  }, [activeNodeId, beginDisconnect, openDirect, stage]);

  useEffect(() => {
    if (stage === 'application') window.requestAnimationFrame(() => applicationFocusRef.current?.focus());
    if (stage === 'network' && restoreFocusPending.current) {
      restoreFocusPending.current = false;
      window.requestAnimationFrame(() => (originFocus.current?.isConnected ? originFocus.current : document.querySelector<HTMLElement>('.brand'))?.focus());
    }
  }, [stage]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const activeNode = portfolio.nodes.find((node) => node.id === activeNodeId) ?? null;
  const value = useMemo<PortfolioSystemValue>(() => ({ stage, activeNodeId, activeNode, breachStep, announcement, reducedMotion, applicationFocusRef, requestNodeAccess, requestApplicationHandoff, requestDisconnect }), [activeNode, activeNodeId, announcement, breachStep, reducedMotion, requestApplicationHandoff, requestDisconnect, requestNodeAccess, stage]);
  return <PortfolioSystemContext.Provider value={value}>{children}</PortfolioSystemContext.Provider>;
}

export function usePortfolioSystem() {
  const value = useContext(PortfolioSystemContext);
  if (!value) throw new Error('usePortfolioSystem must be used inside PortfolioSystemProvider');
  return value;
}
