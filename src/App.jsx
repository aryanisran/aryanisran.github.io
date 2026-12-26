import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ClientScene3D } from './components/ClientScene3D';
import { FeaturedProject } from './components/FeaturedProject';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { SiteFooter } from './components/SiteFooter';
import { SiteNav } from './components/SiteNav';
import githubContributions from './data/githubContributions.json';
import { PORTFOLIO_INFO, PROJECTS } from './data/portfolio';
import { useCoarsePointer } from './hooks/useCoarsePointer';
import { useMobileScrollFocus } from './hooks/useMobileScrollFocus';
import './index.css';

function App() {
  const [hoveredProjectId, setHoveredProjectId] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [hoveredContributionDay, setHoveredContributionDay] = useState(null);
  const leaveTimerRef = useRef(null);

  const isCoarsePointer = useCoarsePointer();
  const scrollFocusedProjectId = useMobileScrollFocus(!selectedProjectId);

  useEffect(() => {
    const rawHash = window.location.hash;
    if (!rawHash || rawHash.length <= 1) return undefined;

    let targetId;
    try {
      targetId = decodeURIComponent(rawHash.slice(1));
    } catch {
      targetId = rawHash.slice(1);
    }

    const frameId = requestAnimationFrame(() => {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'auto' });
      }
    });

    return () => cancelAnimationFrame(frameId);
  }, []);

  useEffect(
    () => () => {
      if (leaveTimerRef.current) {
        clearTimeout(leaveTimerRef.current);
      }
    },
    [],
  );

  const handleActivate = useCallback((projectId) => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setHoveredProjectId(projectId);
  }, []);

  const handleDeactivate = useCallback(() => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
    }
    leaveTimerRef.current = setTimeout(() => {
      setHoveredProjectId(null);
    }, 75);
  }, []);

  const handleSelect = useCallback((project) => {
    setSelectedProjectId(project.id);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  const selectedProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId],
  );

  const hoveredProject = useMemo(
    () => PROJECTS.find((p) => p.id === hoveredProjectId) ?? null,
    [hoveredProjectId],
  );

  const scrollFocusedProject = useMemo(
    () => PROJECTS.find((p) => p.id === scrollFocusedProjectId) ?? null,
    [scrollFocusedProjectId],
  );

  const activeProject = selectedProject ?? hoveredProject ?? scrollFocusedProject ?? null;
  const featuredProject = useMemo(
    () => PROJECTS.find((p) => p.featured) ?? null,
    [],
  );
  const primaryProjects = useMemo(
    () => PROJECTS.filter((p) => !p.featured && p.tier === 'primary'),
    [],
  );
  const moreProjects = useMemo(
    () => PROJECTS.filter((p) => !p.featured && p.tier !== 'primary'),
    [],
  );

  const stageHudLabel = activeProject
    ? activeProject.title
    : !isCoarsePointer && hoveredContributionDay
      ? `${hoveredContributionDay.date} · ${hoveredContributionDay.count} ${
          hoveredContributionDay.count === 1 ? 'contribution' : 'contributions'
        }`
      : `GitHub Forest · ${githubContributions.totalContributions.toLocaleString(
          'en-US',
        )} contributions (1y)`;

  return (
    <>
      <ClientScene3D
        activeProject={activeProject}
        onHoverDay={setHoveredContributionDay}
      />

      <SiteNav currentPage="home" />

      <main className="content">
        <section id="home" className="hero">
          <span className="hero-eyebrow">{PORTFOLIO_INFO.internship.availabilityBadge}</span>
          <h1>{PORTFOLIO_INFO.main.name}</h1>
          <h2>{PORTFOLIO_INFO.homepage.title}</h2>
          <p>{PORTFOLIO_INFO.about.description}</p>

          <dl className="internship-meta-strip">
            <div>
              <dt>Internship period</dt>
              <dd>{PORTFOLIO_INFO.internship.period}</dd>
            </div>
            <div>
              <dt>Expected graduation</dt>
              <dd>{PORTFOLIO_INFO.internship.graduation}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{PORTFOLIO_INFO.internship.location}</dd>
            </div>
          </dl>

          <div className="hero-cta-row">
            <a href="#projects" className="hero-cta">
              Explore projects &darr;
            </a>
            <a href="/rovue/" className="btn-ghost">
              Rovue &rarr;
            </a>
            <div className="socials">
              <a href={PORTFOLIO_INFO.socials.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={PORTFOLIO_INFO.socials.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={`mailto:${PORTFOLIO_INFO.main.email}`}>Email</a>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-header">
            <div>
              <h2>Selected projects</h2>
              <p className="section-subtitle">
                Real-time graphics, engine tooling, and systems programming projects. Hover or tap a
                card to preview video and update the 3D stage.
              </p>
            </div>
          </div>

          {featuredProject && (
            <FeaturedProject
              project={featuredProject}
              isActive={activeProject?.id === featuredProject.id}
              onActivate={handleActivate}
              onDeactivate={handleDeactivate}
              onSelect={handleSelect}
            />
          )}

          <div className="projects-grid projects-grid--primary">
            {primaryProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isActive={activeProject?.id === project.id}
                onActivate={handleActivate}
                onDeactivate={handleDeactivate}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </section>

        <section id="more-projects" className="section section-more-projects">
          <div className="section-header">
            <div>
              <h2>More projects</h2>
              <p className="section-subtitle">
                Networking, spatial partitioning, AI simulation, CLI tools, VR, Game Boy Advance
                homebrew, and game jam entries.
              </p>
            </div>
          </div>

          <div className="projects-grid">
            {moreProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isActive={activeProject?.id === project.id}
                onActivate={handleActivate}
                onDeactivate={handleDeactivate}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </section>

        <aside className="personal-note" aria-label="Personal interests">
          <p>{PORTFOLIO_INFO.personalNote}</p>
        </aside>
      </main>

      <SiteFooter />

      <div
        className="stage-hud"
        style={{ '--accent': activeProject?.accentColor ?? '#4facfe' }}
        aria-label={`3D Stage: ${stageHudLabel}`}
        aria-live="polite"
      >
        <span className="stage-hud-dot" aria-hidden="true" />
        <span className="stage-hud-label">{stageHudLabel}</span>
      </div>

      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </>
  );
}

export default App;
