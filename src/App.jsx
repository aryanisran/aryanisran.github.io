import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FeaturedProject } from './components/FeaturedProject';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { Scene3D } from './components/Scene3D';
import { PORTFOLIO_INFO, PROJECTS } from './data/portfolio';
import { useMobileScrollFocus } from './hooks/useMobileScrollFocus';
import './index.css';

function App() {
  const [hoveredProjectId, setHoveredProjectId] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const leaveTimerRef = useRef(null);

  const scrollFocusedProjectId = useMobileScrollFocus(!selectedProjectId);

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
  const gridProjects = useMemo(
    () => (featuredProject ? PROJECTS.filter((p) => p.id !== featuredProject.id) : PROJECTS),
    [featuredProject],
  );

  return (
    <>
      <Scene3D activeProject={activeProject} />

      <nav className="navbar">
        <div className="nav-content">
          <a href="#home" className="nav-logo" aria-label="Go to top">
            <img src="/logo.png" alt="Aryan" />
            <span className="nav-brand">Aryan Isran</span>
          </a>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#projects">Works</a>
          </div>
        </div>
      </nav>

      <main className="content">
        <section id="home" className="hero">
          <span className="hero-eyebrow">{PORTFOLIO_INFO.about.title}</span>
          <h1>{PORTFOLIO_INFO.main.name}</h1>
          <h2>{PORTFOLIO_INFO.homepage.title}</h2>
          <p>{PORTFOLIO_INFO.about.description}</p>

          <div className="hero-cta-row">
            <a href="#projects" className="hero-cta">
              Explore Works &darr;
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
              <h2>Selected Works</h2>
              <p className="section-subtitle">
                Hover or tap any work to preview gameplay and shift the live 3D stage.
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

          <div className="projects-grid">
            {gridProjects.map((project) => (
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
      </main>

      <div
        className="stage-hud"
        style={{ '--accent': activeProject?.accentColor ?? '#4facfe' }}
        aria-live="polite"
      >
        <span className="stage-hud-dot" />
        <span className="stage-hud-label">
          3D Stage &middot; {activeProject ? activeProject.title : 'Interactive Orbit'}
        </span>
      </div>

      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </>
  );
}

export default App;
