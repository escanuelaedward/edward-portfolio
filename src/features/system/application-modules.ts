import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { NodeId } from '../../lib/portfolio-types';

type ApplicationModule = { default: ComponentType };

const imports = {
  'case-files': () => import('../case-files/CaseFilesApplication'),
  projects: () => import('../projects/ProjectsApplication'),
  experience: () => import('../experience/ExperienceApplication'),
  education: () => import('../education/EducationApplication'),
  capabilities: () => import('../capabilities/CapabilitiesApplication'),
  identity: () => import('../identity/IdentityApplication'),
} satisfies Record<NodeId, () => Promise<ApplicationModule>>;

const modulePromises: Partial<Record<NodeId, Promise<ApplicationModule>>> = {};

function loadApplication(nodeId: NodeId) {
  if (!modulePromises[nodeId]) {
    modulePromises[nodeId] = imports[nodeId]().catch((error: unknown) => {
      delete modulePromises[nodeId];
      throw error;
    });
  }
  return modulePromises[nodeId];
}

export const applicationModules = {
  'case-files': lazy(() => loadApplication('case-files')),
  projects: lazy(() => loadApplication('projects')),
  experience: lazy(() => loadApplication('experience')),
  education: lazy(() => loadApplication('education')),
  capabilities: lazy(() => loadApplication('capabilities')),
  identity: lazy(() => loadApplication('identity')),
} satisfies Record<NodeId, LazyExoticComponent<ComponentType>>;

export function preloadApplication(nodeId: NodeId) {
  void loadApplication(nodeId).catch(() => undefined);
}
