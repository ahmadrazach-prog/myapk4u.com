export const GA4_MEASUREMENT_ID = 'G-0VP0GJ235Q';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export interface ApkDownloadEventParams {
  apk_name: string;
  apk_category: string;
  file_type: string;
  page_location: string;
}

/**
 * Sends a GA4 `page_view` event for subsequent client-side SPA pathname changes.
 * Uses clean pathname-only URLs (no query strings/PII) and the updated document.title.
 * Called by AnalyticsTracker only AFTER initial load so it never duplicates the
 * initial page_view sent by gtag('config', 'G-0VP0GJ235Q') in index.html.
 */
export function trackSpaPageView(pagePath: string, pageTitle: string): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  const cleanPath = pagePath.split('?')[0].split('#')[0] || '/';
  const cleanLocation = `${window.location.origin}${cleanPath}`;

  window.gtag('event', 'page_view', {
    page_path: cleanPath,
    page_location: cleanLocation,
    page_title: pageTitle,
  });
}

/**
 * Sends the custom GA4 `apk_download` event strictly when a user initiates an actual
 * APK download action. Never includes personally identifiable information (PII).
 */
export function trackApkDownload(params: ApkDownloadEventParams): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  const safeLocation = params.page_location.split('?')[0].split('#')[0];

  window.gtag('event', 'apk_download', {
    apk_name: params.apk_name,
    apk_category: params.apk_category,
    file_type: params.file_type,
    page_location: safeLocation,
  });
}
