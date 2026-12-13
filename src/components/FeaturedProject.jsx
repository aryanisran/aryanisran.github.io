import { ProjectMedia } from './ProjectMedia';

export function FeaturedProject({
  project,
  isActive,
  onActivate,
  onDeactivate,
  onSelect,
}) {
  const primaryLink = project.links?.[0];

  const handleCardClick = (e) => {
    if (e.target.closest('a, button')) return;
    onSelect(project);
  };

  const handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      onDeactivate();
    }
  };

  return (
    <article
      className={`featured-card ${isActive ? 'is-active' : ''}`}
      data-project-id={project.id}
      style={{ '--accent': project.accentColor }}
      onPointerEnter={() => onActivate(project.id)}
      onPointerLeave={onDeactivate}
      onFocus={() => onActivate(project.id)}
      onBlur={handleBlur}
      onClick={handleCardClick}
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
          <button
            type="button"
            className="card-inspect-btn"
            aria-label={`Inspect ${project.title} details`}
            onClick={() => onSelect(project)}
          >
            Details &rarr;
          </button>
          {primaryLink && (
            <a
              href={primaryLink.url}
              target="_blank"
              rel="noreferrer"
              className="card-external-link"
            >
              {primaryLink.label} ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
