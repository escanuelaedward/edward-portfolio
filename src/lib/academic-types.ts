export type CourseStatus = 'completed' | 'not-completed' | 'withdrawn' | 'in-progress';
export type AcademicArea = 'Cybersecurity' | 'Networking' | 'Programming' | 'Systems' | 'Web / Database' | 'Computing Foundations';

export interface CourseRelation {
  type: 'case' | 'project';
  target: string;
  label: string;
}

export interface CourseRecord {
  id: string;
  code: string;
  title: string;
  credits: number;
  grade: string | null;
  status: CourseStatus;
  termId: string;
  area?: AcademicArea;
  featured?: boolean;
  relation?: CourseRelation;
}

export interface AcademicTerm {
  id: string;
  label: string;
  year: number;
  state: 'recorded' | 'in-progress';
  termGpa: string | null;
  courses: readonly CourseRecord[];
}

export interface AcademicRecognition {
  id: string;
  title: string;
  termId: string;
  description: string;
}
