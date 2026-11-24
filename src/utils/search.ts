import type { AppEntry, Language } from '../types/app.ts';
import { getCategoryById } from '../data/apps.ts';

/**
 * Normalizes text for case- and accent-insensitive matching (e.g., "peliculas" matches "películas").
 */
export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Evaluates whether an APK matches a user query across name, description,
 * summary, features (highlights), version, Downloader code, category, and devices
 * in the active language context (pt-BR, es, or en).
 */
export function matchesAppQuery(app: AppEntry, rawQuery: string, lang: Language): boolean {
  const normalized = normalizeSearchText(rawQuery);
  if (!normalized) return true;

  const tokens = normalized.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;

  const category = getCategoryById(app.category);
  const categoryLabel = category ? category.label[lang] : '';

  const searchableCorpus = normalizeSearchText(
    [
      app.name,
      app.shortName,
      app.summary[lang],
      app.description[lang],
      ...app.highlights[lang],
      app.version,
      app.downloaderCode,
      app.packageName,
      categoryLabel,
      ...app.devices,
    ].join(' ')
  );

  return tokens.every((token) => searchableCorpus.includes(token));
}

/**
 * Returns the first feature highlight in the active language matching the search query, if any.
 */
export function findMatchedFeature(
  app: AppEntry,
  rawQuery: string,
  lang: Language
): string | null {
  const normalized = normalizeSearchText(rawQuery);
  if (!normalized) return null;
  const tokens = normalized.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return null;

  const exactAll = app.highlights[lang].find((feature) => {
    const normFeature = normalizeSearchText(feature);
    return tokens.every((token) => normFeature.includes(token));
  });
  if (exactAll) return exactAll;

  const partial = app.highlights[lang].find((feature) => {
    const normFeature = normalizeSearchText(feature);
    return tokens.some((token) => normFeature.includes(token));
  });

  return partial || null;
}
