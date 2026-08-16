export function RecognitionTrophy({ large = false }: { large?: boolean }) {
  return <svg className={`recognition-trophy${large ? ' large' : ''}`} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <path className="trophy-handles" d="M15 14H7v7c0 9 6 15 15 15M49 14h8v7c0 9-6 15-15 15" />
    <path className="trophy-cup" d="M16 9h32v13c0 11-7 20-16 20s-16-9-16-20V9Z" />
    <path className="trophy-highlight" d="M23 14h18v8c0 7-4 13-9 13" />
    <path className="trophy-stem" d="M32 42v10M23 57h18M27 52h10" />
  </svg>;
}
