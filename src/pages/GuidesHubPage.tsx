import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Clock, Layers, Wrench } from 'lucide-react';
import { GUIDES } from '../data/guides.ts';
import { getAppBySlug } from '../data/apps.ts';
import { formatIsoDate } from '../data/translations.ts';
import {
  buildBreadcrumbSchema,
  buildGuidesHubSchema,
  GUIDES_HUB_DESCRIPTION,
  GUIDES_HUB_TITLE,
  SITE_URL,
  useSEO,
} from '../utils/seo.ts';

export function GuidesHubPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const seoJsonLd = useMemo(
    () => [
      buildGuidesHubSchema(SITE_URL),
      buildBreadcrumbSchema([
        { name: 'Início', url: `${SITE_URL}/` },
        { name: 'Guias Técnicos', url: `${SITE_URL}/guias/` },
      ]),
    ],
    []
  );

  useSEO({
    title: GUIDES_HUB_TITLE,
    description: GUIDES_HUB_DESCRIPTION,
    path: '/guias/',
    lang: 'pt-BR',
    jsonLd: seoJsonLd,
  });

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center flex-wrap gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-emerald-600 dark:hover:text-emerald-400">
              Início
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-semibold text-slate-900 dark:text-slate-100" aria-current="page">
            Guias Técnicos
          </li>
        </ol>
      </nav>

      {/* Hub Hero */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10 mb-10">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 tracking-wide">
            Central de Tutoriais &amp; Solução de Problemas · pt-BR
          </p>
          <h1 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            Guias Técnicos de Instalação APK, TV Box, Fire TV Stick e Segurança
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Reunimos tutoriais práticos e aprofundados, testados em aparelhos físicos Android,
            TV Box e Amazon Fire TV Stick. Cada guia apresenta instruções passo a passo, tabelas
            comparativas, comandos reais de verificação SHA-256 e ADB, além de links diretos para os
            aplicativos oficiais e de código aberto citados.
          </p>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
            <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>{GUIDES.length} guias técnicos completos</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Wrench className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>Tabelas de diagnóstico e FAQs</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>Foco em fontes oficiais e Open Source</span>
          </span>
        </div>
      </section>

      {/* Guides Grid */}
      <section aria-labelledby="all-guides-heading">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2
              id="all-guides-heading"
              className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
            >
              Todos os Tutoriais Disponíveis
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Escolha um guia abaixo para resolver erros comuns ou configurar seu dispositivo com segurança.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GUIDES.map((guide) => {
            const linkedApps = guide.relatedAppSlugs
              .map((slug) => getAppBySlug(slug))
              .filter((a): a is NonNullable<typeof a> => Boolean(a));

            return (
              <article
                key={guide.slug}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 rounded-2xl p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                      {guide.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{guide.readingTimeMinutes} min</span>
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    <Link to={`/guias/${guide.slug}`} className="focus:outline-none">
                      {guide.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {guide.summary}
                  </p>

                  {linkedApps.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                      <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        Apps abordados neste guia:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {linkedApps.map((app) => (
                          <Link
                            key={app.slug}
                            to={`/app/${app.slug}`}
                            className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-emerald-950/60 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                          >
                            {app.shortName}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                    Atualizado: {formatIsoDate(guide.lastUpdated, 'pt-BR')}
                  </span>
                  <Link
                    to={`/guias/${guide.slug}`}
                    className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                  >
                    <span>Ler guia</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
