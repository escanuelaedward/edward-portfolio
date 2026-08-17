export type AmbientGlitchHoldReason = 'T' | 'A' | 'X' | 'V' | 'R' | 'M' | null;
export type AmbientGlitchSchedule = { nextAt: number | null; held: boolean; reason: AmbientGlitchHoldReason };

let schedule: AmbientGlitchSchedule = { nextAt: null, held: true, reason: null };
const subscribers = new Set<(next: AmbientGlitchSchedule) => void>();

export function publishAmbientGlitchSchedule(nextAt: number | null, held: boolean, reason: AmbientGlitchHoldReason = null) {
  if (schedule.nextAt === nextAt && schedule.held === held && schedule.reason === reason) return;
  schedule = { nextAt, held, reason };
  subscribers.forEach((subscriber) => subscriber(schedule));
}

export function subscribeAmbientGlitchSchedule(subscriber: (next: AmbientGlitchSchedule) => void) {
  subscribers.add(subscriber);
  subscriber(schedule);
  return () => { subscribers.delete(subscriber); };
}
