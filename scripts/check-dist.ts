/**
 * Post-build SEO checks. Run: npm run build && npm run check
 * Exit 1 on hard errors; warnings are for manual review.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { LEGACY_GONE_SLUGS } from '../src/utils/legacy.ts';
import { VERIFIED_HASHES } from '../src/data/verifiedHashes.ts';

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const ORIGIN = 'https://myapk4u.com';
const errors: string[] = [];
const warnings: string[] = [];

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === 'assets' || e.name === 'downloads' ? [] : walk(full);
    return e.name === 'index.html' || e.name === '404.html' ? [full] : [];
  });
}
const text = (html: string) => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const pick = (html: string, re: RegExp) => html.match(re)?.[1]?.replace(/&amp;/g, '&').trim();
const PT_WORDS = [' Baixar ', ' Guias ', 'Dispositivos', ' não ', 'Sobre o Aplicativo', 'Perguntas Frequentes', 'Instalação rápida', ' você '];
const pages = new Map<string, string>();

for (const file of walk(DIST)) {
  const rel = '/' + path.relative(DIST, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  const url = rel === '/404.html' ? '/404' : rel === '/' ? '/' : rel.replace(/\/$/, '');
  const html = fs.readFileSync(file, 'utf-8');
  const robots = pick(html, /<meta name="robots" content="([^"]*)"/) || '';
  if (url.startsWith('/download/') || url === '/404') continue;
  if (/noindex/.test(robots)) { warnings.push(`${url}: noindex page`); continue; }
  pages.set(url, html);

  const title = pick(html, /<title>([^<]*)<\/title>/);
  const h1s = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)].map((m) => text(m[0]).trim());
  const canonical = pick(html, /<link rel="canonical" href="([^"]*)"/);
  const lang = pick(html, /<html lang="([^"]*)"/);
  const expected = ORIGIN + (url === '/' ? '/' : url);
  if (!title) errors.push(`${url}: missing <title>`);
  const metaDesc = pick(html, /<meta name="description" content="([^"]*)"/) || '';
  if (title && [...title].length > 60) errors.push(`${url}: title is ${[...title].length} chars (max 60): ${title}`);
  if (!metaDesc) errors.push(`${url}: missing meta description`);
  else if ([...metaDesc].length > 160) errors.push(`${url}: meta description is ${[...metaDesc].length} chars (max 160)`);
  else if ([...metaDesc].length < 70) warnings.push(`${url}: meta description only ${[...metaDesc].length} chars`);
  if (h1s.length !== 1) errors.push(`${url}: expected 1 <h1>, found ${h1s.length}`);
  else if (title && h1s[0].toLowerCase() === title.replace(/\s*\|\s*MyAPK4U$/i, '').toLowerCase()) warnings.push(`${url}: H1 equals title`);
  if (h1s[0] && /\|\s*MyAPK4U/i.test(h1s[0])) errors.push(`${url}: brand suffix inside H1`);
  if (canonical !== expected && canonical !== expected + '/') errors.push(`${url}: canonical ${canonical} != ${expected}`);
  if (url.startsWith('/es')) {
    if (lang !== 'es') errors.push(`${url}: <html lang> is ${lang}`);
    const hits = PT_WORDS.filter((w) => (' ' + text(html) + ' ').includes(w));
    if (hits.length) warnings.push(`${url}: Portuguese text on Spanish page → ${hits.join(' | ')}`);
  } else if (lang !== 'pt-BR') errors.push(`${url}: <html lang> is ${lang}`);

  const alts = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]);
  if (alts.length) {
    if (!alts.find(([, href]) => href === canonical)) errors.push(`${url}: hreflang cluster has no self-reference`);
    if (!alts.some(([l]) => l === 'x-default')) errors.push(`${url}: hreflang missing x-default`);
  }
  if (/aggregateRating/.test(html)) errors.push(`${url}: aggregateRating present`);
  const allowed = new Set(Object.values(VERIFIED_HASHES).map((v) => v.sha256));
  for (const h of text(html).match(/\b[a-f0-9]{64}\b/g) ?? []) {
    if (!allowed.has(h)) errors.push(`${url}: printed SHA-256 ${h.slice(0, 12)}… is not in verifiedHashes.ts`);
  }
  if (/testad[ao]s? (em|pela|pelo)|probad[ao]s? en/i.test(text(html))) warnings.push(`${url}: "tested on" wording`);
}

for (const [url, html] of pages) {
  for (const m of html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)) {
    const other = m[2].replace(ORIGIN, '') || '/';
    const otherHtml = pages.get(other) ?? pages.get(other.replace(/\/$/, ''));
    if (!otherHtml) errors.push(`${url}: hreflang points to ${other}, not a built page`);
    else if (!otherHtml.includes(`href="${ORIGIN}${url}"`) && !otherHtml.includes(`href="${ORIGIN}${url}/"`)) errors.push(`${url}: ${other} does not link back`);
  }
}

const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf-8');
const locs = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, '') || '/'));
for (const [url] of pages) if (!locs.has(url) && !locs.has(url + '/')) errors.push(`${url}: built but missing from sitemap`);
for (const loc of locs) if (!pages.has(loc) && !pages.has(loc.replace(/\/$/, '') || '/')) errors.push(`${loc}: in sitemap but not a built indexable page`);
for (const slug of LEGACY_GONE_SLUGS) if (sitemap.includes(slug) || fs.existsSync(path.join(DIST, 'app', slug))) errors.push(`legacy page still present: ${slug}`);

console.log(`Checked ${pages.size} indexable pages, ${locs.size} sitemap URLs.`);
warnings.forEach((w) => console.log('WARN ', w));
errors.forEach((e) => console.log('ERROR', e));
console.log(errors.length ? `\n${errors.length} error(s)` : '\nNo errors');
process.exit(errors.length ? 1 : 0);
