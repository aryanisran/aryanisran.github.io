import { ProjectMedia } from './ProjectMedia';

export function FeaturedProject({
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
      className={`featured-card ${isActive ? 'is-active' : ''}`}
      data-project-id={project.id}
      style={{ '--accent': project.accentColor }}
      tabIndex={0}
      role="button"
      aria-label={`Inspect featured project ${project.title}`}
      onPointerEnter={() => onActivate(project.id)}
      onPointerLeave={onDeactivate}
      onFocus={() => onActivate(project.id)}
      onBlur={onDeactivate}
      onClick={() => onSelect(project)}
      onKeyDown={handleKeyDown}
    >
      <ProjectMedia project={project} isActive={isActive} />

      <div className="featured-card-body">
        <div className="featured-eyebrow">
          <span className="featured-badge">Featured Work</span>
          <span className="project-meta-text">
            {project.role} &middot; {project.team}
          </span>
        </div>

        <h3>{project.title}</h3>
        <p className="featured-description">{project.description}</p>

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
