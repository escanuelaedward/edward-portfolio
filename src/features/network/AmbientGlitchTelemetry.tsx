import { useEffect, useState } from 'react';
import { subscribeAmbientGlitchSchedule, type AmbientGlitchSchedule } from '../home/ambient-glitch-schedule';

const heldSchedule: AmbientGlitchSchedule = { nextAt: null, held: true, reason: null };

export function AmbientGlitchTelemetry() {
  const [schedule, setSchedule] = useState(heldSchedule);
  const [now, setNow] = useState(Date.now);

  useEffect(() => subscribeAmbientGlitchSchedule((next) => {
    setSchedule(next);
    setNow(Date.now());
  }), []);

  useEffect(() => {
    if (schedule.held || schedule.nextAt === null) return;
    const timer = window.setInterval(() => setNow(Date.now()), 400);
    return () => window.clearInterval(timer);
  }, [schedule]);

  const value = schedule.held || schedule.nextAt === null
    ? import.meta.env.DEV && schedule.reason ? `--${schedule.reason}` : '--'
    : Math.max(0, (schedule.nextAt - now) / 1000).toFixed(1).padStart(4, '0');

  return <span>GLT // {value}</span>;
}
