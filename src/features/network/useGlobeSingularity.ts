import { useCallback, useEffect, useRef, useState } from 'react';

export type SingularityPhase = 'idle' | 'unstable' | 'runaway' | 'collapse' | 'singularity' | 'consume' | 'blackout' | 'reset';

interface SpinRelease {
  travelX: number;
  travelY: number;
  duration: number;
  velocityX: number;
  velocityY: number;
  centerX: number;
  centerY: number;
}

interface UseGlobeSingularityOptions {
  disabled: boolean;
  onReset: () => void;
}

const sequence: readonly [SingularityPhase, number][] = [
  ['runaway', 650],
  ['collapse', 1800],
  ['singularity', 2800],
  ['consume', 3400],
  ['blackout', 4550],
];

export function useGlobeSingularity({ disabled, onReset }: UseGlobeSingularityOptions) {
  const [phase, setPhase] = useState<SingularityPhase>('idle');
  const [direction, setDirection] = useState<1 | -1>(1);
  const [center, setCenter] = useState({ x: 0, y: 0 });
  const phaseRef = useRef<SingularityPhase>('idle');
  const energy = useRef({ value: 0, direction: 0, releases: 0, lastInput: 0 });
  const timers = useRef<number[]>([]);
  const resetRef = useRef(onReset);
  resetRef.current = onReset;

  const clearSequence = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  }, []);

  const abort = useCallback(() => {
    clearSequence();
    energy.current = { value: 0, direction: 0, releases: 0, lastInput: 0 };
    resetRef.current();
    phaseRef.current = 'idle';
    setPhase('idle');
  }, [clearSequence]);

  const trigger = useCallback((spinDirection: 1 | -1, centerX: number, centerY: number) => {
    if (disabled || phaseRef.current !== 'idle') return;
    phaseRef.current = 'unstable';
    energy.current = { value: 0, direction: 0, releases: 0, lastInput: 0 };
    setDirection(spinDirection);
    setCenter({ x: centerX, y: centerY });
    setPhase('unstable');
    sequence.forEach(([nextPhase, delay]) => {
      timers.current.push(window.setTimeout(() => {
        phaseRef.current = nextPhase;
        setPhase(nextPhase);
      }, delay));
    });
    timers.current.push(window.setTimeout(() => {
      energy.current = { value: 0, direction: 0, releases: 0, lastInput: 0 };
      resetRef.current();
      phaseRef.current = 'reset';
      setPhase('reset');
    }, 5150));
    timers.current.push(window.setTimeout(() => {
      clearSequence();
      phaseRef.current = 'idle';
      setPhase('idle');
    }, 5750));
  }, [clearSequence, disabled]);

  const registerRelease = useCallback((release: SpinRelease) => {
    if (disabled || phaseRef.current !== 'idle') return;
    const now = performance.now();
    const state = energy.current;
    const elapsed = state.lastInput ? now - state.lastInput : 0;
    state.value = Math.max(0, state.value - elapsed * .00009);
    if (elapsed > 5200) {
      state.value = 0;
      state.releases = 0;
      state.direction = 0;
    }

    const releaseDirection = Math.sign(release.travelX || release.velocityX);
    const strongHorizontalGesture = Math.abs(release.travelX) > 85 && Math.abs(release.travelX) > Math.abs(release.travelY) * 1.25;
    if (strongHorizontalGesture && state.direction && releaseDirection !== state.direction) {
      state.value *= .12;
      state.releases = 0;
      state.direction = releaseDirection;
    }

    const speed = Math.abs(release.velocityX);
    const qualifies = Math.abs(release.travelX) >= 165
      && Math.abs(release.travelX) > Math.abs(release.travelY) * 1.55
      && release.duration >= 70
      && release.duration <= 1250
      && speed >= .052
      && Math.abs(release.velocityX) > Math.abs(release.velocityY) * 1.35;

    state.lastInput = now;
    if (!qualifies || !releaseDirection) return;
    if (!state.direction) state.direction = releaseDirection;
    if (releaseDirection !== state.direction) return;

    const strength = Math.min(1, Math.max(0, (speed - .052) / .085));
    state.value = Math.min(1.25, state.value + .2 + strength * .12);
    state.releases += 1;
    if (state.releases >= 4 && state.value >= .96) {
      trigger(releaseDirection as 1 | -1, release.centerX, release.centerY);
    }
  }, [disabled, trigger]);

  useEffect(() => {
    if (phase === 'idle') {
      delete document.body.dataset.singularityStage;
      document.body.style.removeProperty('--singularity-x');
      document.body.style.removeProperty('--singularity-y');
      const siteShell = document.querySelector<HTMLElement>('.site-shell');
      if (siteShell) siteShell.inert = false;
      return;
    }
    document.body.dataset.singularityStage = phase;
    document.body.style.setProperty('--singularity-x', `${center.x}px`);
    document.body.style.setProperty('--singularity-y', `${center.y}px`);
    const siteShell = document.querySelector<HTMLElement>('.site-shell');
    if (siteShell) siteShell.inert = true;
  }, [center, phase]);

  useEffect(() => {
    if (!disabled) return;
    if (phaseRef.current !== 'idle') abort();
    else energy.current = { value: 0, direction: 0, releases: 0, lastInput: 0 };
  }, [abort, disabled]);

  useEffect(() => () => {
    clearSequence();
    delete document.body.dataset.singularityStage;
    document.body.style.removeProperty('--singularity-x');
    document.body.style.removeProperty('--singularity-y');
    const siteShell = document.querySelector<HTMLElement>('.site-shell');
    if (siteShell) siteShell.inert = false;
  }, [clearSequence]);

  return { phase, direction, center, inputLocked: phase !== 'idle', registerRelease };
}
