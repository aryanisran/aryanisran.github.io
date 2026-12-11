import { ProjectMedia } from './ProjectMedia';

export function ProjectCard({
  project,
  isActive,
  onActivate,
  onDeactivate,
  onSelect,
}) {
  const primaryLink = project.links?.[0];

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(project);
    }
  };

  return (
    <article
      className={`project-card ${isActive ? 'is-active' : ''}`}
      data-project-id={project.id}
      style={{ '--accent': project.accentColor }}
      tabIndex={0}
      role="button"
      aria-label={`Inspect ${project.title}`}
      onPointerEnter={() => onActivate(project.id)}
      onPointerLeave={onDeactivate}
      onFocus={() => onActivate(project.id)}
      onBlur={onDeactivate}
      onClick={() => onSelect(project)}
      onKeyDown={handleKeyDown}
    >
      <ProjectMedia project={project} isActive={isActive} />

      <div className="project-card-body">
        <div className="project-eyebrow">
          <span>{project.role}</span>
          <span className="eyebrow-sep">·</span>
          <span>{project.team}</span>
        </div>

        <h3>{project.title}</h3>
        <p className="project-tagline">{project.tagline}</p>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span className="tag-pill" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <div className="project-card-footer">
          <span className="card-inspect-hint">Details &rarr;</span>
          {primaryLink && (
            <a
              href={primaryLink.url}
              target="_blank"
              rel="noreferrer"
              className="card-external-link"
              onClick={(e) => e.stopPropagation()}
            >
              {primaryLink.label} ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
