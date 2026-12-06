import { useMemo, useState } from 'react';
import { Link } from '../components/LocLink.tsx';
import {
  ArrowRight,
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Hash,
  Info,
  Share,
  ShieldCheck,
  Smartphone,
  Tv,
  WifiOff,
} from 'lucide-react';
import {
  ANDROID_PWA_INSTALL_STEPS,
  IOS_SAFARI_STEPS,
  MOBILE_APP_HIGHLIGHTS,
  MYAPK4U_MOBILE_APP,
} from '../data/mobileApp.ts';
import { usePWAInstall } from '../hooks/usePWAInstall.ts';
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
  const [iosModalOpen, setIosModalOpen] = useState(false);
  const [installFeedback, setInstallFeedback] = useState<'idle' | 'accepted' | 'dismissed'>('idle');
  const { isInstallable, isInstalled, promptPWAInstall } = usePWAInstall();

  const jsonLd = useMemo(
    () => [
      buildMobileAppPageSchema(SITE_URL),
      buildBreadcrumbSchema([
        { name: 'Início', url: `${SITE_URL}/` },
        { name: 'Instalar Web App', url: `${SITE_URL}/baixar-app` },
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

  const handleInstallPWA = async () => {
    const accepted = await promptPWAInstall();
    setInstallFeedback(accepted ? 'accepted' : 'dismissed');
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
        <span className="text-slate-900 dark:text-slate-200">Instalar Web App (PWA)</span>
      </nav>

      {/* Hero Section */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-10">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <img
            src="/icons/icon-192.png"
            alt="Logotipo do Web App MyAPK4U"
            width={72}
            height={72}
            className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl border border-slate-200 dark:border-slate-700 shrink-0 shadow-sm"
          />
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Web App Oficial MyAPK4U (PWA)</span>
              <span aria-hidden="true">·</span>
              <span>Android (Chrome / Edge) &amp; iOS (Safari)</span>
              <span aria-hidden="true">·</span>
              <span>Gratuito</span>
              <span aria-hidden="true">·</span>
              <span>Atualizado em {MYAPK4U_MOBILE_APP.updatedLabel}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
              Instalar Web App MyAPK4U no Android e iPhone (PWA)
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Adicione o MyAPK4U diretamente à tela inicial do seu celular ou tablet como Web App
              instalável (PWA), com acesso rápido às fontes oficiais de download, códigos Downloader
              conferidos e leitura offline de guias visitados.
            </p>
          </div>
        </div>

        {/* Truthful Native APK Status Notice */}
        <div className="mt-6 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 flex items-start gap-3">
          <Info
            className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong className="font-semibold text-slate-900 dark:text-white">
              Aviso de transparência:
            </strong>{' '}
            o MyAPK4U não distribui atualmente um arquivo <code className="font-mono">.apk</code>{' '}
            nativo próprio. O método oficial suportado é a instalação via{' '}
            <strong>Progressive Web App (PWA)</strong> diretamente pelo navegador, que cria um ícone
            na tela inicial, abre em tela cheia e mantém guias visitados em cache local.
          </p>
        </div>
      </section>

      {/* Two-Column Platform Installation Cards */}
      <section
        aria-label="Opções de instalação por sistema operacional"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
      >
        {/* Android PWA Card */}
        <article className="flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Android (Celular e Tablet)
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
                Instalar via Web App (PWA) no Android
              </h2>
            </div>
            <span className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" aria-hidden="true" />
            </span>
          </div>

          {/* Technical Spec Row */}
          <dl className="grid grid-cols-3 gap-4 py-5 border-b border-slate-200 dark:border-slate-800 text-sm">
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Formato</dt>
              <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">
                Web App (PWA)
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Navegadores</dt>
              <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">
                Chrome / Edge
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Permissões</dt>
              <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">
                Sem APK manual
              </dd>
            </div>
          </dl>

          {/* Primary Android PWA CTA */}
          <div className="pt-6 space-y-4">
            {isInstalled ? (
              <div className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Web App MyAPK4U já instalado neste dispositivo</span>
              </div>
            ) : isInstallable ? (
              <button
                type="button"
                onClick={() => void handleInstallPWA()}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
              >
                <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Instalar Web App MyAPK4U Agora</span>
              </button>
            ) : (
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 p-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Para instalar no Android, abra esta página no <strong>Google Chrome</strong> ou{' '}
                <strong>Microsoft Edge</strong>, toque no menu <strong className="font-mono">⋮</strong>{' '}
                e selecione <strong>&ldquo;Instalar app&rdquo;</strong> ou{' '}
                <strong>&ldquo;Adicionar à tela inicial&rdquo;</strong>.
              </div>
            )}

            {installFeedback === 'accepted' && (
              <p role="status" className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Instalação confirmada. O ícone do MyAPK4U aparecerá na tela inicial em instantes.
              </p>
            )}

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Não é necessário liberar &ldquo;Fontes Desconhecidas&rdquo; nem baixar arquivo{' '}
              <code className="font-mono">.apk</code> para usar o Web App MyAPK4U no celular.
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
                Por que usar a versão PWA no Android?
              </strong>
              Ocupa espaço mínimo, roda em modo standalone (tela cheia), atualiza automaticamente
              via HTTPS e mantém os guias visitados em cache para leitura offline.
            </div>
          </div>

          {/* 3-Step Android PWA Installation Guide */}
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Como instalar em 3 passos no Android (Chrome / Edge)
            </h3>
            <ol className="space-y-3.5">
              {ANDROID_PWA_INSTALL_STEPS.map((item) => (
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
              <span>Ver Passo a Passo no Safari (iOS)</span>
            </button>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              No iOS, o MyAPK4U funciona em tela cheia independente (modo standalone), com ícone na
              tela inicial e guias offline — sem precisar de App Store e sem instalar perfis externos
              inseguros.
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
              O iOS não permite instalar arquivos <code className="font-mono">.apk</code>{' '}
              (exclusivos do Android). Usando o recurso nativo{' '}
              <strong>Adicionar à Tela de Início</strong> do Safari, você obtém o Web App MyAPK4U
              atualizado automaticamente e livre de certificados arriscados.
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
            O que você ganha com o Web App MyAPK4U
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
            Projetado para quem configura Fire TV Stick, Android TV e TV Box no dia a dia e precisa
            de referências técnicas rápidas no bolso.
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
            Consulte nossos tutoriais completos em português sobre Downloader, transferência via
            Wi-Fi sem Play Store e verificação SHA-256.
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
