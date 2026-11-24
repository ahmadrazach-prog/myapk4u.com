import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Download, Hash, ShieldCheck, Star, Tv, X } from 'lucide-react';
import { APPS, CATEGORIES, getCategoryById } from '../data/apps.ts';
import { useAppContext } from '../context/AppContext.tsx';
import type { CategoryId, DeviceType } from '../types/app.ts';
import { formatIsoDate } from '../data/translations.ts';
import { buildWebsiteSchema, SITE_URL, useSEO } from '../utils/seo.ts';
import { findMatchedFeature, matchesAppQuery } from '../utils/search.ts';
import { AppIcon } from '../components/AppIcon.tsx';
import { SearchBar } from '../components/SearchBar.tsx';
import { DownloaderCodesTable } from '../components/DownloaderCodesTable.tsx';

const TRENDING_TAGS = [
  { label: 'Spotify Premium APK', type: 'app' as const, target: '/app/spotify-premium-apk' },
  { label: 'UniTV 2026', type: 'app' as const, target: '/app/unitv-apk' },
  { label: 'Magis TV APK', type: 'app' as const, target: '/app/magis-tv-apk' },
  { label: 'Xuper TV APK', type: 'app' as const, target: '/app/xuper-tv-apk' },
  { label: 'Código Downloader', type: 'anchor' as const, target: 'codigos-downloader' },
];

type LangFilter = 'all' | 'pt-BR' | 'es';

const DEVICE_FILTERS: Array<{ id: 'all' | DeviceType; label: string }> = [
  { id: 'all', label: '' }, // Filled via translation
  { id: 'Android', label: 'Android' },
  { id: 'TV Box', label: 'TV Box' },
  { id: 'Fire Stick', label: 'Fire Stick' },
];

export function HomePage() {
  const { lang, t } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlCat = searchParams.get('categoria') as CategoryId | null;
  const urlLangFilter = searchParams.get('idioma') as LangFilter | null;
  const urlQuery = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(urlQuery);
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategoryId>(
    urlCat && CATEGORIES.some((c) => c.id === urlCat) ? urlCat : 'all'
  );
  const [selectedDevice, setSelectedDevice] = useState<'all' | DeviceType>('all');
  const [selectedLangFilter, setSelectedLangFilter] = useState<LangFilter>(
    urlLangFilter === 'es' || urlLangFilter === 'pt-BR' ? urlLangFilter : 'all'
  );

  useEffect(() => {
    setSearchQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    if (urlCat && CATEGORIES.some((c) => c.id === urlCat)) {
      setSelectedCategory(urlCat);
    } else if (!urlCat) {
      setSelectedCategory('all');
    }
  }, [urlCat]);

  useEffect(() => {
    if (urlLangFilter === 'es' || urlLangFilter === 'pt-BR') {
      setSelectedLangFilter(urlLangFilter);
    } else if (!urlLangFilter) {
      setSelectedLangFilter('all');
    }
  }, [urlLangFilter]);

  const seoJsonLd = useMemo(
    () => [buildWebsiteSchema(SITE_URL, t.hero.subtitle)],
    [t.hero.subtitle]
  );

  useSEO({
    title:
      lang === 'pt-BR'
        ? 'MyAPK4U — Baixar APKs Atualizados 2026 para Android, TV Box e Fire Stick'
        : lang === 'es'
        ? 'MyAPK4U — Descargar APKs Actualizados 2026 para Android, TV Box y Fire Stick'
        : 'MyAPK4U — Download Verified 2026 APKs for Android, TV Box & Fire Stick',
    description: t.hero.subtitle,
    path: '/',
    lang,
    jsonLd: seoJsonLd,
  });

  const handleCategoryChange = (cat: 'all' | CategoryId) => {
    setSelectedCategory(cat);
    const nextParams = new URLSearchParams(searchParams);
    if (cat === 'all') {
      nextParams.delete('categoria');
    } else {
      nextParams.set('categoria', cat);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleLangFilterChange = (nextLangFilter: LangFilter) => {
    setSelectedLangFilter(nextLangFilter);
    const nextParams = new URLSearchParams(searchParams);
    if (nextLangFilter === 'all') {
      nextParams.delete('idioma');
    } else {
      nextParams.set('idioma', nextLangFilter);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleSearchChange = (nextQuery: string) => {
    setSearchQuery(nextQuery);
    const nextParams = new URLSearchParams(searchParams);
    if (nextQuery.trim()) {
      nextParams.set('q', nextQuery);
    } else {
      nextParams.delete('q');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedLangFilter('all');
    setSelectedDevice('all');
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('q');
    nextParams.delete('categoria');
    nextParams.delete('idioma');
    setSearchParams(nextParams, { replace: true });
  };

  const handleSubmitHeroSearch = () => {
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredApps = useMemo(() => {
    return APPS.filter((app) => {
      const catMatch = selectedCategory === 'all' || app.category === selectedCategory;
      const devMatch = selectedDevice === 'all' || app.devices.includes(selectedDevice);
      const appLang = app.language || app.primaryLanguage || 'pt-BR';
      const langMatch = selectedLangFilter === 'all' || appLang === selectedLangFilter;
      const queryMatch = matchesAppQuery(app, searchQuery, lang);
      return catMatch && devMatch && langMatch && queryMatch;
    });
  }, [selectedCategory, selectedDevice, selectedLangFilter, searchQuery, lang]);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 tracking-wide">
              {t.hero.kicker}
            </p>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              {t.hero.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
              {t.hero.subtitle}
            </p>

            {/* Real-Time Search Bar (Filters APK list live by name, description & features) */}
            <div className="mt-8 max-w-2xl mx-auto text-left">
              <SearchBar
                variant="hero"
                value={searchQuery}
                onQueryChange={handleSearchChange}
                onSubmitQuery={handleSubmitHeroSearch}
              />
            </div>

            {/* Trending Quick-Tags (Standard Crawl-Friendly <a> Links) */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
              <span className="text-slate-500 dark:text-slate-400 font-medium mr-1">
                {t.hero.trendingLabel}
              </span>
              {TRENDING_TAGS.map((tag) =>
                tag.type === 'app' ? (
                  <Link
                    key={tag.label}
                    to={tag.target}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 dark:bg-slate-900 dark:hover:bg-emerald-950/60 dark:text-slate-300 dark:hover:text-emerald-300 border border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    {tag.label}
                  </Link>
                ) : (
                  <a
                    key={tag.label}
                    href={`#${tag.target}`}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 dark:bg-slate-900 dark:hover:bg-emerald-950/60 dark:text-slate-300 dark:hover:text-emerald-300 border border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    {tag.label}
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Most Downloaded Catalog Grid */}
      <section
        id="catalogo"
        aria-labelledby="catalog-heading"
        className="scroll-mt-20 py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <h2
                id="catalog-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
              >
                {t.catalog.sectionTitle}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                {t.catalog.sectionSubtitle}
              </p>
            </div>

            {/* Language & Device Filter Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Language Filter Tab (Todos | Português BR | Español ES) */}
              <div
                role="tablist"
                aria-label="Filter apps by language"
                className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto max-w-full"
              >
                {[
                  { id: 'all' as const, label: t.catalog.allLanguages },
                  { id: 'pt-BR' as const, label: t.catalog.langPortuguese },
                  { id: 'es' as const, label: t.catalog.langSpanish },
                ].map((opt) => {
                  const active = selectedLangFilter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleLangFilterChange(opt.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Device Filter Segmented Bar */}
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto max-w-full">
                {DEVICE_FILTERS.map((dev) => {
                  const active = selectedDevice === dev.id;
                  const label = dev.id === 'all' ? t.catalog.allDevices : dev.label;
                  return (
                    <button
                      key={dev.id}
                      type="button"
                      onClick={() => setSelectedDevice(dev.id)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center justify-between gap-4 flex-wrap pb-6 mb-6 border-b border-slate-200 dark:border-slate-800/80">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                aria-pressed={selectedCategory === 'all'}
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {t.catalog.allCategories}
              </button>
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    aria-pressed={active}
                    className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {cat.label[lang]}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
              {searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  <span>
                    “{searchQuery.trim()}”
                  </span>
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
              <span>
                {filteredApps.length} {t.catalog.appsCount}
              </span>
            </div>
          </div>

          {/* APK Cards Grid */}
          {filteredApps.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredApps.map((app) => {
                const cat = getCategoryById(app.category);
                const cardLang = app.primaryLanguage === 'es' && selectedLangFilter === 'es' ? 'es' : lang;
                const matchedFeature = searchQuery.trim()
                  ? findMatchedFeature(app, searchQuery, lang)
                  : null;
                return (
                  <article
                    key={app.slug}
                    lang={app.primaryLanguage === 'es' ? 'es' : undefined}
                    className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5 hover:border-emerald-500/60 dark:hover:border-emerald-500/50"
                  >
                    <div>
                      {/* Top Row: Icon + Title + Version/Size */}
                      <Link to={`/app/${app.slug}`} className="flex items-start gap-3.5">
                        <AppIcon app={app} size="md" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                            <span className="truncate">{cat?.label[cardLang]}</span>
                            {app.primaryLanguage === 'es' && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                                  ES
                                </span>
                              </>
                            )}
                          </div>
                          <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug mt-0.5 truncate">
                            {app.name}
                          </h3>
                          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono tabular-nums">
                            <span>v{app.version}</span>
                            <span aria-hidden="true">·</span>
                            <span>{app.size}</span>
                          </div>
                        </div>
                      </Link>

                      {/* Rating + Verified Inline Metadata */}
                      <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                        <div className="inline-flex items-center gap-1 tabular-nums font-semibold text-slate-800 dark:text-slate-200">
                          <Star
                            className="w-3.5 h-3.5 text-amber-500 fill-amber-500"
                            aria-hidden="true"
                          />
                          <span>{app.rating.toFixed(1)}</span>
                          <span className="font-normal text-slate-400 dark:text-slate-500">
                            ({app.downloadsCount})
                          </span>
                        </div>
                        <div className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.catalog.verifiedLabel}</span>
                        </div>
                      </div>

                      {/* Device Compatibility + Downloader Code Inline */}
                      <div className="mt-2.5 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <div className="flex items-center gap-1.5 truncate">
                          <Tv className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                          <span className="truncate">{app.devices.join(' · ')}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1 font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                            <Hash className="w-3 h-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                            <span>{t.catalog.downloaderLabel}:</span>
                            <strong className="text-emerald-700 dark:text-emerald-400">
                              {app.downloaderCode}
                            </strong>
                          </span>
                          <span className="tabular-nums text-[11px] text-slate-400">
                            {formatIsoDate(app.lastUpdated, lang)}
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                        {app.summary[cardLang]}
                      </p>

                      {matchedFeature && (
                        <div className="mt-2.5 flex items-start gap-1.5 text-[11px] text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="line-clamp-2">{matchedFeature}</span>
                        </div>
                      )}
                    </div>

                    {/* Direct Action Footer */}
                    <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-2">
                      <Link
                        to={`/download/${app.slug}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-semibold text-xs rounded-lg transition-colors whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.catalog.downloadBtn}</span>
                      </Link>
                      <Link
                        to={`/app/${app.slug}`}
                        className="px-3 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 bg-slate-100 hover:bg-slate-200/70 dark:bg-slate-800 dark:hover:bg-slate-700/80 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        {t.catalog.detailsBtn}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center">
              <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
                {t.catalog.emptyFilter}
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors cursor-pointer"
              >
                {t.catalog.clearFilters}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Dedicated Downloader Codes Quick-Copy Table */}
      <DownloaderCodesTable />
    </main>
  );
}
