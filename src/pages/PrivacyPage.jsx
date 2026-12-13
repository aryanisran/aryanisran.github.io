import { SiteFooter } from '../components/SiteFooter';
import { SiteNav } from '../components/SiteNav';
import { PRIVACY_PAGE_CONTENT, SITE_CONFIG } from '../data/siteContent';

export function PrivacyPage() {
  return (
    <>
      <SiteNav currentPage="privacy" />

      <main className="content static-page">
        <header className="static-page-header">
          <span className="hero-eyebrow">{PRIVACY_PAGE_CONTENT.eyebrow}</span>
          <h1>{PRIVACY_PAGE_CONTENT.title}</h1>
          <p className="static-lead">{PRIVACY_PAGE_CONTENT.lead}</p>
          <p className="static-meta-line">
            Last updated: <time dateTime={PRIVACY_PAGE_CONTENT.lastUpdated}>{PRIVACY_PAGE_CONTENT.lastUpdated}</time>
          </p>
        </header>

        <div className="static-stack">
          {PRIVACY_PAGE_CONTENT.sections.map((section) => (
            <section key={section.heading} className="static-card">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </section>
          ))}

          <section className="static-card">
            <h2>Privacy Contact</h2>
            <p>
              If you have questions regarding this Privacy Policy or wish to request deletion of
              previous email correspondence, contact{' '}
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>.
            </p>
            <div className="static-actions">
              <a href="/" className="btn-primary">
                Back to Homepage &rarr;
              </a>
              <a href="/contact/" className="btn-ghost">
                Contact Page
              </a>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
