import type { PropsWithChildren } from 'react';

interface Props extends PropsWithChildren { label: string; className?: string }

export function SystemPanel({ label, className = '', children }: Props) {
  return <section className={`system-panel ${className}`} aria-label={label} data-panel={label}>{children}</section>;
}
