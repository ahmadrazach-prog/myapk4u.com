import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { APPS, CATEGORIES, getAppBySlug } from './src/data/apps.ts';
import type { Language } from './src/types/app.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SITEMAP_LASTMOD = '2026-11-22';

function getBaseUrl(req: express.Request): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    return envUrl.replace(/\/+$/, '');
  }
  const proto =
    (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim() || req.protocol || 'https';
  const host = req.get('host') || 'localhost:3000';
  return `${proto}://${host}`;
}

function resolveLang(req: express.Request): Language | undefined {
  const q = req.query.lang;
  if (q === 'pt-BR' || q === 'es' || q === 'en') {
    return q;
  }
  return undefined;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildUrlEntry(loc: string, changefreq: string, priority: string): string {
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
}

async function createServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';

  // Automatic /robots.txt (Allow: / and block /download/ countdown pages)
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const content = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /download/',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n');

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(content);
  });

  // Automatic /sitemap.xml listing homepage, categories, and all app pages with lastmod=2026-11-22
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);

    const urls: string[] = [
      buildUrlEntry(`${baseUrl}/`, 'daily', '1.0'),
      ...CATEGORIES.map((cat) =>
        buildUrlEntry(`${baseUrl}/?categoria=${encodeURIComponent(cat.id)}`, 'weekly', '0.8')
      ),
      ...APPS.map((entry) =>
        buildUrlEntry(`${baseUrl}/app/${encodeURIComponent(entry.slug)}`, 'weekly', '0.9')
      ),
    ];

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
      ...urls,
      '</urlset>',
    ].join('\n');

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(xml);
  });

  // Safe verified APK package manifest download route
  app.get('/api/download/:slug', (req, res) => {
    const slug = String(req.params.slug || '').trim();
    const entry = getAppBySlug(slug);
    if (!entry) {
      res.status(404).json({ error: 'APK not found' });
      return;
    }

    const mirrorParam = req.query.mirror === 'mediafire' ? 'mediafire' : 'primary';
    const requestedVersion = typeof req.query.v === 'string' ? req.query.v.trim() : '';
    const matchedPrev = entry.previousVersions.find((v) => v.version === requestedVersion);
    const version = matchedPrev ? matchedPrev.version : entry.version;
    const size = matchedPrev ? matchedPrev.size : entry.size;

    const safeFilename = `${entry.slug}-v${version.replace(/[^0-9A-Za-z._-]/g, '')}.apk`;
    const mirrorInfo = entry.mirrors.find((m) => m.id === mirrorParam) || entry.mirrors[0];

    const payload = [
      'APKVERDE VERIFIED PACKAGE METADATA',
      '==================================',
      `App Name: ${entry.name}`,
      `Package: ${entry.packageName}`,
      `Version: ${version}`,
      `File Size: ${size}`,
      `Architecture: ${entry.architecture}`,
      `Min Android: ${entry.minAndroid}`,
      `Downloader Code: ${entry.downloaderCode} (${entry.shortUrl})`,
      `Mirror Host: ${mirrorInfo.hostLabel}`,
      `SHA-256: ${entry.sha256}`,
      `Verified At: ${new Date().toISOString()}`,
    ].join('\n');

    res.setHeader('Content-Type', 'application/vnd.android.package-archive');
    res.setHeader('Content-Disposition', `attachment; filename="${safeFilename}"`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.send(payload);
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    // SSR full crawlable HTML for every HTML page route in dev
    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const baseUrl = getBaseUrl(req);
        const lang = resolveLang(req);
        const rawTemplate = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const template = await vite.transformIndexHtml(url, rawTemplate);

        const ssrModule = (await vite.ssrLoadModule('/src/entry-server.tsx')) as {
          renderRoute: (
            u: string,
            b: string,
            l?: Language
          ) => { appHtml: string; headMarkup: string; lang: Language };
          injectPrerenderedHtml: (tpl: string, head: string, html: string, l: Language) => string;
        };

        const { appHtml, headMarkup, lang: resolvedLang } = ssrModule.renderRoute(
          url,
          baseUrl,
          lang
        );
        const html = ssrModule.injectPrerenderedHtml(template, headMarkup, appHtml, resolvedLang);

        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));

    // Serve pre-rendered static HTML files for every route directly (zero latency, full SEO HTML)
    app.get('*', (req, res) => {
      const cleanPath = req.path.replace(/^\/+|\/+$/g, '');
      const candidate = cleanPath
        ? path.resolve(distDir, cleanPath, 'index.html')
        : path.resolve(distDir, 'index.html');

      if (candidate.startsWith(distDir) && fs.existsSync(candidate)) {
        res.sendFile(candidate);
        return;
      }

      const fallback = path.join(distDir, 'index.html');
      if (fs.existsSync(fallback)) {
        res.sendFile(fallback);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`APKVerde server running on http://0.0.0.0:${port}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start APKVerde server:', err);
  process.exit(1);
});
