import { Capacitor } from '@capacitor/core';

const INTERNAL_HOSTS = new Set(['myapk4u.com', 'www.myapk4u.com', 'localhost', '127.0.0.1']);

/**
 * Returns true when running inside the compiled Capacitor Android or iOS shell.
 */
export function isNativeCapacitorApp(): boolean {
  try {
    return typeof window !== 'undefined' && Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

/**
 * Configures native Capacitor WebView behavior:
 * - Intercepts external links (Google Play, GitHub Releases, F-Droid, Amazon Appstore,
 *   external APK mirrors) so they open cleanly in the device system browser instead of
 *   trapping the user inside the embedded WebView.
 */
export function initCapacitorExternalLinks(): () => void {
  if (typeof window === 'undefined' || !isNativeCapacitorApp()) {
    return () => {};
  }

  const handleClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!anchor) return;

    const rawHref = anchor.getAttribute('href') || '';
    if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
      return;
    }

    try {
      const parsed = new URL(anchor.href, window.location.origin);
      const isExternalHost = !INTERNAL_HOSTS.has(parsed.hostname.toLowerCase());
      const isDirectApk = parsed.pathname.toLowerCase().endsWith('.apk');

      if (isExternalHost || isDirectApk) {
        event.preventDefault();
        window.open(parsed.toString(), '_system', 'noopener,noreferrer');
      }
    } catch {
      // Ignore malformed hrefs
    }
  };

  document.addEventListener('click', handleClick, true);
  return () => document.removeEventListener('click', handleClick, true);
}
