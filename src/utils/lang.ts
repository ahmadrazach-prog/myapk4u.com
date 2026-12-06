import type { Language } from '../types/app.ts';

/**
 * Language launch plan: add a code to LAUNCHED_LANGS only once its pages are genuinely translated.
 *   Phase 1: pt-BR (root) + es (/es/ — home and app pages)
 *   Next:    pt-PT, de, fr, it ... the same way.
 */
export const DEFAULT_LANG: Language = 'pt-BR';
export const LAUNCHED_LANGS: Language[] = ['pt-BR', 'es'];

export function langFromPath(pathname: string): Language {
  return /^\/es(\/|$)/.test(pathname.split('?')[0] || '/') ? 'es' : DEFAULT_LANG;
}

export function stripLangPrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/es(?=\/|$)/, '');
  return stripped === '' ? '/' : stripped;
}

export function isTranslatedRoute(basePath: string, lang: Language): boolean {
  if (lang === DEFAULT_LANG) return true;
  if (lang !== 'es') return false;
  const clean = (basePath.split(/[?#]/)[0] || '/').replace(/\/+$/, '') || '/';
  return clean === '/' || /^\/app\/[^/]+$/.test(clean);
}

export function localizePath(path: string, lang: Language): string {
  const match = path.match(/^([^?#]*)(.*)$/);
  const pathOnly = match?.[1] || '/';
  const suffix = match?.[2] || '';
  const base = stripLangPrefix(pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`);
  if (lang === 'es' && isTranslatedRoute(base, 'es')) {
    return `/es${base === '/' ? '/' : base.replace(/\/+$/, '')}${suffix}`;
  }
  return `${base}${suffix}`;
}

export interface HreflangLink { hreflang: string; href: string }

export function hreflangAlternates(origin: string, basePath: string): HreflangLink[] {
  if (!isTranslatedRoute(basePath, 'es')) return [];
  const pt = `${origin}${localizePath(basePath, 'pt-BR')}`;
  const es = `${origin}${localizePath(basePath, 'es')}`;
  return [
    { hreflang: 'pt-BR', href: pt },
    { hreflang: 'es', href: es },
    { hreflang: 'x-default', href: pt },
  ];
}

export function ogLocale(lang: Language): string {
  return lang === 'es' ? 'es_ES' : 'pt_BR';
}
