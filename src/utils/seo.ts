import { useEffect } from 'react';
import type { AppEntry, Language } from '../types/app.ts';
import { getAppBySlug, getCategoryById } from '../data/apps.ts';
import { getCurrentMonthYear, TRANSLATIONS } from '../data/translations.ts';

export const SITE_NAME = 'MyAPK4U';
export const SITE_DOMAIN = 'myapk4u.com';
export const SITE_URL = 'https://myapk4u.com';

export interface SEOConfig {
  title: string;
  description: string;
  path: string;
  lang: Language;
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

const OG_LOCALE_MAP: Record<Language, string> = {
  'pt-BR': 'pt_BR',
  es: 'es_ES',
  en: 'en_US',
};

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
 * Dynamic Technical SEO Engine (Client-side updates on SPA route / language switches):
 * Updates <title>, meta description, OpenGraph, Twitter cards, canonical link,
 * hreflang alternates (pt-BR, es, en, x-default), and injects valid JSON-LD schemas.
 */
export function useSEO(config: SEOConfig) {
  useEffect(() => {
    const origin = SITE_URL;
    const cleanPath = config.path.startsWith('/') ? config.path : `/${config.path}`;
    const canonicalUrl = `${origin}${cleanPath}`;
    const ogImageUrl = `${origin}/src/assets/images/portal_og_banner_1795368253354.jpg`;

    document.title = config.title;
    document.documentElement.lang = config.lang;

    upsertMeta('meta[name="description"]', { name: 'description', content: config.description });
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: config.noIndex ? 'noindex, follow' : 'index, follow',
    });

    // OpenGraph
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: config.title });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: config.description });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: config.ogType || 'website' });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: OG_LOCALE_MAP[config.lang] });
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: SITE_NAME });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: ogImageUrl });

    // Twitter Cards
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: config.title });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: config.description });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImageUrl });

    // Canonical URL
    upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });

    // Hreflang alternates
    const hreflangs: Array<{ code: string; href: string }> = [
      { code: 'pt-BR', href: config.lang === 'pt-BR' ? canonicalUrl : `${canonicalUrl}?lang=pt-BR` },
      { code: 'es', href: config.lang === 'es' ? canonicalUrl : `${canonicalUrl}?lang=es` },
      { code: 'en', href: `${canonicalUrl}?lang=en` },
      { code: 'x-default', href: canonicalUrl },
    ];
    hreflangs.forEach(({ code, href }) => {
      upsertLink(`link[rel="alternate"][hreflang="${code}"]`, {
        rel: 'alternate',
        hreflang: code,
        href,
      });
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
  }, [config.title, config.description, config.path, config.lang, config.ogType, config.noIndex, config.jsonLd]);
}

/**
 * Resolves the primary language for a given route (e.g. 'es' for Spanish-primary APKs
 * like magis-tv-apk and xuper-tv-apk, otherwise 'pt-BR').
 */
export function resolveDefaultLangForRoute(rawUrl: string): Language {
  const pathname = (rawUrl.split('?')[0] || '/').replace(/\/+$/, '') || '/';
  if (pathname.startsWith('/app/') || pathname.startsWith('/download/')) {
    const slug = decodeURIComponent(pathname.replace(/^\/(app|download)\//, ''));
    const app = getAppBySlug(slug);
    const appLang = app?.language || app?.primaryLanguage;
    if (appLang) {
      return appLang;
    }
  }
  return 'pt-BR';
}

/**
 * Builds valid Schema.org SoftwareApplication JSON-LD for an APK Detail page.
 */
export function buildSoftwareAppSchema(app: AppEntry, lang: Language, origin: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    inLanguage: lang,
    operatingSystem: `${app.minAndroid}, Android TV, Fire OS`,
    applicationCategory:
      app.category === 'musica-audio'
        ? 'MultimediaApplication'
        : app.category === 'ferramentas'
        ? 'UtilitiesApplication'
        : 'EntertainmentApplication',
    softwareVersion: app.version,
    fileSize: app.size,
    dateModified: app.dateModified || app.lastUpdated,
    description: app.metaDescription?.[lang] || app.summary[lang],
    url: `${origin}/app/${app.slug}`,
    downloadUrl: `${origin}/download/${app.slug}`,
    author: {
      '@type': 'Organization',
      name: app.developer,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: lang === 'pt-BR' ? 'BRL' : 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: app.rating.toFixed(1),
      ratingCount: app.ratingCount,
      bestRating: '5',
      worstRating: '1',
    },
  };
}

/**
 * Builds valid Schema.org FAQPage JSON-LD matching the app's visible FAQ accordion.
 */
export function buildFAQSchema(app: AppEntry, lang: Language): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    dateModified: app.dateModified || app.lastUpdated,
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
 * Builds Schema.org BreadcrumbList JSON-LD for clean search breadcrumb trails.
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
 * Builds Schema.org WebSite JSON-LD with SearchAction for homepage.
 */
export function buildWebsiteSchema(origin: string, description: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: SITE_DOMAIN,
    url: origin,
    description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${origin}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * Generates complete static/SSR <head> SEO HTML markup (title, meta description,
 * robots, OpenGraph, Twitter, canonical, hreflang, and JSON-LD scripts) for any route.
 */
export function buildHeadMarkupForRoute(
  rawUrl: string,
  baseUrl: string,
  explicitLang?: Language
): string {
  const cleanOrigin = baseUrl.replace(/\/+$/, '');
  const pathname = (rawUrl.split('?')[0] || '/').replace(/\/+$/, '') || '/';
  const lang: Language = explicitLang ?? resolveDefaultLangForRoute(rawUrl);
  const t = TRANSLATIONS[lang];
  const { month, year } = getCurrentMonthYear(lang);

  let title =
    'MyAPK4U — Baixar APKs Atualizados 2026 para Android, TV Box e Fire Stick';
  let description = t.hero.subtitle;
  let ogType: 'website' | 'article' = 'website';
  let noIndex = false;
  let primaryLang: Language = 'pt-BR';
  let schemas: Record<string, unknown>[] = [];

  if (pathname === '/') {
    schemas = [buildWebsiteSchema(cleanOrigin, description)];
  } else if (pathname.startsWith('/app/')) {
    const slug = decodeURIComponent(pathname.slice('/app/'.length));
    const app = getAppBySlug(slug);
    if (app) {
      primaryLang = app.language || app.primaryLanguage || 'pt-BR';
      const category = getCategoryById(app.category);
      const dynamicH1 = `${t.appDetail.h1Prefix} ${app.name} v${app.version} ${t.appDetail.h1Updated} ${month} ${year}`;
      title = app.seoTitle?.[lang] ? app.seoTitle[lang] : `${dynamicH1} | ${SITE_NAME}`;
      description = app.metaDescription?.[lang] || app.summary[lang];
      ogType = 'article';
      const breadcrumbs = [
        { name: t.appDetail.breadcrumbHome, url: `${cleanOrigin}/` },
        ...(category
          ? [{ name: category.label[lang], url: `${cleanOrigin}/?categoria=${category.id}` }]
          : []),
        { name: app.name, url: `${cleanOrigin}/app/${app.slug}` },
      ];
      schemas = [
        buildSoftwareAppSchema(app, lang, cleanOrigin),
        buildFAQSchema(app, lang),
        buildBreadcrumbSchema(breadcrumbs),
      ];
    } else {
      title = `${t.appDetail.notFoundTitle} | ${SITE_NAME}`;
      description = t.appDetail.notFoundDesc;
      noIndex = true;
    }
  } else if (pathname.startsWith('/download/')) {
    const slug = decodeURIComponent(pathname.slice('/download/'.length));
    const app = getAppBySlug(slug);
    noIndex = true;
    if (app) {
      primaryLang = app.language || app.primaryLanguage || 'pt-BR';
      title = `${t.downloadPage.breadcrumbDownload} ${app.name} v${app.version} | ${SITE_NAME}`;
      description = app.metaDescription?.[lang] || app.summary[lang];
    } else {
      title = `${t.appDetail.notFoundTitle} | ${SITE_NAME}`;
      description = t.appDetail.notFoundDesc;
    }
  }

  const canonicalUrl = `${cleanOrigin}${pathname}`;
  const ogImageUrl = `${cleanOrigin}/src/assets/images/portal_og_banner_1795368253354.jpg`;
  const robotsValue = noIndex ? 'noindex, follow' : 'index, follow';

  const esHref = primaryLang === 'es' ? canonicalUrl : `${canonicalUrl}?lang=es`;
  const ptHref = primaryLang === 'pt-BR' ? canonicalUrl : `${canonicalUrl}?lang=pt-BR`;

  const lines: string[] = [
    `<title>${escapeHtmlAttr(title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(description)}" />`,
    `<meta name="robots" content="${robotsValue}" />`,
    `<meta http-equiv="content-language" content="${lang}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="pt-BR" href="${escapeHtmlAttr(ptHref)}" />`,
    `<link rel="alternate" hreflang="es" href="${escapeHtmlAttr(esHref)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeHtmlAttr(`${canonicalUrl}?lang=en`)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(description)}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="${OG_LOCALE_MAP[lang]}" />`,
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
