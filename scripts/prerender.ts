import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { APPS, CATEGORIES } from '../src/data/apps.ts';
import { GUIDES } from '../src/data/guides.ts';
import { TRUST_PAGE_LIST } from '../src/data/trustPages.ts';
import { MYAPK4U_MOBILE_APP } from '../src/data/mobileApp.ts';
import { injectPrerenderedHtml, renderRoute } from '../src/entry-server.tsx';
import { HOME_VERIFIED_LASTMOD, SITE_URL } from '../src/utils/seo.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function resolveSiteOrigin(): string {
  const raw = process.env.SITE_URL?.trim();
  if (raw && /^https?:\/\//i.test(raw)) {
    return raw.replace(/\/+$/, '');
  }
  return SITE_URL;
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
  const buildEntry = (
    loc: string,
    changefreq: string,
    priority: string,
    lastmod?: string
  ) => {
    const safeLoc = escapeXml(loc);
    return [
      '  <url>',
      `    <loc>${safeLoc}</loc>`,
      ...(lastmod ? [`    <lastmod>${escapeXml(lastmod)}</lastmod>`] : []),
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  };

  const urls = [
    buildEntry(`${origin}/`, 'daily', '1.0', HOME_VERIFIED_LASTMOD),
    ...CATEGORIES.map((cat) =>
      buildEntry(
        `${origin}/categoria/${encodeURIComponent(cat.slug)}/`,
        'weekly',
        '0.8',
        cat.lastModified
      )
    ),
    ...APPS.map((app) =>
      buildEntry(
        `${origin}/app/${encodeURIComponent(app.slug)}`,
        'weekly',
        '0.9',
        app.dateModified
      )
    ),
    buildEntry(`${origin}/guias/`, 'weekly', '0.85'),
    ...GUIDES.map((guide) =>
      buildEntry(
        `${origin}/guias/${encodeURIComponent(guide.slug)}`,
        'monthly',
        '0.85',
        guide.verifiedLastModified
      )
    ),
    buildEntry(
      `${origin}/baixar-app`,
      'monthly',
      '0.8',
      MYAPK4U_MOBILE_APP.verifiedLastModified
    ),
    ...TRUST_PAGE_LIST.map((page) =>
      buildEntry(`${origin}${page.path}`, 'monthly', '0.5', page.verifiedLastModified)
    ),
  ];

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

function buildRobotsTxt(origin: string): string {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}

function buildLlmsTxt(origin: string): string {
  const appLines = APPS.map(
    (app) =>
      `- [${app.name}](${origin}/app/${app.slug}) — Package: \`${app.packageName}\` | Developer: ${app.developer} | License: ${app.license['pt-BR']} | Version: v${app.version} | Category: ${app.category}`
  );

  const guideLines = GUIDES.map(
    (guide) =>
      `- [${guide.title}](${origin}/guias/${guide.slug}) — ${guide.summary}`
  );

  const categoryLines = CATEGORIES.map(
    (cat) => `- [${cat.label['pt-BR']}](${origin}/categoria/${cat.slug}/) — ${cat.description['pt-BR']}`
  );

  const trustLines = TRUST_PAGE_LIST.map(
    (page) => `- [${page.navLabel}](${origin}${page.path}) — ${page.metaDescription}`
  );

  return [
    '# MyAPK4U (myapk4u.com)',
    '',
    '> Diretório técnico independente em português do Brasil (pt-BR) dedicado exclusivamente a aplicativos Android, Android TV, TV Box e Amazon Fire TV Stick de código aberto (FOSS) e freeware oficial. O MyAPK4U publica fichas técnicas auditáveis com Package ID real, links para repositórios e lojas oficiais (GitHub Releases, F-Droid, Google Play, Amazon Appstore, Libretro), verificação de integridade SHA-256, dispositivos físicos testados e guias passo a passo — sem hospedar binários proprietários protegidos por direitos autorais, sem APKs modificados e sem avaliações fabricadas.',
    '',
    `- Site Principal: ${origin}/`,
    `- Idioma Editorial: pt-BR (Português do Brasil)`,
    `- Revisão P1 do Catálogo: ${HOME_VERIFIED_LASTMOD}`,
    `- Sitemap XML: ${origin}/sitemap.xml`,
    '',
    '## Categorias do Catálogo',
    '',
    ...categoryLines,
    '',
    `## Aplicativos Oficiais e Open Source Catalogados (${APPS.length})`,
    '',
    ...appLines,
    '',
    `## Central de Guias Técnicos e Solução de Problemas (${GUIDES.length} tutoriais)`,
    '',
    `- [Central de Guias Técnicos](${origin}/guias/) — Todos os tutoriais de instalação APK, verificação SHA-256, comparação de players e correção de erros no Android, TV Box e Fire TV Stick.`,
    ...guideLines,
    '',
    '## Web App Oficial (PWA para Android e iOS)',
    '',
    `- [Instalar Web App MyAPK4U (Android e iOS via PWA)](${origin}/baixar-app) — Instalação oficial via Progressive Web App (PWA) no Android (Chrome/Edge) e iPhone/iPad via Safari com guias em cache offline. Nenhum APK nativo próprio está publicado no momento.`,
    '',
    '## Transparência Editorial e Páginas Legais',
    '',
    ...trustLines,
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
  let template = fs.readFileSync(templatePath, 'utf-8');

  // Ensure PWA manifest and Apple standalone Web App meta tags are always present in pre-rendered HTML
  const requiredPwaHeadTags: Array<[RegExp, string]> = [
    [/rel="manifest"/i, '<link rel="manifest" href="/manifest.webmanifest" />'],
    [/name="mobile-web-app-capable"/i, '<meta name="mobile-web-app-capable" content="yes" />'],
    [/name="apple-mobile-web-app-capable"/i, '<meta name="apple-mobile-web-app-capable" content="yes" />'],
    [
      /name="apple-mobile-web-app-status-bar-style"/i,
      '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />',
    ],
    [/name="apple-mobile-web-app-title"/i, '<meta name="apple-mobile-web-app-title" content="MyAPK4U" />'],
    [
      /rel="apple-touch-icon"/i,
      '<link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon-180.png" />',
    ],
  ];
  const missingPwaTags = requiredPwaHeadTags
    .filter(([pattern]) => !pattern.test(template))
    .map(([, tag]) => tag);
  if (missingPwaTags.length > 0) {
    template = template.replace('</head>', `    ${missingPwaTags.join('\n    ')}\n  </head>`);
  }

  const routesToPrerender: Array<{ url: string; outFile: string }> = [
    { url: '/', outFile: path.join(DIST_DIR, 'index.html') },
    ...CATEGORIES.map((cat) => ({
      url: `/categoria/${cat.slug}/`,
      outFile: path.join(DIST_DIR, 'categoria', cat.slug, 'index.html'),
    })),
    ...APPS.map((app) => ({
      url: `/app/${app.slug}`,
      outFile: path.join(DIST_DIR, 'app', app.slug, 'index.html'),
    })),
    ...APPS.map((app) => ({
      url: `/download/${app.slug}`,
      outFile: path.join(DIST_DIR, 'download', app.slug, 'index.html'),
    })),
    { url: '/guias/', outFile: path.join(DIST_DIR, 'guias', 'index.html') },
    ...GUIDES.map((guide) => ({
      url: `/guias/${guide.slug}`,
      outFile: path.join(DIST_DIR, 'guias', guide.slug, 'index.html'),
    })),
    { url: '/baixar-app', outFile: path.join(DIST_DIR, 'baixar-app', 'index.html') },
    ...TRUST_PAGE_LIST.map((page) => ({
      url: page.path,
      outFile: path.join(DIST_DIR, page.slug, 'index.html'),
    })),
    { url: '/404', outFile: path.join(DIST_DIR, '404.html') },
  ];

  // Clean stale route directories without touching dist/downloads/
  for (const dirName of ['app', 'categoria', 'download', 'guias', 'baixar-app']) {
    fs.rmSync(path.join(DIST_DIR, dirName), { recursive: true, force: true });
  }

  for (const route of routesToPrerender) {
    const { appHtml, headMarkup } = renderRoute(route.url, origin);
    const finalHtml = injectPrerenderedHtml(template, headMarkup, appHtml);
    fs.mkdirSync(path.dirname(route.outFile), { recursive: true });
    fs.writeFileSync(route.outFile, finalHtml, 'utf-8');
  }

  // Ensure dist/downloads/ directory exists for direct APK hosting under Caddy
  fs.mkdirSync(path.join(DIST_DIR, 'downloads'), { recursive: true });
  const publicGitkeep = path.join(PUBLIC_DIR, 'downloads', '.gitkeep');
  const distGitkeep = path.join(DIST_DIR, 'downloads', '.gitkeep');
  if (fs.existsSync(publicGitkeep) && !fs.existsSync(distGitkeep)) {
    fs.copyFileSync(publicGitkeep, distGitkeep);
  }

  // Generate clean static /public/sitemap.xml, /public/robots.txt, /public/llms.txt and mirror into dist/
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  const sitemapXml = buildSitemapXml(origin);
  const robotsTxt = buildRobotsTxt(origin);
  const llmsTxt = buildLlmsTxt(origin);

  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsTxt, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), llmsTxt, 'utf-8');

  console.log(
    `[prerender] Pre-rendered ${routesToPrerender.length} static HTML routes (including /baixar-app, /guias/ + ${GUIDES.length} guides, ${APPS.length} apps, ${CATEGORIES.length} categories, trust pages & /404.html) and generated sitemap.xml, robots.txt & llms.txt.`
  );
}

main();
