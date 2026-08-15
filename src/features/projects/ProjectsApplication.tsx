import { useCallback, useEffect, useRef, useState } from 'react';
import { findProject } from '../../data/projects';
import type { ProjectRecord } from '../../lib/project-types';
import { usePortfolioSystem } from '../system/PortfolioSystem';
import { ProjectDetail } from './ProjectDetail';
import { ProjectDirectory } from './ProjectDirectory';

function projectSlugFromHash() {
  return window.location.hash.match(/^#app\/projects\/([^/]+)$/)?.[1] ?? null;
}

export default function ProjectsApplication() {
  const { reducedMotion, requestApplicationHandoff } = usePortfolioSystem();
  const [activeProject, setActiveProject] = useState<ProjectRecord | null>(() => findProject(projectSlugFromHash()));
  const titleRef = useRef<HTMLHeadingElement>(null);
  const directoryOrigin = useRef<HTMLButtonElement | null>(null);
  const directoryOriginId = useRef<string | null>(null);
  const restoreDirectoryFocus = useRef(false);
  const focusTitle = useCallback(() => window.requestAnimationFrame(() => window.requestAnimationFrame(() => titleRef.current?.focus({ preventScroll: true }))), []);

  useEffect(() => {
    titleRef.current?.setAttribute('tabindex', '-1');
    if (!activeProject && restoreDirectoryFocus.current) {
      restoreDirectoryFocus.current = false;
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
        const selector = directoryOriginId.current ? `[data-project-id="${directoryOriginId.current}"] .project-inspect` : '';
        (selector ? document.querySelector<HTMLButtonElement>(selector) : null)?.focus({ preventScroll: true });
      }));
      return;
    }
    focusTitle();
  }, [activeProject, focusTitle]);
  useEffect(() => {
    const historyChange = () => {
      const project = findProject(projectSlugFromHash());
      if (!project && directoryOrigin.current) restoreDirectoryFocus.current = true;
      setActiveProject(project);
    };
    window.addEventListener('popstate', historyChange);
    return () => window.removeEventListener('popstate', historyChange);
  }, []);

  const inspect = (project: ProjectRecord, origin: HTMLButtonElement) => {
    directoryOrigin.current = origin;
    directoryOriginId.current = project.id;
    const depth = (window.history.state?.portfolioDepth ?? 0) + 1;
    window.history.pushState({ portfolioNode: 'projects', projectDetail: true, projectDirectoryEntry: true, portfolioDepth: depth, portfolioNetworkOrigin: Boolean(window.history.state?.portfolioNetworkOrigin) }, '', `#app/projects/${project.slug}`);
    setActiveProject(project);
  };
  const select = (project: ProjectRecord) => {
    window.history.replaceState({ ...window.history.state, portfolioNode: 'projects', projectDetail: true }, '', `#app/projects/${project.slug}`);
    setActiveProject(project);
    document.querySelector('.application-shell')?.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };
  const directory = () => {
    restoreDirectoryFocus.current = true;
    if (window.history.state?.projectDirectoryEntry) window.history.back();
    else { window.history.replaceState({ portfolioNode: 'projects', portfolioDepth: window.history.state?.portfolioDepth }, '', '#app/projects'); setActiveProject(null); }
  };

  return <div className="projects-application">{activeProject ? <ProjectDetail project={activeProject} onDirectory={directory} onSelect={select} onEvidence={(slug) => requestApplicationHandoff('case-files', slug, `Opening ${slug.toUpperCase()} case file`)} titleRef={titleRef} /> : <ProjectDirectory onInspect={inspect} titleRef={titleRef} />}</div>;
}
