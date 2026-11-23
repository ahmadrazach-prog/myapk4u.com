import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { APPS, CATEGORIES } from '../src/data/apps.ts';
import { injectPrerenderedHtml, renderRoute } from '../src/entry-server.tsx';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const SITEMAP_LASTMOD = '2026-11-22';

function resolveSiteOrigin(): string {
  const raw = process.env.APP_URL?.trim();
  if (raw && /^https?:\/\//i.test(raw)) {
    return raw.replace(/\/+$/, '');
  }
  return 'https://apkverde.com.br';
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSitemapXml(origin: string): string {
  const buildEntry = (loc: string, changefreq: string, priority: string) => {
    const safeLoc = escapeXml(loc);
    const sep = loc.includes('?') ? '&amp;' : '?';
    return [
      '  <url>',
      `    <loc>${safeLoc}</loc>`,
      `    <lastmod>${SITEMAP_LASTMOD}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      `    <xhtml:link rel="alternate" hreflang="pt-BR" href="${safeLoc}${sep}lang=pt-BR" />`,
      `    <xhtml:link rel="alternate" hreflang="es" href="${safeLoc}${sep}lang=es" />`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${safeLoc}${sep}lang=en" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${safeLoc}" />`,
      '  </url>',
    ].join('\n');
  };

  const urls = [
    buildEntry(`${origin}/`, 'daily', '1.0'),
    ...CATEGORIES.map((cat) =>
      buildEntry(`${origin}/?categoria=${encodeURIComponent(cat.id)}`, 'weekly', '0.8')
    ),
    ...APPS.map((app) =>
      buildEntry(`${origin}/app/${encodeURIComponent(app.slug)}`, 'weekly', '0.9')
    ),
  ];

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

function buildRobotsTxt(origin: string): string {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /download/',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}

function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('dist/index.html not found. Run `vite build` before pre-rendering.');
    process.exit(1);
  }

  const origin = resolveSiteOrigin();
  const template = fs.readFileSync(templatePath, 'utf-8');

  const routesToPrerender: Array<{ url: string; outFile: string }> = [
    { url: '/', outFile: path.join(DIST_DIR, 'index.html') },
    ...APPS.map((app) => ({
      url: `/app/${app.slug}`,
      outFile: path.join(DIST_DIR, 'app', app.slug, 'index.html'),
    })),
    ...APPS.map((app) => ({
      url: `/download/${app.slug}`,
      outFile: path.join(DIST_DIR, 'download', app.slug, 'index.html'),
    })),
  ];

  for (const route of routesToPrerender) {
    const { appHtml, headMarkup, lang } = renderRoute(route.url, origin);
    const finalHtml = injectPrerenderedHtml(template, headMarkup, appHtml, lang);
    fs.mkdirSync(path.dirname(route.outFile), { recursive: true });
    fs.writeFileSync(route.outFile, finalHtml, 'utf-8');
  }

  // Generate static /public/sitemap.xml & /public/robots.txt and mirror into dist/
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  const sitemapXml = buildSitemapXml(origin);
  const robotsTxt = buildRobotsTxt(origin);

  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');

  console.log(
    `[prerender] Pre-rendered ${routesToPrerender.length} static HTML routes and generated sitemap.xml & robots.txt (lastmod=${SITEMAP_LASTMOD}).`
  );
}

main();
