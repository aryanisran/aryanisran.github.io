import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';
import { PrivacyPage } from './pages/PrivacyPage.jsx';
import { RovueCaseStudyPage } from './pages/RovueCaseStudyPage.jsx';

export function renderRoute(routeKey) {
  let page;
  switch (routeKey) {
    case 'rovue':
      page = <RovueCaseStudyPage />;
      break;
    case 'about':
      page = <AboutPage />;
      break;
    case 'contact':
      page = <ContactPage />;
      break;
    case 'privacy':
      page = <PrivacyPage />;
      break;
    case '404':
      page = <NotFoundPage />;
      break;
    case 'home':
    default:
      page = <App />;
      break;
  }

  return renderToString(<StrictMode>{page}</StrictMode>);
}
