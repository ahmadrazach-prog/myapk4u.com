import type { AppEntry } from '../types/app.ts';
import type { GuideEntry } from '../types/guide.ts';
import { APPS } from './apps.ts';
import { GUIDES_PART_1 } from './guidesPart1.ts';
import { GUIDES_PART_2 } from './guidesPart2.ts';
import { GUIDES_PART_3 } from './guidesPart3.ts';

export const GUIDES: GuideEntry[] = [...GUIDES_PART_3, ...GUIDES_PART_1, ...GUIDES_PART_2];

export function getGuideBySlug(slug: string): GuideEntry | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

/**
 * Returns 2 contextually relevant technical guides for any app page.
 * Prioritizes guides that explicitly link to the app's slug, then fills
 * remaining slots using category-aligned topical matches.
 */
export function getGuidesForApp(app: AppEntry, limit: number = 2): GuideEntry[] {
  const directMatches = GUIDES.filter((g) => g.relatedAppSlugs.includes(app.slug));

  const categoryFallbackSlugs: Record<string, string[]> = {
    'tv-box-fire-stick': [
      'como-instalar-apk-fire-tv-stick-downloader',
      'como-instalar-apk-tv-box-sem-play-store',
      'erro-ao-analisar-o-pacote-apk-como-resolver',
    ],
    'players-de-midia': [
      'melhores-players-video-android-tv-box',
      'como-instalar-apk-tv-box-sem-play-store',
      'como-verificar-sha256-arquivo-apk',
    ],
    'codigo-aberto': [
      'como-atualizar-apps-open-source-android-automaticamente',
      'como-verificar-sha256-arquivo-apk',
      'erro-ao-analisar-o-pacote-apk-como-resolver',
    ],
    'streaming-oficial': [
      'como-instalar-apk-fire-tv-stick-downloader',
      'melhores-players-video-android-tv-box',
      'erro-ao-analisar-o-pacote-apk-como-resolver',
    ],
  };

  const result: GuideEntry[] = [...directMatches];
  const fallbackList = categoryFallbackSlugs[app.category] || [];

  for (const slug of fallbackList) {
    if (result.length >= limit) break;
    const candidate = getGuideBySlug(slug);
    if (candidate && !result.some((g) => g.slug === candidate.slug)) {
      result.push(candidate);
    }
  }

  for (const guide of GUIDES) {
    if (result.length >= limit) break;
    if (!result.some((g) => g.slug === guide.slug)) {
      result.push(guide);
    }
  }

  return result.slice(0, limit);
}

/**
 * Returns 3 complementary apps in the SAME category first (excluding the current app),
 * preserving high topical cohesion for internal linking on /app/<slug>.
 */
export function getComplementaryCategoryApps(app: AppEntry, limit: number = 3): AppEntry[] {
  const sameCategory = APPS.filter(
    (candidate) => candidate.slug !== app.slug && candidate.category === app.category
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const remaining = APPS.filter(
    (candidate) =>
      candidate.slug !== app.slug && !sameCategory.some((s) => s.slug === candidate.slug)
  );
  return [...sameCategory, ...remaining].slice(0, limit);
}
