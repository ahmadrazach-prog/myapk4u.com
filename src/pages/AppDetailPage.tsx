import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  Flame,
  History,
  ShieldCheck,
  Smartphone,
  Star,
  Tv,
} from 'lucide-react';
import { APPS, getAppBySlug, getCategoryById } from '../data/apps.ts';
import { useAppContext } from '../context/AppContext.tsx';
import { formatIsoDate, getCurrentMonthYear, TRANSLATIONS } from '../i18n/translations.ts';
import {
  buildBreadcrumbSchema,
  buildFAQSchema,
  buildSoftwareAppSchema,
  useSEO,
} from '../utils/seo.ts';
import { AppIcon } from '../components/AppIcon.tsx';
import type { AppEntry, Language } from '../types/app.ts';

type DeviceTab = 'android' | 'tvbox' | 'firestick';

function getInstallSteps(app: AppEntry, device: DeviceTab, lang: Language): string[] {
  const filename = `${app.slug}-v${app.version}.apk`;

  if (lang === 'pt-BR') {
    if (device === 'android') {
      return [
        `Toque no botão verde "Baixar APK Direto" acima para acessar a página segura e baixar o arquivo ${filename} (${app.size}).`,
        'No seu celular Android, abra Configurações > Segurança (ou Privacidade) e habilite "Instalar apps desconhecidos" para o navegador utilizado (Chrome, Samsung Internet ou Firefox).',
        `Abra o gerenciador de arquivos ou a pasta Downloads do celular e toque sobre o arquivo ${filename}.`,
        `Confirme tocando em "Instalar" e aguarde alguns segundos até o ${app.shortName} aparecer na tela inicial.`,
      ];
    }
    if (device === 'tvbox') {
      return [
        'Na sua TV Box ou Android TV, abra a Google Play Store e instale gratuitamente o aplicativo "Downloader by AFTVnews".',
        'Vá em Configurações > Preferências do Dispositivo > Segurança e Restrições > Fontes Desconhecidas e ative a permissão para o app Downloader.',
        `Abra o Downloader, digite o código numérico ${app.downloaderCode} no campo central de URL e pressione "Go" no controle remoto.`,
        `Aguarde o download concluir automaticamente, clique em "Instalar" e aproveite o ${app.shortName} v${app.version} otimizado para controle remoto.`,
      ];
    }
    return [
      'No menu inicial do Amazon Fire TV Stick, vá em Pesquisar e instale o app gratuito "Downloader" na Amazon Appstore.',
      'Acesse Configurações (ícone de engrenagem) > Meu Fire TV > Opções para desenvolvedores. (Se não aparecer, vá em "Informações" e clique 7 vezes no nome do Fire TV Stick).',
      'Dentro de "Instalar aplicativos desconhecidos", mude o status do aplicativo Downloader para "ATIVADO".',
      `Abra o Downloader, insira o código ${app.downloaderCode} (ou ${app.shortUrl}), clique em "Go" e confirme a instalação do ${app.shortName}.`,
    ];
  }

  if (lang === 'es') {
    if (device === 'android') {
      return [
        `Pulsa el botón verde "Descargar APK" arriba para obtener el archivo verificado ${filename} (${app.size}).`,
        'En tu celular Android, entra a Ajustes > Seguridad y activa "Instalar apps desconocidas" para tu navegador.',
        `Abre la carpeta Descargas y toca el archivo ${filename}.`,
        `Pulsa "Instalar" y espera unos segundos para abrir ${app.shortName} v${app.version}.`,
      ];
    }
    if (device === 'tvbox') {
      return [
        'En tu TV Box o Android TV, instala gratis "Downloader by AFTVnews" desde Google Play Store.',
        'Activa "Fuentes desconocidas" para Downloader en Ajustes > Seguridad y restricciones.',
        `Abre Downloader, escribe el código ${app.downloaderCode} en el campo URL y selecciona "Go".`,
        `Espera a que finalice la descarga y pulsa "Instalar" para usar ${app.shortName} con tu control remoto.`,
      ];
    }
    return [
      'Desde la pantalla principal del Amazon Fire TV Stick, busca e instala la app gratuita "Downloader".',
      'Ve a Configuración > Mi Fire TV > Opciones para desarrolladores (si no aparece, pulsa 7 veces en Acerca de > Fire TV Stick).',
      'Entra a "Instalar apps desconocidas" y activa el permiso para Downloader.',
      `Abre Downloader, ingresa el código ${app.downloaderCode} y confirma la instalación de ${app.shortName}.`,
    ];
  }

  // English
  if (device === 'android') {
    return [
      `Tap the green "Direct APK Download" button above to fetch the verified ${filename} (${app.size}) package.`,
      'On your Android phone, open Settings > Security & Privacy and enable "Install unknown apps" for your browser.',
      `Open your Downloads folder and tap ${filename}.`,
      `Tap "Install" and wait a few seconds for ${app.shortName} v${app.version} to appear on your home screen.`,
    ];
  }
  if (device === 'tvbox') {
    return [
      'On your TV Box or Android TV, install the free "Downloader by AFTVnews" app from Google Play.',
      'Open Settings > Device Preferences > Security & Restrictions and enable "Unknown Sources" for Downloader.',
      `Launch Downloader, type numeric code ${app.downloaderCode} into the URL field, and select "Go".`,
      `Once downloaded, press "Install" to launch ${app.shortName} with full D-pad remote support.`,
    ];
  }
  return [
    'On your Amazon Fire TV Stick home screen, search for and install "Downloader" from the Amazon Appstore.',
    'Go to Settings > My Fire TV > Developer Options (if hidden, open About and click your Fire TV Stick name 7 times).',
    'Select "Install unknown apps" and toggle Downloader to ON.',
    `Open Downloader, enter code ${app.downloaderCode} (or ${app.shortUrl}), press "Go", and confirm installation of ${app.shortName}.`,
  ];
}

export function AppDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang: globalLang } = useAppContext();
  const app = slug ? getAppBySlug(slug) : undefined;

  // Apps marked with language === 'es' render all labels and UI controls in Spanish
  const lang: Language =
    (app?.language || app?.primaryLanguage) === 'es' ? 'es' : globalLang;
  const t = TRANSLATIONS[lang];

  const [activeDeviceTab, setActiveDeviceTab] = useState<DeviceTab>('android');
  const [copiedCode, setCopiedCode] = useState(false);
  const [versionsOpen, setVersionsOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setCopiedCode(false);
    setVersionsOpen(false);
    setOpenFaqIdx(0);
  }, [slug]);

  const { month, year } = getCurrentMonthYear(lang);
  const category = app ? getCategoryById(app.category) : undefined;
  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  const dynamicH1 = app
    ? app.seoTitle?.[lang] ||
      `${t.appDetail.h1Prefix} ${app.name} v${app.version} ${t.appDetail.h1Updated} ${month} ${year}`
    : t.appDetail.notFoundTitle;

  const seoTitle = app
    ? app.seoTitle?.[lang] || `${dynamicH1} | APKVerde`
    : `${t.appDetail.notFoundTitle} | APKVerde`;

  const seoDescription = app
    ? app.metaDescription?.[lang] || app.summary[lang]
    : t.appDetail.notFoundDesc;

  const seoJsonLd = useMemo(() => {
    if (!app) return [];
    const breadcrumbs = [
      { name: t.appDetail.breadcrumbHome, url: `${origin}/` },
      ...(category
        ? [{ name: category.label[lang], url: `${origin}/?categoria=${category.id}` }]
        : []),
      { name: app.name, url: `${origin}/app/${app.slug}` },
    ];
    return [
      buildSoftwareAppSchema(app, lang, origin),
      buildFAQSchema(app, lang),
      buildBreadcrumbSchema(breadcrumbs),
    ];
  }, [app, category, lang, origin, t.appDetail.breadcrumbHome]);

  useSEO({
    title: seoTitle,
    description: seoDescription,
    path: app ? `/app/${app.slug}` : `/app/${slug || ''}`,
    lang,
    ogType: 'article',
    jsonLd: seoJsonLd,
    noIndex: !app,
  });

  if (!app) {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.appDetail.notFoundTitle}
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">{t.appDetail.notFoundDesc}</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-colors"
        >
          {t.appDetail.backHome}
        </Link>
      </main>
    );
  }

  const handleCopyDownloader = async () => {
    try {
      await navigator.clipboard.writeText(app.downloaderCode);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = app.downloaderCode;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2400);
  };

  const isSpanishApp = (app.language || app.primaryLanguage) === 'es';
  const installSteps = getInstallSteps(app, activeDeviceTab, lang);
  const explicitRelated = app.relatedSlugs
    ? app.relatedSlugs
        .map((s) => getAppBySlug(s))
        .filter((item): item is AppEntry => Boolean(item))
    : [];
  const relatedApps = isSpanishApp
    ? APPS.filter(
        (item) => item.slug !== app.slug && (item.language || item.primaryLanguage) === 'es'
      )
    : explicitRelated.length > 0
    ? explicitRelated.slice(0, 4)
    : APPS.filter((item) => item.slug !== app.slug).slice(0, 4);

  const primaryCrossLink = relatedApps[0];

  return (
    <main lang={lang} className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center flex-wrap gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <li>
            <Link
              to="/"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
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
                  to={`/?categoria=${category.id}#catalogo`}
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  {category.label[lang]}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
            </>
          )}
          <li className="font-semibold text-slate-900 dark:text-slate-100" aria-current="page">
            {app.name}
          </li>
        </ol>
      </nav>

      {/* Main App Header Card */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <AppIcon app={app} size="lg" />
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                {dynamicH1}
              </h1>

              {/* Unboxed Clean Metadata Row */}
              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                <span>
                  {t.appDetail.developerBy}{' '}
                  <strong className="font-semibold text-slate-900 dark:text-slate-200">
                    {app.developer}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  {t.appDetail.verifiedSafe}
                </span>
              </div>

              {/* Technical Key Stats Strip */}
              <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 tabular-nums">
                <span className="inline-flex items-center gap-1 font-semibold text-slate-900 dark:text-slate-100">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" aria-hidden="true" />
                  {app.rating.toFixed(1)}
                  <span className="font-normal text-slate-500 dark:text-slate-400">
                    ({app.ratingCount.toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR')})
                  </span>
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
                <span className="font-mono font-medium text-slate-800 dark:text-slate-200">
                  {app.size}
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
                <span>{app.minAndroid}</span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
                <span>{app.devices.join(', ')}</span>
                {app.lastUpdatedLabel && (
                  <>
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                      ·
                    </span>
                    <span className="font-medium text-emerald-700 dark:text-emerald-400">
                      {app.lastUpdatedLabel}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Primary Emerald CTA */}
          <div className="flex flex-col sm:items-end gap-2 shrink-0 pt-2 lg:pt-0">
            <Link
              to={`/download/${app.slug}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-bold text-base rounded-xl shadow-sm transition-colors whitespace-nowrap"
            >
              <Download className="w-5 h-5" aria-hidden="true" />
              <span>{t.appDetail.downloadDirectCta}</span>
            </Link>
            <span className="text-xs text-slate-500 dark:text-slate-400 text-center sm:text-right">
              {t.appDetail.freeDownloadNote}
            </span>
          </div>
        </div>
      </section>

      {/* Main Content 2-Column Layout */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Content Column */}
        <div className="lg:col-span-8 space-y-8">
          {/* TV Box / Smart TV Downloader Highlight Box */}
          <section
            aria-labelledby="tvbox-downloader-box"
            className="bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800/70 rounded-2xl p-6"
          >
            <div className="flex items-start gap-3">
              <Tv
                className="w-6 h-6 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h2
                  id="tvbox-downloader-box"
                  className="text-lg font-bold text-slate-900 dark:text-white"
                >
                  {t.appDetail.tvBoxTitle}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.appDetail.tvBoxSubtitle}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-slate-800 rounded-xl p-4 sm:p-5">
              <div className="sm:col-span-5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.appDetail.downloaderCodeLabel}
                </div>
                <div className="mt-1 font-mono text-3xl font-extrabold tracking-widest text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {app.downloaderCode}
                </div>
              </div>

              <div className="sm:col-span-4 sm:border-l sm:border-slate-200 sm:dark:border-slate-800 sm:pl-4">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.appDetail.shortUrlLabel}
                </div>
                <div className="mt-1 font-mono text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {app.shortUrl}
                </div>
              </div>

              <div className="sm:col-span-3 flex sm:justify-end">
                <button
                  type="button"
                  onClick={handleCopyDownloader}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    copiedCode
                      ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                      : 'bg-slate-900 hover:bg-emerald-700 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950'
                  }`}
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>{t.appDetail.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{t.appDetail.copyCodeBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* About, Highlights & Changelog */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {t.appDetail.aboutTitle}
              </h2>
              <div className="mt-3 space-y-4">
                {app.description[lang].split('\n\n').map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t.appDetail.highlightsTitle}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {app.highlights[lang].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t.appDetail.changelogTitle}{' '}
                <span className="font-mono text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  v{app.version}
                </span>
              </h3>
              <ul className="mt-3 space-y-2">
                {app.changelog[lang].map((line, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                  >
                    <span className="font-mono text-xs text-slate-400 pt-0.5">0{idx + 1}.</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contextual Internal Cross-Link for SEO Discovery */}
            {primaryCrossLink && (
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {lang === 'es'
                    ? 'Aplicaciones Relacionadas en Español — Explora también:'
                    : lang === 'en'
                    ? 'Looking for a top-rated companion app for Android & TV Box?'
                    : 'Procurando uma alternativa recomendada para Android e TV Box?'}
                </p>
                <Link
                  to={`/app/${primaryCrossLink.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
                >
                  <span>
                    {t.appDetail.h1Prefix} {primaryCrossLink.name} v{primaryCrossLink.version}
                  </span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </section>

          {/* Interactive Multi-Device Installation Tabs */}
          <section
            aria-labelledby="install-guide-heading"
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8"
          >
            <h2
              id="install-guide-heading"
              className="text-xl font-bold text-slate-900 dark:text-white"
            >
              {t.appDetail.installTitle}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {t.appDetail.installSubtitle}
            </p>

            {/* Switchable Device Tabs */}
            <div
              role="tablist"
              aria-label={t.appDetail.installTitle}
              className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
            >
              {[
                { id: 'android' as const, label: t.appDetail.tabAndroid, Icon: Smartphone },
                { id: 'tvbox' as const, label: t.appDetail.tabTvBox, Icon: Tv },
                { id: 'firestick' as const, label: t.appDetail.tabFireStick, Icon: Flame },
              ].map(({ id, label, Icon }) => {
                const active = activeDeviceTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveDeviceTab(id)}
                    className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Tab Panel */}
            <ol role="tabpanel" className="mt-6 space-y-4">
              {installSteps.map((step, index) => (
                <li
                  key={`${activeDeviceTab}-${index}`}
                  className="flex items-start gap-3.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                >
                  <span className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Versões Anteriores (Expandable Accordion) */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setVersionsOpen((prev) => !prev)}
              aria-expanded={versionsOpen}
              className="w-full px-6 sm:px-8 py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <History
                  className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {t.appDetail.prevVersionsTitle}{' '}
                    <span className="text-sm font-normal text-slate-500 dark:text-slate-400 tabular-nums">
                      ({app.previousVersions.length})
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {t.appDetail.prevVersionsSubtitle}
                  </p>
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-150 ${
                  versionsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              className={
                versionsOpen
                  ? 'border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/80'
                  : 'hidden'
              }
            >
              {app.previousVersions.map((ver) => (
                <div
                  key={ver.version}
                  className="px-6 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center flex-wrap gap-2 text-sm">
                      <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                        v{ver.version}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                        ·
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {formatIsoDate(ver.date, lang)}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                        ·
                      </span>
                      <span className="font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                        {ver.size}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                        ·
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {ver.architecture}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {ver.notes[lang]}
                    </p>
                  </div>

                  <Link
                    to={`/download/${app.slug}?v=${encodeURIComponent(ver.version)}`}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-emerald-600 text-slate-800 hover:text-white dark:bg-slate-800 dark:hover:bg-emerald-500 dark:text-slate-200 dark:hover:text-slate-950 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.appDetail.prevVersionDownload}</span>
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* 5-Question SEO FAQ Accordion (All answers kept in DOM for initial HTML indexing) */}
          <section
            aria-labelledby="faq-heading"
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8"
          >
            <h2 id="faq-heading" className="text-xl font-bold text-slate-900 dark:text-white mb-5">
              {t.appDetail.faqTitle}
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {app.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer group"
                    >
                      <span className="font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {faq.question[lang]}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-emerald-600 dark:text-emerald-400' : ''
                        }`}
                      />
                    </button>
                    <p
                      className={
                        isOpen
                          ? 'mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed pr-6'
                          : 'hidden'
                      }
                    >
                      {faq.answer[lang]}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Sidebar: Technical Specifications Table */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {t.appDetail.specsTitle}
              </h2>
            </div>

            <dl className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
              {[
                { label: t.appDetail.specPackage, value: app.packageName, mono: true },
                { label: t.appDetail.specVersion, value: `v${app.version}`, mono: true },
                { label: t.appDetail.specSize, value: app.size, mono: true },
                { label: t.appDetail.specArch, value: app.architecture, mono: true },
                { label: t.appDetail.specMinAndroid, value: app.minAndroid, mono: false },
                {
                  label: t.appDetail.specUpdated,
                  value: formatIsoDate(app.dateModified || app.lastUpdated, lang),
                  mono: true,
                },
                { label: t.appDetail.specLicense, value: app.license[lang], mono: false },
                {
                  label: t.appDetail.specSha256,
                  value: `${app.sha256.slice(0, 16)}…`,
                  mono: true,
                },
              ].map((row) => (
                <div key={row.label} className="px-6 py-3.5 flex flex-col gap-0.5">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">{row.label}</dt>
                  <dd
                    className={`font-semibold text-slate-900 dark:text-slate-100 break-all ${
                      row.mono ? 'font-mono text-xs tabular-nums' : 'text-sm'
                    }`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40">
              <Link
                to={`/download/${app.slug}`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-bold text-sm rounded-xl transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t.appDetail.downloadDirectCta}</span>
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Apps Internal Linking */}
      <section className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800/80">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-5">
          {t.appDetail.relatedTitle}
        </h2>
        <div
          className={
            isSpanishApp
              ? 'grid grid-cols-1 sm:grid-cols-2 gap-4'
              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'
          }
        >
          {relatedApps.map((rel) => (
            <Link
              key={rel.slug}
              to={`/app/${rel.slug}`}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 rounded-xl p-4 sm:p-5 flex items-center gap-4 transition-colors"
            >
              <AppIcon app={rel} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                  {rel.name}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-0.5">
                  v{rel.version} · {rel.size} · Código {rel.downloaderCode}
                </div>
                {isSpanishApp && (
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                    {rel.summary.es}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
