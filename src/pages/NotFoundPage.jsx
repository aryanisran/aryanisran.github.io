import { SiteFooter } from '../components/SiteFooter';
import { SiteNav } from '../components/SiteNav';
import { NOT_FOUND_CONTENT } from '../data/siteContent';

export function NotFoundPage() {
  return (
    <>
      <SiteNav currentPage="404" />

      <main className="content static-page">
        <header className="static-page-header">
          <span className="hero-eyebrow">HTTP 404</span>
          <h1>{NOT_FOUND_CONTENT.title}</h1>
          <p className="static-lead">{NOT_FOUND_CONTENT.description}</p>
        </header>

        <section className="static-card">
          <h2>Helpful Resources</h2>
          <p>
            Navigate back to the portfolio showcase, trust anchor pages, or machine-readable agent
            endpoints below:
          </p>
          <ul className="static-list">
            {NOT_FOUND_CONTENT.links.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href="/404.md">Markdown Error Summary (404.md)</a>
            </li>
          </ul>
          <div className="static-actions">
            <a href="/" className="btn-primary">
              Return to Portfolio &rarr;
            </a>
            <a href="/llms.txt" className="btn-ghost">
              Agent Guide (llms.txt)
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
