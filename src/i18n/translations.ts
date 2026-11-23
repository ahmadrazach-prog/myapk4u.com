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

export interface UIStrings {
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
    sitemapLink: string;
    robotsLink: string;
    downloaderGuideLink: string;
    disclaimer: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Language, UIStrings> = {
  'pt-BR': {
    siteTagline: 'Diretório Brasileiro de APKs Verificados',
    nav: {
      home: 'Início',
      categories: 'Categorias',
      downloaderCodes: 'Códigos Downloader',
      allApps: 'Todos os APKs',
      searchPlaceholder: 'Buscar por app, versão ou código Downloader (ex: 7353554)...',
      searchShortPlaceholder: 'Buscar APK ou código...',
      noResults: 'Nenhum APK encontrado para esta busca.',
      searchHint: 'Dica: pesquise por nome (UniTV), versão (4.22.0) ou código (7353554)',
      toggleTheme: 'Alternar tema claro/escuro',
      menu: 'Menu',
    },
    hero: {
      kicker: 'Repositório verificado para Android, TV Box e Fire Stick',
      title: 'Baixe os melhores APKs atualizados no Brasil',
      subtitle: 'Arquivos conferidos por assinatura SHA-256, códigos Downloader prontos para controle remoto e guias passo a passo para celular, TV Box e Amazon Fire TV Stick.',
      searchPlaceholder: 'Digite o nome do app, versão ou código Downloader (ex: UniTV, 7353554)...',
      searchButton: 'Buscar',
      trendingLabel: 'Em alta:',
    },
    catalog: {
      sectionTitle: 'Mais Baixados no Brasil (Atualizado 2026)',
      sectionSubtitle: 'Todos os arquivos passam por validação de integridade antes da publicação.',
      allCategories: 'Todos',
      allDevices: 'Todos os dispositivos',
      allLanguages: 'Todos os idiomas',
      langPortuguese: 'Português (BR)',
      langSpanish: 'Español (ES)',
      downloadBtn: 'Baixar APK',
      detailsBtn: 'Ver detalhes',
      downloaderLabel: 'Downloader',
      updatedLabel: 'Atualizado',
      verifiedLabel: 'Verificado',
      emptyFilter: 'Nenhum aplicativo corresponde aos filtros selecionados.',
      clearFilters: 'Limpar filtros',
      appsCount: 'aplicativos',
    },
    downloaderSection: {
      title: 'Códigos Downloader para TV Box & Fire Stick',
      subtitle: 'Copie o código numérico atualizado e digite diretamente no app Downloader by AFTVnews para instalar sem precisar digitar URLs longas no controle remoto.',
      filterPlaceholder: 'Filtrar por app ou código...',
      colApp: 'Aplicativo',
      colVersion: 'Versão',
      colCode: 'Código Downloader',
      colShortUrl: 'URL Curta',
      colDevices: 'Compatibilidade',
      colAction: 'Ação',
      copyCode: 'Copiar Código',
      copied: 'Copiado',
      guideTitle: 'Como usar códigos no Downloader em 3 passos',
      guideSteps: [
        'Instale o aplicativo gratuito "Downloader by AFTVnews" na Play Store da TV Box ou Amazon Appstore do Fire Stick.',
        'Ative a permissão "Instalar aplicativos desconhecidos" para o Downloader nas configurações do aparelho.',
        'Abra o Downloader, digite o código numérico da tabela acima no campo URL e pressione "Go" no controle remoto.',
      ],
    },
    appDetail: {
      breadcrumbHome: 'Início',
      h1Prefix: 'Baixar',
      h1Updated: 'Atualizado',
      developerBy: 'Desenvolvedor:',
      verifiedSafe: 'Verificado & Seguro',
      downloadDirectCta: 'Baixar APK Direto',
      freeDownloadNote: 'Download gratuito · Verificado por SHA-256',
      tvBoxTitle: 'Instalação rápida em TV Box, Android TV e Fire TV Stick',
      tvBoxSubtitle: 'Use o código numérico abaixo no aplicativo Downloader by AFTVnews para baixar diretamente na sua televisão.',
      downloaderCodeLabel: 'Código App Downloader',
      shortUrlLabel: 'URL Curta Direta',
      copyCodeBtn: 'Copiar Código',
      copiedBtn: 'Código Copiado',
      specsTitle: 'Especificações Técnicas',
      specPackage: 'Nome do Pacote',
      specVersion: 'Versão Atual',
      specSize: 'Tamanho do Arquivo',
      specArch: 'Arquitetura',
      specUpdated: 'Última Atualização',
      specLicense: 'Licença',
      specMinAndroid: 'Requisito Android',
      specSha256: 'Assinatura SHA-256',
      aboutTitle: 'Sobre o Aplicativo',
      highlightsTitle: 'Principais Recursos',
      changelogTitle: 'Novidades desta Versão',
      installTitle: 'Como Instalar Passo a Passo',
      installSubtitle: 'Selecione o seu dispositivo para ver as instruções exatas de instalação.',
      tabAndroid: 'Celular Android',
      tabTvBox: 'TV Box / Android TV',
      tabFireStick: 'Amazon Fire TV Stick',
      prevVersionsTitle: 'Versões Anteriores',
      prevVersionsSubtitle: 'Precisa de compatibilidade com um aparelho mais antigo? Expanda para baixar compilações anteriores verificadas.',
      prevVersionDownload: 'Baixar',
      faqTitle: 'Perguntas Frequentes (FAQ)',
      relatedTitle: 'Outros APKs Populares no Brasil',
      notFoundTitle: 'Aplicativo não encontrado',
      notFoundDesc: 'O APK solicitado não foi localizado em nosso catálogo atualizado.',
      backHome: 'Voltar para o início',
    },
    downloadPage: {
      breadcrumbDownload: 'Download',
      preparingTitle: 'Preparando seu link seguro de download...',
      readyTitle: 'Seu arquivo APK está pronto para baixar',
      countdownPrefix: 'Liberando download em',
      countdownSuffix: 'segundos',
      downloadNowBtn: 'Iniciar Download Agora',
      downloadStartedMsg: 'Download iniciado! Verifique a pasta Downloads do seu dispositivo.',
      downloadAgainBtn: 'Baixar novamente',
      mirrorTitle: 'Escolha o Servidor de Download',
      mirrorSubtitle: 'Alterne para o servidor alternativo caso sua operadora limite a velocidade.',
      checksumTitle: 'Verificação de Integridade (SHA-256)',
      checksumDesc: 'Compare o hash abaixo após o download para confirmar que o pacote APK não foi alterado.',
      copyChecksum: 'Copiar SHA-256',
      copiedChecksum: 'Hash Copiado',
      adLeaderboardLabel: 'Espaço Publicitário · Leaderboard 728×90',
      adRectangleLabel: 'Espaço Publicitário · Retângulo 300×250',
      securityNote: 'Arquivo verificado sem malware · Instalação offline via pacote Android (.apk)',
      backToApp: 'Voltar para os detalhes do app',
      versionSelected: 'Versão selecionada',
    },
    footer: {
      about: 'O APKVerde é um portal independente focado em oferecer versões atualizadas, códigos Downloader e guias técnicos para Android, TV Box e Fire TV Stick no Brasil.',
      categoriesTitle: 'Categorias',
      popularTitle: 'APKs em Alta',
      resourcesTitle: 'SEO & Recursos',
      sitemapLink: 'Sitemap XML',
      robotsLink: 'Robots.txt',
      downloaderGuideLink: 'Códigos Downloader 2026',
      disclaimer: 'Todas as marcas registradas e logotipos pertencem aos seus respectivos proprietários. Os arquivos listados passam por validação de integridade SHA-256.',
      rights: 'Todos os direitos reservados.',
    },
  },
  es: {
    siteTagline: 'Directorio de APKs Verificados para Android y TV Box',
    nav: {
      home: 'Inicio',
      categories: 'Categorías',
      downloaderCodes: 'Códigos Downloader',
      allApps: 'Todos los APKs',
      searchPlaceholder: 'Buscar app, versión o código Downloader (ej: 7353554)...',
      searchShortPlaceholder: 'Buscar APK o código...',
      noResults: 'No se encontraron APKs para esta búsqueda.',
      searchHint: 'Consejo: busca por nombre (UniTV), versión (4.22.0) o código (7353554)',
      toggleTheme: 'Cambiar tema claro/oscuro',
      menu: 'Menú',
    },
    hero: {
      kicker: 'Repositorio verificado para Android, TV Box y Fire Stick',
      title: 'Descarga los mejores APKs actualizados 2026',
      subtitle: 'Archivos verificados con checksum SHA-256, códigos Downloader listos para control remoto y guías paso a paso para móvil, TV Box y Amazon Fire TV Stick.',
      searchPlaceholder: 'Escribe el nombre de la app, versión o código Downloader (ej: UniTV, 7353554)...',
      searchButton: 'Buscar',
      trendingLabel: 'Tendencias:',
    },
    catalog: {
      sectionTitle: 'Más Descargados en Brasil y Latam (Actualizado 2026)',
      sectionSubtitle: 'Cada paquete pasa por validación de integridad antes de publicarse.',
      allCategories: 'Todos',
      allDevices: 'Todos los dispositivos',
      allLanguages: 'Todos los idiomas',
      langPortuguese: 'Portugués (BR)',
      langSpanish: 'Español (ES)',
      downloadBtn: 'Descargar APK',
      detailsBtn: 'Ver detalles',
      downloaderLabel: 'Downloader',
      updatedLabel: 'Actualizado',
      verifiedLabel: 'Verificado',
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
      colCode: 'Código Downloader',
      colShortUrl: 'URL Corta',
      colDevices: 'Compatibilidad',
      colAction: 'Acción',
      copyCode: 'Copiar Código',
      copied: 'Copiado',
      guideTitle: 'Cómo usar códigos en Downloader en 3 pasos',
      guideSteps: [
        'Instala la app gratuita "Downloader by AFTVnews" desde Play Store en tu TV Box o Amazon Appstore en Fire Stick.',
        'Habilita el permiso "Instalar apps desconocidas" para Downloader en los ajustes del dispositivo.',
        'Abre Downloader, escribe el código numérico de la tabla en el campo URL y pulsa "Go".',
      ],
    },
    appDetail: {
      breadcrumbHome: 'Inicio',
      h1Prefix: 'Descargar',
      h1Updated: 'Actualizado',
      developerBy: 'Desarrollador:',
      verifiedSafe: 'Verificado y Seguro',
      downloadDirectCta: 'Descargar APK',
      freeDownloadNote: 'Descarga gratuita · Verificado con SHA-256',
      tvBoxTitle: 'Código Downloader para TV Box y Fire Stick',
      tvBoxSubtitle: 'Usa el siguiente código numérico en Downloader by AFTVnews para descargar directo en tu televisor.',
      downloaderCodeLabel: 'Código App Downloader',
      shortUrlLabel: 'URL Corta Directa',
      copyCodeBtn: 'Copiar Código',
      copiedBtn: 'Código Copiado',
      specsTitle: 'Especificaciones Técnicas',
      specPackage: 'Nombre del Paquete',
      specVersion: 'Versión Actual',
      specSize: 'Tamaño del Archivo',
      specArch: 'Arquitectura',
      specUpdated: 'Última Actualización',
      specLicense: 'Licencia',
      specMinAndroid: 'Android Requerido',
      specSha256: 'Firma SHA-256',
      aboutTitle: 'Descripción Completa',
      highlightsTitle: 'Características Principales',
      changelogTitle: 'Novedades de esta Versión',
      installTitle: 'Guía de Instalación Paso a Paso',
      installSubtitle: 'Elige tu dispositivo para ver las instrucciones exactas.',
      tabAndroid: 'Celular Android',
      tabTvBox: 'TV Box / Android TV',
      tabFireStick: 'Amazon Fire TV Stick',
      prevVersionsTitle: 'Versiones Anteriores',
      prevVersionsSubtitle: '¿Necesitas compatibilidad con un equipo más antiguo? Despliega para descargar versiones previas.',
      prevVersionDownload: 'Descargar',
      faqTitle: 'Preguntas Frecuentes',
      relatedTitle: 'Aplicaciones Relacionadas en Español',
      notFoundTitle: 'Aplicación no encontrada',
      notFoundDesc: 'El APK solicitado no figura en nuestro catálogo actualizado.',
      backHome: 'Volver al inicio',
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
      securityNote: 'Archivo verificado sin malware · Paquete de instalación Android (.apk)',
      backToApp: 'Volver a detalles de la app',
      versionSelected: 'Versión seleccionada',
    },
    footer: {
      about: 'APKVerde es un portal independiente enfocado en ofrecer versiones actualizadas, códigos Downloader y guías técnicas para Android, TV Box y Fire TV Stick.',
      categoriesTitle: 'Categorías',
      popularTitle: 'APKs Populares',
      resourcesTitle: 'SEO y Recursos',
      sitemapLink: 'Sitemap XML',
      robotsLink: 'Robots.txt',
      downloaderGuideLink: 'Códigos Downloader 2026',
      disclaimer: 'Todas las marcas registradas pertenecen a sus respectivos propietarios. Los archivos listados incluyen verificación SHA-256.',
      rights: 'Todos los derechos reservados.',
    },
  },
  en: {
    siteTagline: 'Verified Android & TV Box APK Directory',
    nav: {
      home: 'Home',
      categories: 'Categories',
      downloaderCodes: 'Downloader Codes',
      allApps: 'All APKs',
      searchPlaceholder: 'Search app, version, or Downloader code (e.g. 7353554)...',
      searchShortPlaceholder: 'Search APK or code...',
      noResults: 'No APKs matched your search query.',
      searchHint: 'Tip: search by name (UniTV), version (4.22.0), or code (7353554)',
      toggleTheme: 'Toggle light/dark theme',
      menu: 'Menu',
    },
    hero: {
      kicker: 'Verified directory for Android, TV Box & Fire TV Stick',
      title: 'Download top verified APKs updated for 2026',
      subtitle: 'SHA-256 checked packages, one-click Downloader codes for TV remotes, and step-by-step installation guides for Android phones, TV Boxes, and Amazon Fire TV Stick.',
      searchPlaceholder: 'Type app name, version, or Downloader code (e.g. UniTV, 7353554)...',
      searchButton: 'Search',
      trendingLabel: 'Trending:',
    },
    catalog: {
      sectionTitle: 'Most Downloaded in Brazil (Updated 2026)',
      sectionSubtitle: 'Every APK release undergoes SHA-256 integrity validation before listing.',
      allCategories: 'All',
      allDevices: 'All devices',
      allLanguages: 'All languages',
      langPortuguese: 'Portuguese (BR)',
      langSpanish: 'Español (ES)',
      downloadBtn: 'Download APK',
      detailsBtn: 'View details',
      downloaderLabel: 'Downloader',
      updatedLabel: 'Updated',
      verifiedLabel: 'Verified',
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
      colCode: 'Downloader Code',
      colShortUrl: 'Short URL',
      colDevices: 'Compatibility',
      colAction: 'Action',
      copyCode: 'Copy Code',
      copied: 'Copied',
      guideTitle: 'How to sideload with Downloader in 3 steps',
      guideSteps: [
        'Install the free "Downloader by AFTVnews" app from Google Play on Android TV/TV Box or the Amazon Appstore on Fire Stick.',
        'Enable "Install unknown apps" permission for Downloader inside your device developer settings.',
        'Open Downloader, enter the numeric code from the table above into the URL field, and click "Go".',
      ],
    },
    appDetail: {
      breadcrumbHome: 'Home',
      h1Prefix: 'Download',
      h1Updated: 'Updated',
      developerBy: 'Developer:',
      verifiedSafe: 'Verified & Safe',
      downloadDirectCta: 'Direct APK Download',
      freeDownloadNote: 'Free download · SHA-256 verified',
      tvBoxTitle: 'Fast Install on TV Box, Android TV & Fire TV Stick',
      tvBoxSubtitle: 'Enter the numeric code below in Downloader by AFTVnews to fetch the APK directly on your TV.',
      downloaderCodeLabel: 'Downloader App Code',
      shortUrlLabel: 'Direct Short URL',
      copyCodeBtn: 'Copy Code',
      copiedBtn: 'Code Copied',
      specsTitle: 'Technical Specifications',
      specPackage: 'Package Name',
      specVersion: 'Current Version',
      specSize: 'File Size',
      specArch: 'Architecture',
      specUpdated: 'Last Updated',
      specLicense: 'License',
      specMinAndroid: 'Android Requirement',
      specSha256: 'SHA-256 Checksum',
      aboutTitle: 'About This App',
      highlightsTitle: 'Key Highlights',
      changelogTitle: "What's New in This Version",
      installTitle: 'Step-by-Step Installation Guide',
      installSubtitle: 'Pick your target device to view tailored setup instructions.',
      tabAndroid: 'Android Phone',
      tabTvBox: 'TV Box / Android TV',
      tabFireStick: 'Amazon Fire TV Stick',
      prevVersionsTitle: 'Previous Versions',
      prevVersionsSubtitle: 'Need compatibility with an older device? Expand to download verified earlier releases.',
      prevVersionDownload: 'Download',
      faqTitle: 'Frequently Asked Questions',
      relatedTitle: 'More Popular APKs',
      notFoundTitle: 'Application not found',
      notFoundDesc: 'The requested APK could not be found in our directory.',
      backHome: 'Back to homepage',
    },
    downloadPage: {
      breadcrumbDownload: 'Download',
      preparingTitle: 'Preparing your verified download link...',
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
      securityNote: 'Malware-scanned package · Offline Android installer (.apk)',
      backToApp: 'Back to app details',
      versionSelected: 'Selected version',
    },
    footer: {
      about: 'APKVerde is an independent portal delivering verified APK updates, Downloader codes, and multi-device installation guides for Android, TV Box, and Fire TV Stick.',
      categoriesTitle: 'Categories',
      popularTitle: 'Trending APKs',
      resourcesTitle: 'SEO & Resources',
      sitemapLink: 'XML Sitemap',
      robotsLink: 'Robots.txt',
      downloaderGuideLink: 'Downloader Codes 2026',
      disclaimer: 'All trademarks and brand names belong to their respective owners. Listed packages include transparent SHA-256 checksums.',
      rights: 'All rights reserved.',
    },
  },
};
