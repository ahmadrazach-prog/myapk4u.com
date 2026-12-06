import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getAppBySlug, getCategoryById } from './src/data/apps.ts';
import { getGuideBySlug } from './src/data/guides.ts';
import { getTrustPageBySlug } from './src/data/trustPages.ts';
import { SITE_URL } from './src/utils/seo.ts';
import type { Language } from './src/types/app.ts';
import { buildSitemapXml } from './src/utils/sitemap.ts';
import { resolveLegacy } from './src/utils/legacy.ts';
import { isTranslatedRoute, langFromPath, stripLangPrefix } from './src/utils/lang.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getBaseUrl(): string {
  const envUrl = process.env.SITE_URL?.trim();
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    return envUrl.replace(/\/+$/, '');
  }
  return SITE_URL;
}

function isKnownHtmlRoute(rawPath: string): boolean {
  const fullClean = (rawPath.split('?')[0] || '/').replace(/\/+$/, '') || '/';
  if (langFromPath(fullClean) === 'es' && !isTranslatedRoute(stripLangPrefix(fullClean), 'es')) return false;
  const clean = stripLangPrefix(fullClean);
  if (clean === '/') return true;
  if (clean.startsWith('/categoria/')) {
    const slug = decodeURIComponent(clean.slice('/categoria/'.length));
    return Boolean(getCategoryById(slug));
  }
  if (clean.startsWith('/app/')) {
    const slug = decodeURIComponent(clean.slice('/app/'.length));
    return Boolean(getAppBySlug(slug));
  }
  if (clean === '/guias') return true;
  if (clean === '/baixar-app') return true;
  if (clean.startsWith('/guias/')) {
    const slug = decodeURIComponent(clean.slice('/guias/'.length));
    return Boolean(getGuideBySlug(slug));
  }
  if (clean.startsWith('/download/')) {
    const slug = decodeURIComponent(clean.slice('/download/'.length));
    return Boolean(getAppBySlug(slug));
  }
  const singleSegment = clean.replace(/^\//, '');
  if (getTrustPageBySlug(singleSegment)) return true;
  return false;
}

async function createServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';

  // Automatic /robots.txt (Allow: / so Googlebot can discover noindex on /download/* pages)
  app.get('/robots.txt', (_req, res) => {
    const baseUrl = getBaseUrl();
    const content = [
      'User-agent: *',
      'Allow: /',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`,
      '',
    ].join('\n');

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(content);
  });

  // Legacy URLs: old modded-app pages -> 410 Gone; old ?categoria= and ?lang= URLs -> 301
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    const result = resolveLegacy(req.path, new URLSearchParams(req.url.split('?')[1] || ''));
    if (!result) return next();
    if (result.status === 410) {
      res.setHeader('X-Robots-Tag', 'noindex');
      res.status(410).type('text/plain; charset=utf-8').send('410 Gone');
      return;
    }
    res.redirect(301, result.location);
  });

  app.get('/es', (_req, res) => res.redirect(301, '/es/'));

  // /sitemap.xml: shared builder (src/utils/sitemap.ts), same output as the build
  app.get('/sitemap.xml', (_req, res) => {
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(buildSitemapXml(getBaseUrl()));
  });

  // Serve /llms.txt for AI search engines and crawler discovery
  app.get('/llms.txt', (_req, res) => {
    const llmsPath = path.resolve(__dirname, isProd ? 'dist/llms.txt' : 'public/llms.txt');
    if (fs.existsSync(llmsPath)) {
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.sendFile(llmsPath);
      return;
    }
    res.status(404).type('text/plain').send('llms.txt not generated yet.');
  });

  // Serve Web App Manifest with explicit MIME type
  app.get('/manifest.webmanifest', (_req, res) => {
    const manifestPath = path.resolve(
      __dirname,
      isProd ? 'dist/manifest.webmanifest' : 'public/manifest.webmanifest'
    );
    if (fs.existsSync(manifestPath)) {
      res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.sendFile(manifestPath);
      return;
    }
    res.status(404).end();
  });

  // Serve Service Worker with no-cache so browser updates pick up new versions cleanly
  app.get('/sw.js', (_req, res) => {
    const swPath = path.resolve(__dirname, isProd ? 'dist/sw.js' : 'public/sw.js');
    if (fs.existsSync(swPath)) {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Service-Worker-Allowed', '/');
      res.sendFile(swPath);
      return;
    }
    res.status(404).end();
  });

  // Direct APK hosting disabled: return 410 Gone with verified official links (never serve fake .apk files)
  app.get('/api/download/:slug', (req, res) => {
    const slug = String(req.params.slug || '').trim();
    const entry = getAppBySlug(slug);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.setHeader('Cache-Control', 'no-store');
    if (!entry) {
      res.status(404).json({ error: 'Application not found' });
      return;
    }
    res.status(410).json({
      error: 'Direct APK hosting is disabled. Use the verified official developer sources below.',
      app: entry.name,
      packageName: entry.packageName,
      officialLinks: entry.officialLinks || [],
    });
  });

  // Reinforce noindex, follow via HTTP header on all /download/* pages
  app.use('/download', (_req, res, next) => {
    res.setHeader('X-Robots-Tag', 'noindex, follow');
    next();
  });

  // Redirect legacy /categoria/<slug> without trailing slash -> /categoria/<slug>/
  app.get('/categoria/:slug', (req, res, next) => {
    if (!req.path.endsWith('/')) {
      const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
      res.redirect(301, `${req.path}/${qs}`);
      return;
    }
    next();
  });

  // Redirect /guias without trailing slash -> /guias/
  app.get('/guias', (req, res, next) => {
    if (!req.path.endsWith('/')) {
      const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
      res.redirect(301, `${req.path}/${qs}`);
      return;
    }
    next();
  });

  // Strip trailing slash via 301 on canonical non-trailing routes (Express runtime only; live Caddy needs separate config)
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const p = req.path;
    if (p.length > 1 && p.endsWith('/')) {
      const stripped = p.replace(/\/+$/, '');
      const keepsTrailingSlash =
        stripped === '/guias' || stripped === '/es' || /^\/categoria\/[^/]+$/i.test(stripped);
      if (!keepsTrailingSlash && isKnownHtmlRoute(stripped)) {
        const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
        res.redirect(301, `${stripped}${qs}`);
        return;
      }
    }
    next();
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
        const baseUrl = getBaseUrl();
        const rawTemplate = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const template = await vite.transformIndexHtml(url, rawTemplate);

        const ssrModule = (await vite.ssrLoadModule('/src/entry-server.tsx')) as {
          renderRoute: (
            u: string,
            b: string,
            l?: Language
          ) => { appHtml: string; headMarkup: string; lang: Language };
          injectPrerenderedHtml: (tpl: string, head: string, html: string, l?: Language) => string;
        };

        const { appHtml, headMarkup, lang } = ssrModule.renderRoute(url, baseUrl);
        const html = ssrModule.injectPrerenderedHtml(template, headMarkup, appHtml, lang);
        const status = isKnownHtmlRoute(url) ? 200 : 404;

        res.status(status).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false, redirect: false }));

    // Serve pre-rendered static HTML files for every route directly; serve 404.html on unknown paths
    app.get('*', (req, res) => {
      const cleanPath = req.path.replace(/^\/+|\/+$/g, '');
      const candidate = cleanPath
        ? path.resolve(distDir, cleanPath, 'index.html')
        : path.resolve(distDir, 'index.html');

      if (candidate.startsWith(distDir) && fs.existsSync(candidate)) {
        res.sendFile(candidate);
        return;
      }

      const notFoundFile = path.join(distDir, '404.html');
      if (fs.existsSync(notFoundFile)) {
        res.status(404).sendFile(notFoundFile);
        return;
      }

      const fallback = path.join(distDir, 'index.html');
      if (fs.existsSync(fallback)) {
        res.status(404).sendFile(fallback);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`MyAPK4U server running on http://0.0.0.0:${port}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start MyAPK4U server:', err);
  process.exit(1);
});
