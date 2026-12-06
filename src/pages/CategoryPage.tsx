import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from '../components/LocLink.tsx';
import { ChevronRight, Cpu, Download, Hash, Tv } from 'lucide-react';
import { APPS, CATEGORIES, getCategoryById } from '../data/apps.ts';
import type { DeviceType } from '../types/app.ts';
import { formatIsoDate } from '../data/translations.ts';
import { buildBreadcrumbSchema, SITE_URL, useSEO } from '../utils/seo.ts';
import { AppIcon } from '../components/AppIcon.tsx';
import { NotFoundPage } from './NotFoundPage.tsx';

const DEVICE_FILTERS: Array<{ id: 'all' | DeviceType; label: string }> = [
  { id: 'all', label: 'Todos os dispositivos' },
  { id: 'Android', label: 'Android' },
  { id: 'TV Box', label: 'TV Box' },
  { id: 'Fire Stick', label: 'Fire Stick' },
];

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? getCategoryById(slug) : undefined;
  const [selectedDevice, setSelectedDevice] = useState<'all' | DeviceType>('all');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setSelectedDevice('all');
  }, [slug]);

  const seoJsonLd = useMemo(() => {
    if (!category) return [];
    return [
      buildBreadcrumbSchema([
        { name: 'Início', url: `${SITE_URL}/` },
        {
          name: category.label['pt-BR'],
          url: `${SITE_URL}/categoria/${category.slug}/`,
        },
      ]),
    ];
  }, [category]);

  useSEO({
    title: category ? category.seoTitle : 'Categoria Não Encontrada (404) | MyAPK4U',
    description: category
      ? category.metaDescription
      : 'A categoria solicitada não foi encontrada no catálogo do MyAPK4U.',
    path: category ? `/categoria/${category.slug}/` : `/categoria/${slug || ''}/`,
    jsonLd: seoJsonLd,
    noIndex: !category,
  });

  if (!category) {
    return <NotFoundPage />;
  }

  const categoryApps = useMemo(() => {
    return APPS.filter((app) => {
      const catMatch = app.category === category.id;
      const devMatch = selectedDevice === 'all' || app.devices.includes(selectedDevice);
      return catMatch && devMatch;
    });
  }, [category.id, selectedDevice]);

  const otherCategories = CATEGORIES.filter((c) => c.id !== category.id);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Visible Breadcrumb matching BreadcrumbList JSON-LD */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center flex-wrap gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <li>
            <Link
              to="/"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              Início
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-semibold text-slate-900 dark:text-slate-100" aria-current="page">
            {category.label['pt-BR']}
          </li>
        </ol>
      </nav>

      {/* Category Editorial Header + 2-Paragraph Intro Block */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          Categoria · {category.label['pt-BR']}
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          {category.h1}
        </h1>
        <div className="mt-4 space-y-3.5 max-w-4xl text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>{category.introParagraphs[0]}</p>
          <p>{category.introParagraphs[1]}</p>
        </div>
      </section>

      {/* Filter Bar */}
      <section aria-labelledby="category-apps-heading" className="mt-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2
              id="category-apps-heading"
              className="text-xl font-bold text-slate-900 dark:text-white"
            >
              Aplicativos em {category.label['pt-BR']}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
              {categoryApps.length}{' '}
              {categoryApps.length === 1 ? 'aplicativo listado' : 'aplicativos listados'}
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto max-w-full">
            {DEVICE_FILTERS.map((dev) => {
              const active = selectedDevice === dev.id;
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
                  {dev.label}
                </button>
              );
            })}
          </div>
        </div>

        {categoryApps.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categoryApps.map((app) => (
              <article
                key={app.slug}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5 hover:border-emerald-500/60 dark:hover:border-emerald-500/50"
              >
                <div>
                  <Link to={`/app/${app.slug}`} className="flex items-start gap-3.5">
                    <AppIcon app={app} size="md" />
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug truncate">
                        {app.name}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono tabular-nums">
                        <span>v{app.version}</span>
                        <span aria-hidden="true">·</span>
                        <span>{app.size}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                        {app.license['pt-BR']}
                      </div>
                    </div>
                  </Link>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <Cpu className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                        <span className="truncate">{app.minAndroid}</span>
                      </span>
                      <span className="tabular-nums text-[11px] text-slate-400 shrink-0">
                        {formatIsoDate(app.dateModified || app.lastUpdated, 'pt-BR')}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 truncate">
                      <Tv className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                      <span className="truncate">{app.devices.join(' · ')}</span>
                    </div>

                    <div className="inline-flex items-center gap-1 font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                      <Hash className="w-3 h-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>Downloader:</span>
                      <strong className="text-emerald-700 dark:text-emerald-400">
                        {app.downloaderCode || 'URL oficial'}
                      </strong>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {app.summary['pt-BR']}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-2">
                  <Link
                    to={`/download/${app.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-semibold text-xs rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Baixar APK</span>
                  </Link>
                  <Link
                    to={`/app/${app.slug}`}
                    className="px-3 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 bg-slate-100 hover:bg-slate-200/70 dark:bg-slate-800 dark:hover:bg-slate-700/80 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Ver detalhes
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center">
            <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
              Nenhum aplicativo desta categoria corresponde ao dispositivo selecionado.
            </p>
            <button
              type="button"
              onClick={() => setSelectedDevice('all')}
              className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors cursor-pointer"
            >
              Mostrar todos os dispositivos
            </button>
          </div>
        )}
      </section>

      {/* Cross-links to Other Categories */}
      <section className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800/80">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
          Explorar outras categorias no MyAPK4U
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {otherCategories.map((cat) => (
            <Link
              key={cat.id}
              to={`/categoria/${cat.slug}/`}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 rounded-xl p-5 transition-colors"
            >
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {cat.label['pt-BR']}
              </div>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {cat.description['pt-BR']}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
