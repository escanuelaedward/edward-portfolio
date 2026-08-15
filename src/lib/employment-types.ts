export type EmploymentInteraction = 'retail' | 'service-queue' | 'hospitality' | 'floor-reset';

export interface EmploymentRecord {
  id: string;
  employer: string;
  role: string;
  startYear: number;
  endYear: number | null;
  current: boolean;
  dateLabel: string;
  location: string | null;
  context: string;
  summary: string;
  responsibilities: readonly string[];
  capabilities: readonly string[];
  interaction: EmploymentInteraction;
  sourceIds: readonly string[];
}
