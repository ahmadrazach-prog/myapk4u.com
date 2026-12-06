import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Link } from '../components/LocLink.tsx';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  FileCheck2,
  Globe,
  HardDrive,
  Info,
  PackageCheck,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { getVerifiedHash } from '../data/verifiedHashes.ts';
import { getAppBySlug, getCategoryById } from '../data/apps.ts';
import { useAppContext } from '../context/AppContext.tsx';
import type { Language, OfficialSourceLink } from '../types/app.ts';
import { buildBreadcrumbSchema, SITE_URL, useSEO } from '../utils/seo.ts';
import { trackApkDownload } from '../utils/analytics.ts';
import { AppIcon } from '../components/AppIcon.tsx';
import { NotFoundPage } from './NotFoundPage.tsx';

function getSourceCategoryMeta(kind: OfficialSourceLink['kind'], lang: Language) {
  if (kind === 'play' || kind === 'amazon') {
    return {
      group: 'store' as const,
      badge:
        lang === 'es'
          ? 'Tienda oficial'
          : lang === 'en'
            ? 'Official Store Listing'
            : 'Loja Oficial',
      helper:
        kind === 'play'
          ? lang === 'es'
            ? 'Instalación automática vía Google Play Store'
            : lang === 'en'
              ? 'Automatic installation via Google Play Store'
              : 'Instalação oficial e atualizações automáticas via Google Play'
          : lang === 'es'
            ? 'Listado oficial en Amazon Appstore para Fire TV'
            : lang === 'en'
              ? 'Official Amazon Appstore listing for Fire TV'
              : 'Listagem oficial na Amazon Appstore para Fire TV',
    };
  }
  if (kind === 'github' || kind === 'fdroid' || kind === 'direct') {
    return {
      group: 'release' as const,
      badge:
        lang === 'es'
          ? 'Descarga oficial de release'
          : lang === 'en'
            ? 'Official Release Download'
            : 'Download Oficial de Release',
      helper:
        kind === 'github'
          ? lang === 'es'
            ? 'Repositorio oficial en GitHub Releases (archivo firmado por el desarrollador)'
            : lang === 'en'
              ? 'Official GitHub Releases repository (developer-signed APK)'
              : 'Repositório oficial no GitHub Releases (APK assinado pelo desenvolvedor)'
          : kind === 'fdroid'
            ? lang === 'es'
              ? 'Compilación reproducible en el repositorio FOSS F-Droid'
              : lang === 'en'
                ? 'Reproducible build from the official F-Droid FOSS repository'
                : 'Compilação verificada no repositório FOSS oficial F-Droid'
            : lang === 'es'
              ? 'Descarga directa desde los servidores oficiales del desarrollador'
              : lang === 'en'
                ? 'Direct release download from official developer servers'
                : 'Download direto a partir dos servidores oficiais do desenvolvedor',
    };
  }
  return {
    group: 'website' as const,
    badge:
      lang === 'es'
        ? 'Sitio oficial del desarrollador'
        : lang === 'en'
          ? 'Official Developer Website'
          : 'Site Oficial do Desenvolvedor',
    helper:
      lang === 'es'
        ? 'Página oficial de descarga y selección de arquitectura'
        : lang === 'en'
          ? 'Official developer download page and architecture selector'
          : 'Página oficial do projeto para selecionar a arquitetura correta',
  };
}

export function DownloadPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const { lang: globalLang, getTranslationsFor } = useAppContext();

  const app = slug ? getAppBySlug(slug) : undefined;
  const verifiedHash = app ? getVerifiedHash(app) : undefined;
  const lang: Language =
    (app?.language || app?.primaryLanguage) === 'es' ? 'es' : globalLang;
  const t = getTranslationsFor(lang);
  const requestedVersion = searchParams.get('v');

  const resolvedRelease = useMemo(() => {
    if (!app) return null;
    if (requestedVersion) {
      const prev = app.previousVersions.find((v) => v.version === requestedVersion);
      if (prev) {
        return { version: prev.version, size: prev.size, isPrevious: true };
      }
    }
    return { version: app.version, size: app.size, isPrevious: false };
  }, [app, requestedVersion]);

  const [copiedHash, setCopiedHash] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setCopiedHash(false);
    setCopiedCode(false);
  }, [slug, requestedVersion]);

  const category = app ? getCategoryById(app.category) : undefined;

  const seoJsonLd = useMemo(() => {
    if (!app) return [];
    const breadcrumbs = [
      { name: t.appDetail.breadcrumbHome, url: `${SITE_URL}/` },
      ...(category
        ? [{ name: category.label[lang], url: `${SITE_URL}/categoria/${category.slug}/` }]
        : []),
      { name: app.name, url: `${SITE_URL}/app/${app.slug}` },
      { name: t.downloadPage.breadcrumbDownload, url: `${SITE_URL}/download/${app.slug}` },
    ];
    return [buildBreadcrumbSchema(breadcrumbs)];
  }, [app, category, lang, t.appDetail.breadcrumbHome, t.downloadPage.breadcrumbDownload]);

  useSEO({
    title: app
      ? `Fontes Oficiais — ${app.name} v${resolvedRelease?.version} | MyAPK4U`
      : `${t.appDetail.notFoundTitle} | MyAPK4U`,
    description: app ? app.summary[lang] : t.appDetail.notFoundDesc,
    path: app ? `/download/${app.slug}` : `/download/${slug || ''}`,
    lang: 'pt-BR',
    jsonLd: seoJsonLd,
    noIndex: true, // Always keep /download/* pages noindex, follow
  });

  if (!app || !resolvedRelease) {
    return <NotFoundPage />;
  }

  const officialLinks = app.officialLinks || [];
  const hasOfficialLinks = officialLinks.length > 0;
  const hasVerifiedDownloaderCode = Boolean(app.downloaderCode.trim());

  const handleOutboundClick = (source: OfficialSourceLink) => {
    const cleanPageLocation =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : `${SITE_URL}/download/${app.slug}`;

    trackApkDownload({
      apk_name: `${app.name} (${source.kind})`,
      apk_category: category ? category.slug : app.category,
      file_type: source.kind === 'play' || source.kind === 'amazon' ? 'official_store' : 'official_release',
      page_location: cleanPageLocation,
    });
  };

  const copyText = async (value: string, onDone: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    onDone(true);
    window.setTimeout(() => onDone(false), 2200);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center flex-wrap gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-emerald-600 dark:hover:text-emerald-400">
              {t.appDetail.breadcrumbHome}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          {category && (
            <>
              <li>
                <Link
                  to={`/categoria/${category.slug}/`}
                  className="hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                  {category.label[lang]}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
            </>
          )}
          <li>
            <Link
              to={`/app/${app.slug}`}
              className="hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              {app.name}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-semibold text-slate-900 dark:text-slate-100" aria-current="page">
            Fontes Oficiais
          </li>
        </ol>
      </nav>

      {/* Main Download Sources Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Verified Official Sources & Verification Info */}
        <div className="lg:col-span-8 space-y-6">
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
              <AppIcon app={app} size="md" />
              <div className="min-w-0 flex-1">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white truncate">
                  Fontes Oficiais — {app.name}
                </h1>
                <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                  <span>
                    {t.downloadPage.versionSelected}:{' '}
                    <strong className="text-slate-800 dark:text-slate-200">
                      v{resolvedRelease.version}
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{app.developer}</span>
                  <span aria-hidden="true">·</span>
                  <span>{app.architecture}</span>
                </div>
              </div>
            </div>

            {/* Editorial Disclosure Banner */}
            <div className="mt-6 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 flex items-start gap-3">
              <ShieldCheck
                className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                O MyAPK4U <strong>não hospeda nem reempacota arquivos APK</strong> em servidores
                próprios. Todos os links abaixo direcionam diretamente às lojas oficiais, sites dos
                desenvolvedores ou páginas oficiais de releases de <strong>{app.developer}</strong>.
              </p>
            </div>

            {/* Verified Official Upstream Destinations */}
            {hasOfficialLinks ? (
              <div className="mt-6 space-y-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Escolha uma fonte oficial verificada
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Cada botão indica claramente se o destino é uma loja oficial, site do
                    desenvolvedor ou download oficial de release.
                  </p>
                </div>

                <ul className="space-y-3">
                  {officialLinks.map((source, idx) => {
                    const meta = getSourceCategoryMeta(source.kind, lang);
                    const isPrimary = idx === 0;
                    const Icon =
                      meta.group === 'store'
                        ? Store
                        : meta.group === 'release'
                          ? PackageCheck
                          : Globe;
                    return (
                      <li key={source.url}>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => handleOutboundClick(source)}
                          className={`group w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border transition-colors ${
                            isPrimary
                              ? 'bg-emerald-50/70 hover:bg-emerald-50 dark:bg-emerald-950/30 dark:hover:bg-emerald-950/50 border-emerald-500/70'
                              : 'bg-slate-50/70 hover:bg-slate-100/80 dark:bg-slate-950/60 dark:hover:bg-slate-800/70 border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                                isPrimary
                                  ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              <Icon className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                                  {source.label}
                                </span>
                                <span className="text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                                  · {meta.badge}
                                </span>
                              </div>
                              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                                {meta.helper}
                              </p>
                              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate mt-1">
                                {source.url}
                              </div>
                            </div>
                          </div>

                          <span
                            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
                              isPrimary
                                ? 'bg-emerald-600 group-hover:bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950'
                                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 group-hover:border-emerald-500'
                            }`}
                          >
                            <span>Abrir fonte oficial</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              /* Truthful Verification-Only Fallback if an entry lacks verified official URLs */
              <div className="mt-6 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/70 p-5 flex items-start gap-3">
                <Info
                  className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  <h2 className="font-bold text-slate-900 dark:text-white">
                    Página Informativa e de Verificação
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    Nenhum link oficial de download está cadastrado para este registro no momento.
                    Consulte apenas o site oficial de <strong>{app.developer}</strong> ou a loja
                    oficial do seu dispositivo utilizando o Package ID{' '}
                    <code className="font-mono">{app.packageName}</code>.
                  </p>
                </div>
              </div>
            )}

            {/* Verified Downloader Code Box (rendered ONLY when an official short code is verified) */}
            {hasVerifiedDownloaderCode && (
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                <div className="rounded-xl bg-emerald-50/60 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                      Código Downloader conferido (Fire TV Stick / Android TV)
                    </div>
                    <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                      <span className="font-mono text-2xl font-extrabold tracking-wider text-emerald-700 dark:text-emerald-400 tabular-nums">
                        {app.downloaderCode}
                      </span>
                      <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                        ({app.shortUrl})
                      </span>
                    </div>
                    {app.downloaderCodeNote && (
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {app.downloaderCodeNote[lang]}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => void copyText(app.downloaderCode, setCopiedCode)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-emerald-700 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiar código</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* SHA-256 Reference Card */}
          {verifiedHash && (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Referência Técnica e Conferência SHA-256
                </h2>
              </div>
              <button
                type="button"
                onClick={() => void copyText(verifiedHash.sha256, setCopiedHash)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedHash ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>{t.downloadPage.copiedChecksum}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.downloadPage.copyChecksum}</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Ao baixar um APK fora das lojas oficiais, compare sempre o hash SHA-256 publicado na
              página oficial de release do desenvolvedor com o arquivo baixado.{' '}
              <Link
                to="/guias/como-verificar-sha256-arquivo-apk"
                className="text-emerald-700 dark:text-emerald-400 hover:underline font-medium"
              >
                Veja o guia de verificação SHA-256
              </Link>
              .
            </p>
            <div className="mt-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-700 dark:text-slate-300 break-all select-all">
              {verifiedHash.sha256}
            </div>
          </section>
          )}

          <div>
            <Link
              to={`/app/${app.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.downloadPage.backToApp}</span>
            </Link>
          </div>
        </div>

        {/* Right Sidebar: Package Technical Info Box */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
              <FileCheck2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Ficha de Verificação do Pacote</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Confira o Package ID oficial antes de instalar para garantir que o aplicativo pertence
              a {app.developer}.
            </p>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1.5 font-mono tabular-nums">
              <div>Package ID: {app.packageName}</div>
              <div>Versão ref.: v{resolvedRelease.version}</div>
              <div>Arquitetura: {app.architecture}</div>
              <div>Min OS: {app.minAndroid}</div>
              <div>
                Downloader:{' '}
                {hasVerifiedDownloaderCode ? app.downloaderCode : 'Via URL oficial / Loja'}
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
            <div className="font-bold text-sm text-slate-900 dark:text-white">
              Precisa de ajuda para instalar?
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Consulte nossos tutoriais passo a passo para Fire TV Stick, TV Box sem Play Store e
              verificação de integridade SHA-256.
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <Link
                to="/guias/como-instalar-apk-fire-tv-stick-downloader"
                className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                → Como instalar APK no Fire TV Stick com Downloader
              </Link>
              <Link
                to="/guias/como-instalar-apk-tv-box-sem-play-store"
                className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                → Como instalar APK na TV Box sem Play Store
              </Link>
              <Link
                to="/guias/como-verificar-sha256-arquivo-apk"
                className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                → Como verificar o hash SHA-256 de um APK
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
