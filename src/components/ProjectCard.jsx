import { ProjectMedia } from './ProjectMedia';

export function ProjectCard({
  project,
  isActive,
  onActivate,
  onDeactivate,
  onSelect,
}) {
  const links = project.links ?? [];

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
      id={project.id}
      className={`project-card ${isActive ? 'is-active' : ''}`}
      data-project-id={project.id}
      style={{ '--accent': project.accentColor }}
      onPointerEnter={() => onActivate(project.id)}
      onPointerLeave={onDeactivate}
      onFocus={() => onActivate(project.id)}
      onBlur={handleBlur}
      onClick={handleCardClick}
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

        {project.contribution && (
          <p className="project-contribution">{project.contribution}</p>
        )}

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
          {links.length > 0 && (
            <div className="project-card-links">
              {links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="card-external-link"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
