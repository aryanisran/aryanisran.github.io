export function SiteNav({ currentPage = 'home' }) {
  const isHome = currentPage === 'home';

  return (
    <nav className="navbar" aria-label="Primary navigation">
      <div className="nav-content">
        <a
          href={isHome ? '#home' : '/'}
          className="nav-logo"
          aria-label="Aryan bin Mohamed Isran, go to top"
        >
          <img src="/logo.png" alt="Aryan bin Mohamed Isran" />
          <span className="nav-brand">Aryan Isran</span>
        </a>
        <div className="nav-links">
          <a href={isHome ? '#home' : '/'} aria-current={isHome ? 'page' : undefined}>
            Home
          </a>
          <a href={isHome ? '#projects' : '/#projects'}>Projects</a>
          <a href="/rovue/" aria-current={currentPage === 'rovue' ? 'page' : undefined}>
            Rovue
          </a>
          <a href="/about/" aria-current={currentPage === 'about' ? 'page' : undefined}>
            About
          </a>
          <a href="/contact/" aria-current={currentPage === 'contact' ? 'page' : undefined}>
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
