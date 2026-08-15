import type { EmploymentInteraction } from '../../lib/employment-types';

const paths: Record<EmploymentInteraction, readonly string[]> = {
  retail: ['CUSTOMER', 'PRODUCT', 'PROMOTION', 'SERVICE'],
  'service-queue': ['REQUEST', 'PRINT / SHIP', 'PROCESS', 'COMPLETE'],
  hospitality: ['TABLE', 'ORDER', 'SERVICE', 'GUEST'],
  'floor-reset': ['FLOOR', 'RESET', 'STOCK', 'READY'],
};

export function EmploymentSignal({ type }: { type: EmploymentInteraction }) {
  return <div className={`employment-signal employment-signal--${type}`} aria-hidden="true">
    <span>WORKFLOW MODEL // DECORATIVE</span>
    <div>{paths[type].map((label, index) => <i key={label} style={{ '--work-index': index } as React.CSSProperties}><b />{label}</i>)}</div>
  </div>;
}
