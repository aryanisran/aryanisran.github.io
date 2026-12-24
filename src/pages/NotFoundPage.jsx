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
          <h2>Site links</h2>
          <p>
            Go back to the homepage, the Rovue case study, or the machine-readable files below.
          </p>
          <ul className="static-list">
            {NOT_FOUND_CONTENT.links.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href="/404.md">Markdown error summary (404.md)</a>
            </li>
          </ul>
          <div className="static-actions">
            <a href="/" className="btn-primary">
              Return to homepage &rarr;
            </a>
            <a href="/llms.txt" className="btn-ghost">
              Agent guide (llms.txt)
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
