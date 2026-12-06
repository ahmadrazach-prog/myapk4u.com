import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App.tsx';
import { buildHeadMarkupForRoute, resolveDefaultLangForRoute } from './utils/seo.ts';
import type { Language } from './types/app.ts';

export interface RenderResult {
  appHtml: string;
  headMarkup: string;
  lang: Language;
}

/**
 * Renders any application route to complete static/SSR HTML + route-specific <head> SEO & JSON-LD.
 * Document <html lang="pt-BR"> is enforced across all pre-rendered pages.
 */
export function renderRoute(
  url: string,
  baseUrl: string,
  explicitLang?: Language
): RenderResult {
  const lang = explicitLang ?? resolveDefaultLangForRoute(url);

  const appHtml = renderToString(
    <StaticRouter location={url}>
      <AppShell initialLang={lang} />
    </StaticRouter>
  )
    .replace(/\bfetchPriority=/g, 'fetchpriority=')
    .replace(/\breferrerPolicy=/g, 'referrerpolicy=');

  const headMarkup = buildHeadMarkupForRoute(url, baseUrl, lang);

  return { appHtml, headMarkup, lang };
}

/**
 * Replaces the head SEO block and #root placeholder inside an HTML template,
 * enforcing <html lang="pt-BR"> on every pre-rendered page.
 */
export function injectPrerenderedHtml(
  template: string,
  headMarkup: string,
  appHtml: string,
  lang: Language = 'pt-BR'
): string {
  let output = template.replace(/<html\s+lang="[^"]*"/i, `<html lang="${lang}"`);

  const headBlockRegex = /<!--app-head-start-->[\s\S]*?<!--app-head-end-->/;
  if (headBlockRegex.test(output)) {
    output = output.replace(
      headBlockRegex,
      `<!--app-head-start-->\n    ${headMarkup}\n    <!--app-head-end-->`
    );
  }

  output = output.replace('<div id="root"><!--app-html--></div>', `<div id="root">${appHtml}</div>`);
  output = output.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  return output;
}
