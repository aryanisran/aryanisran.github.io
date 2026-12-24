import { useEffect, useRef } from 'react';
import { ProjectMedia } from './ProjectMedia';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR));
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocus && previousFocus.isConnected) {
        previousFocus.focus();
      }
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
        ref={dialogRef}
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-topbar">
          <div className="modal-meta">
            <span className="modal-role-pill">{project.role}</span>
            <span className="modal-team-text">{project.team}</span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            ✕
          </button>
        </div>

        <div className="modal-media-stage">
          {youtubeEmbedUrl ? (
            <iframe
              className="modal-iframe"
              src={youtubeEmbedUrl}
              title={`${project.title} video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : media?.video ? (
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
          ) : (
            <ProjectMedia project={project} isActive alwaysPlayVideo />
          )}
        </div>

        <div className="modal-body">
          <h2 id="modal-project-title">{project.title}</h2>
          <p className="modal-description">{project.description}</p>
          {project.contribution && (
            <p className="project-contribution">{project.contribution}</p>
          )}

          {project.highlights?.length > 0 && (
            <div className="modal-highlights">
              <h3>Key contributions</h3>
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
            {project.caseStudyUrl && (
              <a href={project.caseStudyUrl} className="btn-primary">
                Read technical case study &rarr;
              </a>
            )}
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
