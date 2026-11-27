import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  ChevronRight,
  Copy,
  Download,
  Hash,
  Share,
  ShieldCheck,
  Smartphone,
  Tv,
  WifiOff,
} from 'lucide-react';
import {
  ANDROID_INSTALL_STEPS,
  IOS_SAFARI_STEPS,
  MOBILE_APP_HIGHLIGHTS,
  MYAPK4U_MOBILE_APP,
} from '../data/mobileApp.ts';
import { usePWAInstall } from '../hooks/usePWAInstall.ts';
import { trackApkDownload } from '../utils/analytics.ts';
import {
  buildBreadcrumbSchema,
  buildMobileAppPageSchema,
  MOBILE_APP_PAGE_DESCRIPTION,
  MOBILE_APP_PAGE_TITLE,
  SITE_URL,
  useSEO,
} from '../utils/seo.ts';
import { IOSInstallModal } from '../components/IOSInstallModal.tsx';

export function MobileAppPage() {
  const [copiedSha, setCopiedSha] = useState(false);
  const [iosModalOpen, setIosModalOpen] = useState(false);
  const { isInstallable, isInstalled, promptPWAInstall } = usePWAInstall();

  const jsonLd = useMemo(
    () => [
      buildMobileAppPageSchema(SITE_URL),
      buildBreadcrumbSchema([
        { name: 'Início', url: `${SITE_URL}/` },
        { name: 'Baixar App', url: `${SITE_URL}/baixar-app` },
      ]),
    ],
    []
  );

  useSEO({
    title: MOBILE_APP_PAGE_TITLE,
    description: MOBILE_APP_PAGE_DESCRIPTION,
    path: '/baixar-app',
    ogType: 'website',
    jsonLd,
  });

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(MYAPK4U_MOBILE_APP.sha256);
      setCopiedSha(true);
      window.setTimeout(() => setCopiedSha(false), 2200);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = MYAPK4U_MOBILE_APP.sha256;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedSha(true);
        window.setTimeout(() => setCopiedSha(false), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleAndroidDownloadClick = () => {
    trackApkDownload({
      apk_name: `${MYAPK4U_MOBILE_APP.name} App v${MYAPK4U_MOBILE_APP.version}`,
      apk_category: 'app-oficial',
      file_type: 'apk',
      page_location: `${SITE_URL}/baixar-app`,
    });
  };

  const highlightIcons = [Tv, Hash, WifiOff, Bell];

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400"
      >
        <Link to="/" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
          Início
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="text-slate-900 dark:text-slate-200">Baixar App</span>
      </nav>

      {/* Hero Section */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-10">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <img
            src="/icons/icon-192.png"
            alt="Logotipo do aplicativo MyAPK4U"
            width={72}
            height={72}
            className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl border border-slate-200 dark:border-slate-700 shrink-0 shadow-sm"
          />
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Aplicativo Oficial MyAPK4U</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">v{MYAPK4U_MOBILE_APP.version}</span>
              <span aria-hidden="true">·</span>
              <span>Android APK &amp; iOS (iPhone / iPad)</span>
              <span aria-hidden="true">·</span>
              <span>Gratuito</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
              Baixar App MyAPK4U para Android e iOS
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Tenha acesso instantâneo aos códigos do Downloader para Fire TV Stick e TV Box, conferência de hash SHA-256 e guias de instalação salvos para leitura offline direto na tela inicial do seu celular.
            </p>
          </div>
        </div>

        {isInstallable && !isInstalled && (
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Seu navegador suporta instalação instantânea como aplicativo independente (PWA), sem baixar instalador manual.
            </p>
            <button
              type="button"
              onClick={() => void promptPWAInstall()}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-emerald-600 dark:border-emerald-500 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Smartphone className="w-4 h-4" aria-hidden="true" />
              <span>Instalar Web App Agora</span>
            </button>
          </div>
        )}
      </section>

      {/* Two-Column Platform Installation Cards */}
      <section aria-label="Opções de instalação por sistema operacional" className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Android Card */}
        <article className="flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Android, TV Box e Tablet
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
                Download Direto APK (Android)
              </h2>
            </div>
            <span className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Download className="w-5 h-5" aria-hidden="true" />
            </span>
          </div>

          {/* Technical Spec Row (Zero-Pill Clean Typography) */}
          <dl className="grid grid-cols-3 gap-4 py-5 border-b border-slate-200 dark:border-slate-800 text-sm">
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Versão</dt>
              <dd className="font-mono font-semibold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                v{MYAPK4U_MOBILE_APP.version}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Tamanho</dt>
              <dd className="font-mono font-semibold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                {MYAPK4U_MOBILE_APP.fileSize}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Requisito</dt>
              <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">
                {MYAPK4U_MOBILE_APP.minAndroid}
              </dd>
            </div>
          </dl>

          {/* Primary Android Download CTA */}
          <div className="pt-6 space-y-4">
            <a
              href={MYAPK4U_MOBILE_APP.downloadHref}
              download={MYAPK4U_MOBILE_APP.downloadFilename}
              onClick={handleAndroidDownloadClick}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm transition-colors"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Baixar APK para Android (v{MYAPK4U_MOBILE_APP.version})</span>
            </a>

            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>
                Pacote: <code className="font-mono text-slate-700 dark:text-slate-300">{MYAPK4U_MOBILE_APP.packageId}</code>
              </span>
              <span>Arquivo: {MYAPK4U_MOBILE_APP.downloadFilename}</span>
            </div>
          </div>

          {/* SHA-256 Verification Box */}
          <div className="mt-6 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Assinatura SHA-256 do APK
              </span>
              <button
                type="button"
                onClick={() => void handleCopySha()}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
              >
                {copiedSha ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copiar SHA-256</span>
                  </>
                )}
              </button>
            </div>
            <code className="block font-mono text-xs text-slate-600 dark:text-slate-400 break-all leading-relaxed select-all">
              {MYAPK4U_MOBILE_APP.sha256}
            </code>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Dúvida sobre como validar?{' '}
              <Link
                to="/guias/como-verificar-sha256-arquivo-apk"
                className="text-emerald-700 dark:text-emerald-400 hover:underline font-medium"
              >
                Veja nosso guia de verificação SHA-256
              </Link>
              .
            </p>
          </div>

          {/* 3-Step Android Installation Guide */}
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Como instalar em 3 passos (Fontes Desconhecidas)
            </h3>
            <ol className="space-y-3.5">
              {ANDROID_INSTALL_STEPS.map((item) => (
                <li key={item.step} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {item.step}
                  </span>
                  <div className="text-sm leading-relaxed">
                    <span className="font-semibold text-slate-900 dark:text-slate-100 block">
                      {item.title}
                    </span>
                    <span className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
                      {item.description}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </article>

        {/* iOS (iPhone / iPad) Card */}
        <article className="flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                iPhone e iPad (iOS / iPadOS)
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
                Instalar no iPhone / iPad via Safari
              </h2>
            </div>
            <span className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" aria-hidden="true" />
            </span>
          </div>

          {/* iOS Spec Row */}
          <dl className="grid grid-cols-3 gap-4 py-5 border-b border-slate-200 dark:border-slate-800 text-sm">
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Formato</dt>
              <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">
                Web App iOS
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Navegador</dt>
              <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">
                Safari
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Segurança</dt>
              <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">
                Sem perfis
              </dd>
            </div>
          </dl>

          {/* Primary iOS Guide Trigger */}
          <div className="pt-6 space-y-4">
            <button
              type="button"
              onClick={() => setIosModalOpen(true)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-semibold text-sm shadow-sm transition-colors cursor-pointer"
            >
              <Share className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Instalar no iPhone / iPad</span>
            </button>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              No iOS, o MyAPK4U funciona em tela cheia independente (modo standalone), com ícone na tela inicial e guias offline — sem precisar de App Store e sem instalar perfis externos inseguros.
            </p>
          </div>

          {/* Security Highlight */}
          <div className="mt-6 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 flex items-start gap-3">
            <ShieldCheck
              className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              <strong className="font-semibold text-slate-900 dark:text-slate-200 block mb-0.5">
                Por que instalar direto pelo Safari?
              </strong>
              O iOS não permite instalar arquivos <code className="font-mono">.apk</code> (exclusivos do Android). Usando o recurso nativo <strong>Adicionar à Tela de Início</strong> do Safari, você obtém o aplicativo oficial MyAPK4U atualizado automaticamente e livre de certificados arriscados.
            </div>
          </div>

          {/* 3-Step Safari Instructions (crawlable & immediately visible) */}
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Passo a passo rápido no Safari
            </h3>
            <ol className="space-y-3.5">
              {IOS_SAFARI_STEPS.map((item) => (
                <li key={item.step} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {item.step}
                  </span>
                  <div className="text-sm leading-relaxed">
                    <span className="font-semibold text-slate-900 dark:text-slate-100 block">
                      {item.title}
                    </span>
                    <span className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
                      {item.description}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </article>
      </section>

      {/* App Highlights */}
      <section aria-labelledby="app-highlights-heading" className="space-y-6">
        <div className="max-w-2xl">
          <h2
            id="app-highlights-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white [text-wrap:balance]"
          >
            O que você ganha com o aplicativo MyAPK4U
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
            Projetado para quem configura Fire TV Stick, Android TV e TV Box no dia a dia e precisa de referências técnicas rápidas no bolso.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MOBILE_APP_HIGHLIGHTS.map((highlight, idx) => {
            const Icon = highlightIcons[idx] || Smartphone;
            return (
              <div
                key={highlight.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3"
              >
                <span className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {highlight.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Resources Navigation */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Precisa instalar apps no Fire TV Stick ou TV Box?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Consulte nossos tutoriais completos em português sobre Downloader, transferência via Wi-Fi sem Play Store e verificação SHA-256.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/guias/"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold whitespace-nowrap transition-colors"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Ver Guias Técnicos</span>
          </Link>
          <Link
            to="/#codigos-downloader"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-500 text-sm font-semibold whitespace-nowrap transition-colors"
          >
            <span>Códigos Downloader</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <IOSInstallModal open={iosModalOpen} onClose={() => setIosModalOpen(false)} />
    </main>
  );
}
