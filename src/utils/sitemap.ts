import { APPS, CATEGORIES } from '../data/apps.ts';
import { GUIDES } from '../data/guides.ts';
import { TRUST_PAGE_LIST } from '../data/trustPages.ts';
import { MYAPK4U_MOBILE_APP } from '../data/mobileApp.ts';
import { HOME_VERIFIED_LASTMOD } from './seo.ts';
import { hreflangAlternates, localizePath } from './lang.ts';

const esc = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

function entry(origin: string, loc: string, changefreq: string, priority: string, lastmod?: string, basePath?: string): string {
  const alternates = basePath
    ? hreflangAlternates(origin, basePath).map(
        (a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}" />`
      )
    : [];
  return [
    '  <url>',
    `    <loc>${esc(`${origin}${loc}`)}</loc>`,
    ...(lastmod ? [`    <lastmod>${esc(lastmod)}</lastmod>`] : []),
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    ...alternates,
    '  </url>',
  ].join('\n');
}

/** Single source of truth for sitemap.xml (build + dev server). lastmod only when verified. */
export function buildSitemapXml(origin: string): string {
  const both = (basePath: string, cf: string, pr: string, lastmod?: string): string[] => [
    entry(origin, localizePath(basePath, 'pt-BR'), cf, pr, lastmod, basePath),
    entry(origin, localizePath(basePath, 'es'), cf, pr, lastmod, basePath),
  ];
  const urls = [
    ...both('/', 'daily', '1.0', HOME_VERIFIED_LASTMOD),
    ...CATEGORIES.map((c) => entry(origin, `/categoria/${encodeURIComponent(c.slug)}/`, 'weekly', '0.8', c.lastModified)),
    ...APPS.flatMap((a) => both(`/app/${encodeURIComponent(a.slug)}`, 'weekly', '0.9', a.dateModified)),
    entry(origin, '/guias/', 'weekly', '0.85'),
    ...GUIDES.map((g) => entry(origin, `/guias/${encodeURIComponent(g.slug)}`, 'monthly', '0.85', g.verifiedLastModified)),
    entry(origin, '/baixar-app', 'monthly', '0.8', MYAPK4U_MOBILE_APP.verifiedLastModified),
    ...TRUST_PAGE_LIST.map((p) => entry(origin, p.path, 'monthly', '0.5', p.verifiedLastModified)),
  ];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}
