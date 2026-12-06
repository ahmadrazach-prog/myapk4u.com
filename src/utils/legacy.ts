/**
 * Legacy URLs from the previous version of the site.
 *  - Old modded/unofficial app pages: 410 Gone.
 *  - Old ?categoria= listing URLs: 301 to /categoria/<slug>/.
 *  - Old ?lang= switcher URLs: 301 to the real language URL.
 * deploy/Caddyfile.snippet mirrors these rules for the production web server.
 */
export const LEGACY_GONE_SLUGS = [
  'spotify-premium-apk', 'unitv-apk', 'youcine-apk', 'tv-express-apk', 'redplay-apk',
  'my-family-cinema-mfc-apk', 'eppi-cinema-apk', 'futemax-tv-apk', 'magis-tv-apk', 'xuper-tv-apk',
] as const;

export const LEGACY_CATEGORY_MAP: Record<string, string> = {
  'streaming-tv': '/categoria/streaming-oficial/',
  'musica-audio': '/categoria/players-de-midia/',
  'tvbox-smarttv': '/categoria/tv-box-fire-stick/',
  ferramentas: '/categoria/codigo-aberto/',
};

export type LegacyResult = { status: 301; location: string } | { status: 410 } | null;

export function resolveLegacy(pathname: string, query: URLSearchParams): LegacyResult {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const m = clean.match(/^(?:\/es)?\/(?:app|download)\/([^/]+)$/);
  if (m && (LEGACY_GONE_SLUGS as readonly string[]).includes(decodeURIComponent(m[1]))) {
    return { status: 410 };
  }
  const cat = query.get('categoria');
  if (clean === '/' && cat && LEGACY_CATEGORY_MAP[cat]) {
    return { status: 301, location: LEGACY_CATEGORY_MAP[cat] };
  }
  if (query.has('lang')) {
    const wantsEs = query.get('lang') === 'es';
    const translated = clean === '/' || /^\/app\/[^/]+$/.test(clean);
    const target = wantsEs && translated ? `/es${clean === '/' ? '/' : clean}` : clean;
    return { status: 301, location: target };
  }
  return null;
}
