import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from '../components/LocLink.tsx';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Flame,
  HardDrive,
  History,
  MonitorCheck,
  Smartphone,
  Terminal,
  Tv,
  UserCheck,
} from 'lucide-react';
import { getChrome } from '../data/chrome.ts';
import { getVerifiedHash } from '../data/verifiedHashes.ts';
import { APPS, getAppBySlug, getCategoryById } from '../data/apps.ts';
import { getComplementaryCategoryApps, getGuidesForApp } from '../data/guides.ts';
import { useAppContext } from '../context/AppContext.tsx';
import { formatIsoDate, getCurrentMonthYear } from '../data/translations.ts';
import {
  buildBreadcrumbSchema,
  buildFAQSchema,
  buildSoftwareAppSchema,
  SITE_NAME,
  SITE_URL,
  useSEO,
} from '../utils/seo.ts';
import { AppIcon } from '../components/AppIcon.tsx';
import { NotFoundPage } from './NotFoundPage.tsx';
import type { AppEntry, Language } from '../types/app.ts';

type DeviceTab = 'android' | 'tvbox' | 'firestick';

function getInstallSteps(app: AppEntry, device: DeviceTab, lang: Language): string[] {
  const filename = `${app.slug}-v${app.version}.apk`;
  const hasCode = Boolean(app.downloaderCode.trim());
  const officialUrl = `https://${app.shortUrl.replace(/^https?:\/\//i, '')}`;
  const codeNote = app.downloaderCodeNote ? ` (${app.downloaderCodeNote[lang]})` : '';

  if (lang === 'pt-BR') {
    if (device === 'android') {
      return [
        `Toque no botão verde acima para abrir a página de fontes oficiais verificadas de ${app.shortName} (Google Play, F-Droid, GitHub Releases ou site oficial de ${app.developer}).`,
        'Se optar pelo arquivo APK oficial fora da Play Store, confira a arquitetura compatível e valide a assinatura SHA-256 antes de instalar.',
        'No smartphone Android, acesse Configurações > Segurança (ou Privacidade) e ative "Instalar apps desconhecidos" apenas para o navegador ou gerenciador utilizado.',
        `Abra o instalador oficial baixado e confirme em "Instalar" para concluir a configuração do ${app.shortName} v${app.version}.`,
      ];
    }
    if (device === 'tvbox') {
      return [
        hasCode
          ? `Método 1 (Código Downloader): na TV Box ou Android TV, instale o app gratuito "Downloader by AFTVnews", ative "Instalar apps desconhecidos" para ele em Configurações > Segurança e Restrições, digite o código ${app.downloaderCode}${codeNote} no campo URL e pressione "Go".`
          : `Método 1 (Downloader com URL oficial): na TV Box ou Android TV, abra o app gratuito "Downloader by AFTVnews", ative "Instalar apps desconhecidos" para ele nas configurações e digite a URL oficial ${officialUrl} no campo de endereço.`,
        `Método 2 (Pen Drive USB ou Wi-Fi local): baixe o instalador oficial no computador ou celular, copie ${filename} para um pen drive FAT32 (ou envie usando Send Files to TV / LocalSend) e abra pelo gerenciador de arquivos da TV Box.`,
        `Método 3 (ADB via PC): ative a Depuração USB/Rede nas Opções do Desenvolvedor da TV Box, conecte via terminal com \`adb connect IP_DA_TV:5555\` e execute \`adb install ${filename}\`.`,
        `Conclua a instalação e abra o ${app.shortName} v${app.version} diretamente na tela inicial da sua TV Box com suporte ao controle remoto.`,
      ];
    }
    return [
      'No Amazon Fire TV Stick, vá em Configurações > Meu Fire TV > Opções para desenvolvedores (se não aparecer, abra "Informações" e clique 7 vezes no nome do Fire TV Stick) e ative "Instalar aplicativos desconhecidos".',
      hasCode
        ? `Método 1 (Código Downloader): instale o app gratuito "Downloader" na Amazon Appstore, ative a permissão de apps desconhecidos para ele, digite o código ${app.downloaderCode} (${app.shortUrl}${codeNote}) e clique em "Go".`
        : `Método 1 (Loja Oficial ou Downloader): verifique se o aplicativo está disponível na Amazon Appstore ou abra o app "Downloader" e acesse diretamente a fonte oficial ${officialUrl}.`,
      `Método 2 (ADB pelo computador): descubra o endereço IP em Configurações > Meu Fire TV > Informações > Rede, conecte-se com \`adb connect IP_DO_FIRESTICK:5555\` e envie o pacote oficial com \`adb install ${filename}\`.`,
      `Método 3 (Cabo USB OTG): com um adaptador OTG e pen drive FAT32, transfira o instalador oficial para o armazenamento interno e instale pelo gerenciador de arquivos.`,
    ];
  }

  if (lang === 'es') {
    if (device === 'android') {
      return [
        `Pulsa el botón verde arriba para abrir las fuentes oficiales verificadas de ${app.shortName} (Google Play, F-Droid, GitHub Releases o sitio oficial de ${app.developer}).`,
        'Si descargas el APK oficial fuera de Play Store, comprueba la arquitectura y valida el hash SHA-256.',
        'En tu celular Android, entra a Ajustes > Seguridad y activa "Instalar apps desconocidas" para tu navegador.',
        `Abre el instalador oficial descargado y pulsa "Instalar" para abrir ${app.shortName} v${app.version}.`,
      ];
    }
    if (device === 'tvbox') {
      return [
        hasCode
          ? `Método 1 (Código Downloader): instala "Downloader by AFTVnews", habilita fuentes desconocidas en Ajustes, escribe el código ${app.downloaderCode}${codeNote} y selecciona "Go".`
          : `Método 1 (Downloader con URL oficial): abre "Downloader by AFTVnews", habilita fuentes desconocidas e ingresa la URL oficial ${officialUrl}.`,
        `Método 2 (USB / Wi-Fi local): descarga el APK oficial, cópialo en una memoria USB FAT32 o envíalo con Send Files to TV e instálalo desde el gestor de archivos.`,
        `Método 3 (ADB): activa la depuración ADB en tu TV Box y ejecuta \`adb connect IP:5555\` seguido de \`adb install ${filename}\`.`,
      ];
    }
    return [
      'En Fire TV Stick entra en Configuración > Mi Fire TV > Opciones para desarrolladores y activa "Instalar apps desconocidas".',
      hasCode
        ? `Método 1 (Downloader): ingresa el código ${app.downloaderCode}${codeNote} en la app Downloader y confirma la instalación de ${app.shortName}.`
        : `Método 1 (Tienda oficial o Downloader): instálalo desde Amazon Appstore o ingresa la URL oficial ${officialUrl} en la app Downloader.`,
      `Método 2 (ADB / USB OTG): conecta desde tu PC con \`adb connect IP:5555\` y ejecuta \`adb install ${filename}\`, o usa un adaptador USB OTG.`,
    ];
  }

  // English
  if (device === 'android') {
    return [
      `Tap the green button above to open verified official download sources for ${app.shortName} (Google Play, F-Droid, GitHub Releases, or ${app.developer}'s official website).`,
      'When sideloading an official APK release, verify the matching CPU architecture and SHA-256 checksum.',
      'On your Android phone, open Settings > Security & Privacy and enable "Install unknown apps" for your browser.',
      `Open the official downloaded installer and tap "Install" to launch ${app.shortName} v${app.version}.`,
    ];
  }
  if (device === 'tvbox') {
    return [
      hasCode
        ? `Method 1 (Downloader Code): install "Downloader by AFTVnews", grant Install Unknown Apps in Settings, type code ${app.downloaderCode}${codeNote}, and select "Go".`
        : `Method 1 (Downloader with Official URL): open "Downloader by AFTVnews", grant Install Unknown Apps in Settings, and enter the official URL ${officialUrl}.`,
      `Method 2 (USB Drive / Local Wi-Fi): download the official APK on a PC or phone, copy it onto a FAT32 USB drive (or send via Send Files to TV / LocalSend), and open it with your TV Box file manager.`,
      `Method 3 (ADB): enable ADB Debugging in Developer Options, connect with \`adb connect TV_IP:5555\`, and run \`adb install ${filename}\`.`,
    ];
  }
  return [
    'On Amazon Fire TV Stick, open Settings > My Fire TV > Developer Options (click your device name 7 times under About if hidden) and enable Install Unknown Apps.',
    hasCode
      ? `Method 1 (Downloader Code): open the free Downloader app, enter ${app.downloaderCode} (${app.shortUrl}${codeNote}), press "Go", and confirm installation.`
      : `Method 1 (Official Store or Downloader): install from the Amazon Appstore when available, or enter the official source URL ${officialUrl} inside Downloader.`,
    `Method 2 (ADB / USB OTG): run \`adb connect FIRESTICK_IP:5555\` then \`adb install ${filename}\` from your PC, or sideload the official APK from a FAT32 drive using a USB OTG cable.`,
  ];
}

export function AppDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang: globalLang, getTranslationsFor } = useAppContext();
  const app = slug ? getAppBySlug(slug) : undefined;

  // Apps marked with language === 'es' render all labels and UI controls in Spanish
  const lang: Language =
    (app?.language || app?.primaryLanguage) === 'es' ? 'es' : globalLang;
  const t = getTranslationsFor(lang);

  const [activeDeviceTab, setActiveDeviceTab] = useState<DeviceTab>('android');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedSha256, setCopiedSha256] = useState(false);
  const [versionsOpen, setVersionsOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setCopiedCode(false);
    setCopiedSha256(false);
    setVersionsOpen(false);
    setOpenFaqIdx(0);
  }, [slug]);

  const { month, year } = getCurrentMonthYear(lang);
  const category = app ? getCategoryById(app.category) : undefined;
  const verifiedHash = app ? getVerifiedHash(app) : undefined;
  const chrome = getChrome(lang);
  const origin = SITE_URL;

  const titleBase = app
    ? `${t.appDetail.h1Prefix} ${app.name} v${app.version} ${t.appDetail.h1Updated} ${month} ${year}`
    : t.appDetail.notFoundTitle;

  // H1 is intentionally different from the <title>: app name + what the page offers.
  const n = app?.name ?? '';
  const sectionHeadings = {
    'pt-BR': {
      about: `Sobre o ${n}`,
      install: `Como instalar o ${n} passo a passo`,
      faq: `Perguntas frequentes sobre o ${n}`,
      specs: `Especificações técnicas do ${n}`,
      sources: `Fontes oficiais do ${n}`,
    },
    es: {
      about: `Sobre ${n}`,
      install: `Cómo instalar ${n} paso a paso`,
      faq: `Preguntas frecuentes sobre ${n}`,
      specs: `Especificaciones técnicas de ${n}`,
      sources: `Fuentes oficiales de ${n}`,
    },
    en: {
      about: `About ${n}`,
      install: `How to install ${n} step by step`,
      faq: `${n} FAQ`,
      specs: `${n} technical specifications`,
      sources: `Official sources for ${n}`,
    },
  }[lang];
  const dynamicH1 = app ? `${app.name}: ${t.appDetail.h1Tagline}` : t.appDetail.notFoundTitle;

  const seoTitle = app
    ? app.seoTitle?.[lang] || `${titleBase} | ${SITE_NAME}`
    : `${t.appDetail.notFoundTitle} | ${SITE_NAME}`;

  const seoDescription = app
    ? app.metaDescription?.[lang] || app.summary[lang]
    : t.appDetail.notFoundDesc;

  const seoJsonLd = useMemo(() => {
    if (!app) return [];
    const breadcrumbs = [
      { name: t.appDetail.breadcrumbHome, url: `${origin}/` },
      ...(category
        ? [{ name: category.label[lang], url: `${origin}/categoria/${category.slug}/` }]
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
    return <NotFoundPage />;
  }

  const hasVerifiedDownloaderCode = Boolean(app.downloaderCode.trim());
  const downloaderCopyTarget = hasVerifiedDownloaderCode
    ? app.downloaderCode
    : `https://${app.shortUrl.replace(/^https?:\/\//i, '')}`;

  const handleCopyDownloader = async () => {
    try {
      await navigator.clipboard.writeText(downloaderCopyTarget);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = downloaderCopyTarget;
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

  const handleCopySha256 = async () => {
    try {
      await navigator.clipboard.writeText(verifiedHash?.sha256 ?? '');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = verifiedHash?.sha256 ?? '';
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedSha256(true);
    window.setTimeout(() => setCopiedSha256(false), 2400);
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
                  to={`/categoria/${category.slug}/`}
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

              {/* Factual Developer & Distribution Metadata Row */}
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
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {app.license[lang]}
                </span>
              </div>

              {/* Technical Key Stats Strip */}
              <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 tabular-nums">
                <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                  v{app.version}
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
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
                <span className="font-medium text-emerald-700 dark:text-emerald-400">
                  {app.lastUpdatedLabel ||
                    `${t.catalog.updatedLabel}: ${formatIsoDate(app.dateModified || app.lastUpdated, lang)}`}
                </span>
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
                  {hasVerifiedDownloaderCode
                    ? t.appDetail.downloaderCodeLabel
                    : 'Método oficial no Downloader'}
                </div>
                {hasVerifiedDownloaderCode ? (
                  <>
                    <div className="mt-1 font-mono text-3xl font-extrabold tracking-widest text-emerald-700 dark:text-emerald-400 tabular-nums">
                      {app.downloaderCode}
                    </div>
                    {app.downloaderCodeNote && (
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-snug">
                        {app.downloaderCodeNote[lang]}
                      </p>
                    )}
                  </>
                ) : (
                  <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    Sem código curto numérico — use a URL oficial ao lado
                  </div>
                )}
              </div>

              <div className="sm:col-span-4 sm:border-l sm:border-slate-200 sm:dark:border-slate-800 sm:pl-4">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {hasVerifiedDownloaderCode ? t.appDetail.shortUrlLabel : 'URL Oficial Verificada'}
                </div>
                <div className="mt-1 font-mono text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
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
                      <span>{hasVerifiedDownloaderCode ? t.appDetail.copyCodeBtn : 'Copiar URL'}</span>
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
                {sectionHeadings.about}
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
              {sectionHeadings.install}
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

            {/* Quick ADB Command Reference for TV Box / Fire Stick */}
            {(activeDeviceTab === 'tvbox' || activeDeviceTab === 'firestick') && (
              <div className="mt-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                  <Terminal className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>Referência Rápida via ADB (Windows, macOS ou Linux)</span>
                </div>
                <pre className="mt-2 font-mono text-xs text-slate-700 dark:text-slate-300 overflow-x-auto leading-relaxed">
{`adb connect 192.168.1.XX:5555
adb install -r ${app.slug}-v${app.version}.apk`}
                </pre>
              </div>
            )}
          </section>

          {/* Tested Devices & SHA-256 Integrity Verification Section */}
          <section
            aria-labelledby="tested-devices-heading"
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6"
          >
            {app.testedDevices.length > 0 && (
            <div>
              <div className="flex items-center gap-2.5">
                <MonitorCheck
                  className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0"
                  aria-hidden="true"
                />
                <h2
                  id="tested-devices-heading"
                  className="text-xl font-bold text-slate-900 dark:text-white"
                >
                  Dispositivos Testados pela Equipe
                </h2>
              </div>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Verificamos a instalação, permissões e navegação do {app.name} v{app.version} nos
                seguintes modelos físicos de smartphones Android, TV Box e Fire TV Stick:
              </p>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {app.testedDevices.map((deviceName) => (
                  <li
                    key={deviceName}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    <Check
                      className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{deviceName}</span>
                  </li>
                ))}
              </ul>
            </div>

            )}

            {/* Dedicated SHA-256 Checksum Section */}
            {verifiedHash ? (
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <HardDrive
                    className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Assinatura e Checksum SHA-256 ({app.packageName})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCopySha256}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedSha256 ? (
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
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Compare o hash criptográfico abaixo com o arquivo baixado ({app.slug}-v{app.version}.apk)
                para confirmar que o pacote corresponde integralmente à compilação original do desenvolvedor.
              </p>
              <div className="mt-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-800 dark:text-slate-200 break-all select-all">
                {verifiedHash.sha256}
              </div>
              <div className="mt-3 p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-400 space-y-1.5">
                <div className="font-semibold text-slate-800 dark:text-slate-200">
                  Como conferir o hash SHA-256 no computador antes de instalar:
                </div>
                <div className="font-mono text-[11px] text-slate-700 dark:text-slate-300 break-all">
                  Linux / macOS: <span className="text-emerald-700 dark:text-emerald-400">sha256sum {app.slug}-v{app.version}.apk</span>
                </div>
                <div className="font-mono text-[11px] text-slate-700 dark:text-slate-300 break-all">
                  Windows (CMD/PowerShell): <span className="text-emerald-700 dark:text-emerald-400">certutil -hashfile {app.slug}-v{app.version}.apk SHA256</span>
                </div>
              </div>
            </div>
            ) : (
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {chrome.hashFallback}
              </div>
            )}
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
              {sectionHeadings.faq}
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

          {/* Editorial Author Byline Block */}
          <section
            aria-label="Revisão Editorial"
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {chrome.editorTitle}
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {chrome.reviewedOn}{' '}
                  <time dateTime={app.dateModified || app.lastUpdated}>
                    {formatIsoDate(app.dateModified || app.lastUpdated, 'pt-BR')}
                  </time>
                  .
                </p>
              </div>
            </div>
            <Link
              to="/sobre"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
            >
              <span>{chrome.methodology}</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        </div>

        {/* Right Sidebar: Technical Specifications Table */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {sectionHeadings.specs}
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
                ...(verifiedHash
                  ? [{ label: t.appDetail.specSha256, value: `${verifiedHash.sha256.slice(0, 16)}…`, mono: true }]
                  : []),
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

          {app.officialLinks && app.officialLinks.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {sectionHeadings.sources}
                </h2>
              </div>
              <div className="p-5 space-y-2.5">
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {chrome.sourcesText(app.name, app.developer)}
                </p>
                <ul className="space-y-2 pt-1">
                  {app.officialLinks.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50/70 dark:bg-slate-950 dark:hover:bg-emerald-950/40 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                      >
                        <span className="truncate">{source.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Guias Relacionados & Alternativas (Contextual Internal Linking) */}
      <section
        aria-labelledby="related-guides-alternatives-heading"
        className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800/80 space-y-8"
      >
        {lang === 'pt-BR' && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2
              id="related-guides-alternatives-heading"
              className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
            >
              Guias Relacionados &amp; Alternativas
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Tutoriais recomendados para instalar ou otimizar o {app.name} e aplicativos
              complementares da mesma categoria.
            </p>
          </div>
          <Link
            to="/guias/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Todos os guias técnicos</span>
          </Link>
        </div>
        )}

        {lang === 'pt-BR' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {getGuidesForApp(app, 2).map((relGuide) => (
            <Link
              key={relGuide.slug}
              to={`/guias/${relGuide.slug}`}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 rounded-xl p-5 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    Guia · {relGuide.categoryLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{relGuide.readingTimeMinutes} min</span>
                  </span>
                </div>
                <h3 className="mt-2 font-bold text-base text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 leading-snug transition-colors">
                  {relGuide.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {relGuide.summary}
                </p>
              </div>
              <div className="mt-3.5 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                <span>Ler tutorial passo a passo</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
        )}

        {/* 3 Complementary Apps in the Same Category */}
        <div>
          <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3.5">
            {chrome.relatedApps} {category?.label[lang] || 'MyAPK4U'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {getComplementaryCategoryApps(app, 3).map((rel) => (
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
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                    {rel.summary[lang]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
