export type ProjectFilter = 'all' | 'security' | 'software' | 'web' | 'group';
export type ProjectVisual = 'service-path' | 'request-path' | 'anomaly' | 'notification' | 'file-tree';

export interface ProjectMedia {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectRecord {
  id: string;
  slug: string;
  index: string;
  name: string;
  shortName: string;
  classification: string;
  filters: readonly Exclude<ProjectFilter, 'all'>[];
  context: string;
  overview: string;
  workflow: string;
  technologies: readonly string[];
  demonstrates: readonly string[];
  repository: string | null;
  repositoryVisibility: 'public' | 'unavailable';
  collaboration?: string;
  relatedCase?: { lab: 'LAB04' | 'LAB05'; slug: 'lab04' | 'lab05' };
  media?: ProjectMedia;
  visual: ProjectVisual;
}
