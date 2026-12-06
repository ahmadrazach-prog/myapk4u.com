import { useEffect } from 'react';
import type { AppEntry, Language } from '../types/app.ts';
import type { GuideEntry } from '../types/guide.ts';
import { getAppBySlug, getCategoryById } from '../data/apps.ts';
import { getGuideBySlug, GUIDES } from '../data/guides.ts';
import { getTrustPageBySlug } from '../data/trustPages.ts';
import { getCurrentMonthYear, TRANSLATIONS } from '../data/translations.ts';

import { MYAPK4U_MOBILE_APP } from '../data/mobileApp.ts';
import { hreflangAlternates, langFromPath, localizePath, ogLocale, stripLangPrefix } from './lang.ts';

export const SITE_NAME = 'MyAPK4U';
export const SITE_DOMAIN = 'myapk4u.com';
export const SITE_URL = 'https://myapk4u.com';
export const HOME_VERIFIED_LASTMOD = '2026-11-28';
export const HOME_SEO_TITLE = 'MyAPK4U — Baixar APK Grátis para Android, TV Box e Fire TV';
export const HOME_SEO_DESCRIPTION =
  'Encontre aplicativos Android gratuitos para TV Box e Fire TV Stick, consulte fontes oficiais de download e siga nossos guias de instalação em português.';
export const HOME_SEO_TITLE_ES = 'MyAPK4U — Descargar APK gratis para Android, TV Box y Fire TV';
export const HOME_SEO_DESCRIPTION_ES =
  'Encuentra aplicaciones Android gratuitas para TV Box y Fire TV Stick, consulta las fuentes oficiales de descarga y sigue nuestras guías de instalación.';
export const GUIDES_HUB_TITLE = 'Guias Técnicos de APK, TV Box e Fire TV Stick | MyAPK4U';
export const GUIDES_HUB_DESCRIPTION =
  'Tutoriais práticos em português para instalar APKs no Fire TV Stick e TV Box sem Play Store, conferir hash SHA-256, resolver erro ao analisar pacote e atualizar apps open-source.';
export const MOBILE_APP_PAGE_TITLE = 'Instalar Web App MyAPK4U (Android e iOS via PWA) | MyAPK4U';
export const MOBILE_APP_PAGE_DESCRIPTION =
  'Instale o Web App oficial MyAPK4U (PWA) no Android (Chrome/Edge) ou no iPhone e iPad via Safari para consultar fontes oficiais de download, códigos Downloader e guias offline.';

export interface SEOConfig {
  title: string;
  description: string;
  path: string;
  lang?: Language;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown>[];
  noIndex?: boolean;
}

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

function upsertLink(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeJsonLd(obj: Record<string, unknown>): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

/**
 * Normalizes canonical paths:
 * - '/' stays '/'
 * - '/categoria/<slug>' always includes trailing slash '/categoria/<slug>/'
 * - Other paths strip trailing slashes
 */
export function normalizeCanonicalPath(rawPath: string): string {
  const pathOnly = (rawPath.split('?')[0] || '/').trim() || '/';
  if (pathOnly === '/') return '/';
  if (/^\/es\/?$/.test(pathOnly)) return '/es/';
  if (pathOnly.startsWith('/es/')) return `/es${normalizeCanonicalPath(pathOnly.slice(3))}`;
  const withoutTrailing = pathOnly.replace(/\/+$/, '') || '/';
  if (withoutTrailing === '/guias') {
    return '/guias/';
  }
  if (/^\/categoria\/[^/]+$/i.test(withoutTrailing)) {
    return `${withoutTrailing}/`;
  }
  return withoutTrailing;
}

/**
 * Dynamic Technical SEO Engine (Client-side updates on SPA navigation):
 * Keeps <html lang="pt-BR">, self-referencing canonical URL, OpenGraph,
 * Twitter cards, and clean JSON-LD schemas synchronized with static pre-rendered HTML.
 * Zero hreflang tags are emitted while only pt-BR pages are maintained.
 */
export function useSEO(config: SEOConfig) {
  useEffect(() => {
    const origin = SITE_URL;
    const effLang: Language = config.lang ?? 'pt-BR';
    const basePath = normalizeCanonicalPath(stripLangPrefix(config.path));
    const canonicalPath = localizePath(basePath, effLang);
    const canonicalUrl = `${origin}${canonicalPath}`;
    const ogImageUrl = `${origin}/images/og-banner.jpg`;

    document.title = config.title;
    document.documentElement.lang = effLang;

    upsertMeta('meta[name="description"]', { name: 'description', content: config.description });
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: config.noIndex ? 'noindex, follow' : 'index, follow',
    });

    // OpenGraph
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: config.title });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: config.description,
    });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: config.ogType || 'website' });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: ogLocale(effLang) });
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: SITE_NAME });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: ogImageUrl });

    // Twitter Cards
    upsertMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: config.title });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: config.description,
    });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImageUrl });

    // Self-referencing canonical URL (skip on 404/noindex error routes if needed)
    upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });

    // hreflang: only pages that exist in both languages get a cluster
    document.head
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((node) => node.remove());
    hreflangAlternates(origin, basePath).forEach(({ hreflang, href }) => {
      const link = document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', hreflang);
      link.setAttribute('href', href);
      document.head.appendChild(link);
    });

    // Replace dynamically managed JSON-LD scripts
    document.head
      .querySelectorAll('script[data-myapk4u-jsonld="true"]')
      .forEach((node) => node.remove());

    if (config.jsonLd && config.jsonLd.length > 0) {
      config.jsonLd.forEach((schema) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-myapk4u-jsonld', 'true');
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      });
    }
  }, [config.title, config.description, config.path, config.ogType, config.noIndex, config.jsonLd]);
}

/**
 * Resolves the UI language for route rendering.
 * Document <html lang="pt-BR"> is always enforced across all pre-rendered pages.
 */
export function resolveDefaultLangForRoute(rawUrl: string): Language {
  return langFromPath(rawUrl.split('?')[0] || '/');
}

/**
 * Builds clean Schema.org SoftwareApplication JSON-LD for app detail pages.
 * Contains name, operatingSystem, applicationCategory, softwareVersion,
 * dateModified (2026-11-25), and offers (BRL 0) — with ZERO aggregateRating fields.
 */
export function buildSoftwareAppSchema(
  app: AppEntry,
  lang: Language,
  origin: string = SITE_URL
): Record<string, unknown> {
  const categoryMap: Record<string, string> = {
    'tv-box-fire-stick': 'UtilitiesApplication',
    'players-de-midia': 'MultimediaApplication',
    'codigo-aberto': 'UtilitiesApplication',
    'streaming-oficial': 'MultimediaApplication',
  };

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    operatingSystem: `${app.minAndroid}, Android TV, Fire OS`,
    applicationCategory: categoryMap[app.category] || 'MultimediaApplication',
    softwareVersion: app.version,
    ...(app.dateModified ? { dateModified: app.dateModified } : {}),
    fileSize: app.size,
    url: `${origin}${localizePath(`/app/${app.slug}`, lang)}`,
    inLanguage: lang,
    description: app.metaDescription?.[lang] || app.summary[lang],
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'BRL',
    },
  };
}

/**
 * Builds Schema.org FAQPage JSON-LD for app detail pages.
 */
export function buildFAQSchema(app: AppEntry, lang: Language): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: app.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question[lang],
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer[lang],
      },
    })),
  };
}

/**
 * Builds Schema.org BreadcrumbList JSON-LD matching the visible breadcrumb path.
 */
export function buildBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Builds Schema.org Organization JSON-LD for the homepage.
 */
export function buildOrganizationSchema(origin: string = SITE_URL): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    alternateName: SITE_DOMAIN,
    url: origin,
    logo: `${origin}/favicon.ico`,
    email: 'contato@myapk4u.com',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'contato@myapk4u.com',
      availableLanguage: ['Portuguese'],
    },
  };
}

/**
 * Builds Schema.org WebSite JSON-LD with SearchAction for the homepage.
 */
export function buildWebsiteSchema(
  origin: string = SITE_URL,
  description: string = HOME_SEO_DESCRIPTION
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: SITE_DOMAIN,
    url: origin,
    inLanguage: 'pt-BR',
    description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${origin}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * Builds Schema.org CollectionPage JSON-LD for the /guias/ tutorial hub.
 */
export function buildGuidesHubSchema(origin: string = SITE_URL): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: GUIDES_HUB_TITLE,
    description: GUIDES_HUB_DESCRIPTION,
    url: `${origin}/guias/`,
    inLanguage: 'pt-BR',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: GUIDES.map((guide, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: guide.title,
        url: `${origin}/guias/${guide.slug}`,
      })),
    },
  };
}

/**
 * Builds Schema.org HowTo JSON-LD for technical tutorial pages (/guias/<slug>).
 * Emits dateModified only when verifiedLastModified is present.
 */
export function buildHowToSchema(
  guide: GuideEntry,
  origin: string = SITE_URL
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: guide.title,
    description: guide.metaDescription,
    inLanguage: 'pt-BR',
    totalTime: guide.totalTimeIso,
    ...(guide.verifiedLastModified ? { dateModified: guide.verifiedLastModified } : {}),
    url: `${origin}/guias/${guide.slug}`,
    step: guide.steps.map((step, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: step.name,
      text: step.text,
      url: `${origin}/guias/${guide.slug}#passo-a-passo`,
    })),
  };
}

/**
 * Builds Schema.org FAQPage JSON-LD for technical tutorial pages (/guias/<slug>).
 */
export function buildGuideFAQSchema(guide: GuideEntry): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * Builds Schema.org WebApplication JSON-LD for the dedicated /baixar-app PWA page.
 */
export function buildMobileAppPageSchema(origin: string = SITE_URL): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'MyAPK4U',
    alternateName: 'MyAPK4U Web App (PWA)',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Android (Chrome / Edge PWA), iOS / iPadOS (Safari Web App)',
    browserRequirements: 'Requer navegador moderno com suporte a Progressive Web App (PWA)',
    dateModified: MYAPK4U_MOBILE_APP.verifiedLastModified,
    url: `${origin}/baixar-app`,
    installUrl: `${origin}/baixar-app`,
    inLanguage: 'pt-BR',
    description: MOBILE_APP_PAGE_DESCRIPTION,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: origin,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'BRL',
    },
  };
}

/**
 * Generates complete static/SSR <head> SEO HTML markup (title, meta description,
 * robots, self-referencing canonical, OpenGraph, Twitter, and JSON-LD scripts) for any route.
 * Zero hreflang tags are emitted; all pages use pt-BR HTML metadata conventions.
 */
export function buildHeadMarkupForRoute(
  rawUrl: string,
  baseUrl: string = SITE_URL,
  explicitLang?: Language
): string {
  const cleanOrigin = baseUrl.replace(/\/+$/, '');
  const canonicalPath = normalizeCanonicalPath(rawUrl);
  const lang: Language = explicitLang ?? resolveDefaultLangForRoute(rawUrl);
  const basePath = stripLangPrefix(canonicalPath);
  const pathNoTrailing = basePath === '/' ? '/' : basePath.replace(/\/+$/, '');
  const loc = (p: string) => `${cleanOrigin}${localizePath(p, lang)}`;
  const t = TRANSLATIONS[lang];
  const { month, year } = getCurrentMonthYear(lang);

  let title = HOME_SEO_TITLE;
  let description = HOME_SEO_DESCRIPTION;
  let ogType: 'website' | 'article' = 'website';
  let noIndex = false;
  let schemas: Record<string, unknown>[] = [];

  if (pathNoTrailing === '/') {
    title = lang === 'es' ? HOME_SEO_TITLE_ES : HOME_SEO_TITLE;
    description = lang === 'es' ? HOME_SEO_DESCRIPTION_ES : HOME_SEO_DESCRIPTION;
    schemas = [
      buildOrganizationSchema(cleanOrigin),
      buildWebsiteSchema(cleanOrigin, description),
    ];
  } else if (pathNoTrailing.startsWith('/categoria/')) {
    const catSlug = decodeURIComponent(pathNoTrailing.slice('/categoria/'.length));
    const category = getCategoryById(catSlug);
    if (category) {
      title = category.seoTitle;
      description = category.metaDescription;
      schemas = [
        buildBreadcrumbSchema([
          { name: 'Início', url: loc('/') },
          { name: category.label['pt-BR'], url: `${cleanOrigin}/categoria/${category.slug}/` },
        ]),
      ];
    } else {
      title = `Página Não Encontrada (404) | ${SITE_NAME}`;
      description = 'A categoria solicitada não foi encontrada no MyAPK4U.';
      noIndex = true;
    }
  } else if (pathNoTrailing.startsWith('/app/')) {
    const slug = decodeURIComponent(pathNoTrailing.slice('/app/'.length));
    const app = getAppBySlug(slug);
    if (app) {
      const category = getCategoryById(app.category);
      const dynamicH1 = `${t.appDetail.h1Prefix} ${app.name} v${app.version} ${t.appDetail.h1Updated} ${month} ${year}`;
      title = app.seoTitle?.[lang] ? app.seoTitle[lang] : `${dynamicH1} | ${SITE_NAME}`;
      description = app.metaDescription?.[lang] || app.summary[lang];
      ogType = 'article';
      const breadcrumbs = [
        { name: t.appDetail.breadcrumbHome, url: loc('/') },
        ...(category
          ? [
              {
                name: category.label[lang],
                url: `${cleanOrigin}/categoria/${category.slug}/`,
              },
            ]
          : []),
        { name: app.name, url: loc(`/app/${app.slug}`) },
      ];
      schemas = [
        buildSoftwareAppSchema(app, lang, cleanOrigin),
        buildFAQSchema(app, lang),
        buildBreadcrumbSchema(breadcrumbs),
      ];
    } else {
      title = `Página Não Encontrada (404) | ${SITE_NAME}`;
      description = t.appDetail.notFoundDesc;
      noIndex = true;
    }
  } else if (pathNoTrailing === '/guias') {
    title = GUIDES_HUB_TITLE;
    description = GUIDES_HUB_DESCRIPTION;
    schemas = [
      buildGuidesHubSchema(cleanOrigin),
      buildBreadcrumbSchema([
        { name: 'Início', url: loc('/') },
        { name: 'Guias Técnicos', url: `${cleanOrigin}/guias/` },
      ]),
    ];
  } else if (pathNoTrailing.startsWith('/guias/')) {
    const guideSlug = decodeURIComponent(pathNoTrailing.slice('/guias/'.length));
    const guide = getGuideBySlug(guideSlug);
    if (guide) {
      title = guide.seoTitle;
      description = guide.metaDescription;
      ogType = 'article';
      schemas = [
        buildHowToSchema(guide, cleanOrigin),
        buildGuideFAQSchema(guide),
        buildBreadcrumbSchema([
          { name: 'Início', url: loc('/') },
          { name: 'Guias Técnicos', url: `${cleanOrigin}/guias/` },
          { name: guide.shortTitle, url: `${cleanOrigin}/guias/${guide.slug}` },
        ]),
      ];
    } else {
      title = `Página Não Encontrada (404) | ${SITE_NAME}`;
      description = 'O guia técnico solicitado não foi encontrado no MyAPK4U.';
      noIndex = true;
    }
  } else if (pathNoTrailing.startsWith('/download/')) {
    const slug = decodeURIComponent(pathNoTrailing.slice('/download/'.length));
    const app = getAppBySlug(slug);
    noIndex = true;
    if (app) {
      const category = getCategoryById(app.category);
      title = `${t.downloadPage.breadcrumbDownload} ${app.name} v${app.version} | ${SITE_NAME}`;
      description = app.metaDescription?.[lang] || app.summary[lang];
      const breadcrumbs = [
        { name: t.appDetail.breadcrumbHome, url: loc('/') },
        ...(category
          ? [{ name: category.label[lang], url: `${cleanOrigin}/categoria/${category.slug}/` }]
          : []),
        { name: app.name, url: loc(`/app/${app.slug}`) },
        { name: t.downloadPage.breadcrumbDownload, url: `${cleanOrigin}/download/${app.slug}` },
      ];
      schemas = [buildBreadcrumbSchema(breadcrumbs)];
    } else {
      title = `Página Não Encontrada (404) | ${SITE_NAME}`;
      description = t.appDetail.notFoundDesc;
    }
  } else if (pathNoTrailing === '/baixar-app') {
    title = MOBILE_APP_PAGE_TITLE;
    description = MOBILE_APP_PAGE_DESCRIPTION;
    schemas = [
      buildMobileAppPageSchema(cleanOrigin),
      buildBreadcrumbSchema([
        { name: 'Início', url: loc('/') },
        { name: 'Instalar Web App', url: `${cleanOrigin}/baixar-app` },
      ]),
    ];
  } else {
    const trustSlug = pathNoTrailing.replace(/^\//, '');
    const trustPage = getTrustPageBySlug(trustSlug);
    if (trustPage) {
      title = trustPage.seoTitle;
      description = trustPage.metaDescription;
      schemas = [
        buildBreadcrumbSchema([
          { name: 'Início', url: loc('/') },
          { name: trustPage.breadcrumbLabel, url: `${cleanOrigin}${trustPage.path}` },
        ]),
      ];
    } else {
      title = `Página Não Encontrada (404) | ${SITE_NAME}`;
      description =
        'A página solicitada não existe ou foi movida. Volte para o catálogo principal do MyAPK4U.';
      noIndex = true;
    }
  }

  const canonicalUrl = `${cleanOrigin}${canonicalPath}`;
  const alternates = hreflangAlternates(cleanOrigin, pathNoTrailing);
  const ogImageUrl = `${cleanOrigin}/images/og-banner.jpg`;
  const robotsValue = noIndex ? 'noindex, follow' : 'index, follow';
  const gscVerificationToken =
    typeof process !== 'undefined' && process.env?.GOOGLE_SITE_VERIFICATION
      ? process.env.GOOGLE_SITE_VERIFICATION.trim()
      : '';

  const lines: string[] = [
    `<title>${escapeHtmlAttr(title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(description)}" />`,
    `<meta name="robots" content="${robotsValue}" />`,
    `<meta http-equiv="content-language" content="${lang}" />`,
    ...(gscVerificationToken
      ? [`<meta name="google-site-verification" content="${escapeHtmlAttr(gscVerificationToken)}" />`]
      : []),
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    ...alternates.map(
      (alt) => `<link rel="alternate" hreflang="${alt.hreflang}" href="${escapeHtmlAttr(alt.href)}" />`
    ),
    ...(pathNoTrailing === '/'
      ? [
          `<link rel="preload" as="image" href="/images/hero-tvbox.webp" type="image/webp" fetchpriority="high" />`,
        ]
      : []),
    `<meta property="og:title" content="${escapeHtmlAttr(title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(description)}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="${ogLocale(lang)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
  ];

  schemas.forEach((schema) => {
    lines.push(
      `<script type="application/ld+json" data-myapk4u-jsonld="true">${escapeJsonLd(schema)}</script>`
    );
  });

  return lines.join('\n    ');
}
