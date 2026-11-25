import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Info,
  ListChecks,
  Terminal,
  UserCheck,
} from 'lucide-react';
import { getGuideBySlug, GUIDES } from '../data/guides.ts';
import { getAppBySlug } from '../data/apps.ts';
import { formatIsoDate } from '../data/translations.ts';
import {
  buildBreadcrumbSchema,
  buildGuideFAQSchema,
  buildHowToSchema,
  SITE_URL,
  useSEO,
} from '../utils/seo.ts';
import { AppIcon } from '../components/AppIcon.tsx';
import { NotFoundPage } from './NotFoundPage.tsx';

export function GuideDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setOpenFaqIdx(0);
  }, [slug]);

  const seoJsonLd = useMemo(() => {
    if (!guide) return [];
    return [
      buildHowToSchema(guide, SITE_URL),
      buildGuideFAQSchema(guide),
      buildBreadcrumbSchema([
        { name: 'Início', url: `${SITE_URL}/` },
        { name: 'Guias Técnicos', url: `${SITE_URL}/guias/` },
        { name: guide.shortTitle, url: `${SITE_URL}/guias/${guide.slug}` },
      ]),
    ];
  }, [guide]);

  useSEO({
    title: guide ? guide.seoTitle : 'Guia Não Encontrado | MyAPK4U',
    description: guide
      ? guide.metaDescription
      : 'O tutorial solicitado não foi encontrado no MyAPK4U.',
    path: guide ? `/guias/${guide.slug}` : `/guias/${slug || ''}`,
    lang: 'pt-BR',
    ogType: 'article',
    jsonLd: seoJsonLd,
    noIndex: !guide,
  });

  if (!guide) {
    return <NotFoundPage />;
  }

  const relatedApps = guide.relatedAppSlugs
    .map((appSlug) => getAppBySlug(appSlug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const relatedGuides = guide.relatedGuideSlugs
    .map((gSlug) => getGuideBySlug(gSlug))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const fallbackGuides =
    relatedGuides.length > 0
      ? relatedGuides
      : GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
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
          <li>
            <Link to="/guias/" className="hover:text-emerald-600 dark:hover:text-emerald-400">
              Guias Técnicos
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-semibold text-slate-900 dark:text-slate-100" aria-current="page">
            {guide.shortTitle}
          </li>
        </ol>
      </nav>

      {/* Main 2-Column Editorial Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Full Technical Tutorial Article */}
        <article className="lg:col-span-8 space-y-8">
          {/* Article Header */}
          <header className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <span>{guide.categoryLabel}</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-normal">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Leitura estimada: {guide.readingTimeMinutes} min</span>
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <span className="text-slate-500 dark:text-slate-400 font-mono font-normal tabular-nums">
                Atualizado em {formatIsoDate(guide.lastUpdated, 'pt-BR')}
              </span>
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              {guide.title}
            </h1>

            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {guide.summary}
            </p>

            {/* Quick Navigation Anchors */}
            <nav
              aria-label="Índice do tutorial"
              className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2 text-xs font-semibold"
            >
              <a
                href="#requisitos"
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-emerald-950/60 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
              >
                Requisitos
              </a>
              <a
                href="#passo-a-passo"
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-emerald-950/60 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
              >
                Passo a Passo ({guide.steps.length})
              </a>
              <a
                href="#tabela-tecnica"
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-emerald-950/60 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
              >
                Tabela &amp; Diagnóstico
              </a>
              <a
                href="#apps-recomendados"
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-emerald-950/60 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
              >
                Apps Citados ({relatedApps.length})
              </a>
              <a
                href="#faq"
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-emerald-950/60 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
              >
                Perguntas Frequentes ({guide.faqs.length})
              </a>
            </nav>
          </header>

          {/* Technical Context & Prerequisites */}
          <section
            id="requisitos"
            className="scroll-mt-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Contexto Técnico e Pré-requisitos
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {guide.introParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white mb-3">
                <ListChecks className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                <span>O que você precisa antes de começar</span>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                {guide.prerequisites.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Step-by-Step Numbered Instructions (Matches HowTo JSON-LD) */}
          <section
            id="passo-a-passo"
            aria-labelledby="steps-heading"
            className="scroll-mt-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8"
          >
            <h2 id="steps-heading" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {guide.stepsHeading}
            </h2>

            <ol className="mt-6 space-y-6">
              {guide.steps.map((step, idx) => (
                <li
                  key={step.name}
                  className="pb-6 last:pb-0 border-b last:border-b-0 border-slate-100 dark:border-slate-800/80"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1 space-y-2.5">
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {step.name}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                        {step.text}
                      </p>

                      {step.command && (
                        <div className="mt-3 p-4 rounded-xl bg-slate-950 text-slate-100 border border-slate-800 overflow-x-auto">
                          <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 mb-2">
                            <Terminal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Comando de Terminal</span>
                          </div>
                          <pre className="font-mono text-xs leading-relaxed whitespace-pre">
                            <code>{step.command}</code>
                          </pre>
                        </div>
                      )}

                      {step.tip && (
                        <div className="mt-3 p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900/60 flex items-start gap-2.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 leading-relaxed">
                          <Info className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>
                            <strong className="font-semibold">Dica prática:</strong> {step.tip}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Deep Technical Analysis */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {guide.deepDiveHeading}
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {guide.deepDiveParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Troubleshooting / Comparison Table */}
          <section
            id="tabela-tecnica"
            aria-labelledby="table-heading"
            className="scroll-mt-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8"
          >
            <h2 id="table-heading" className="text-xl font-bold text-slate-900 dark:text-white">
              {guide.table.title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {guide.table.subtitle}
            </p>

            <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                    {guide.table.headers.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="px-4 py-3 font-bold text-slate-900 dark:text-slate-100 whitespace-nowrap"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {guide.table.rows.map((row, rowIdx) => (
                    <tr
                      key={rowIdx}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                    >
                      {row.map((cell, cellIdx) => (
                        <td
                          key={cellIdx}
                          className={`px-4 py-3.5 align-top leading-relaxed ${
                            cellIdx === 0
                              ? 'font-semibold text-slate-900 dark:text-slate-100'
                              : 'text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Featured / Linked Apps Section */}
          {relatedApps.length > 0 && (
            <section
              id="apps-recomendados"
              aria-labelledby="apps-cited-heading"
              className="scroll-mt-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8"
            >
              <h2
                id="apps-cited-heading"
                className="text-xl font-bold text-slate-900 dark:text-white"
              >
                Aplicativos Oficiais e Open Source Citados neste Guia
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Consulte a ficha técnica, pacote Android oficial, código Downloader, hash SHA-256 e
                repositórios oficiais de cada aplicativo mencionado acima:
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedApps.map((app) => (
                  <Link
                    key={app.slug}
                    to={`/app/${app.slug}`}
                    className="group p-4 rounded-xl bg-slate-50/70 hover:bg-emerald-50/50 dark:bg-slate-950/60 dark:hover:bg-emerald-950/30 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 flex items-start gap-3.5 transition-colors"
                  >
                    <AppIcon app={app} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors truncate">
                        {app.name}
                      </div>
                      <div className="mt-0.5 text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                        {app.packageName}
                      </div>
                      <div className="mt-1 text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums">
                        v{app.version} · {app.size} · Código {app.downloaderCode}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* FAQ Accordion (Matches FAQPage JSON-LD) */}
          <section
            id="faq"
            aria-labelledby="guide-faq-heading"
            className="scroll-mt-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8"
          >
            <h2
              id="guide-faq-heading"
              className="text-xl font-bold text-slate-900 dark:text-white mb-5"
            >
              Perguntas Frequentes
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
              {guide.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Editorial Author Byline */}
          <section
            aria-label="Autoria editorial"
            className="bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Equipe Editorial MyAPK4U — Especialistas em Android &amp; TV Box
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Tutorial revisado e validado em hardware físico Android, TV Box e Amazon Fire TV
                  Stick seguindo nossa metodologia editorial independente.
                </p>
              </div>
            </div>
            <Link
              to="/sobre"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-500/60 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
            >
              Conheça nossa equipe
            </Link>
          </section>
        </article>

        {/* Right Sidebar: Quick Summary + Linked Apps + Related Guides */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Ficha do Tutorial
              </h2>
            </div>
            <dl className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
              <div className="px-6 py-3 flex flex-col gap-0.5">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Categoria</dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-100">
                  {guide.categoryLabel}
                </dd>
              </div>
              <div className="px-6 py-3 flex flex-col gap-0.5">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Dispositivos</dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-100">
                  {guide.devices.join(' · ')}
                </dd>
              </div>
              <div className="px-6 py-3 flex flex-col gap-0.5">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Etapas detalhadas</dt>
                <dd className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {guide.steps.length} passos + {guide.faqs.length} FAQs
                </dd>
              </div>
              <div className="px-6 py-3 flex flex-col gap-0.5">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Última revisão</dt>
                <dd className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {formatIsoDate(guide.lastUpdated, 'pt-BR')}
                </dd>
              </div>
            </dl>
            <div className="p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40">
              <Link
                to="/guias/"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-xs sm:text-sm rounded-xl transition-colors"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Ver todos os {GUIDES.length} guias</span>
              </Link>
            </div>
          </div>

          {/* Related Guides Sidebar Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Guias Relacionados
              </h2>
            </div>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {fallbackGuides.map((relGuide) => (
                <li key={relGuide.slug}>
                  <Link
                    to={`/guias/${relGuide.slug}`}
                    className="block px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group"
                  >
                    <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                      {relGuide.categoryLabel}
                    </div>
                    <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 leading-snug">
                      {relGuide.title}
                    </div>
                    <div className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                      <span>Ler tutorial</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
