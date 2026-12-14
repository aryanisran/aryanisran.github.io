import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { resolveStaticRoute } from './lib/markdownNegotiation.js';
import { AboutPage } from './pages/AboutPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';
import { PrivacyPage } from './pages/PrivacyPage.jsx';
import { RovueCaseStudyPage } from './pages/RovueCaseStudyPage.jsx';

function renderRouteElement(routeKey) {
  switch (routeKey) {
    case 'rovue':
      return <RovueCaseStudyPage />;
    case 'about':
      return <AboutPage />;
    case 'contact':
      return <ContactPage />;
    case 'privacy':
      return <PrivacyPage />;
    case '404':
      return <NotFoundPage />;
    case 'home':
    default:
      return <App />;
  }
}

const rootEl = document.getElementById('root');
const { routeKey } = resolveStaticRoute(window.location.pathname);
const tree = <StrictMode>{renderRouteElement(routeKey)}</StrictMode>;

if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, tree);
} else {
  createRoot(rootEl).render(tree);
}
