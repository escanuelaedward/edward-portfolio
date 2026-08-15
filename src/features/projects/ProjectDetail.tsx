import type { RefObject } from 'react';
import { projects } from '../../data/projects';
import type { ProjectRecord } from '../../lib/project-types';
import { ProjectSignal } from './ProjectSignal';

interface Props {
  project: ProjectRecord;
  onDirectory: () => void;
  onSelect: (project: ProjectRecord) => void;
  onEvidence: (slug: 'lab04' | 'lab05') => void;
  titleRef: RefObject<HTMLHeadingElement | null>;
}

export function ProjectDetail({ project, onDirectory, onSelect, onEvidence, titleRef }: Props) {
  return <article className="project-detail" aria-labelledby="application-title">
    <nav className="project-detail-nav" aria-label="Project records"><button type="button" onClick={onDirectory}>← Project directory</button><label><span>Project record</span><select value={project.slug} onChange={(event) => { const selected = projects.find((item) => item.slug === event.target.value); if (selected) onSelect(selected); }}>{projects.map((item) => <option value={item.slug} key={item.id}>{item.index} — {item.shortName}</option>)}</select></label></nav>
    <header className="project-detail-header"><span className="eyebrow">PROJECT // {project.index} · VERIFIED SOURCE</span><p className="project-classification">{project.classification}</p><h1 id="application-title" ref={titleRef}>{project.name}</h1><p className="project-context">{project.context}</p></header>
    <div className="project-detail-grid">
      <div className="project-detail-content">
        {project.collaboration && <aside className="project-collaboration"><strong>GROUP PROJECT</strong><p>{project.collaboration}</p></aside>}
        <section><span className="project-section-id">01 // OVERVIEW</span><h2>Project overview</h2><p>{project.overview}</p></section>
        <section><span className="project-section-id">02 // IMPLEMENTATION</span><h2>Implementation / workflow</h2><p>{project.workflow}</p></section>
        <section><span className="project-section-id">03 // TECHNOLOGIES</span><h2>Source-supported stack</h2><ul className="project-token-list">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul></section>
        <section><span className="project-section-id">04 // DEMONSTRATES</span><h2>What this demonstrates</h2><ul className="project-demonstrates">{project.demonstrates.map((item) => <li key={item}>{item}</li>)}</ul></section>
      </div>
      <aside className="project-source-panel"><ProjectSignal type={project.visual} />{project.media && <figure><img src={project.media.src} alt={project.media.alt} /><figcaption>{project.media.caption}</figcaption></figure>}<div className="project-source-state"><span>SOURCE UPLINK</span><strong>{project.repositoryVisibility === 'public' ? 'PUBLIC // AVAILABLE' : 'PRIVATE / UNAVAILABLE'}</strong></div>{project.repository ? <a className="project-primary-link" href={project.repository} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} repository on GitHub in a new tab`}>Open repository ↗</a> : <p className="project-unavailable">No public repository link is currently available.</p>}{project.relatedCase && <div className="project-related"><span>RELATED EVIDENCE</span><strong>{project.relatedCase.lab} // CASE FILE</strong><button type="button" onClick={() => onEvidence(project.relatedCase!.slug)}>Open case file →</button></div>}</aside>
    </div>
  </article>;
}
