import { useEffect, useRef, useState } from 'react';

function KineticFallback({ theme, title }) {
  switch (theme) {
    case 'rhythm':
      return (
        <div className="kinetic-art kinetic-rhythm" aria-label={title}>
          <div className="kinetic-ring" />
          <div className="eq-bars">
            {Array.from({ length: 12 }, (_, idx) => (
              <span key={idx} style={{ '--i': idx }} />
            ))}
          </div>
          <span className="kinetic-glyph">SYNC · BEAT</span>
        </div>
      );
    case 'rocket':
      return (
        <div className="kinetic-art kinetic-rocket" aria-label={title}>
          <div className="orbit-grid" />
          <svg viewBox="0 0 120 120" className="kinetic-svg" aria-hidden="true">
            <path
              d="M60 16 C75 34 78 58 74 80 L46 80 C42 58 45 34 60 16 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <path d="M46 66 L32 82 L46 80 Z" fill="currentColor" opacity="0.5" />
            <path d="M74 66 L88 82 L74 80 Z" fill="currentColor" opacity="0.5" />
            <circle cx="60" cy="48" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <path d="M52 84 L60 104 L68 84" fill="currentColor" opacity="0.85" />
          </svg>
          <span className="kinetic-glyph">LD49 · WEBGL</span>
        </div>
      );
    case 'gba-rocket':
      return (
        <div className="kinetic-art kinetic-gba" aria-label={title}>
          <div className="scanlines" />
          <div className="gba-bezel">
            <div className="gba-screen-dots" />
            <span className="gba-pixel-label">BUTANO · C++</span>
          </div>
          <span className="kinetic-glyph">240×160 · GBA</span>
        </div>
      );
    case 'gba-snake':
      return (
        <div className="kinetic-art kinetic-snake" aria-label={title}>
          <div className="scanlines" />
          <div className="snake-grid-cells">
            <span className="snake-cell s1" />
            <span className="snake-cell s2" />
            <span className="snake-cell s3" />
            <span className="snake-cell s4" />
            <span className="snake-cell s5" />
            <span className="snake-food" />
          </div>
          <span className="kinetic-glyph">TONC · C · GBA</span>
        </div>
      );
    case 'jam-blade':
      return (
        <div className="kinetic-art kinetic-blade" aria-label={title}>
          <div className="blade-spinner">
            <span />
            <span />
            <span />
            <span />
          </div>
          <span className="kinetic-glyph">OUT OF CONTROL</span>
        </div>
      );
    case 'dds-arena':
      return (
        <div className="kinetic-art kinetic-vr" aria-label={title}>
          <div className="kinetic-ring" />
          <span className="kinetic-glyph">DDS · SECURITY</span>
        </div>
      );
    case 'spatial-partitioning':
      return (
        <div className="kinetic-art kinetic-vr" aria-label={title}>
          <div className="kinetic-ring" />
          <span className="kinetic-glyph">KD-TREE · BVH</span>
        </div>
      );
    case 'venue':
      return (
        <div className="kinetic-art kinetic-vr" aria-label={title}>
          <div className="kinetic-ring" />
          <span className="kinetic-glyph">VULKAN · 3D VENUE</span>
        </div>
      );
    case 'vr':
    default:
      return (
        <div className="kinetic-art kinetic-vr" aria-label={title}>
          <div className="kinetic-ring" />
          <span className="kinetic-glyph">6DOF · VR</span>
        </div>
      );
  }
}

export function ProjectMedia({
  project,
  isActive = false,
  alwaysPlayVideo = false,
  priority = false,
}) {
  const { media, title, accentColor } = project;
  const videoRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [animImgFailed, setAnimImgFailed] = useState(false);

  const youtubePoster = media?.youtubeId
    ? `https://i.ytimg.com/vi/${media.youtubeId}/hqdefault.jpg`
    : null;
  const staticPoster = media?.poster || youtubePoster;
  const shouldPlayVideo = Boolean(media?.video && (isActive || alwaysPlayVideo));
  const shouldPlayAnimated = Boolean((isActive || alwaysPlayVideo) && media?.animatedImage);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (shouldPlayVideo) {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } else {
      videoEl.pause();
    }
  }, [shouldPlayVideo]);

  return (
    <div
      className={`project-media ${isActive ? 'is-active' : ''}`}
      style={{ '--accent': accentColor }}
    >
      {media?.video && staticPoster && !imgFailed ? (
        <>
          <img
            className="project-media-el"
            src={staticPoster}
            alt={`${title} visual preview`}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            onError={() => setImgFailed(true)}
          />
          {shouldPlayVideo && (
            <video
              ref={videoRef}
              className="project-media-el project-media-video is-visible"
              src={media.video}
              autoPlay
              muted
              loop
              playsInline
              preload="none"
            />
          )}
        </>
      ) : media?.video ? (
        <video
          ref={videoRef}
          className="project-media-el"
          src={media.video}
          poster={staticPoster || undefined}
          muted
          loop
          playsInline
          preload="none"
        />
      ) : staticPoster && !imgFailed ? (
        <>
          <img
            className="project-media-el"
            src={staticPoster}
            alt={`${title} visual preview`}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            onError={() => setImgFailed(true)}
          />
          {shouldPlayAnimated && !animImgFailed && (
            <img
              className="project-media-el project-media-animated"
              src={media.animatedImage}
              alt=""
              aria-hidden="true"
              onError={() => setAnimImgFailed(true)}
            />
          )}
        </>
      ) : shouldPlayAnimated && !animImgFailed ? (
        <img
          className="project-media-el"
          src={media.animatedImage}
          alt={`${title} visual preview`}
          onError={() => setAnimImgFailed(true)}
        />
      ) : (
        <KineticFallback theme={media?.fallbackTheme} title={title} />
      )}

      <div className="project-media-scrim" />
    </div>
  );
}
