import type { Language } from '../types/app.ts';

export const MONTH_NAMES: Record<Language, string[]> = {
  'pt-BR': [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
  ],
  es: [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
  ],
  en: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ],
};

export function getCurrentMonthYear(lang: Language): { month: string; year: number; formatted: string } {
  const now = new Date();
  const month = MONTH_NAMES[lang][now.getMonth()];
  const year = now.getFullYear();
  if (lang === 'pt-BR' || lang === 'es') {
    return { month, year, formatted: `${month} de ${year}` };
  }
  return { month, year, formatted: `${month} ${year}` };
}

export function formatIsoDate(isoDate: string, lang: Language): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  if (lang === 'en') {
    return `${MONTH_NAMES.en[m - 1].slice(0, 3)} ${d}, ${y}`;
  }
  return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
}

/**
 * Common UI strings shared across the portal in Portuguese ('pt-BR'),
 * Spanish ('es'), and English ('en').
 */
export interface CommonTranslations {
  download: string;
  downloadApk: string;
  features: string;
  keyFeatures: string;
  faq: string;
  relatedApps: string;
  relatedAppsInLang: string;
  description: string;
  downloaderCode: string;
  copyCode: string;
  copied: string;
  specs: string;
  installGuide: string;
  previousVersions: string;
  verifiedSafe: string;
  home: string;
  categories: string;
  search: string;
  viewDetails: string;
  backHome: string;
}

export const COMMON_TRANSLATIONS: Record<Language, CommonTranslations> = {
  'pt-BR': {
    download: 'Baixar',
    downloadApk: 'Baixar APK',
    features: 'Características',
    keyFeatures: 'Principais Recursos',
    faq: 'Perguntas Frequentes',
    relatedApps: 'Aplicativos Relacionados',
    relatedAppsInLang: 'Outros APKs Populares no Brasil',
    description: 'Sobre o Aplicativo',
    downloaderCode: 'Código Downloader',
    copyCode: 'Copiar Código',
    copied: 'Código Copiado',
    specs: 'Especificações Técnicas',
    installGuide: 'Como Instalar Passo a Passo',
    previousVersions: 'Versões Anteriores',
    verifiedSafe: 'Pacote com Hash SHA-256',
    home: 'Início',
    categories: 'Categorias',
    search: 'Buscar',
    viewDetails: 'Ver detalhes',
    backHome: 'Voltar para o início',
  },
  es: {
    download: 'Descargar',
    downloadApk: 'Descargar APK',
    features: 'Características',
    keyFeatures: 'Características Principales',
    faq: 'Preguntas Frecuentes',
    relatedApps: 'Aplicaciones Relacionadas',
    relatedAppsInLang: 'Aplicaciones Relacionadas en Español',
    description: 'Descripción Completa',
    downloaderCode: 'Código Downloader',
    copyCode: 'Copiar Código',
    copied: 'Código Copiado',
    specs: 'Especificaciones Técnicas',
    installGuide: 'Guía de Instalación Paso a Paso',
    previousVersions: 'Versiones Anteriores',
    verifiedSafe: 'Paquete con Hash SHA-256',
    home: 'Inicio',
    categories: 'Categorías',
    search: 'Buscar',
    viewDetails: 'Ver detalles',
    backHome: 'Volver al inicio',
  },
  en: {
    download: 'Download',
    downloadApk: 'Download APK',
    features: 'Features',
    keyFeatures: 'Key Highlights',
    faq: 'Frequently Asked Questions',
    relatedApps: 'Related Applications',
    relatedAppsInLang: 'More Popular APKs',
    description: 'About This App',
    downloaderCode: 'Downloader Code',
    copyCode: 'Copy Code',
    copied: 'Code Copied',
    specs: 'Technical Specifications',
    installGuide: 'Step-by-Step Installation Guide',
    previousVersions: 'Previous Versions',
    verifiedSafe: 'SHA-256 Checksum Listed',
    home: 'Home',
    categories: 'Categories',
    search: 'Search',
    viewDetails: 'View details',
    backHome: 'Back to homepage',
  },
};

export interface UIStrings {
  common: CommonTranslations;
  siteTagline: string;
  nav: {
    home: string;
    categories: string;
    downloaderCodes: string;
    allApps: string;
    searchPlaceholder: string;
    searchShortPlaceholder: string;
    noResults: string;
    searchHint: string;
    toggleTheme: string;
    menu: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchButton: string;
    trendingLabel: string;
  };
  catalog: {
    sectionTitle: string;
    sectionSubtitle: string;
    allCategories: string;
    allDevices: string;
    allLanguages: string;
    langPortuguese: string;
    langSpanish: string;
    downloadBtn: string;
    detailsBtn: string;
    downloaderLabel: string;
    updatedLabel: string;
    verifiedLabel: string;
    emptyFilter: string;
    clearFilters: string;
    appsCount: string;
  };
  downloaderSection: {
    title: string;
    subtitle: string;
    filterPlaceholder: string;
    colApp: string;
    colVersion: string;
    colCode: string;
    colShortUrl: string;
    colDevices: string;
    colAction: string;
    copyCode: string;
    copied: string;
    guideTitle: string;
    guideSteps: string[];
  };
  appDetail: {
    breadcrumbHome: string;
    h1Prefix: string;
    h1Updated: string;
    h1Tagline: string;
    developerBy: string;
    verifiedSafe: string;
    downloadDirectCta: string;
    freeDownloadNote: string;
    tvBoxTitle: string;
    tvBoxSubtitle: string;
    downloaderCodeLabel: string;
    shortUrlLabel: string;
    copyCodeBtn: string;
    copiedBtn: string;
    specsTitle: string;
    specPackage: string;
    specVersion: string;
    specSize: string;
    specArch: string;
    specUpdated: string;
    specLicense: string;
    specMinAndroid: string;
    specSha256: string;
    aboutTitle: string;
    highlightsTitle: string;
    changelogTitle: string;
    installTitle: string;
    installSubtitle: string;
    tabAndroid: string;
    tabTvBox: string;
    tabFireStick: string;
    prevVersionsTitle: string;
    prevVersionsSubtitle: string;
    prevVersionDownload: string;
    faqTitle: string;
    relatedTitle: string;
    notFoundTitle: string;
    notFoundDesc: string;
    backHome: string;
  };
  downloadPage: {
    breadcrumbDownload: string;
    preparingTitle: string;
    readyTitle: string;
    countdownPrefix: string;
    countdownSuffix: string;
    downloadNowBtn: string;
    downloadStartedMsg: string;
    downloadAgainBtn: string;
    mirrorTitle: string;
    mirrorSubtitle: string;
    checksumTitle: string;
    checksumDesc: string;
    copyChecksum: string;
    copiedChecksum: string;
    adLeaderboardLabel: string;
    adRectangleLabel: string;
    securityNote: string;
    backToApp: string;
    versionSelected: string;
  };
  footer: {
    about: string;
    categoriesTitle: string;
    popularTitle: string;
    resourcesTitle: string;
    legalTitle: string;
    sitemapLink: string;
    robotsLink: string;
    downloaderGuideLink: string;
    disclaimer: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Language, UIStrings> = {
  'pt-BR': {
    common: COMMON_TRANSLATIONS['pt-BR'],
    siteTagline: 'Diretório de Apps Android, TV Box e Guias de Instalação',
    nav: {
      home: COMMON_TRANSLATIONS['pt-BR'].home,
      categories: COMMON_TRANSLATIONS['pt-BR'].categories,
      downloaderCodes: 'Códigos Downloader',
      allApps: 'Todos os APKs',
      searchPlaceholder: 'Buscar por app, versão ou código Downloader (ex: 2100, 28544)...',
      searchShortPlaceholder: 'Buscar APK ou código...',
      noResults: 'Nenhum APK encontrado para esta busca.',
      searchHint: 'Dica: pesquise por nome (VLC, Kodi), versão (3.5.7) ou código conferido (2100, 28544)',
      toggleTheme: 'Alternar tema claro/escuro',
      menu: 'Menu',
    },
    hero: {
      kicker: 'Catálogo open-source e freeware oficial para Android, TV Box e Fire Stick',
      title: 'Baixar APK grátis para Android, TV Box e Fire TV Stick',
      subtitle: 'Encontre aplicativos Android gratuitos para TV Box e Fire TV Stick, consulte fontes oficiais de download e siga nossos guias de instalação em português.',
      searchPlaceholder: 'Buscar por nome, recurso (ex: GPL, 4K, Wi-Fi, USB) ou código conferido...',
      searchButton: COMMON_TRANSLATIONS['pt-BR'].search,
      trendingLabel: 'Em alta:',
    },
    catalog: {
      sectionTitle: 'Apps em Destaque no Brasil (Atualizado 2026)',
      sectionSubtitle: 'Consulte requisitos de Android, arquitetura, hash SHA-256 e guias de instalação antes de baixar.',
      allCategories: 'Todos',
      allDevices: 'Todos os dispositivos',
      allLanguages: 'Todos os idiomas',
      langPortuguese: 'Português (BR)',
      langSpanish: 'Español (ES)',
      downloadBtn: COMMON_TRANSLATIONS['pt-BR'].downloadApk,
      detailsBtn: COMMON_TRANSLATIONS['pt-BR'].viewDetails,
      downloaderLabel: 'Downloader',
      updatedLabel: 'Atualizado',
      verifiedLabel: 'SHA-256',
      emptyFilter: 'Nenhum aplicativo corresponde aos filtros selecionados.',
      clearFilters: 'Limpar filtros',
      appsCount: 'aplicativos',
    },
    downloaderSection: {
      title: 'Códigos Downloader e URLs Oficiais para TV Box & Fire Stick',
      subtitle: 'Use códigos numéricos oficiais conferidos (como Kodi 21.3 32-bit ARM e SmartTube) ou copie a URL oficial do desenvolvedor para abrir direto no app Downloader by AFTVnews.',
      filterPlaceholder: 'Filtrar por app, código ou URL...',
      colApp: 'Aplicativo',
      colVersion: 'Versão',
      colCode: COMMON_TRANSLATIONS['pt-BR'].downloaderCode,
      colShortUrl: 'URL Curta',
      colDevices: 'Compatibilidade',
      colAction: 'Ação',
      copyCode: COMMON_TRANSLATIONS['pt-BR'].copyCode,
      copied: 'Copiado',
      guideTitle: 'Como usar códigos no Downloader em 3 passos',
      guideSteps: [
        'Instale o aplicativo gratuito "Downloader by AFTVnews" na Play Store da TV Box ou Amazon Appstore do Fire Stick.',
        'Ative a permissão "Instalar aplicativos desconhecidos" para o Downloader nas configurações do aparelho.',
        'Abra o Downloader, digite o código numérico da tabela acima no campo URL e pressione "Go" no controle remoto.',
      ],
    },
    appDetail: {
      breadcrumbHome: COMMON_TRANSLATIONS['pt-BR'].home,
      h1Prefix: COMMON_TRANSLATIONS['pt-BR'].download,
      h1Updated: 'Atualizado',
      h1Tagline: 'ficha técnica, fonte oficial e guia de instalação',
      developerBy: 'Desenvolvedor:',
      verifiedSafe: COMMON_TRANSLATIONS['pt-BR'].verifiedSafe,
      downloadDirectCta: 'Baixar APK Direto',
      freeDownloadNote: 'Download gratuito · Confira o hash SHA-256 antes de instalar',
      tvBoxTitle: 'Instalação rápida em TV Box, Android TV e Fire TV Stick',
      tvBoxSubtitle: 'Use o código numérico abaixo no aplicativo Downloader by AFTVnews para baixar diretamente na sua televisão.',
      downloaderCodeLabel: 'Código App Downloader',
      shortUrlLabel: 'URL Curta Direta',
      copyCodeBtn: COMMON_TRANSLATIONS['pt-BR'].copyCode,
      copiedBtn: COMMON_TRANSLATIONS['pt-BR'].copied,
      specsTitle: COMMON_TRANSLATIONS['pt-BR'].specs,
      specPackage: 'Nome do Pacote',
      specVersion: 'Versão Atual',
      specSize: 'Tamanho do Arquivo',
      specArch: 'Arquitetura',
      specUpdated: 'Última Atualização',
      specLicense: 'Distribuição',
      specMinAndroid: 'Requisito Android',
      specSha256: 'Assinatura SHA-256',
      aboutTitle: COMMON_TRANSLATIONS['pt-BR'].description,
      highlightsTitle: COMMON_TRANSLATIONS['pt-BR'].keyFeatures,
      changelogTitle: 'Novidades desta Versão',
      installTitle: COMMON_TRANSLATIONS['pt-BR'].installGuide,
      installSubtitle: 'Selecione o seu dispositivo para ver as instruções exatas de instalação.',
      tabAndroid: 'Celular Android',
      tabTvBox: 'TV Box / Android TV',
      tabFireStick: 'Amazon Fire TV Stick',
      prevVersionsTitle: COMMON_TRANSLATIONS['pt-BR'].previousVersions,
      prevVersionsSubtitle: 'Precisa de compatibilidade com um aparelho mais antigo? Expanda para consultar compilações anteriores.',
      prevVersionDownload: COMMON_TRANSLATIONS['pt-BR'].download,
      faqTitle: 'Perguntas Frequentes (FAQ)',
      relatedTitle: COMMON_TRANSLATIONS['pt-BR'].relatedAppsInLang,
      notFoundTitle: 'Aplicativo não encontrado',
      notFoundDesc: 'O APK solicitado não foi localizado em nosso catálogo atualizado.',
      backHome: COMMON_TRANSLATIONS['pt-BR'].backHome,
    },
    downloadPage: {
      breadcrumbDownload: 'Download',
      preparingTitle: 'Preparando seu link de download...',
      readyTitle: 'Seu arquivo APK está pronto para baixar',
      countdownPrefix: 'Liberando download em',
      countdownSuffix: 'segundos',
      downloadNowBtn: 'Iniciar Download Agora',
      downloadStartedMsg: 'Download iniciado! Verifique a pasta Downloads do seu dispositivo.',
      downloadAgainBtn: 'Baixar novamente',
      mirrorTitle: 'Escolha o Servidor de Download',
      mirrorSubtitle: 'Alterne para o servidor alternativo caso sua operadora limite a velocidade.',
      checksumTitle: 'Conferência de Integridade (SHA-256)',
      checksumDesc: 'Compare o hash abaixo após o download para confirmar a integridade do pacote APK.',
      copyChecksum: 'Copiar SHA-256',
      copiedChecksum: 'Hash Copiado',
      adLeaderboardLabel: 'Espaço Publicitário · Leaderboard 728×90',
      adRectangleLabel: 'Espaço Publicitário · Retângulo 300×250',
      securityNote: 'Pacote instalador Android (.apk) · Valide o hash SHA-256 e as permissões no seu aparelho',
      backToApp: 'Voltar para os detalhes do app',
      versionSelected: 'Versão selecionada',
    },
    footer: {
      about: 'O MyAPK4U (myapk4u.com) é um portal editorial independente com fichas técnicas, códigos Downloader e guias de instalação para Android, TV Box e Fire TV Stick.',
      categoriesTitle: COMMON_TRANSLATIONS['pt-BR'].categories,
      popularTitle: 'APKs em Alta',
      resourcesTitle: 'Recursos e Guias',
      legalTitle: 'Institucional & Legal',
      sitemapLink: 'Sitemap XML',
      robotsLink: 'Robots.txt',
      downloaderGuideLink: 'Códigos Downloader 2026',
      disclaimer: 'Todas as marcas registradas e logotipos pertencem aos seus respectivos proprietários. O MyAPK4U é um portal informativo independente sem vínculo oficial com os desenvolvedores.',
      rights: 'Todos os direitos reservados.',
    },
  },
  es: {
    common: COMMON_TRANSLATIONS.es,
    siteTagline: 'Directorio de Apps Android, TV Box y Guías de Instalación',
    nav: {
      home: COMMON_TRANSLATIONS.es.home,
      categories: COMMON_TRANSLATIONS.es.categories,
      downloaderCodes: 'Códigos Downloader',
      allApps: 'Todos los APKs',
      searchPlaceholder: 'Buscar app, versión o código Downloader (ej: 2100, 28544)...',
      searchShortPlaceholder: 'Buscar APK o código...',
      noResults: 'No se encontraron APKs para esta búsqueda.',
      searchHint: 'Consejo: busca por nombre (VLC, Kodi), versión (3.5.7) o código verificado (2100, 28544)',
      toggleTheme: 'Cambiar tema claro/oscuro',
      menu: 'Menú',
    },
    hero: {
      kicker: 'Catálogo técnico para Android, TV Box y Fire Stick',
      title: 'Apps Android, TV Box y guías de instalación actualizadas',
      subtitle: 'Especificaciones técnicas detalladas, checksum SHA-256 para comprobación, códigos Downloader para control remoto y guías paso a paso para móvil, TV Box y Amazon Fire TV Stick.',
      searchPlaceholder: 'Buscar por nombre, descripción, característica (ej: EPG, anime, PIN) o código...',
      searchButton: COMMON_TRANSLATIONS.es.search,
      trendingLabel: 'Tendencias:',
    },
    catalog: {
      sectionTitle: 'Apps Destacadas en Brasil y Latam (Actualizado 2026)',
      sectionSubtitle: 'Consulta requisitos de Android, arquitectura, hash SHA-256 y guías de instalación antes de descargar.',
      allCategories: 'Todos',
      allDevices: 'Todos los dispositivos',
      allLanguages: 'Todos los idiomas',
      langPortuguese: 'Portugués (BR)',
      langSpanish: 'Español (ES)',
      downloadBtn: COMMON_TRANSLATIONS.es.downloadApk,
      detailsBtn: COMMON_TRANSLATIONS.es.viewDetails,
      downloaderLabel: 'Downloader',
      updatedLabel: 'Actualizado',
      verifiedLabel: 'SHA-256',
      emptyFilter: 'Ninguna aplicación coincide con los filtros seleccionados.',
      clearFilters: 'Limpiar filtros',
      appsCount: 'aplicaciones',
    },
    downloaderSection: {
      title: 'Códigos Downloader para TV Box y Fire Stick',
      subtitle: 'Copia el código numérico actualizado e ingrésalo directamente en Downloader by AFTVnews para instalar sin escribir enlaces largos.',
      filterPlaceholder: 'Filtrar por app o código...',
      colApp: 'Aplicación',
      colVersion: 'Versión',
      colCode: COMMON_TRANSLATIONS.es.downloaderCode,
      colShortUrl: 'URL Corta',
      colDevices: 'Compatibilidad',
      colAction: 'Acción',
      copyCode: COMMON_TRANSLATIONS.es.copyCode,
      copied: 'Copiado',
      guideTitle: 'Cómo usar códigos en Downloader en 3 pasos',
      guideSteps: [
        'Instala la app gratuita "Downloader by AFTVnews" desde Play Store en tu TV Box o Amazon Appstore en Fire Stick.',
        'Habilita el permiso "Instalar apps desconocidas" para Downloader en los ajustes del dispositivo.',
        'Abre Downloader, escribe el código numérico de la tabla en el campo URL y pulsa "Go".',
      ],
    },
    appDetail: {
      breadcrumbHome: COMMON_TRANSLATIONS.es.home,
      h1Prefix: COMMON_TRANSLATIONS.es.download,
      h1Updated: 'Actualizado',
      h1Tagline: 'ficha técnica, fuente oficial y guía de instalación',
      developerBy: 'Desarrollador:',
      verifiedSafe: COMMON_TRANSLATIONS.es.verifiedSafe,
      downloadDirectCta: COMMON_TRANSLATIONS.es.downloadApk,
      freeDownloadNote: 'Descarga gratuita · Comprueba el hash SHA-256 antes de instalar',
      tvBoxTitle: 'Código Downloader para TV Box y Fire Stick',
      tvBoxSubtitle: 'Usa el siguiente código numérico en Downloader by AFTVnews para descargar directo en tu televisor.',
      downloaderCodeLabel: 'Código App Downloader',
      shortUrlLabel: 'URL Corta Directa',
      copyCodeBtn: COMMON_TRANSLATIONS.es.copyCode,
      copiedBtn: COMMON_TRANSLATIONS.es.copied,
      specsTitle: COMMON_TRANSLATIONS.es.specs,
      specPackage: 'Nombre del Paquete',
      specVersion: 'Versión Actual',
      specSize: 'Tamaño del Archivo',
      specArch: 'Arquitectura',
      specUpdated: 'Última Actualización',
      specLicense: 'Licencia',
      specMinAndroid: 'Android Requerido',
      specSha256: 'Firma SHA-256',
      aboutTitle: COMMON_TRANSLATIONS.es.description,
      highlightsTitle: COMMON_TRANSLATIONS.es.keyFeatures,
      changelogTitle: 'Novedades de esta Versión',
      installTitle: COMMON_TRANSLATIONS.es.installGuide,
      installSubtitle: 'Elige tu dispositivo para ver las instrucciones exactas.',
      tabAndroid: 'Celular Android',
      tabTvBox: 'TV Box / Android TV',
      tabFireStick: 'Amazon Fire TV Stick',
      prevVersionsTitle: COMMON_TRANSLATIONS.es.previousVersions,
      prevVersionsSubtitle: '¿Necesitas compatibilidad con un equipo más antiguo? Despliega para descargar versiones previas.',
      prevVersionDownload: COMMON_TRANSLATIONS.es.download,
      faqTitle: COMMON_TRANSLATIONS.es.faq,
      relatedTitle: COMMON_TRANSLATIONS.es.relatedAppsInLang,
      notFoundTitle: 'Aplicación no encontrada',
      notFoundDesc: 'El APK solicitado no figura en nuestro catálogo actualizado.',
      backHome: COMMON_TRANSLATIONS.es.backHome,
    },
    downloadPage: {
      breadcrumbDownload: 'Descarga',
      preparingTitle: 'Preparando tu enlace seguro de descarga...',
      readyTitle: 'Tu archivo APK está listo para descargar',
      countdownPrefix: 'Liberando descarga en',
      countdownSuffix: 'segundos',
      downloadNowBtn: 'Iniciar Descarga Ahora',
      downloadStartedMsg: '¡Descarga iniciada! Revisa la carpeta Descargas de tu dispositivo.',
      downloadAgainBtn: 'Descargar de nuevo',
      mirrorTitle: 'Seleccionar Servidor de Descarga',
      mirrorSubtitle: 'Cambia al servidor alternativo si experimentas menor velocidad.',
      checksumTitle: 'Verificación de Integridad (SHA-256)',
      checksumDesc: 'Compara este hash tras la descarga para confirmar que el APK es íntegro.',
      copyChecksum: 'Copiar SHA-256',
      copiedChecksum: 'Hash Copiado',
      adLeaderboardLabel: 'Espacio Publicitario · Leaderboard 728×90',
      adRectangleLabel: 'Espacio Publicitario · Rectángulo 300×250',
      securityNote: 'Paquete de instalación Android (.apk) · Comprueba el hash SHA-256 y los permisos en tu dispositivo',
      backToApp: 'Volver a detalles de la app',
      versionSelected: 'Versión seleccionada',
    },
    footer: {
      about: 'MyAPK4U (myapk4u.com) es un portal editorial independiente con fichas técnicas, códigos Downloader y guías de instalación para Android, TV Box y Fire TV Stick.',
      categoriesTitle: COMMON_TRANSLATIONS.es.categories,
      popularTitle: 'APKs Populares',
      resourcesTitle: 'Recursos y Guías',
      legalTitle: 'Institucional y Legal',
      sitemapLink: 'Sitemap XML',
      robotsLink: 'Robots.txt',
      downloaderGuideLink: 'Códigos Downloader 2026',
      disclaimer: 'Todas las marcas registradas pertenecen a sus respectivos propietarios. MyAPK4U es un portal informativo independiente.',
      rights: 'Todos los derechos reservados.',
    },
  },
  en: {
    common: COMMON_TRANSLATIONS.en,
    siteTagline: 'Android Apps, TV Box & Installation Guides Directory',
    nav: {
      home: COMMON_TRANSLATIONS.en.home,
      categories: COMMON_TRANSLATIONS.en.categories,
      downloaderCodes: 'Downloader Codes',
      allApps: 'All APKs',
      searchPlaceholder: 'Search app, version, or Downloader code (e.g. 2100, 28544)...',
      searchShortPlaceholder: 'Search APK or code...',
      noResults: 'No APKs matched your search query.',
      searchHint: 'Tip: search by name (VLC, Kodi), version (3.5.7), or verified code (2100, 28544)',
      toggleTheme: 'Toggle light/dark theme',
      menu: 'Menu',
    },
    hero: {
      kicker: 'Technical directory for Android, TV Box & Fire TV Stick',
      title: 'Android apps, TV Box specs and updated installation guides',
      subtitle: 'Detailed technical specs, SHA-256 checksums for user verification, Downloader codes for TV remotes, and step-by-step installation guides for Android phones, TV Boxes, and Amazon Fire TV Stick.',
      searchPlaceholder: 'Search by name, description, feature (e.g. EPG, 4K, offline), or code...',
      searchButton: COMMON_TRANSLATIONS.en.search,
      trendingLabel: 'Trending:',
    },
    catalog: {
      sectionTitle: 'Featured Apps in Brazil (Updated 2026)',
      sectionSubtitle: 'Review Android requirements, CPU architecture, SHA-256 hash, and setup guides before downloading.',
      allCategories: 'All',
      allDevices: 'All devices',
      allLanguages: 'All languages',
      langPortuguese: 'Portuguese (BR)',
      langSpanish: 'Español (ES)',
      downloadBtn: COMMON_TRANSLATIONS.en.downloadApk,
      detailsBtn: COMMON_TRANSLATIONS.en.viewDetails,
      downloaderLabel: 'Downloader',
      updatedLabel: 'Updated',
      verifiedLabel: 'SHA-256',
      emptyFilter: 'No apps match your active filters.',
      clearFilters: 'Clear filters',
      appsCount: 'apps',
    },
    downloaderSection: {
      title: 'Downloader Codes for TV Box & Fire Stick',
      subtitle: 'Copy the numeric code and type it directly into Downloader by AFTVnews to sideload without typing long URLs with a TV remote.',
      filterPlaceholder: 'Filter by app or code...',
      colApp: 'Application',
      colVersion: 'Version',
      colCode: COMMON_TRANSLATIONS.en.downloaderCode,
      colShortUrl: 'Short URL',
      colDevices: 'Compatibility',
      colAction: 'Action',
      copyCode: COMMON_TRANSLATIONS.en.copyCode,
      copied: 'Copied',
      guideTitle: 'How to sideload with Downloader in 3 steps',
      guideSteps: [
        'Install the free "Downloader by AFTVnews" app from Google Play on Android TV/TV Box or the Amazon Appstore on Fire Stick.',
        'Enable "Install unknown apps" permission for Downloader inside your device developer settings.',
        'Open Downloader, enter the numeric code from the table above into the URL field, and click "Go".',
      ],
    },
    appDetail: {
      breadcrumbHome: COMMON_TRANSLATIONS.en.home,
      h1Prefix: COMMON_TRANSLATIONS.en.download,
      h1Updated: 'Updated',
      h1Tagline: 'tech specs, official source and install guide',
      developerBy: 'Developer:',
      verifiedSafe: COMMON_TRANSLATIONS.en.verifiedSafe,
      downloadDirectCta: 'Direct APK Download',
      freeDownloadNote: 'Free download · Compare the SHA-256 checksum before installing',
      tvBoxTitle: 'Fast Install on TV Box, Android TV & Fire TV Stick',
      tvBoxSubtitle: 'Enter the numeric code below in Downloader by AFTVnews to fetch the APK directly on your TV.',
      downloaderCodeLabel: 'Downloader App Code',
      shortUrlLabel: 'Direct Short URL',
      copyCodeBtn: COMMON_TRANSLATIONS.en.copyCode,
      copiedBtn: COMMON_TRANSLATIONS.en.copied,
      specsTitle: COMMON_TRANSLATIONS.en.specs,
      specPackage: 'Package Name',
      specVersion: 'Current Version',
      specSize: 'File Size',
      specArch: 'Architecture',
      specUpdated: 'Last Updated',
      specLicense: 'Distribution',
      specMinAndroid: 'Android Requirement',
      specSha256: 'SHA-256 Checksum',
      aboutTitle: COMMON_TRANSLATIONS.en.description,
      highlightsTitle: COMMON_TRANSLATIONS.en.keyFeatures,
      changelogTitle: "What's New in This Version",
      installTitle: COMMON_TRANSLATIONS.en.installGuide,
      installSubtitle: 'Pick your target device to view tailored setup instructions.',
      tabAndroid: 'Android Phone',
      tabTvBox: 'TV Box / Android TV',
      tabFireStick: 'Amazon Fire TV Stick',
      prevVersionsTitle: COMMON_TRANSLATIONS.en.previousVersions,
      prevVersionsSubtitle: 'Need compatibility with an older device? Expand to inspect earlier releases.',
      prevVersionDownload: COMMON_TRANSLATIONS.en.download,
      faqTitle: COMMON_TRANSLATIONS.en.faq,
      relatedTitle: COMMON_TRANSLATIONS.en.relatedAppsInLang,
      notFoundTitle: 'Application not found',
      notFoundDesc: 'The requested APK could not be found in our directory.',
      backHome: COMMON_TRANSLATIONS.en.backHome,
    },
    downloadPage: {
      breadcrumbDownload: 'Download',
      preparingTitle: 'Preparing your download link...',
      readyTitle: 'Your APK package is ready to download',
      countdownPrefix: 'Unlocking download in',
      countdownSuffix: 'seconds',
      downloadNowBtn: 'Start Download Now',
      downloadStartedMsg: 'Download started! Check your device Downloads folder.',
      downloadAgainBtn: 'Download again',
      mirrorTitle: 'Select Download Mirror',
      mirrorSubtitle: 'Switch to the backup mirror if your ISP throttles direct CDN speeds.',
      checksumTitle: 'Integrity Verification (SHA-256)',
      checksumDesc: 'Verify this SHA-256 checksum after downloading to confirm file authenticity.',
      copyChecksum: 'Copy SHA-256',
      copiedChecksum: 'Hash Copied',
      adLeaderboardLabel: 'Advertisement Slot · 728×90 Leaderboard',
      adRectangleLabel: 'Advertisement Slot · 300×250 Rectangle',
      securityNote: 'Android installer package (.apk) · Verify the SHA-256 checksum and app permissions on your device',
      backToApp: 'Back to app details',
      versionSelected: 'Selected version',
    },
    footer: {
      about: 'MyAPK4U (myapk4u.com) is an independent editorial portal publishing technical specs, Downloader codes, and installation guides for Android, TV Box, and Fire TV Stick.',
      categoriesTitle: COMMON_TRANSLATIONS.en.categories,
      popularTitle: 'Trending APKs',
      resourcesTitle: 'Resources & Guides',
      legalTitle: 'About & Legal',
      sitemapLink: 'XML Sitemap',
      robotsLink: 'Robots.txt',
      downloaderGuideLink: 'Downloader Codes 2026',
      disclaimer: 'All trademarks and brand names belong to their respective owners. MyAPK4U is an independent informational portal.',
      rights: 'All rights reserved.',
    },
  },
};

export function getTranslations(lang: Language): UIStrings {
  return TRANSLATIONS[lang] ?? TRANSLATIONS['pt-BR'];
}

export function getCommonTranslation(
  key: keyof CommonTranslations,
  lang: Language = 'pt-BR'
): string {
  return (COMMON_TRANSLATIONS[lang] ?? COMMON_TRANSLATIONS['pt-BR'])[key];
}
