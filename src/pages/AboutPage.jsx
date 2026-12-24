import { SiteFooter } from '../components/SiteFooter';
import { SiteNav } from '../components/SiteNav';
import { ABOUT_PAGE_CONTENT, SITE_CONFIG } from '../data/siteContent';

export function AboutPage() {
  return (
    <>
      <SiteNav currentPage="about" />

      <main className="content static-page">
        <header className="static-page-header">
          <span className="hero-eyebrow">{ABOUT_PAGE_CONTENT.eyebrow}</span>
          <h1>{ABOUT_PAGE_CONTENT.title}</h1>
          <p className="static-lead">{ABOUT_PAGE_CONTENT.lead}</p>
        </header>

        <div className="static-stack">
          {ABOUT_PAGE_CONTENT.sections.map((section) => (
            <section key={section.heading} className="static-card">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
              {section.bullets?.length > 0 && (
                <ul className="static-list">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="static-card">
            <h2>Quick links</h2>
            <p>
              Browse the projects on the homepage, inspect open-source repositories, or email me
              about May 2027 internships.
            </p>
            <div className="static-actions">
              <a href="/#projects" className="btn-primary">
                Browse selected projects &rarr;
              </a>
              <a href="/rovue/" className="btn-ghost">
                Rovue
              </a>
              <a href="/contact/" className="btn-ghost">
                Contact details
              </a>
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                GitHub ↗
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                LinkedIn ↗
              </a>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
