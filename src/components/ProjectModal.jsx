import { useEffect } from 'react';
import { ProjectMedia } from './ProjectMedia';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { media } = project;
  const youtubeEmbedUrl = media?.youtubeId
    ? `https://www.youtube-nocookie.com/embed/${media.youtubeId}?rel=0`
    : media?.youtubePlaylistId
      ? `https://www.youtube-nocookie.com/embed/videoseries?list=${media.youtubePlaylistId}`
      : null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={onClose}
      style={{ '--accent': project.accentColor }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-topbar">
          <div className="modal-meta">
            <span className="modal-role-pill">{project.role}</span>
            <span className="modal-team-text">{project.team}</span>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            ✕
          </button>
        </div>

        <div className="modal-media-stage">
          {media?.video ? (
            <video
              className="modal-video"
              src={media.video}
              poster={media.poster || undefined}
              controls
              autoPlay
              muted
              loop
              playsInline
            />
          ) : youtubeEmbedUrl ? (
            <iframe
              className="modal-iframe"
              src={youtubeEmbedUrl}
              title={`${project.title} video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <ProjectMedia project={project} isActive alwaysPlayVideo />
          )}
        </div>

        <div className="modal-body">
          <h2 id="modal-project-title">{project.title}</h2>
          <p className="modal-description">{project.description}</p>

          {project.highlights?.length > 0 && (
            <div className="modal-highlights">
              <h3>Key Contributions</h3>
              <ul>
                {project.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="project-tags">
            {project.tags.map((tag) => (
              <span className="tag-pill" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          <div className="modal-actions">
            {project.links?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                {link.label} &rarr;
              </a>
            ))}
            <button type="button" className="btn-ghost" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
