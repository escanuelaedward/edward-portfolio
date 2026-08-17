import { useEffect } from 'react';
import { publishAmbientGlitchSchedule, type AmbientGlitchHoldReason } from './ambient-glitch-schedule';

type GlitchTarget = 'name' | 'terminal' | 'diagnostic';

const minimumDelay = 8_000;
const maximumDelay = 20_000;
const targets: readonly GlitchTarget[] = ['name', 'terminal', 'diagnostic'];

const selectorFor = (target: GlitchTarget) => `[data-ambient-glitch="${target}"]`;
const randomBetween = (minimum: number, maximum: number) => minimum + Math.random() * (maximum - minimum);

export function AmbientGlitch({ enabled, reducedMotion, inactiveReason }: { enabled: boolean; reducedMotion: boolean; inactiveReason: 'A' | 'X' }) {
  useEffect(() => {
    if (!enabled || reducedMotion) {
      publishAmbientGlitchSchedule(null, true, reducedMotion ? 'R' : inactiveReason);
      return () => publishAmbientGlitchSchedule(null, true, reducedMotion ? 'R' : inactiveReason);
    }

    let scheduleTimer = 0;
    let cleanupTimer = 0;
    let terminalResumeTimer = 0;
    let activeElement: HTMLElement | null = null;
    let terminalInteractionUntil = 0;
    let targetQueue: GlitchTarget[] = [];

    const currentHoldReason = (): AmbientGlitchHoldReason => {
      if (document.hidden) return 'V';
      if (document.body.dataset.systemStage !== 'network') return document.body.dataset.systemStage === 'application' ? 'A' : 'X';
      if (document.querySelector('[aria-modal="true"]')) return 'M';
      if (performance.now() < terminalInteractionUntil) return 'T';
      return null;
    };

    const nextTarget = () => {
      if (!targetQueue.length) {
        targetQueue = [...targets];
        for (let index = targetQueue.length - 1; index > 0; index -= 1) {
          const swap = Math.floor(Math.random() * (index + 1));
          [targetQueue[index], targetQueue[swap]] = [targetQueue[swap], targetQueue[index]];
        }
      }
      return targetQueue.pop()!;
    };

    const clearActive = () => {
      window.clearTimeout(cleanupTimer);
      cleanupTimer = 0;
      activeElement?.classList.remove('is-ambient-glitch');
      activeElement?.style.removeProperty('--ambient-glitch-duration');
      activeElement = null;
    };

    const schedule = () => {
      window.clearTimeout(scheduleTimer);
      const delay = randomBetween(minimumDelay, maximumDelay);
      const nextAt = Date.now() + delay;
      publishAmbientGlitchSchedule(nextAt, false);
      scheduleTimer = window.setTimeout(() => {
        publishAmbientGlitchSchedule(null, true);
        trigger();
      }, delay);
    };

    const trigger = () => {
      const holdReason = currentHoldReason();
      if (holdReason || activeElement) {
        publishAmbientGlitchSchedule(null, true, holdReason);
        if (!holdReason) schedule();
        return;
      }
      const target = nextTarget();
      const element = document.querySelector<HTMLElement>(selectorFor(target));
      if (!element) { schedule(); return; }
      const duration = randomBetween(470, 530);
      activeElement = element;
      element.style.setProperty('--ambient-glitch-duration', `${Math.round(duration)}ms`);
      element.classList.add('is-ambient-glitch');
      cleanupTimer = window.setTimeout(() => { clearActive(); schedule(); }, duration);
    };

    const visibilityChange = () => {
      window.clearTimeout(scheduleTimer);
      clearActive();
      publishAmbientGlitchSchedule(null, true, 'V');
      if (!document.hidden) schedule();
    };
    const suppressForTerminal = (event: Event) => {
      if (!(event.target instanceof HTMLInputElement) || event.target.id !== 'terminal-command') return;
      terminalInteractionUntil = performance.now() + 2_500;
      window.clearTimeout(scheduleTimer);
      window.clearTimeout(terminalResumeTimer);
      clearActive();
      publishAmbientGlitchSchedule(null, true, 'T');
      resumeAfterTerminalInactivity();
    };
    const releaseTerminal = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLInputElement) || event.target.id !== 'terminal-command') return;
      terminalInteractionUntil = 0;
      window.clearTimeout(scheduleTimer);
      window.clearTimeout(terminalResumeTimer);
      schedule();
    };

    function resumeAfterTerminalInactivity() {
      window.clearTimeout(terminalResumeTimer);
      const remaining = terminalInteractionUntil - performance.now();
      if (remaining <= 0) {
        terminalInteractionUntil = 0;
        schedule();
        return;
      }
      terminalResumeTimer = window.setTimeout(resumeAfterTerminalInactivity, remaining + 16);
    }

    document.addEventListener('visibilitychange', visibilityChange);
    document.addEventListener('focusin', suppressForTerminal);
    document.addEventListener('input', suppressForTerminal);
    document.addEventListener('keydown', suppressForTerminal);
    document.addEventListener('pointerdown', suppressForTerminal);
    document.addEventListener('focusout', releaseTerminal);
    schedule();

    return () => {
      window.clearTimeout(scheduleTimer);
      window.clearTimeout(terminalResumeTimer);
      clearActive();
      publishAmbientGlitchSchedule(null, true, inactiveReason);
      document.removeEventListener('visibilitychange', visibilityChange);
      document.removeEventListener('focusin', suppressForTerminal);
      document.removeEventListener('input', suppressForTerminal);
      document.removeEventListener('keydown', suppressForTerminal);
      document.removeEventListener('pointerdown', suppressForTerminal);
      document.removeEventListener('focusout', releaseTerminal);
    };
  }, [enabled, inactiveReason, reducedMotion]);

  return null;
}
