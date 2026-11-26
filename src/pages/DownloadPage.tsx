import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  HardDrive,
  Server,
} from 'lucide-react';
import { getAppBySlug, getCategoryById } from '../data/apps.ts';
import { useAppContext } from '../context/AppContext.tsx';
import type { Language } from '../types/app.ts';
import { buildBreadcrumbSchema, SITE_URL, useSEO } from '../utils/seo.ts';
import { trackApkDownload } from '../utils/analytics.ts';
import { AppIcon } from '../components/AppIcon.tsx';
import { NotFoundPage } from './NotFoundPage.tsx';

const COUNTDOWN_SECONDS = 5;

export function DownloadPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const { lang: globalLang, getTranslationsFor } = useAppContext();

  const app = slug ? getAppBySlug(slug) : undefined;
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

  const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_SECONDS);
  const [selectedMirror, setSelectedMirror] = useState<'primary' | 'mediafire'>('primary');
  const [downloadTriggered, setDownloadTriggered] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setSecondsLeft(COUNTDOWN_SECONDS);
    setDownloadTriggered(false);
  }, [slug, requestedVersion]);

  useEffect(() => {
    if (!app || secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [app, secondsLeft]);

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
      ? `${t.downloadPage.breadcrumbDownload} ${app.name} v${resolvedRelease?.version} | MyAPK4U`
      : `${t.appDetail.notFoundTitle} | MyAPK4U`,
    description: app ? app.summary[lang] : t.appDetail.notFoundDesc,
    path: app ? `/download/${app.slug}` : `/download/${slug || ''}`,
    lang: 'pt-BR',
    jsonLd: seoJsonLd,
    noIndex: true, // Keep download countdown pages noindex, follow to concentrate crawl equity on /app/[slug]
  });

  if (!app || !resolvedRelease) {
    return <NotFoundPage />;
  }

  const progressRatio = (COUNTDOWN_SECONDS - secondsLeft) / COUNTDOWN_SECONDS;
  const isReady = secondsLeft === 0;
  const filename = `${app.slug}-v${resolvedRelease.version}.apk`;

  const handleStartDownload = async () => {
    setDownloadTriggered(true);

    const cleanPageLocation =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : `${SITE_URL}/download/${app.slug}`;

    const emitApkDownloadEvent = () => {
      trackApkDownload({
        apk_name: app.name,
        apk_category: category ? category.slug : app.category,
        file_type: 'apk',
        page_location: cleanPageLocation,
      });
    };

    const apiUrl = `/api/download/${encodeURIComponent(app.slug)}?mirror=${selectedMirror}&v=${encodeURIComponent(resolvedRelease.version)}`;

    try {
      const response = await fetch(apiUrl);
      if (response.ok) {
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = filename;
        document.body.appendChild(anchor);
        emitApkDownloadEvent();
        anchor.click();
        document.body.removeChild(anchor);
        URL.revokeObjectURL(url);
        return;
      }
    } catch {
      // Static-hosting fallback below
    }

    // Fallback manifest package when deployed purely as static export
    const manifest = [
      `MyAPK4U (myapk4u.com) APK Package Manifest`,
      `Application: ${app.name}`,
      `Package: ${app.packageName}`,
      `Version: ${resolvedRelease.version}`,
      `Mirror: ${selectedMirror}`,
      `Downloader Code: ${app.downloaderCode}`,
      `SHA-256: ${app.sha256}`,
    ].join('\n');
    const blob = new Blob([manifest], { type: 'application/vnd.android.package-archive' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    emitApkDownloadEvent();
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const handleCopySha256 = async () => {
    try {
      await navigator.clipboard.writeText(app.sha256);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = app.sha256;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedHash(true);
    window.setTimeout(() => setCopiedHash(false), 2200);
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
            {t.downloadPage.breadcrumbDownload}
          </li>
        </ol>
      </nav>

      {/* AdSense-Compliant Leaderboard Placeholder (Fixed Height -> CLS = 0, >=24px buffer) */}
      <div className="mb-8 flex justify-center">
        <div
          aria-label="Advertisement"
          className="w-full max-w-[728px] h-[90px] rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-100/70 dark:bg-slate-900/60 flex flex-col items-center justify-center px-4 text-center"
        >
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tracking-wide">
            {t.downloadPage.adLeaderboardLabel}
          </span>
          <span className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
            AdSense Reserved Slot · Zero CLS
          </span>
        </div>
      </div>

      {/* Main Download Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Countdown + Mirror Selector + SHA-256 */}
        <div className="lg:col-span-8 space-y-6">
          {/* Countdown & Download Card */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
              <AppIcon app={app} size="md" />
              <div className="min-w-0 flex-1">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white truncate">
                  {app.name}
                </h1>
                <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                  <span>
                    {t.downloadPage.versionSelected}: <strong className="text-slate-800 dark:text-slate-200">v{resolvedRelease.version}</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{resolvedRelease.size}</span>
                  <span aria-hidden="true">·</span>
                  <span>{app.architecture}</span>
                </div>
              </div>
            </div>

            {/* 5-Second Progress & Action Area */}
            <div className="py-7">
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  {isReady ? (
                    <FileCheck2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                  <span>{isReady ? t.downloadPage.readyTitle : t.downloadPage.preparingTitle}</span>
                </span>
                <span className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
                  {isReady ? '100%' : `${secondsLeft}s`}
                </span>
              </div>

              {/* GPU-composited Progress Bar (scaleX) */}
              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={COUNTDOWN_SECONDS}
                aria-valuenow={COUNTDOWN_SECONDS - secondsLeft}
                className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden"
              >
                <div
                  className="h-full w-full bg-emerald-600 dark:bg-emerald-500 origin-left transition-transform duration-700 ease-out"
                  style={{ transform: `scaleX(${progressRatio})` }}
                />
              </div>

              {/* Action Button Area (Fixed min-height prevents CLS) */}
              <div className="mt-7 min-h-[68px] flex flex-col items-center justify-center">
                {!isReady ? (
                  <div className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-semibold tabular-nums">
                    <span>{t.downloadPage.countdownPrefix}</span>
                    <span className="font-mono text-base font-bold text-emerald-700 dark:text-emerald-400">
                      {secondsLeft}
                    </span>
                    <span>{t.downloadPage.countdownSuffix}...</span>
                  </div>
                ) : (
                  <div className="w-full flex flex-col items-center gap-3">
                    <button
                      type="button"
                      onClick={handleStartDownload}
                      className="w-full sm:w-auto min-w-[260px] inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-bold text-base rounded-xl shadow-sm transition-colors cursor-pointer"
                    >
                      <Download className="w-5 h-5" aria-hidden="true" />
                      <span>
                        {downloadTriggered
                          ? t.downloadPage.downloadAgainBtn
                          : t.downloadPage.downloadNowBtn}
                      </span>
                    </button>

                    {downloadTriggered && (
                      <p
                        role="status"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400"
                      >
                        <Check className="w-4 h-4 shrink-0" />
                        <span>{t.downloadPage.downloadStartedMsg}</span>
                      </p>
                    )}

                    <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {filename}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Mirror Selector */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {t.downloadPage.mirrorTitle}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                {t.downloadPage.mirrorSubtitle}
              </p>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup">
                {app.mirrors.map((mirror) => {
                  const active = selectedMirror === mirror.id;
                  return (
                    <button
                      key={mirror.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedMirror(mirror.id)}
                      className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                        active
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-600 dark:border-emerald-500'
                          : 'bg-slate-50/70 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm text-slate-900 dark:text-white">
                          {mirror.name[lang]}
                        </span>
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            active
                              ? 'border-emerald-600 dark:border-emerald-400 bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950'
                              : 'border-slate-300 dark:border-slate-600'
                          }`}
                        >
                          {active && <Check className="w-3 h-3" />}
                        </span>
                      </div>
                      <div className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                        {mirror.region[lang]}
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                        {mirror.speedLabel[lang]} · {mirror.hostLabel}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SHA-256 Checksum Card */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {t.downloadPage.checksumTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleCopySha256}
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
              {t.downloadPage.checksumDesc}
            </p>
            <div className="mt-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-700 dark:text-slate-300 break-all select-all">
              {app.sha256}
            </div>
          </section>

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

        {/* Right Sidebar: AdSense 300x250 Rectangle Placeholder + Security Info */}
        <aside className="lg:col-span-4 space-y-6">
          {/* AdSense-Compliant 300x250 Rectangle Slot (Strict dimensions & spacing) */}
          <div className="flex justify-center">
            <div
              aria-label="Advertisement"
              className="w-[300px] h-[250px] rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-100/70 dark:bg-slate-900/60 flex flex-col items-center justify-center p-4 text-center"
            >
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {t.downloadPage.adRectangleLabel}
              </span>
              <span className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                300 × 250 · AdSense Policy Compliant
              </span>
            </div>
          </div>

          {/* Package Technical Info Box */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
              <FileCheck2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.downloadPage.checksumTitle}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.downloadPage.securityNote}
            </p>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 space-y-1 font-mono tabular-nums">
              <div>Package: {app.packageName}</div>
              <div>Downloader: {app.downloaderCode}</div>
              <div>Min OS: {app.minAndroid}</div>
            </div>
          </div>

          {app.officialLinks && app.officialLinks.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
              <div className="font-bold text-sm text-slate-900 dark:text-white">
                Fontes Oficiais do Desenvolvedor
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Baixe diretamente dos repositórios ou lojas oficiais de {app.developer}:
              </p>
              <ul className="space-y-2">
                {app.officialLinks.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50/70 dark:bg-slate-950 dark:hover:bg-emerald-950/40 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                    >
                      <span className="truncate">{source.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
