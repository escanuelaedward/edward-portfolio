import { useMemo, useState, type RefObject } from 'react';
import { projectFilters, projects } from '../../data/projects';
import type { ProjectFilter, ProjectRecord } from '../../lib/project-types';
import { ProjectSignal } from './ProjectSignal';

interface Props {
  onInspect: (project: ProjectRecord, origin: HTMLButtonElement) => void;
  titleRef: RefObject<HTMLHeadingElement | null>;
}

export function ProjectDirectory({ onInspect, titleRef }: Props) {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const visible = useMemo(() => filter === 'all' ? projects : projects.filter((project) => project.filters.includes(filter)), [filter]);

  return <section className="project-directory" aria-labelledby="application-title">
    <header className="project-directory-header">
      <div><span className="eyebrow">PROJECTS.NODE // REPOSITORY UPLINK</span><h1 id="application-title" ref={titleRef}>Project Directory</h1><p>Verified implementation records with direct paths to available source repositories.</p></div>
      <dl className="project-telemetry"><div><dt>SESSION</dt><dd>ACTIVE</dd></div><div><dt>SOURCE CONTROL</dt><dd>GITHUB / LOCAL</dd></div><div><dt>PROJECT RECORDS</dt><dd>05</dd></div></dl>
    </header>
    <div className="project-filter" role="group" aria-label="Filter projects">
      {projectFilters.map((item) => <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>)}
    </div>
    <p className="project-filter-result" aria-live="polite">{String(visible.length).padStart(2, '0')} RECORDS // {filter.toUpperCase()}</p>
    <div className="project-records">
      {visible.map((project) => <article className="project-record" data-project-id={project.id} key={project.id}>
        <div className="project-record-top"><span>{project.index} // REPOSITORY RECORD</span><span>{project.repositoryVisibility === 'public' ? 'UPLINK // AVAILABLE' : 'SOURCE // UNAVAILABLE'}</span></div>
        <div className="project-record-body"><div><p className="project-classification">{project.classification}</p><h2>{project.name}</h2><p className="project-context">{project.context}</p><ul className="project-tech-preview" aria-label="Technologies">{project.technologies.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}</ul></div><ProjectSignal type={project.visual} /></div>
        <div className="project-record-actions"><button className="project-inspect" type="button" onClick={(event) => onInspect(project, event.currentTarget)}>Inspect project</button>{project.repository ? <a href={project.repository} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} repository on GitHub in a new tab`}>Open repository ↗</a> : <span>SOURCE // PRIVATE / UNAVAILABLE</span>}</div>
      </article>)}
    </div>
  </section>;
}
