import { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react';
import SiteFooter from './components/footer/SiteFooter.jsx';
import LiquidNavbar from './components/navigation/LiquidNavbar.jsx';
import HomePage from './pages/HomePage.jsx';

import './App.css';

const ProblemsPage = lazy(() => import('./pages/ProblemsPage.jsx'));
const problemsPath = /^\/problems\/?$/;

export default function App() {
  const [location, setLocation] = useState(() => new URL(window.location.href));
  const problemsPage = problemsPath.test(location.pathname);

  useEffect(() => {
    function syncLocation() {
      setLocation(new URL(window.location.href));
    }

    function navigate(event) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = event.composedPath().find((element) => element instanceof HTMLAnchorElement);
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self'))
        return;
      const next = new URL(link.href);
      if (next.origin !== window.location.origin || next.pathname === window.location.pathname)
        return;
      if (next.pathname !== '/' && !problemsPath.test(next.pathname)) return;

      event.preventDefault();
      window.history.pushState(null, '', next);
      syncLocation();
    }

    document.addEventListener('click', navigate);
    window.addEventListener('popstate', syncLocation);
    return () => {
      document.removeEventListener('click', navigate);
      window.removeEventListener('popstate', syncLocation);
    };
  }, []);

  useLayoutEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, [location]);

  return (
    <>
      <LiquidNavbar problemsPage={problemsPage} route={location} />
      <div hidden={problemsPage}>
        <HomePage />
        <SiteFooter />
      </div>
      {problemsPage && (
        <Suspense
          fallback={
            <main className="problems-page">
              <p className="wrap" role="status">
                Loading problems…
              </p>
            </main>
          }
        >
          <ProblemsPage />
        </Suspense>
      )}
    </>
  );
}
