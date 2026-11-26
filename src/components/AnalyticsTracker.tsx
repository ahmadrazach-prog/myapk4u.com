import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { trackSpaPageView } from '../utils/analytics.ts';

/**
 * Tracks subsequent client-side React Router pathname navigations in GA4.
 * Intentionally skips the initial mount so it never duplicates the initial
 * page_view fired by gtag('config', 'G-0VP0GJ235Q') in index.html.
 * Also ignores query-string-only updates (e.g., live search typing on /?q=...)
 * so keystrokes do not generate spurious page_view events.
 */
export function AnalyticsTracker() {
  const location = useLocation();
  const previousPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    const currentPathname = location.pathname;

    // First mount: initial page_view is already handled by gtag('config', ...) in index.html
    if (previousPathnameRef.current === null) {
      previousPathnameRef.current = currentPathname;
      return;
    }

    // Same pathname (e.g., hash jump or query parameter update): skip duplicate page_view
    if (previousPathnameRef.current === currentPathname) {
      return;
    }

    previousPathnameRef.current = currentPathname;

    // Defer to the next animation frame so page-level useSEO() updates document.title first
    const rafId = window.requestAnimationFrame(() => {
      trackSpaPageView(currentPathname, document.title);
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [location.pathname]);

  return null;
}
