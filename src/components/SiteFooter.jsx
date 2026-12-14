import { PORTFOLIO_INFO } from '../data/portfolio';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-identity">
          <p className="footer-name">{PORTFOLIO_INFO.main.name}</p>
          <p className="footer-meta">
            Software Developer · Real-Time Interactive Simulation · Singapore
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="/">Home</a>
          <a href="/rovue/">Rovue</a>
          <a href="/about/">About</a>
          <a href="/contact/">Contact</a>
          <a href="/privacy/">Privacy</a>
          <a href="/llms.txt">llms.txt</a>
          <a href="/llms-full.txt">llms-full.txt</a>
          <a href="/sitemap.xml">Sitemap</a>
          <a href={`mailto:${PORTFOLIO_INFO.main.email}`}>{PORTFOLIO_INFO.main.email}</a>
        </nav>
      </div>
    </footer>
  );
}
