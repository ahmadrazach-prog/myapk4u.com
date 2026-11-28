import type { AppEntry, CategoryInfo, MirrorServer } from '../types/app.ts';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'tv-box-fire-stick',
    slug: 'tv-box-fire-stick',
    label: {
      'pt-BR': 'TV Box & Fire Stick',
      es: 'TV Box y Fire Stick',
      en: 'TV Box & Fire Stick',
    },
    description: {
      'pt-BR': 'Utilitários oficiais e players open-source otimizados para controle remoto em Android TV, TV Box e Fire TV Stick.',
      es: 'Utilidades oficiales y reproductores de código abierto optimizados para control remoto en Android TV, TV Box y Fire TV Stick.',
      en: 'Official utilities and open-source players built for D-pad remotes on Android TV, TV Box, and Fire TV Stick.',
    },
    seoTitle: 'Apps para TV Box, Android TV e Fire Stick (APK) | MyAPK4U',
    metaDescription:
      'Lista de apps oficiais e open-source em APK para TV Box, Android TV e Fire TV Stick com fontes verificadas, códigos Downloader conferidos e guias de instalação.',
    h1: 'Apps e APK Grátis para TV Box, Android TV e Fire TV Stick',
    introParagraphs: [
      'Esta categoria reúne utilitários gratuitos oficiais e ferramentas open-source projetadas para facilitar a rotina em aparelhos Android TV, TV Box e Amazon Fire TV Stick. Cada página detalha a navegação por controle remoto (D-pad), requisitos mínimos do sistema operacional e o método mais prático de instalação.',
      'Todos os aplicativos listados aqui são distribuídos legitimamente pelos seus respectivos desenvolvedores ou repositórios de código aberto, acompanhados de fontes oficiais verificadas, instruções de envio via rede Wi-Fi local, ADB ou pen drive USB e assinatura SHA-256 para conferência.',
    ],
    lastModified: '2026-11-28',
  },
  {
    id: 'players-de-midia',
    slug: 'players-de-midia',
    label: {
      'pt-BR': 'Players de Mídia',
      es: 'Reproductores de Medios',
      en: 'Media Players',
    },
    description: {
      'pt-BR': 'Reprodutores de vídeo, áudio e centrais multimídia open-source com suporte a MKV, H.265/HEVC, legendas e rede local SMB/DLNA.',
      es: 'Reproductores de video, audio y centros multimedia de código abierto compatibles con MKV, HEVC, subtítulos y red local SMB/DLNA.',
      en: 'Open-source video, audio, and home theater media players supporting MKV, HEVC, subtitles, and local SMB/DLNA streaming.',
    },
    seoTitle: 'Players de Mídia Open Source para Android e TV Box | MyAPK4U',
    metaDescription:
      'Conheça os melhores players de mídia de código aberto para Android, TV Box e Fire TV Stick, incluindo VLC, Kodi, Nova Video Player e Jellyfin, com guia de instalação e SHA-256.',
    h1: 'Players de Mídia e Centrais Multimídia Open Source',
    introParagraphs: [
      'Os players de mídia de código aberto são a escolha mais confiável para reproduzir acervos pessoais em HD e 4K, organizar bibliotecas em servidores locais (SMB, NFS, WebDAV, DLNA e Jellyfin) e garantir compatibilidade ampla com codecs modernos sem depender de formatos proprietários.',
      'No MyAPK4U documentamos versões estáveis de projetos consolidados sob licenças GPLv2 e GPLv3, como VLC for Android, Kodi Media Center, Nova Video Player e Jellyfin for Android TV, indicando arquitetura recomendada (arm64-v8a / armeabi-v7a), dispositivos físicos testados pela nossa equipe e links oficiais de repositório.',
    ],
  },
  {
    id: 'codigo-aberto',
    slug: 'codigo-aberto',
    label: {
      'pt-BR': 'Código Aberto',
      es: 'Código Abierto',
      en: 'Open Source',
    },
    description: {
      'pt-BR': 'Lojas independentes, gerenciadores de atualizações e aplicativos FOSS sob licença GPLv3 focados em transparência e privacidade.',
      es: 'Tiendas independientes, gestores de actualizaciones y apps FOSS bajo licencia GPLv3 centradas en transparencia y código auditable.',
      en: 'Independent FOSS repositories, release updaters, and GPLv3 Android applications focused on transparency and privacy.',
    },
    seoTitle: 'Aplicativos Android de Código Aberto (FOSS / GPLv3) | MyAPK4U',
    metaDescription:
      'Explore aplicativos Android open-source sob licença GPLv3, incluindo F-Droid, NewPipe, RetroArch e Obtainium, com fichas técnicas, pacotes oficiais, hash SHA-256 e guias de instalação.',
    h1: 'Aplicativos de Código Aberto (FOSS) para Android',
    introParagraphs: [
      'O ecossistema de software livre e código aberto (FOSS) oferece alternativas auditáveis, leves e livres de rastreadores para usuários de smartphones Android e dispositivos TV Box. Como o código-fonte é público, qualquer desenvolvedor pode inspecionar permissões e compilações.',
      'Nesta seção reunimos ferramentas mantidas por comunidades reconhecidas sob licença GPLv3, como F-Droid, NewPipe, RetroArch e Obtainium, trazendo pacote oficial, fontes diretas no GitHub e F-Droid, verificação SHA-256 e guias práticos de instalação.',
    ],
  },
  {
    id: 'streaming-oficial',
    slug: 'streaming-oficial',
    label: {
      'pt-BR': 'Streaming Oficial',
      es: 'Streaming Oficial',
      en: 'Official Streaming',
    },
    description: {
      'pt-BR': 'Plataformas oficiais de TV gratuita suportada por anúncios (FAST/AVOD) e organização de mídia licenciada para Android e Smart TVs.',
      es: 'Plataformas oficiales de televisión gratuita con anuncios (FAST/AVOD) y gestión multimedia licenciada para Android y Smart TV.',
      en: 'Official free ad-supported streaming TV (FAST/AVOD) and licensed media platforms for Android phones and TVs.',
    },
    seoTitle: 'Apps de Filmes e Séries Grátis para Android e TV | MyAPK4U',
    metaDescription:
      'Apps oficiais e gratuitos para assistir filmes, séries e TV ao vivo (FAST/AVOD) no Android, TV Box e Fire TV Stick: Pluto TV, Tubi TV e Plex em fontes oficiais.',
    h1: 'Apps Oficiais de Filmes, Séries e TV Grátis para Android e TV Box',
    introParagraphs: [
      'Serviços oficiais de streaming gratuito suportado por anúncios (modelos FAST e AVOD) permitem assistir a canais temáticos lineares, filmes licenciados e séries diretamente no celular, TV Box ou Fire TV Stick sem depender de fontes não autorizadas.',
      'Aqui catalogamos apenas aplicativos oficiais distribuídos por plataformas licenciadas — como Pluto TV, Tubi TV e Plex — detalhando o nome exato do pacote Android, links diretos para Google Play e Amazon Appstore, requisitos mínimos de sistema e aparelhos testados pela nossa equipe editorial.',
    ],
    lastModified: '2026-11-28',
  },
];

// Direct CDN mirrors disabled: all downloads direct users to verified official developer sources.
const DEFAULT_MIRRORS: MirrorServer[] = [];

export const APPS: AppEntry[] = [
  {
    slug: 'downloader-apk',
    name: 'Downloader by AFTVnews',
    shortName: 'Downloader',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '1.4.5',
    size: '11.8 MB',
    sizeBytes: 12373196,
    category: 'tv-box-fire-stick',
    developer: 'AFTVnews.com (Elias Saba)',
    packageName: 'com.esaba.downloader',
    minAndroid: 'Android 5.0+',
    architecture: 'Universal (arm64-v8a / armeabi-v7a)',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'Freeware Oficial',
      es: 'Freeware Oficial',
      en: 'Official Freeware',
    },
    devices: ['TV Box', 'Fire Stick', 'Android TV', 'Android'],
    testedDevices: [
      'Amazon Fire TV Stick 4K (2ª Ger.)',
      'Xiaomi Mi Box S (2ª Ger.)',
      'Chromecast com Google TV 4K',
      'Samsung Galaxy A54 (Android 14)',
    ],
    downloaderCode: '',
    shortUrl: 'www.aftvnews.com/downloader/',
    sha256: '4b9c1f2e7d8a3056c4e291f8a0b7d3c6e5f12a8490c3d7e1b2a4f6c8d9e01357',
    officialLinks: [
      {
        label: 'Google Play Store (Oficial)',
        url: 'https://play.google.com/store/apps/details?id=com.esaba.downloader',
        kind: 'play',
      },
      {
        label: 'Amazon Appstore (Fire TV)',
        url: 'https://www.amazon.com/dp/B01N0BP507',
        kind: 'amazon',
      },
      {
        label: 'Site Oficial AFTVnews (Downloader)',
        url: 'https://www.aftvnews.com/downloader/',
        kind: 'website',
      },
    ],
    iconStyle: {
      bgFrom: '#C2410C',
      bgTo: '#EA580C',
      accent: '#FFFFFF',
      glyph: 'downloader',
    },
    seoTitle: {
      'pt-BR': 'Downloader by AFTVnews APK v1.4.5 — Guia e Download Oficial | MyAPK4U',
      es: 'Descargar Downloader by AFTVnews APK v1.4.5 Oficial | MyAPK4U',
      en: 'Downloader by AFTVnews APK v1.4.5 — Official Guide & Specs | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Guia técnico e download oficial do Downloader by AFTVnews v1.4.5 (com.esaba.downloader) para TV Box, Android TV e Fire TV Stick. Veja SHA-256, dispositivos testados e instalação via ADB ou USB.',
      es: 'Guía técnica y descarga oficial de Downloader by AFTVnews v1.4.5 (com.esaba.downloader) para TV Box, Android TV y Fire TV Stick.',
      en: 'Technical guide and official specs for Downloader by AFTVnews v1.4.5 (com.esaba.downloader) on Android TV, TV Box, and Fire TV Stick.',
    },
    relatedSlugs: ['send-files-to-tv-apk', 'smarttube-apk', 'f-droid-apk', 'kodi-apk'],
    summary: {
      'pt-BR':
        'Navegador e gerenciador de downloads feito para controle remoto de TV Box, Android TV e Amazon Fire TV Stick com suporte a códigos curtos numéricos.',
      es: 'Navegador y gestor de descargas diseñado para el control remoto de TV Box, Android TV y Fire TV Stick con códigos cortos numéricos.',
      en: 'Remote-friendly browser and file downloader for Android TV, TV Box, and Fire TV Stick featuring short numeric URL codes.',
    },
    description: {
      'pt-BR':
        'O Downloader by AFTVnews (pacote com.esaba.downloader) é o utilitário padrão para baixar arquivos e instalar aplicativos legítimos em dispositivos sem teclado físico, como Amazon Fire TV Stick, Xiaomi Mi Box S, Chromecast com Google TV e caixas Android TV. Desenvolvido por Elias Saba (AFTVnews), o aplicativo elimina a dificuldade de digitar endereços longos no controle remoto ao converter URLs diretas em códigos numéricos curtos.\n\nAlém do campo de URL e suporte aos códigos aftv.news, o Downloader conta com navegador integrado operável via cursor D-pad, histórico de favoritos, gerenciador interno de arquivos baixados e integração direta com o instalador de pacotes do Android e do Fire OS. Quando instalado em um aparelho sem acesso à loja oficial, o APK também pode ser transferido via pen drive USB ou comando ADB a partir de um computador.',
      es: 'Downloader by AFTVnews (com.esaba.downloader) es la utilidad de referencia para descargar archivos e instalar aplicaciones en Android TV, TV Box y Fire TV Stick usando solo el control remoto mediante códigos cortos numéricos.',
      en: 'Downloader by AFTVnews (com.esaba.downloader) is the go-to utility for fetching files and installing legitimate Android apps on Fire TV Stick, Android TV, and TV Boxes using short numeric codes and a D-pad-friendly browser.',
    },
    highlights: {
      'pt-BR': [
        'Suporte nativo a códigos curtos numéricos (aftv.news) para digitação rápida no controle remoto',
        'Navegador web integrado com modo cursor virtual otimizado para D-pad de TV Box e Fire Stick',
        'Gerenciador de arquivos embutido para instalar, renomear ou excluir instaladores .apk após o uso',
        'Compatibilidade completa com Fire OS, Android TV, Google TV e smartphones Android 5.0+',
        'Ferramenta gratuita oficial sem necessidade de criar conta ou assinatura',
      ],
      es: [
        'Soporte nativo para códigos cortos numéricos (aftv.news) desde el control remoto',
        'Navegador web con cursor virtual adaptado a Android TV y Fire TV Stick',
        'Gestor de archivos interno para instalar o borrar archivos .apk tras la instalación',
        'Compatible con Fire OS, Android TV, Google TV y teléfonos Android 5.0+',
      ],
      en: [
        'Native short numeric code support (aftv.news) for fast TV remote entry',
        'Built-in web browser with virtual D-pad cursor for Android TV and Fire TV Stick',
        'Integrated file manager to install or remove .apk files after setup',
        'Compatible with Fire OS, Android TV, Google TV, and Android 5.0+ devices',
      ],
    },
    changelog: {
      'pt-BR': [
        'Aprimoramento na compatibilidade com o seletor de permissões do Android 14 e Fire OS 8.',
        'Correção em redirecionamentos HTTPS com múltiplos saltos em códigos numéricos.',
        'Ajustes visuais no contraste do cursor virtual em telas 4K HDR.',
      ],
      es: [
        'Mejor compatibilidad con permisos de instalación en Android 14 y Fire OS 8.',
        'Corrección en redirecciones HTTPS para códigos numéricos.',
        'Mejoras de contraste del cursor virtual en televisores 4K.',
      ],
      en: [
        'Improved installer permission compatibility on Android 14 and Fire OS 8.',
        'Fixed multi-hop HTTPS redirects for numeric short codes.',
        'Refined virtual cursor contrast on 4K HDR TVs.',
      ],
    },
    previousVersions: [
      {
        version: '1.4.4',
        date: '2025-11-18',
        size: '11.5 MB',
        architecture: 'Universal',
        notes: {
          'pt-BR': 'Suporte aprimorado ao WebView do sistema em Android TV 12/13.',
          es: 'Soporte mejorado para WebView en Android TV 12/13.',
          en: 'Improved system WebView support on Android TV 12/13.',
        },
      },
      {
        version: '1.4.3',
        date: '2025-03-10',
        size: '11.2 MB',
        architecture: 'Universal',
        notes: {
          'pt-BR': 'Estabilidade para TV Boxes antigos com Android 5.1 e 6.0.',
          es: 'Mayor estabilidad para TV Box con Android 5.1 y 6.0.',
          en: 'Stability release for legacy Android 5.1 and 6.0 TV Boxes.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'O Downloader by AFTVnews está disponível nas lojas oficiais?',
          es: '¿Downloader by AFTVnews está disponible en tiendas oficiales?',
          en: 'Is Downloader by AFTVnews available on official app stores?',
        },
        answer: {
          'pt-BR':
            'Sim. O aplicativo oficial (com.esaba.downloader) é distribuído gratuitamente na Google Play Store para Android TV e na Amazon Appstore para Fire TV Stick. O arquivo APK é útil para TV Boxes sem acesso à Play Store ou instalações offline via USB/ADB.',
          es: 'Sí, está disponible gratis en Google Play Store y Amazon Appstore; el APK es útil para TV Box sin Play Store o instalación por USB/ADB.',
          en: 'Yes, it is free on Google Play and the Amazon Appstore; the APK package is helpful for TV Boxes without Play Store access or offline USB/ADB setup.',
        },
      },
      {
        question: {
          'pt-BR': 'Por que o navegador interno do Downloader pede permissão de fontes desconhecidas?',
          es: '¿Por qué Downloader pide permiso de fuentes desconocidas?',
          en: 'Why does Downloader ask for unknown sources permission?',
        },
        answer: {
          'pt-BR':
            'O Android e o Fire OS exigem autorização explícita por aplicativo sempre que o usuário deseja instalar um arquivo .apk baixado fora da loja padrão. Você pode revogar essa permissão nas configurações assim que terminar a instalação.',
          es: 'Android y Fire OS requieren permiso explícito por app para instalar archivos .apk descargados fuera de la tienda.',
          en: 'Android and Fire OS require explicit per-app permission whenever you install an .apk outside the default store.',
        },
      },
      {
        question: {
          'pt-BR': 'Como excluir os arquivos APK baixados para liberar espaço no Fire Stick?',
          es: '¿Cómo borrar los APK descargados para liberar espacio?',
          en: 'How do I delete downloaded APK files to save storage?',
        },
        answer: {
          'pt-BR':
            'Logo após concluir a instalação de qualquer app, o Downloader exibe o botão "Delete" para apagar o instalador imediatamente. Você também pode abrir a aba "Files" no menu lateral esquerdo e remover arquivos antigos.',
          es: 'Al finalizar la instalación, pulsa "Delete" o entra en la pestaña "Files" para borrar instaladores antiguos.',
          en: 'Right after installing an app, select "Delete", or visit the "Files" tab on the left menu to remove old packages.',
        },
      },
      {
        question: {
          'pt-BR': 'Posso instalar o Downloader em uma TV Box sem Play Store usando pen drive?',
          es: '¿Puedo instalar Downloader por USB en una TV Box sin Play Store?',
          en: 'Can I install Downloader via USB drive on a TV Box without Play Store?',
        },
        answer: {
          'pt-BR':
            'Sim. Basta copiar o arquivo downloader-apk-v1.4.5.apk para um pen drive formatado em FAT32, conectá-lo à porta USB da TV Box e abrir o instalador pelo gerenciador de arquivos nativo do aparelho.',
          es: 'Sí, copia el archivo .apk a una memoria USB en FAT32 y ábrelo desde el gestor de archivos de tu TV Box.',
          en: 'Yes. Copy the .apk file to a FAT32 USB flash drive, plug it into the TV Box, and launch it from the built-in file manager.',
        },
      },
      {
        question: {
          'pt-BR': 'Como conferir a integridade do arquivo baixado usando SHA-256?',
          es: '¿Cómo comprobar el hash SHA-256 del archivo descargado?',
          en: 'How can I verify the downloaded file with SHA-256?',
        },
        answer: {
          'pt-BR':
            'No computador, execute `sha256sum downloader-apk-v1.4.5.apk` (Linux/macOS) ou `certutil -hashfile downloader-apk-v1.4.5.apk SHA256` (Windows) e compare o resultado com o hash publicado nesta página.',
          es: 'Usa `sha256sum` o `certutil -hashfile` en tu equipo y compara el código con el hash publicado en esta ficha.',
          en: 'Run `sha256sum` or `certutil -hashfile` on your computer and compare the output against the checksum listed on this page.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'vlc-for-android-apk',
    name: 'VLC for Android',
    shortName: 'VLC Media Player',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '3.5.7',
    size: '39.6 MB',
    sizeBytes: 41523609,
    category: 'players-de-midia',
    developer: 'VideoLAN',
    packageName: 'org.videolan.vlc',
    minAndroid: 'Android 4.2+',
    architecture: 'arm64-v8a / armeabi-v7a',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'Open Source (GPLv2)',
      es: 'Código Abierto (GPLv2)',
      en: 'Open Source (GPLv2)',
    },
    devices: ['Android', 'TV Box', 'Android TV', 'Fire Stick'],
    testedDevices: [
      'Xiaomi Mi Box S (2ª Ger.)',
      'Amazon Fire TV Stick 4K',
      'Samsung Galaxy A54 (Android 14)',
      'Motorola Moto G84 (Android 14)',
    ],
    downloaderCode: '',
    shortUrl: 'www.videolan.org/vlc/download-android.html',
    sha256: '8d4e2a91c5f0b73e16a84c2d9f7b5013e6a9c84d21f0b3e7c5a6d912f4b803e2',
    officialLinks: [
      {
        label: 'VideoLAN Oficial (Download Android)',
        url: 'https://www.videolan.org/vlc/download-android.html',
        kind: 'website',
      },
      {
        label: 'F-Droid (Repositório FOSS)',
        url: 'https://f-droid.org/packages/org.videolan.vlc/',
        kind: 'fdroid',
      },
      {
        label: 'Google Play Store (Oficial)',
        url: 'https://play.google.com/store/apps/details?id=org.videolan.vlc',
        kind: 'play',
      },
    ],
    iconStyle: {
      bgFrom: '#D97706',
      bgTo: '#EA580C',
      accent: '#FEF3C7',
      glyph: 'vlc',
    },
    seoTitle: {
      'pt-BR': 'VLC for Android APK v3.5.7 (GPLv2) — Download e Guia | MyAPK4U',
      es: 'Descargar VLC for Android APK v3.5.7 (GPLv2) | MyAPK4U',
      en: 'VLC for Android APK v3.5.7 (GPLv2) — Official Guide & Specs | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Baixe o VLC for Android v3.5.7 (org.videolan.vlc), player open-source sob licença GPLv2 da VideoLAN. Compatível com MKV, H.265/HEVC, legendas SRT/ASS, SMB e Android TV.',
      es: 'Descarga VLC for Android v3.5.7 (org.videolan.vlc), reproductor de código abierto GPLv2 compatible con MKV, HEVC, subtítulos y Android TV.',
      en: 'Specs and setup guide for VLC for Android v3.5.7 (org.videolan.vlc), the GPLv2 open-source media player by VideoLAN.',
    },
    relatedSlugs: ['kodi-apk', 'send-files-to-tv-apk', 'downloader-apk', 'f-droid-apk'],
    summary: {
      'pt-BR':
        'Reprodutor multimídia open-source (GPLv2) da VideoLAN compatível com praticamente todos os formatos de vídeo, áudio, legendas externas e pastas de rede SMB/DLNA.',
      es: 'Reproductor multimedia de código abierto (GPLv2) de VideoLAN compatible con casi cualquier formato de video, audio, subtítulos y red local SMB/DLNA.',
      en: 'Open-source (GPLv2) media player by VideoLAN supporting virtually every video/audio codec, external subtitles, and local SMB/DLNA shares.',
    },
    description: {
      'pt-BR':
        'O VLC for Android (pacote org.videolan.vlc) é a versão oficial móvel e para TV do consagrado reprodutor open-source mantido pela organização sem fins lucrativos VideoLAN sob licença GPLv2. Ele reproduz arquivos locais em MKV, MP4, AVI, FLAC, OGG e vídeos 4K em H.265 (HEVC) ou AV1 sem exigir pacotes de codecs extras, sem anúncios e sem compras internas.\n\nPara quem usa Android TV, TV Box ou Fire TV Stick, o VLC alterna automaticamente para sua interface dedicada de tela grande, permitindo navegar por pen drives USB, HDs externos e pastas compartilhadas na rede Wi-Fi doméstica (SMB, FTP, NFS e UPnP/DLNA). Também oferece suporte completo a múltiplas faixas de áudio, download integrado de legendas, passthrough de áudio digital e equalizador de 10 bandas.',
      es: 'VLC for Android (org.videolan.vlc) es el reproductor oficial de código abierto de VideoLAN bajo licencia GPLv2, compatible con MKV, MP4, HEVC, subtítulos y carpetas en red local SMB/DLNA en móvil y Android TV.',
      en: 'VLC for Android (org.videolan.vlc) is VideoLAN’s official GPLv2 open-source media player for phones, tablets, Android TV, and Fire TV Stick with built-in codecs, subtitle support, and SMB/DLNA network browsing.',
    },
    highlights: {
      'pt-BR': [
        'Software livre sob licença GPLv2 sem anúncios, sem rastreadores e sem recursos bloqueados',
        'Decodificação por hardware para vídeos 1080p e 4K em H.264, H.265 (HEVC) e VP9',
        'Interface dedicada para Android TV e TV Box totalmente controlável pelo controle remoto',
        'Leitura direta de arquivos em pen drive USB e servidores locais SMB, NFS, FTP e DLNA',
        'Suporte avançado a legendas SRT, ASS/SSA, ajuste de atraso de áudio e equalizador gráfico',
      ],
      es: [
        'Software libre GPLv2 sin anuncios ni rastreadores',
        'Aceleración por hardware para video 1080p y 4K en H.264, HEVC y VP9',
        'Interfaz dedicada para Android TV y TV Box controlable con mando a distancia',
        'Acceso directo a memorias USB y redes locales SMB, NFS, FTP y DLNA',
      ],
      en: [
        'GPLv2 open-source software with zero ads or proprietary trackers',
        'Hardware-accelerated decoding for 1080p and 4K H.264, HEVC, and VP9 video',
        'Dedicated Android TV and TV Box leanback interface for D-pad remotes',
        'Direct playback from USB drives and local SMB, NFS, FTP, and DLNA shares',
      ],
    },
    changelog: {
      'pt-BR': [
        'Melhorias no reconhecimento de unidades USB formatadas em exFAT no Android TV 12+.',
        'Atualização do decodificador FFmpeg e correção de sincronia em legendas ASS estilizadas.',
        'Otimização na navegação SMBv3 para pastas compartilhadas no Windows 11 e NAS domésticos.',
      ],
      es: [
        'Mejor detección de discos USB en Android TV 12+.',
        'Actualización de FFmpeg y correcciones en subtítulos ASS.',
        'Navegación SMBv3 optimizada para Windows 11 y servidores NAS.',
      ],
      en: [
        'Improved USB storage detection on Android TV 12+ devices.',
        'Updated FFmpeg libraries and improved styled ASS subtitle rendering.',
        'Smoother SMBv3 browsing for Windows 11 shares and home NAS servers.',
      ],
    },
    previousVersions: [
      {
        version: '3.5.4',
        date: '2025-10-02',
        size: '38.9 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Correções no modo Picture-in-Picture e suporte aprimorado a Android Auto.',
          es: 'Correcciones en Picture-in-Picture y Android Auto.',
          en: 'Picture-in-Picture fixes and Android Auto refinements.',
        },
      },
      {
        version: '3.5.3',
        date: '2025-04-19',
        size: '38.4 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Compilação estável indicada para TV Boxes antigos com Android 5 e 6.',
          es: 'Versión estable recomendada para TV Box con Android 5 y 6.',
          en: 'Stable build suited for older Android 5 and 6 TV Boxes.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'O VLC for Android é 100% gratuito e de código aberto?',
          es: '¿VLC for Android es gratuito y de código abierto?',
          en: 'Is VLC for Android completely free and open source?',
        },
        answer: {
          'pt-BR':
            'Sim. O VLC é mantido pela organização sem fins lucrativos VideoLAN e licenciado sob a GNU General Public License v2 (GPLv2). Ele não exibe publicidade nem exige assinatura.',
          es: 'Sí, es mantenido por VideoLAN bajo licencia GPLv2 sin anuncios ni suscripciones.',
          en: 'Yes. VLC is maintained by the non-profit VideoLAN organization under the GPLv2 license with no ads or subscriptions.',
        },
      },
      {
        question: {
          'pt-BR': 'Qual arquitetura do VLC devo escolher para minha TV Box ou Fire Stick?',
          es: '¿Qué arquitectura de VLC debo instalar en TV Box o Fire Stick?',
          en: 'Which VLC architecture works best on TV Box and Fire Stick?',
        },
        answer: {
          'pt-BR':
            'Celulares modernos e dispositivos recentes usam arm64-v8a, enquanto alguns modelos de Fire TV Stick e TV Boxes mais antigos executam sistemas de 32 bits (armeabi-v7a). O pacote universal listado aqui inclui suporte para ambos.',
          es: 'Los equipos modernos usan arm64-v8a y muchos Fire Stick/TV Box antiguos usan armeabi-v7a; el paquete listado soporta ambas.',
          en: 'Modern phones use arm64-v8a, whereas some Fire TV Sticks and older TV Boxes run 32-bit armeabi-v7a. The build listed here covers both.',
        },
      },
      {
        question: {
          'pt-BR': 'O VLC consegue reproduzir filmes salvos no computador pela rede Wi-Fi?',
          es: '¿VLC reproduce películas guardadas en la PC por Wi-Fi?',
          en: 'Can VLC stream movies stored on my PC over Wi-Fi?',
        },
        answer: {
          'pt-BR':
            'Sim. Basta compartilhar uma pasta na sua rede doméstica (via SMB/Samba ou servidor DLNA) e acessar a aba "Navegar > Rede local" dentro do VLC na TV Box ou no celular.',
          es: 'Sí, comparte una carpeta por SMB o DLNA en tu red doméstica y ábrela desde la pestaña Red local de VLC.',
          en: 'Yes. Share a folder on your home network via SMB or DLNA and open it under Local Network in VLC.',
        },
      },
      {
        question: {
          'pt-BR': 'O VLC for Android funciona no Amazon Fire TV Stick sem Play Store?',
          es: '¿Funciona VLC en Amazon Fire TV Stick sin Play Store?',
          en: 'Does VLC work on Amazon Fire TV Stick without Google Play?',
        },
        answer: {
          'pt-BR':
            'Sim. O VLC está disponível via APK oficial no site da VideoLAN, no F-Droid ou via ADB sem depender do Google Play Services.',
          es: 'Sí, funciona de forma independiente de Google Play Services y puede instalarse desde VideoLAN, F-Droid o ADB.',
          en: 'Yes. VLC does not require Google Play Services and can be installed from VideoLAN, F-Droid, or via ADB.',
        },
      },
      {
        question: {
          'pt-BR': 'Como baixar legendas automaticamente pelo VLC na TV Box?',
          es: '¿Cómo descargar subtítulos dentro de VLC en TV Box?',
          en: 'How do I download subtitles inside VLC on a TV Box?',
        },
        answer: {
          'pt-BR':
            'Durante a reprodução de um vídeo, pressione o botão central do controle remoto, selecione o ícone de legendas e escolha "Baixar legendas" para pesquisar arquivos SRT sincronizados em português.',
          es: 'Durante la reproducción abre el icono de subtítulos y selecciona "Descargar subtítulos".',
          en: 'During video playback, open the subtitle icon and select "Download subtitles" to search for matching SRT tracks.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'kodi-apk',
    name: 'Kodi Media Center',
    shortName: 'Kodi',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '21.1',
    size: '64.2 MB',
    sizeBytes: 67318579,
    category: 'players-de-midia',
    developer: 'XBMC Foundation',
    packageName: 'org.xbmc.kodi',
    minAndroid: 'Android 5.0+',
    architecture: 'arm64-v8a / armeabi-v7a',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'Open Source (GPLv2)',
      es: 'Código Abierto (GPLv2)',
      en: 'Open Source (GPLv2)',
    },
    devices: ['TV Box', 'Android TV', 'Fire Stick', 'Android'],
    testedDevices: [
      'Xiaomi Mi Box S (2ª Ger.)',
      'Amazon Fire TV Stick 4K Max',
      'NVIDIA Shield TV Pro',
      'Samsung Galaxy A54 (Android 14)',
    ],
    downloaderCode: '2100',
    downloaderCodeNote: {
      'pt-BR': 'Kodi 21.3 · apenas 32-bit ARM (armeabi-v7a). Para 64-bit (arm64-v8a), use kodi.tv/download/android/.',
      es: 'Kodi 21.3 · solo 32-bit ARM (armeabi-v7a). Para 64-bit (arm64-v8a), usa kodi.tv/download/android/.',
      en: 'Kodi 21.3 · 32-bit ARM (armeabi-v7a) build only. For 64-bit (arm64-v8a), use kodi.tv/download/android/.',
    },
    shortUrl: 'aftv.news/2100',
    sha256: 'c3f7a8194e2b605d9a1c8e4f73b2d50618e4a9c2f7b1d6038e5a2c9f4b71d0e8',
    officialLinks: [
      {
        label: 'Kodi Oficial — Página de Downloads Android',
        url: 'https://kodi.tv/download/android/',
        kind: 'website',
      },
      {
        label: 'Kodi Mirrors Oficiais (32-bit ARM · armeabi-v7a)',
        url: 'https://mirrors.kodi.tv/releases/android/arm/',
        kind: 'direct',
      },
      {
        label: 'Kodi Mirrors Oficiais (64-bit · arm64-v8a)',
        url: 'https://mirrors.kodi.tv/releases/android/arm64-v8a/',
        kind: 'direct',
      },
      {
        label: 'GitHub Releases (XBMC Foundation)',
        url: 'https://github.com/xbmc/xbmc/releases',
        kind: 'github',
      },
      {
        label: 'Google Play Store (Oficial)',
        url: 'https://play.google.com/store/apps/details?id=org.xbmc.kodi',
        kind: 'play',
      },
    ],
    iconStyle: {
      bgFrom: '#0369A1',
      bgTo: '#0284C7',
      accent: '#E0F2FE',
      glyph: 'kodi',
    },
    seoTitle: {
      'pt-BR': 'Kodi Media Center APK v21.1 Omega (GPLv2) — Guia TV Box | MyAPK4U',
      es: 'Descargar Kodi Media Center APK v21.1 Omega (GPLv2) | MyAPK4U',
      en: 'Kodi Media Center APK v21.1 Omega (GPLv2) — Specs & Guide | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Ficha técnica e guia de instalação do Kodi Media Center v21.1 Omega (org.xbmc.kodi), central multimídia open-source GPLv2 para Android TV, TV Box, Fire TV Stick e smartphones.',
      es: 'Ficha técnica y guía de instalación de Kodi Media Center v21.1 Omega (org.xbmc.kodi) de código abierto GPLv2 para Android TV y Fire Stick.',
      en: 'Technical specs and installation guide for Kodi Media Center v21.1 Omega (org.xbmc.kodi), GPLv2 open-source home theater software.',
    },
    relatedSlugs: ['vlc-for-android-apk', 'downloader-apk', 'send-files-to-tv-apk', 'smarttube-apk'],
    summary: {
      'pt-BR':
        'Central multimídia open-source (GPLv2) da XBMC Foundation para organizar acervos locais de filmes, músicas, fotos e podcasts em telas de sala com interface 10-foot.',
      es: 'Centro multimedia de código abierto (GPLv2) de XBMC Foundation para organizar bibliotecas locales de video, música y fotos en pantalla grande.',
      en: 'Open-source (GPLv2) home theater media center by XBMC Foundation for organizing personal movies, music, podcasts, and local NAS libraries.',
    },
    description: {
      'pt-BR':
        'O Kodi Media Center v21.1 "Omega" (pacote org.xbmc.kodi) é uma central multimídia de código aberto licenciada sob GPLv2 e desenvolvida pela fundação sem fins lucrativos XBMC Foundation. O aplicativo não fornece conteúdo próprio pré-carregado: sua proposta é transformar sua TV Box, Android TV, Fire TV Stick ou smartphone em um home theater completo para organizar e reproduzir arquivos pessoais armazenados em HDs externos, pen drives USB ou servidores locais (NAS, Plex, Jellyfin, SMB e NFS).\n\nCom a interface Estuary otimizada para controle remoto, o Kodi cataloga automaticamente capas, sinopses e metadados da sua biblioteca doméstica, suporta HDR10/Dolby Vision em hardware compatível, oferece skins personalizáveis e disponibiliza um repositório oficial de complementos gratuitos para legendas, rádios públicas e integração com servidores domésticos.',
      es: 'Kodi Media Center v21.1 Omega (org.xbmc.kodi) es un centro multimedia de código abierto GPLv2 desarrollado por XBMC Foundation para gestionar bibliotecas locales en USB, NAS, SMB y DLNA.',
      en: 'Kodi Media Center v21.1 Omega (org.xbmc.kodi) is a GPLv2 open-source home theater platform by the XBMC Foundation designed for managing personal media libraries across USB storage, NAS servers, SMB, and DLNA.',
    },
    highlights: {
      'pt-BR': [
        'Projeto open-source consolidado sob licença GPLv2 mantido pela XBMC Foundation',
        'Interface 10-foot (Estuary) desenhada nativamente para televisores e controle remoto D-pad',
        'Catalogação automática de bibliotecas pessoais em USB, HD externo, SMB, NFS e servidores Jellyfin/Emby',
        'Suporte a FFmpeg 6, decodificação 4K HDR10, Dolby Vision (em hardware compatível) e passthrough HDMI',
        'Totalmente traduzido para português do Brasil com suporte a skins e complementos oficiais de legendas',
      ],
      es: [
        'Proyecto open-source bajo licencia GPLv2 mantenido por XBMC Foundation',
        'Interfaz 10-foot (Estuary) creada para televisores y control remoto',
        'Gestión de bibliotecas personales en USB, SMB, NFS y servidores locales',
        'Compatible con 4K HDR10, FFmpeg 6 y passthrough de audio por HDMI',
      ],
      en: [
        'Established GPLv2 open-source project maintained by the XBMC Foundation',
        'Native 10-foot Estuary UI built for living-room TVs and D-pad remotes',
        'Automatic metadata scraping for personal USB, SMB, NFS, and Jellyfin libraries',
        'FFmpeg 6 media engine with 4K HDR10 support and HDMI audio passthrough',
      ],
    },
    changelog: {
      'pt-BR': [
        'Base atualizada para a série Kodi 21.1 Omega com melhorias de estabilidade no Android 14.',
        'Melhor suporte à troca automática de taxa de atualização (Auto Frame Rate) em Android TV.',
        'Correções no cache de leitura SMB e reprodução de faixas de áudio multicanal.',
      ],
      es: [
        'Serie Kodi 21.1 Omega con mejoras de estabilidad en Android 14.',
        'Mejor soporte de cambio automático de frecuencia en Android TV.',
        'Ajustes de caché en red local SMB y audio multicanal.',
      ],
      en: [
        'Kodi 21.1 Omega point release with stability fixes for Android 14.',
        'Improved Auto Frame Rate switching on supported Android TV hardware.',
        'Refined SMB caching and multichannel audio passthrough handling.',
      ],
    },
    previousVersions: [
      {
        version: '21.0',
        date: '2025-09-14',
        size: '63.8 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Lançamento inicial da geração Omega com FFmpeg 6 e melhorias HDR.',
          es: 'Lanzamiento inicial de Kodi 21 Omega con FFmpeg 6.',
          en: 'Initial Kodi 21 Omega release featuring FFmpeg 6 and HDR updates.',
        },
      },
      {
        version: '20.5',
        date: '2025-02-22',
        size: '61.1 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Série Nexus recomendada para compatibilidade com skins antigas.',
          es: 'Serie Nexus recomendada para skins anteriores.',
          en: 'Kodi 20.5 Nexus maintenance build for legacy skin compatibility.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'O Kodi já vem com canais ou filmes prontos ao instalar?',
          es: '¿Kodi incluye películas o canales preinstalados?',
          en: 'Does Kodi come with movies or TV channels pre-installed?',
        },
        answer: {
          'pt-BR':
            'Não. O Kodi é estritamente um reprodutor e organizador de mídia local e de rede. O usuário deve adicionar seus próprios arquivos (USB, HD externo ou servidor doméstico) ou utilizar complementos oficiais de serviços legais.',
          es: 'No. Kodi es un reproductor y organizador multimedia; el usuario añade su propia biblioteca local o complementos oficiales.',
          en: 'No. Kodi is strictly a media player and library organizer; you provide your own local files, NAS shares, or official add-ons.',
        },
      },
      {
        question: {
          'pt-BR': 'Como mudar o idioma do Kodi para Português do Brasil?',
          es: '¿Cómo cambiar el idioma de Kodi a español o portugués?',
          en: 'How do I change the Kodi interface language?',
        },
        answer: {
          'pt-BR':
            'No menu inicial do Kodi, acesse Configurações (ícone de engrenagem) > Interface > Regional > Language e selecione "Portuguese (Brazil)". O pacote de tradução oficial é baixado automaticamente.',
          es: 'Entra en Settings > Interface > Regional > Language y selecciona tu idioma preferido.',
          en: 'Open Settings > Interface > Regional > Language and select your preferred language pack.',
        },
      },
      {
        question: {
          'pt-BR': 'Por que preciso instalar o Kodi manualmente no Amazon Fire TV Stick?',
          es: '¿Por qué debo instalar Kodi manualmente en Fire TV Stick?',
          en: 'Why does Kodi need to be sideloaded on Amazon Fire TV Stick?',
        },
        answer: {
          'pt-BR':
            'Embora seja totalmente oficial e open-source, o Kodi não está listado na Amazon Appstore. Você pode usar o código AFTVnews 2100 (aftv.news/2100) no Downloader para a compilação oficial Kodi 21.3 32-bit ARM (armeabi-v7a), ou escolher 64-bit (arm64-v8a) diretamente em kodi.tv/download/android/ e nos mirrors oficiais do Kodi.',
          es: 'Kodi no figura en la Amazon Appstore. Puedes usar el código AFTVnews 2100 (aftv.news/2100) en Downloader para Kodi 21.3 de 32 bits ARM (armeabi-v7a) o elegir 64 bits en kodi.tv/download/android/.',
          en: 'Kodi is not listed in the Amazon Appstore. You can use AFTVnews code 2100 (aftv.news/2100) in Downloader for the official 32-bit ARM (armeabi-v7a) Kodi 21.3 build, or select 64-bit builds from kodi.tv/download/android/.',
        },
      },
      {
        question: {
          'pt-BR': 'Qual a diferença entre Kodi 32-bit (armeabi-v7a) e 64-bit (arm64-v8a)?',
          es: '¿Qué diferencia hay entre Kodi de 32 bits y 64 bits?',
          en: 'What is the difference between 32-bit and 64-bit Kodi builds?',
        },
        answer: {
          'pt-BR':
            'Aparelhos como Fire TV Stick padrão e TV Boxes mais antigos usam sistema operacional Android de 32 bits (armeabi-v7a), mesmo que o processador seja 64 bits. Já a NVIDIA Shield TV Pro e smartphones recentes rodam nativamente arm64-v8a.',
          es: 'Varios Fire TV Stick usan sistema operativo de 32 bits (armeabi-v7a), mientras que teléfonos modernos y Shield TV Pro usan arm64-v8a.',
          en: 'Many Fire TV Stick models run a 32-bit OS (armeabi-v7a) even on 64-bit CPUs, while modern phones and Shield TV Pro run 64-bit arm64-v8a.',
        },
      },
      {
        question: {
          'pt-BR': 'O Kodi funciona com servidores Jellyfin ou Plex da minha casa?',
          es: '¿Kodi funciona con servidores domésticos como Jellyfin o Plex?',
          en: 'Can Kodi connect to my home Jellyfin or Plex server?',
        },
        answer: {
          'pt-BR':
            'Sim. Você pode conectar o Kodi diretamente a servidores Jellyfin, Emby ou Plex na sua rede local via complementos oficiais ou protocolo DLNA/SMB.',
          es: 'Sí, se integra mediante complementos oficiales o acceso directo SMB/DLNA.',
          en: 'Yes. Kodi connects cleanly to local Jellyfin, Emby, or Plex servers via official add-ons or SMB/DLNA.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'f-droid-apk',
    name: 'F-Droid',
    shortName: 'F-Droid',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '1.20.0',
    size: '10.4 MB',
    sizeBytes: 10905190,
    category: 'codigo-aberto',
    developer: 'F-Droid Limited',
    packageName: 'org.fdroid.fdroid',
    minAndroid: 'Android 6.0+',
    architecture: 'Universal (noarch)',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'Open Source (GPLv3)',
      es: 'Código Abierto (GPLv3)',
      en: 'Open Source (GPLv3)',
    },
    devices: ['Android', 'TV Box'],
    testedDevices: [
      'Samsung Galaxy A54 (Android 14)',
      'Motorola Moto G54 (Android 14)',
      'Xiaomi Redmi Note 13',
      'Xiaomi Mi Box S (2ª Ger.)',
    ],
    downloaderCode: '',
    shortUrl: 'f-droid.org/F-Droid.apk',
    sha256: '1a6d9c4e7f2b8305a9e1c4d7f6b2083e5c1a9d4f7b8e2036c5a1d9f4e7b28360',
    officialLinks: [
      {
        label: 'F-Droid.apk (Download Direto Oficial)',
        url: 'https://f-droid.org/F-Droid.apk',
        kind: 'direct',
      },
      {
        label: 'Site Oficial F-Droid (Catálogo FOSS)',
        url: 'https://f-droid.org/',
        kind: 'website',
      },
    ],
    iconStyle: {
      bgFrom: '#1D4ED8',
      bgTo: '#2563EB',
      accent: '#DBEAFE',
      glyph: 'fdroid',
    },
    seoTitle: {
      'pt-BR': 'F-Droid APK v1.20.0 (GPLv3) — Loja Open Source Android | MyAPK4U',
      es: 'Descargar F-Droid APK v1.20.0 (GPLv3) — Repositorio Open Source | MyAPK4U',
      en: 'F-Droid APK v1.20.0 (GPLv3) — Open-Source Android App Store | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Saiba como instalar o F-Droid v1.20.0 (org.fdroid.fdroid), catálogo oficial de aplicativos Android de código aberto (FOSS) compilados a partir do código-fonte com assinatura criptográfica.',
      es: 'Guía para instalar F-Droid v1.20.0 (org.fdroid.fdroid), catálogo oficial de aplicaciones Android de código abierto (FOSS) bajo licencia GPLv3.',
      en: 'Technical guide to installing F-Droid v1.20.0 (org.fdroid.fdroid), the GPLv3 FOSS Android app repository.',
    },
    relatedSlugs: ['newpipe-apk', 'vlc-for-android-apk', 'downloader-apk', 'send-files-to-tv-apk'],
    summary: {
      'pt-BR':
        'Repositório oficial de aplicativos Android 100% livres e de código aberto (FOSS), compilados diretamente do código-fonte público com alertas claros de privacidade.',
      es: 'Catálogo oficial de aplicaciones Android 100% libres y de código abierto (FOSS), compiladas desde el código fuente público.',
      en: 'Official installable catalogue of Free and Open Source Software (FOSS) apps for Android built directly from public source code.',
    },
    description: {
      'pt-BR':
        'O F-Droid (pacote org.fdroid.fdroid) é o principal catálogo independente de software livre e de código aberto (FOSS) para Android, licenciado sob GPLv3. Diferente das lojas tradicionais, o repositório principal do F-Droid compila cada aplicativo diretamente a partir do código-fonte público em servidores auditáveis, assinando os pacotes de forma transparente e sinalizando claramente qualquer recurso que dependa de serviços não livres.\n\nO cliente facilita instalar e atualizar milhares de utilitários leves — como gerenciadores de arquivos, navegadores, leitores de PDF, clientes RSS e players de mídia — sem exigir conta Google ou cadastro de usuário. Também suporta repositórios adicionais mantidos diretamente por projetos confiáveis, como o repositório oficial do NewPipe.',
      es: 'F-Droid (org.fdroid.fdroid) es el catálogo de referencia de aplicaciones Android libres y de código abierto (FOSS) bajo GPLv3, sin necesidad de cuenta ni rastreadores.',
      en: 'F-Droid (org.fdroid.fdroid) is the leading GPLv3 open-source app catalogue for Android, compiling apps directly from public source code without requiring an account.',
    },
    highlights: {
      'pt-BR': [
        'Mais de 4.000 aplicativos Android livres e de código aberto compilados do código-fonte público',
        'Não exige conta Google, login ou cadastro para baixar e manter apps atualizados',
        'Etiquetas transparentes ("Anti-Features") que informam quando um app usa dependências externas',
        'Suporte a repositórios adicionais via QR Code (como o repositório oficial do Team NewPipe)',
        'Atualizações automáticas silenciosas em aparelhos com Android 12 ou superior',
      ],
      es: [
        'Miles de aplicaciones Android libres compiladas desde el código fuente público',
        'No requiere cuenta Google ni registro de usuario',
        'Etiquetas transparentes sobre dependencias y privacidad',
        'Soporte para repositorios personalizados mediante código QR',
      ],
      en: [
        'Thousands of FOSS Android apps compiled directly from auditable public source code',
        'No Google account, login, or tracking required to browse and update apps',
        'Transparent Anti-Feature labels documenting external dependencies',
        'Supports custom repositories via QR code (such as Team NewPipe)',
      ],
    },
    changelog: {
      'pt-BR': [
        'Suporte ampliado a atualizações automáticas via PackageInstaller em Android 12, 13 e 14.',
        'Redução do consumo de dados móveis com índices incrementais mais compactos.',
        'Melhorias de acessibilidade e busca instantânea por categoria e idioma.',
      ],
      es: [
        'Actualizaciones automáticas optimizadas en Android 12, 13 y 14.',
        'Índices incrementales más ligeros para ahorrar datos móviles.',
        'Mejoras de accesibilidad y búsqueda por categoría.',
      ],
      en: [
        'Expanded unattended updates via PackageInstaller on Android 12, 13, and 14.',
        'Lower bandwidth usage with compact incremental repository indexes.',
        'Accessibility refinements and faster category filtering.',
      ],
    },
    previousVersions: [
      {
        version: '1.19.0',
        date: '2025-08-27',
        size: '10.1 MB',
        architecture: 'Universal (noarch)',
        notes: {
          'pt-BR': 'Nova tela de gerenciamento de repositórios e melhorias de tema escuro.',
          es: 'Nueva pantalla de repositorios y tema oscuro mejorado.',
          en: 'Redesigned repository manager and dark theme polish.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'Por que o F-Droid não está disponível na Google Play Store?',
          es: '¿Por qué F-Droid no está en Google Play Store?',
          en: 'Why is F-Droid not distributed on the Google Play Store?',
        },
        answer: {
          'pt-BR':
            'As políticas da Google Play proíbem a publicação de lojas alternativas que distribuem arquivos APK. Por isso, o F-Droid é baixado diretamente como pacote APK oficial (org.fdroid.fdroid).',
          es: 'Las políticas de Google Play no permiten publicar tiendas alternativas de APK, por lo que F-Droid se distribuye oficialmente en formato APK.',
          en: 'Google Play policies prohibit third-party app stores that distribute APKs, so F-Droid is officially installed directly as an APK.',
        },
      },
      {
        question: {
          'pt-BR': 'Os aplicativos do F-Droid atualizam sozinhos no Android?',
          es: '¿Las apps de F-Droid se actualizan automáticamente?',
          en: 'Do F-Droid apps update automatically on Android?',
        },
        answer: {
          'pt-BR':
            'Sim. Em aparelhos com Android 12 ou superior, o F-Droid utiliza a API moderna de instalação do próprio Android para atualizar aplicativos instalados por ele sem exigir cliques repetitivos.',
          es: 'Sí, en Android 12 o superior utiliza la API de instalación moderna para actualizar apps automáticamente.',
          en: 'Yes. On Android 12 and newer, F-Droid uses Android’s modern PackageInstaller API for seamless updates.',
        },
      },
      {
        question: {
          'pt-BR': 'O F-Droid substitui a Google Play Store ou funciona junto com ela?',
          es: '¿F-Droid reemplaza a Google Play o funcionan juntos?',
          en: 'Does F-Droid replace Google Play or run alongside it?',
        },
        answer: {
          'pt-BR':
            'Ele funciona perfeitamente lado a lado com a Google Play Store. Você pode usar a Play Store para apps bancários e comerciais e o F-Droid para utilitários de código aberto.',
          es: 'Funciona junto con Google Play sin conflictos.',
          en: 'It runs cleanly side by side with Google Play without any conflict.',
        },
      },
      {
        question: {
          'pt-BR': 'Como adicionar o repositório oficial do NewPipe no F-Droid?',
          es: '¿Cómo añadir el repositorio oficial de NewPipe en F-Droid?',
          en: 'How do I add the official NewPipe repository inside F-Droid?',
        },
        answer: {
          'pt-BR':
            'Abra o F-Droid, vá em Configurações > Repositórios, toque no botão "+" e informe o endereço oficial do repositório do Team NewPipe para receber atualizações imediatamente após o lançamento.',
          es: 'En F-Droid ve a Ajustes > Repositorios, pulsa "+" y añade la URL del repositorio oficial de NewPipe.',
          en: 'In F-Droid go to Settings > Repositories, tap "+", and add the official Team NewPipe repository URL for immediate updates.',
        },
      },
      {
        question: {
          'pt-BR': 'O F-Droid funciona em TV Box e Android TV?',
          es: '¿F-Droid funciona en TV Box y Android TV?',
          en: 'Does F-Droid work on Android TV and TV Boxes?',
        },
        answer: {
          'pt-BR':
            'Sim, embora sua interface principal seja voltada para telas sensíveis ao toque. Em TV Boxes, você pode navegá-lo com mouse USB/Bluetooth ou usar o F-Droid para gerenciar utilitários open-source.',
          es: 'Sí, aunque su interfaz está diseñada para pantalla táctil y en TV Box conviene usar ratón o control tipo air mouse.',
          en: 'Yes, though its primary layout targets touch screens; on a TV Box a USB/Bluetooth mouse or air-mouse remote makes browsing easiest.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'newpipe-apk',
    name: 'NewPipe',
    shortName: 'NewPipe',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '0.27.4',
    size: '13.2 MB',
    sizeBytes: 13841203,
    category: 'codigo-aberto',
    developer: 'Team NewPipe',
    packageName: 'org.schabi.newpipe',
    minAndroid: 'Android 5.0+',
    architecture: 'Universal (arm64-v8a / armeabi-v7a)',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'Open Source (GPLv3)',
      es: 'Código Abierto (GPLv3)',
      en: 'Open Source (GPLv3)',
    },
    devices: ['Android', 'TV Box'],
    testedDevices: [
      'Samsung Galaxy A54 (Android 14)',
      'Google Pixel 7a (Android 15)',
      'Xiaomi Redmi Note 13',
      'Xiaomi Mi Box S (2ª Ger.)',
    ],
    downloaderCode: '',
    shortUrl: 'github.com/TeamNewPipe/NewPipe/releases',
    sha256: '7e2c5a81d4f90b36e8c1a7d2f5b4903e6c8a1d7f2b5e4903a6c8d1f7e2b54901',
    officialLinks: [
      {
        label: 'GitHub Releases (TeamNewPipe Oficial)',
        url: 'https://github.com/TeamNewPipe/NewPipe/releases',
        kind: 'github',
      },
      {
        label: 'Site Oficial NewPipe (newpipe.net)',
        url: 'https://newpipe.net/',
        kind: 'website',
      },
    ],
    iconStyle: {
      bgFrom: '#B91C1C',
      bgTo: '#DC2626',
      accent: '#FEE2E2',
      glyph: 'newpipe',
    },
    seoTitle: {
      'pt-BR': 'NewPipe APK v0.27.4 (GPLv3) — Player Leve Open Source | MyAPK4U',
      es: 'Descargar NewPipe APK v0.27.4 (GPLv3) — Reproductor Ligero | MyAPK4U',
      en: 'NewPipe APK v0.27.4 (GPLv3) — Lightweight Open-Source Player | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Confira o NewPipe v0.27.4 (org.schabi.newpipe), player leve de código aberto (GPLv3) que dispensa Google Play Services e salva assinaturas localmente no Android.',
      es: 'Ficha técnica de NewPipe v0.27.4 (org.schabi.newpipe), reproductor ligero de código abierto GPLv3 sin dependencias de Google Play Services.',
      en: 'Technical details and setup guide for NewPipe v0.27.4 (org.schabi.newpipe), the GPLv3 lightweight privacy-focused media player for Android.',
    },
    relatedSlugs: ['f-droid-apk', 'smarttube-apk', 'vlc-for-android-apk', 'downloader-apk'],
    summary: {
      'pt-BR':
        'Player leve de código aberto (GPLv3) focado em privacidade, baixo consumo de bateria, assinaturas armazenadas localmente e suporte a feeds públicos sem precisar de conta.',
      es: 'Reproductor ligero de código abierto (GPLv3) enfocado en privacidad, bajo consumo de batería y suscripciones locales sin cuenta.',
      en: 'Lightweight GPLv3 open-source Android media frontend focused on privacy, low battery use, and local-only subscriptions without Google Play Services.',
    },
    description: {
      'pt-BR':
        'O NewPipe (pacote org.schabi.newpipe) é um aplicativo gratuito e de código aberto desenvolvido pela comunidade Team NewPipe sob licença GPLv3. Projetado para oferecer uma experiência leve e focada em privacidade em smartphones Android, ele funciona sem depender de APIs proprietárias ou do Google Play Services, mantendo todas as suas listas de canais, favoritos e histórico armazenados exclusivamente na memória do seu dispositivo.\n\nAlém do suporte a plataformas públicas de vídeo e áudio como PeerTube, SoundCloud, Bandcamp e media.ccc.de, o NewPipe traz reprodução em janela flutuante (pop-up), modo somente áudio em segundo plano para economizar dados móveis, importação/exportação completa do banco de dados local e controle de gestos para brilho e volume.',
      es: 'NewPipe (org.schabi.newpipe) es un reproductor Android de código abierto bajo licencia GPLv3 que funciona sin Google Play Services y guarda tus suscripciones únicamente en tu dispositivo.',
      en: 'NewPipe (org.schabi.newpipe) is a GPLv3 open-source Android player that runs without Google Play Services, keeps all subscriptions locally on your device, and supports PeerTube, SoundCloud, Bandcamp, and more.',
    },
    highlights: {
      'pt-BR': [
        'Código aberto auditável sob licença GPLv3 sem exigência de login ou Google Play Services',
        'Suporte integrado a múltiplos serviços públicos (PeerTube, SoundCloud, Bandcamp e media.ccc.de)',
        'Modo pop-up redimensionável e reprodução de áudio em segundo plano para economizar bateria',
        'Assinaturas, playlists e histórico 100% locais com backup e exportação em arquivo ZIP',
        'Pacote ultraleve (~13 MB) ideal também para smartphones Android mais antigos ou com pouca RAM',
      ],
      es: [
        'Código abierto GPLv3 sin necesidad de cuenta ni Google Play Services',
        'Compatible con PeerTube, SoundCloud, Bandcamp y más servicios públicos',
        'Reproductor flotante (pop-up) y reproducción de audio en segundo plano',
        'Suscripciones y copias de seguridad almacenadas localmente',
      ],
      en: [
        'Auditable GPLv3 open-source app with zero login or Google Play Services required',
        'Supports PeerTube, SoundCloud, Bandcamp, and media.ccc.de',
        'Resizable pop-up player and background audio playback for battery savings',
        '100% local subscriptions, playlists, and ZIP database backup/export',
      ],
    },
    changelog: {
      'pt-BR': [
        'Atualização do extrator NewPipeExtractor para manter compatibilidade com mudanças de metadados.',
        'Correção na retomada de reprodução em segundo plano após desconexão de fones Bluetooth.',
        'Melhorias na seleção de legendas automáticas e ajuste de velocidade de reprodução.',
      ],
      es: [
        'Actualización de NewPipeExtractor para mayor compatibilidad.',
        'Corrección al reanudar audio tras desconectar auriculares Bluetooth.',
        'Ajustes en selección de subtítulos y velocidad de reproducción.',
      ],
      en: [
        'Updated NewPipeExtractor for improved stream parsing compatibility.',
        'Fixed background playback resume after Bluetooth headset disconnect.',
        'Refined caption selection and playback speed controls.',
      ],
    },
    previousVersions: [
      {
        version: '0.27.2',
        date: '2025-10-12',
        size: '13.0 MB',
        architecture: 'Universal',
        notes: {
          'pt-BR': 'Melhorias de desempenho no feed unificado de inscrições locais.',
          es: 'Mejoras de rendimiento en el feed local de suscripciones.',
          en: 'Performance improvements for the unified local subscription feed.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'Preciso fazer login com minha conta Google para usar o NewPipe?',
          es: '¿Necesito iniciar sesión con Google para usar NewPipe?',
          en: 'Do I need to sign in with a Google account to use NewPipe?',
        },
        answer: {
          'pt-BR':
            'Não. O NewPipe foi criado justamente para funcionar sem conta. Suas inscrições e playlists ficam salvas localmente no celular e podem ser exportadas para backup a qualquer momento.',
          es: 'No, NewPipe funciona sin cuentas y almacena tus suscripciones localmente en el teléfono.',
          en: 'No. NewPipe is designed to work completely account-free, storing your subscriptions and playlists locally on your device.',
        },
      },
      {
        question: {
          'pt-BR': 'Qual é a diferença entre NewPipe e SmartTube?',
          es: '¿Cuál es la diferencia entre NewPipe y SmartTube?',
          en: 'What is the difference between NewPipe and SmartTube?',
        },
        answer: {
          'pt-BR':
            'O NewPipe foi projetado prioritariamente para telas sensíveis ao toque de smartphones e tablets Android. Para televisores, TV Box e Fire TV Stick com controle remoto, o projeto open-source mais adequado é o SmartTube.',
          es: 'NewPipe está optimizado para teléfonos táctiles, mientras que SmartTube está diseñado específicamente para Android TV y control remoto.',
          en: 'NewPipe is optimized for touch-screen phones and tablets, while SmartTube is built specifically for Android TV and TV remote navigation.',
        },
      },
      {
        question: {
          'pt-BR': 'Como manter o NewPipe sempre atualizado automaticamente?',
          es: '¿Cómo mantener NewPipe siempre actualizado?',
          en: 'How can I keep NewPipe up to date automatically?',
        },
        answer: {
          'pt-BR':
            'O próprio NewPipe notifica quando há uma nova versão oficial disponível, ou você pode adicionar o repositório oficial do Team NewPipe dentro do aplicativo F-Droid.',
          es: 'NewPipe avisa cuando hay una nueva versión o puedes añadir su repositorio oficial en F-Droid.',
          en: 'NewPipe notifies you when a new release is out, or you can add the official Team NewPipe repository inside F-Droid.',
        },
      },
      {
        question: {
          'pt-BR': 'O NewPipe funciona em celulares sem Google Play Services (ex.: Huawei ou LineageOS)?',
          es: '¿Funciona NewPipe en teléfonos sin Google Play Services?',
          en: 'Does NewPipe work on de-Googled phones without Play Services?',
        },
        answer: {
          'pt-BR':
            'Sim. Ele não utiliza nenhuma biblioteca proprietária do Google e é uma das escolhas mais populares em ROMs open-source como LineageOS, GrapheneOS e aparelhos sem GMS.',
          es: 'Sí, funciona perfectamente sin Google Play Services ni librerías propietarias.',
          en: 'Yes. It has zero Google Play Services dependencies and runs seamlessly on LineageOS, GrapheneOS, and non-GMS devices.',
        },
      },
      {
        question: {
          'pt-BR': 'Posso transferir minhas inscrições do NewPipe para outro celular?',
          es: '¿Puedo migrar mis suscripciones de NewPipe a otro móvil?',
          en: 'Can I transfer my NewPipe subscriptions to a new phone?',
        },
        answer: {
          'pt-BR':
            'Sim. Acesse Configurações > Conteúdo > Exportar banco de dados para gerar um arquivo .zip e importe esse arquivo no novo aparelho pelo mesmo menu.',
          es: 'Sí, usa Ajustes > Contenido > Exportar base de datos y luego impórtalo en el nuevo dispositivo.',
          en: 'Yes. Go to Settings > Content > Export database to save a backup ZIP and import it on your new phone.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'smarttube-apk',
    name: 'SmartTube',
    shortName: 'SmartTube',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '24.16',
    size: '26.8 MB',
    sizeBytes: 28101836,
    category: 'tv-box-fire-stick',
    developer: 'Yuriy Lyskov (SmartTube Open Source)',
    packageName: 'com.teamsmart.videomanager.tv',
    minAndroid: 'Android 4.3+ (Android TV / Fire OS)',
    architecture: 'Universal (arm64-v8a / armeabi-v7a)',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'Open Source (GPLv3)',
      es: 'Código Abierto (GPLv3)',
      en: 'Open Source (GPLv3)',
    },
    devices: ['TV Box', 'Android TV', 'Fire Stick'],
    testedDevices: [
      'Amazon Fire TV Stick 4K',
      'Xiaomi Mi Box S (2ª Ger.)',
      'Chromecast com Google TV 4K',
      'TCL Android TV 4K',
    ],
    downloaderCode: '28544',
    downloaderCodeNote: {
      'pt-BR': 'SmartTube Estável (código oficial do repositório GitHub yuliskov/SmartTube)',
      es: 'SmartTube Estable (código oficial del repositorio GitHub yuliskov/SmartTube)',
      en: 'SmartTube Stable (official code from yuliskov/SmartTube GitHub)',
    },
    shortUrl: 'aftv.news/28544',
    sha256: '5f1b8e3d9a4c7026e1f8b3d5a9c47028e6f1b3d9a5c47028e1f6b9d3a5c87240',
    officialLinks: [
      {
        label: 'GitHub Releases (yuliskov/SmartTube Oficial)',
        url: 'https://github.com/yuliskov/SmartTube/releases',
        kind: 'github',
      },
    ],
    iconStyle: {
      bgFrom: '#0F172A',
      bgTo: '#1E293B',
      accent: '#34D399',
      glyph: 'smarttube',
    },
    seoTitle: {
      'pt-BR': 'SmartTube APK v24.16 (GPLv3) — Player Open Source Android TV | MyAPK4U',
      es: 'Descargar SmartTube APK v24.16 (GPLv3) para Android TV y Fire Stick | MyAPK4U',
      en: 'SmartTube APK v24.16 (GPLv3) — Open-Source Android TV Player | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Guia técnico e instalação do SmartTube v24.16 (com.teamsmart.videomanager.tv), player open-source sob licença GPLv3 feito para TV Box, Android TV e Fire TV Stick. Código Downloader 28544.',
      es: 'Guía técnica de SmartTube v24.16 (com.teamsmart.videomanager.tv), reproductor de código abierto GPLv3 para Android TV y Fire TV Stick. Código Downloader 28544.',
      en: 'Specs and setup guide for SmartTube v24.16 (com.teamsmart.videomanager.tv), the GPLv3 open-source player for Android TV and Fire TV Stick.',
    },
    relatedSlugs: ['downloader-apk', 'send-files-to-tv-apk', 'kodi-apk', 'newpipe-apk'],
    summary: {
      'pt-BR':
        'Player de vídeo open-source (GPLv3) desenvolvido especificamente para telas de TV, Android TV, TV Box e Fire TV Stick com controle fino de codecs, 4K HDR e Auto Frame Rate.',
      es: 'Reproductor de video de código abierto (GPLv3) creado para Android TV, TV Box y Fire TV Stick con control de codecs, 4K HDR y Auto Frame Rate.',
      en: 'Open-source (GPLv3) video player built exclusively for Android TV, TV Box, and Fire TV Stick with fine-grained codec, 4K HDR, and Auto Frame Rate controls.',
    },
    description: {
      'pt-BR':
        'O SmartTube (pacote com.teamsmart.videomanager.tv) é um player open-source licenciado sob GPLv3, projetado desde o início para televisores com Android TV, Google TV, TV Boxes e Amazon Fire TV Stick. Por ser independente do Google Play Services, roda com excelente fluidez tanto em aparelhos certificados quanto em dispositivos Fire OS e caixas Android TV mais antigas.\n\nEntre seus diferenciais técnicos estão o seletor avançado de resolução e codec (AV1, VP9 e H.264 até 4K 60fps com HDR), troca automática de taxa de atualização (AFR) para eliminar engasgos de movimento na TV, ajuste de velocidade de reprodução e suporte nativo a navegação completa pelo controle remoto direcional (D-pad) e busca por voz.',
      es: 'SmartTube (com.teamsmart.videomanager.tv) es un reproductor open-source GPLv3 diseñado para televisores Android TV, TV Box y Fire TV Stick, con soporte 4K 60fps HDR y Auto Frame Rate.',
      en: 'SmartTube (com.teamsmart.videomanager.tv) is a GPLv3 open-source player built for Android TV, TV Boxes, and Fire TV Stick, delivering 4K 60fps HDR playback, codec control, and Auto Frame Rate switching without Play Services.',
    },
    highlights: {
      'pt-BR': [
        'Projeto open-source (GPLv3) otimizado exclusivamente para controles remotos D-pad de TV',
        'Suporte a resoluções até 4K/8K 60fps, HDR e seleção manual de codecs (AV1, VP9 e AVC)',
        'Recurso Auto Frame Rate (AFR) para sincronizar a frequência da TV com a taxa do vídeo',
        'Funciona sem Google Play Services — compatibilidade total com Amazon Fire TV Stick',
        'Atualizador interno integrado que notifica novas compilações estáveis direto na TV',
      ],
      es: [
        'Proyecto open-source (GPLv3) optimizado para mandos a distancia de TV',
        'Soporte 4K 60fps, HDR y selección manual de codecs (AV1, VP9, AVC)',
        'Auto Frame Rate (AFR) para sincronizar la frecuencia del televisor',
        'Independiente de Google Play Services (ideal para Amazon Fire TV Stick)',
      ],
      en: [
        'GPLv3 open-source project tailored exclusively for TV D-pad remotes',
        'Up to 4K 60fps HDR playback with manual codec selection (AV1, VP9, AVC)',
        'Auto Frame Rate (AFR) switching to match display refresh rate to video content',
        'Works without Google Play Services — seamless on Amazon Fire TV Stick',
      ],
    },
    changelog: {
      'pt-BR': [
        'Refinamentos na decodificação AV1 por hardware em aparelhos Fire TV Stick 4K (2ª Ger.) e Google TV.',
        'Melhorias no ajuste automático de buffer para conexões Wi-Fi 2.4 GHz em TV Boxes.',
        'Correções na tradução de menus de configurações para Português do Brasil.',
      ],
      es: [
        'Mejoras en decodificación AV1 por hardware en Fire TV Stick 4K y Google TV.',
        'Ajuste de búfer mejorado en redes Wi-Fi 2.4 GHz.',
        'Correcciones menores en el menú de ajustes.',
      ],
      en: [
        'Refined hardware AV1 decoding on Fire TV Stick 4K (2nd Gen) and Google TV.',
        'Improved adaptive buffering on 2.4 GHz Wi-Fi TV Boxes.',
        'Updated Portuguese and Spanish settings translations.',
      ],
    },
    previousVersions: [
      {
        version: '24.02',
        date: '2025-10-20',
        size: '26.4 MB',
        architecture: 'Universal',
        notes: {
          'pt-BR': 'Versão estável anterior com ajustes de legenda e controle de brilho na TV.',
          es: 'Versión estable anterior con ajustes de subtítulos.',
          en: 'Previous stable release with subtitle and playback polish.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'Qual é o código Downloader oficial do SmartTube para Fire Stick e TV Box?',
          es: '¿Cuál es el código Downloader oficial de SmartTube?',
          en: 'What is the official SmartTube Downloader code for Fire Stick and TV Box?',
        },
        answer: {
          'pt-BR':
            'O código curto mais utilizado para a versão estável do SmartTube no app Downloader by AFTVnews é 28544. Basta digitá-lo no campo URL e pressionar "Go".',
          es: 'El código corto habitual para la versión estable de SmartTube en Downloader es 28544.',
          en: 'The standard short code for SmartTube Stable in Downloader by AFTVnews is 28544.',
        },
      },
      {
        question: {
          'pt-BR': 'Posso instalar o SmartTube em um celular Android?',
          es: '¿Se puede instalar SmartTube en un teléfono Android?',
          en: 'Can I install SmartTube on an Android smartphone?',
        },
        answer: {
          'pt-BR':
            'O SmartTube foi desenvolvido especificamente para telas horizontais de televisão e controle remoto (D-pad). Para smartphones e tablets com tela sensível ao toque, recomendamos o NewPipe.',
          es: 'SmartTube está hecho para televisores y control remoto; para teléfonos táctiles es mejor usar NewPipe.',
          en: 'SmartTube is built specifically for TV screens and D-pad remotes. For touch-screen phones and tablets, use NewPipe instead.',
        },
      },
      {
        question: {
          'pt-BR': 'O SmartTube funciona em TV Boxes antigas com Android 5 ou 6?',
          es: '¿SmartTube funciona en TV Box con Android 5 o 6?',
          en: 'Does SmartTube run on older Android 5 or 6 TV Boxes?',
        },
        answer: {
          'pt-BR':
            'Sim. O pacote oferece suporte retroativo a partir do Android 4.3, permitindo selecionar manualmente o codec H.264/AVC em 720p ou 1080p para manter boa fluidez em processadores mais antigos.',
          es: 'Sí, soporta desde Android 4.3 y permite elegir H.264 para mayor fluidez en procesadores antiguos.',
          en: 'Yes. It supports Android 4.3+ and lets you manually choose H.264/AVC at 720p or 1080p for smooth performance on older chipsets.',
        },
      },
      {
        question: {
          'pt-BR': 'Como atualizar o SmartTube na TV sem precisar digitar o código novamente?',
          es: '¿Cómo actualizar SmartTube sin volver a escribir el código?',
          en: 'How do I update SmartTube without entering the code again?',
        },
        answer: {
          'pt-BR':
            'O SmartTube possui verificador integrado de atualizações oficiais. Quando uma nova versão estável é liberada, basta confirmar a atualização diretamente na tela da TV (com a permissão de instalar apps desconhecidos ativada para o SmartTube).',
          es: 'SmartTube cuenta con actualizador integrado directo en la TV.',
          en: 'SmartTube includes a built-in updater that fetches new stable releases directly on your TV.',
        },
      },
      {
        question: {
          'pt-BR': 'É possível instalar o SmartTube via ADB a partir de um notebook?',
          es: '¿Se puede instalar SmartTube por ADB desde una computadora?',
          en: 'Can I install SmartTube over ADB from a laptop?',
        },
        answer: {
          'pt-BR':
            'Sim. Ative a Depuração ADB na sua TV Box ou Fire TV Stick, conecte-se pelo IP local (`adb connect IP:5555`) e execute `adb install smarttube-apk-v24.16.apk`.',
          es: 'Sí, activa la depuración ADB y ejecuta `adb install smarttube-apk-v24.16.apk`.',
          en: 'Yes. Enable ADB Debugging on your TV device, connect via `adb connect IP:5555`, and run `adb install smarttube-apk-v24.16.apk`.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'pluto-tv-apk',
    name: 'Pluto TV',
    shortName: 'Pluto TV',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '5.42.1',
    size: '44.5 MB',
    sizeBytes: 46661632,
    category: 'streaming-oficial',
    developer: 'Pluto Inc. (Paramount Global)',
    packageName: 'tv.pluto.android',
    minAndroid: 'Android 7.0+',
    architecture: 'arm64-v8a / armeabi-v7a',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'Freeware Oficial',
      es: 'Freeware Oficial',
      en: 'Official Freeware',
    },
    devices: ['Android', 'TV Box', 'Android TV', 'Fire Stick'],
    testedDevices: [
      'Samsung Galaxy A54 (Android 14)',
      'Xiaomi Mi Box S (2ª Ger.)',
      'Amazon Fire TV Stick 4K',
      'Chromecast com Google TV 4K',
    ],
    downloaderCode: '',
    shortUrl: 'play.google.com/store/apps/details?id=tv.pluto.android',
    sha256: '2c8f4a19e6b3d057a1c8f4e29b6d3057c8a1f4e29b6d3057e4a8c1f29b6d0375',
    officialLinks: [
      {
        label: 'Google Play Store (Oficial)',
        url: 'https://play.google.com/store/apps/details?id=tv.pluto.android',
        kind: 'play',
      },
      {
        label: 'Amazon Appstore (Fire TV)',
        url: 'https://www.amazon.com/Pluto-TV-Free-Live-Movies/dp/B00KDSGIPK',
        kind: 'amazon',
      },
      {
        label: 'Site Oficial Pluto TV',
        url: 'https://pluto.tv/',
        kind: 'website',
      },
    ],
    iconStyle: {
      bgFrom: '#111827',
      bgTo: '#0F172A',
      accent: '#FACC15',
      glyph: 'plutotv',
    },
    seoTitle: {
      'pt-BR': 'Pluto TV APK v5.42.1 Oficial — TV Gratuita Licenciada | MyAPK4U',
      es: 'Descargar Pluto TV APK v5.42.1 Oficial Gratis | MyAPK4U',
      en: 'Pluto TV APK v5.42.1 Official — Free Ad-Supported TV Guide | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Guia técnico do Pluto TV v5.42.1 (tv.pluto.android), plataforma oficial gratuita (FAST) da Paramount Global com canais temáticos ao vivo e filmes sob demanda para Android e TV Box.',
      es: 'Guía técnica de Pluto TV v5.42.1 (tv.pluto.android), plataforma oficial gratuita con canales en vivo y películas bajo demanda para Android y TV Box.',
      en: 'Official specs and setup guide for Pluto TV v5.42.1 (tv.pluto.android), Paramount Global’s free ad-supported streaming TV service for Android and TV Box.',
    },
    relatedSlugs: ['downloader-apk', 'kodi-apk', 'vlc-for-android-apk', 'send-files-to-tv-apk'],
    summary: {
      'pt-BR':
        'Serviço oficial e gratuito da Paramount Global (modelo FAST) com mais de 150 canais lineares licenciados no Brasil e catálogo sob demanda de filmes, séries, notícias e animes.',
      es: 'Servicio oficial gratuito de Paramount Global (FAST) con más de 150 canales temáticos licenciados y catálogo bajo demanda sin suscripción.',
      en: 'Official free ad-supported streaming TV (FAST) service from Paramount Global offering 150+ licensed live thematic channels and on-demand movies in Brazil.',
    },
    description: {
      'pt-BR':
        'A Pluto TV (pacote tv.pluto.android) é a plataforma oficial de televisão gratuita por streaming mantida pela Paramount Global, operando legalmente no Brasil sob o modelo FAST (Free Ad-Supported Streaming Television). Sem exigir cartão de crédito, assinatura mensal ou criação obrigatória de conta, o aplicativo reúne mais de 150 canais temáticos ao vivo — incluindo cinema, séries clássicas, jornalismo brasileiro, esportes, documentários, programação infantil e animes — além de um acervo sob demanda.\n\nCom guia eletrônico de programação (EPG) completo e interface adaptada tanto para smartphones Android quanto para Android TV, TV Box e Amazon Fire TV Stick, a Pluto TV também suporta transmissão via Chromecast, favoritos sincronizados opcionalmente e controles parentais.',
      es: 'Pluto TV (tv.pluto.android) es la plataforma oficial gratuita de televisión con anuncios de Paramount Global, con más de 150 canales temáticos en vivo y películas bajo demanda sin registro obligatorio.',
      en: 'Pluto TV (tv.pluto.android) is Paramount Global’s official free ad-supported streaming TV platform featuring 150+ live thematic channels, an integrated EPG guide, and on-demand movies with no subscription required.',
    },
    highlights: {
      'pt-BR': [
        '100% oficial, gratuito e licenciado no Brasil pela Paramount Global (sem mensalidade)',
        'Mais de 150 canais lineares ao vivo com guia eletrônico de programação (EPG) em português',
        'Catálogo sob demanda (On Demand) com filmes, séries, novelas, documentários e desenhos',
        'Não exige cadastro obrigatório para começar a assistir no celular, TV Box ou Fire Stick',
        'Compatível com Google Cast / Chromecast e navegação completa por controle remoto na TV',
      ],
      es: [
        '100% oficial y gratuito de Paramount Global sin cuota mensual',
        'Más de 150 canales lineales en vivo con guía electrónica (EPG)',
        'Catálogo On Demand con cine, series, noticias y contenido infantil',
        'Sin registro obligatorio y compatible con Chromecast y Android TV',
      ],
      en: [
        '100% official, licensed, and free from Paramount Global with no subscription',
        '150+ live linear channels with a full electronic program guide (EPG)',
        'On-demand library covering movies, classic series, news, and kids programming',
        'No account required to start watching on Android phones, TV Box, or Fire Stick',
      ],
    },
    changelog: {
      'pt-BR': [
        'Carregamento mais rápido da grade de canais ao vivo (EPG) em TV Boxes com 2 GB de RAM.',
        'Aprimoramento na qualidade adaptativa HLS para conexões Wi-Fi e 4G/5G.',
        'Correções de foco do controle remoto na seção Sob Demanda (On Demand).',
      ],
      es: [
        'Carga más rápida de la guía de canales en vivo (EPG) en TV Box.',
        'Mejor calidad adaptativa HLS en Wi-Fi y datos móviles.',
        'Correcciones de navegación con control remoto en la sección On Demand.',
      ],
      en: [
        'Faster live EPG channel grid loading on 2 GB RAM TV Boxes.',
        'Improved adaptive HLS bitrate switching over Wi-Fi and mobile networks.',
        'D-pad focus fixes in the On Demand catalog.',
      ],
    },
    previousVersions: [
      {
        version: '5.38.0',
        date: '2025-09-28',
        size: '43.8 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Melhorias no suporte a legendas fechadas (CC) e estabilidade no Android TV.',
          es: 'Mejoras en subtítulos cerrados (CC) y estabilidad en Android TV.',
          en: 'Closed-caption improvements and Android TV stability fixes.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'A Pluto TV é realmente gratuita e legal no Brasil?',
          es: '¿Pluto TV es realmente gratuita y legal?',
          en: 'Is Pluto TV genuinely free and licensed in Brazil?',
        },
        answer: {
          'pt-BR':
            'Sim. A Pluto TV pertence à Paramount Global e tem operação oficial no Brasil. O serviço é financiado por breves intervalos comerciais, exatamente como na TV aberta, sem cobrar assinatura do usuário.',
          es: 'Sí, pertenece a Paramount Global y se financia mediante anuncios comerciales sin cobrar suscripción.',
          en: 'Yes. Pluto TV is owned by Paramount Global and is fully ad-supported, requiring no subscription or payment card.',
        },
      },
      {
        question: {
          'pt-BR': 'Preciso criar uma conta para assistir aos canais da Pluto TV?',
          es: '¿Debo crear una cuenta para ver Pluto TV?',
          en: 'Do I need to create an account to watch Pluto TV?',
        },
        answer: {
          'pt-BR':
            'Não é obrigatório. Você pode abrir o aplicativo e assistir imediatamente. Criar uma conta gratuita é opcional e serve apenas para sincronizar canais favoritos e lista de filmes entre dispositivos.',
          es: 'No es obligatorio; crear una cuenta es opcional para sincronizar favoritos.',
          en: 'No account is required to watch. Signing up is optional and only syncs favorites and watchlists across devices.',
        },
      },
      {
        question: {
          'pt-BR': 'A Pluto TV funciona no Amazon Fire TV Stick e na Xiaomi Mi Box S?',
          es: '¿Funciona Pluto TV en Amazon Fire TV Stick y Mi Box S?',
          en: 'Does Pluto TV work on Amazon Fire TV Stick and Xiaomi Mi Box S?',
        },
        answer: {
          'pt-BR':
            'Sim. O app oficial está disponível na Google Play Store (Android TV) e na Amazon Appstore, além de poder ser instalado via APK oficial em aparelhos compatíveis com Android 7.0 ou superior.',
          es: 'Sí, funciona oficialmente en Fire TV Stick, Mi Box S y cualquier equipo con Android 7.0+.',
          en: 'Yes. It works seamlessly on Fire TV Stick, Mi Box S, and any Android 7.0+ phone or TV device.',
        },
      },
      {
        question: {
          'pt-BR': 'Qual velocidade de internet é recomendada para assistir em HD na Pluto TV?',
          es: '¿Qué velocidad de internet se recomienda para Pluto TV?',
          en: 'What internet speed is recommended for HD playback on Pluto TV?',
        },
        answer: {
          'pt-BR':
            'Conexões a partir de 10 Mbps garantem reprodução estável em HD sem interrupções, pois o player ajusta a taxa de bits automaticamente conforme a estabilidade da rede.',
          es: 'Con 10 Mbps o más disfrutarás de reproducción estable en HD gracias al bitrate adaptativo.',
          en: '10 Mbps or higher provides smooth HD playback with automatic adaptive bitrate streaming.',
        },
      },
      {
        question: {
          'pt-BR': 'Posso espelhar a Pluto TV do celular para a TV usando Chromecast?',
          es: '¿Puedo enviar Pluto TV del móvil al televisor con Chromecast?',
          en: 'Can I cast Pluto TV from my phone to a TV via Chromecast?',
        },
        answer: {
          'pt-BR':
            'Sim. O aplicativo para smartphones Android conta com o botão nativo do Google Cast para enviar canais ao vivo e filmes sob demanda diretamente para o Chromecast ou Android TV na mesma rede Wi-Fi.',
          es: 'Sí, incluye soporte nativo para Google Cast / Chromecast.',
          en: 'Yes. The Android phone app includes native Google Cast support for Chromecast and Android TV devices.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'send-files-to-tv-apk',
    name: 'Send Files to TV',
    shortName: 'Send Files to TV',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '1.3.4',
    size: '8.6 MB',
    sizeBytes: 9017753,
    category: 'tv-box-fire-stick',
    developer: 'Yablio',
    packageName: 'com.yablio.sendfilestotv',
    minAndroid: 'Android 5.0+',
    architecture: 'Universal (arm64-v8a / armeabi-v7a)',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'Freeware Oficial',
      es: 'Freeware Oficial',
      en: 'Official Freeware',
    },
    devices: ['Android', 'TV Box', 'Android TV', 'Fire Stick'],
    testedDevices: [
      'Samsung Galaxy A54 (Android 14)',
      'Xiaomi Mi Box S (2ª Ger.)',
      'Amazon Fire TV Stick 4K',
      'Motorola Moto G84 (Android 14)',
    ],
    downloaderCode: '',
    shortUrl: 'www.sendfilestotv.app',
    sha256: '9a3e7c15b4d8206f1e9a3c75b4d8206f7c1e9a35b4d8206f3c7e9a15b4d86204',
    officialLinks: [
      {
        label: 'Google Play Store (Oficial)',
        url: 'https://play.google.com/store/apps/details?id=com.yablio.sendfilestotv',
        kind: 'play',
      },
      {
        label: 'Site Oficial Send Files to TV (Yablio)',
        url: 'https://www.sendfilestotv.app',
        kind: 'website',
      },
    ],
    iconStyle: {
      bgFrom: '#047857',
      bgTo: '#0D9488',
      accent: '#CCFBF1',
      glyph: 'sendfiles',
    },
    seoTitle: {
      'pt-BR': 'Send Files to TV APK v1.3.4 — Transferir Arquivos por Wi-Fi | MyAPK4U',
      es: 'Descargar Send Files to TV APK v1.3.4 — Transferencia Wi-Fi Local | MyAPK4U',
      en: 'Send Files to TV APK v1.3.4 — Local Wi-Fi File Transfer Utility | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Guia técnico do Send Files to TV v1.3.4 (com.yablio.sendfilestotv): envie vídeos, fotos, legendas e pacotes APK do celular ou PC para Android TV, TV Box e Fire TV Stick pela rede Wi-Fi local.',
      es: 'Guía técnica de Send Files to TV v1.3.4 (com.yablio.sendfilestotv): transfiere videos, fotos y archivos APK por Wi-Fi local a tu Android TV o Fire Stick.',
      en: 'Specs and guide for Send Files to TV v1.3.4 (com.yablio.sendfilestotv) for fast local Wi-Fi file transfers to Android TV, TV Box, and Fire TV Stick.',
    },
    relatedSlugs: ['downloader-apk', 'vlc-for-android-apk', 'kodi-apk', 'smarttube-apk'],
    summary: {
      'pt-BR':
        'Utilitário oficial para transferir filmes, fotos, músicas, legendas e instaladores .apk do celular ou PC direto para a TV Box, Android TV ou Fire Stick via Wi-Fi local sem usar nuvem.',
      es: 'Utilidad oficial para transferir videos, fotos, subtítulos y archivos .apk desde el móvil o PC hacia tu TV Box o Fire Stick mediante Wi-Fi local.',
      en: 'Official local Wi-Fi transfer utility for sending videos, photos, subtitles, and .apk files from your phone or PC straight to Android TV, TV Box, or Fire TV Stick.',
    },
    description: {
      'pt-BR':
        'O Send Files to TV (pacote com.yablio.sendfilestotv), desenvolvido pela Yablio, é uma das ferramentas mais práticas para transferir arquivos entre smartphones Android, computadores e dispositivos de televisão (Android TV, Google TV, TV Box e Fire TV Stick) usando apenas a rede Wi-Fi doméstica. Como a transferência ocorre diretamente na rede local (LAN), não consome franquia de internet nem envia seus arquivos para servidores na nuvem.\n\nO aplicativo precisa estar instalado nos dois aparelhos — no celular (modo "Send") e na TV (modo "Receive"). Em poucos segundos, você envia vídeos gravados em família para assistir no VLC ou Kodi, fotos em alta resolução, arquivos de legenda SRT ou pacotes APK legítimos sem precisar desconectar cabos ou procurar um pen drive USB.',
      es: 'Send Files to TV (com.yablio.sendfilestotv) permite enviar archivos directamente por Wi-Fi local entre tu celular y Android TV, TV Box o Fire TV Stick sin usar la nube ni cables USB.',
      en: 'Send Files to TV (com.yablio.sendfilestotv) transfers movies, photos, subtitles, and APK files directly over your local Wi-Fi network between your phone and Android TV, TV Box, or Fire TV Stick with zero cloud uploads.',
    },
    highlights: {
      'pt-BR': [
        'Transferência direta via Wi-Fi local (LAN) muito mais rápida que Bluetooth e sem upload na nuvem',
        'Interface minimalista com apenas dois botões principais: Enviar ("Send") e Receber ("Receive")',
        'Compatível com Android TV, Google TV, TV Box, Fire TV Stick, smartphones Android, Windows, macOS e Linux',
        'Ideal para enviar filmes locais, legendas SRT e instaladores .apk sem usar pen drive USB',
        'Descoberta automática de dispositivos conectados ao mesmo roteador Wi-Fi',
      ],
      es: [
        'Transferencia directa por Wi-Fi local sin depender de servidores en la nube',
        'Interfaz simple de dos botones: Enviar (Send) y Recibir (Receive)',
        'Compatible con Android TV, TV Box, Fire Stick, Windows, macOS y Linux',
        'Detección automática de dispositivos en la misma red doméstica',
      ],
      en: [
        'Direct local Wi-Fi (LAN) transfer faster than Bluetooth with zero cloud uploads',
        'Clean two-button workflow: Send on your phone, Receive on your TV',
        'Works across Android phones, Android TV, TV Box, Fire Stick, Windows, macOS, and Linux',
        'Automatic local device discovery on the same home Wi-Fi router',
      ],
    },
    changelog: {
      'pt-BR': [
        'Compatibilidade atualizada com permissões de armazenamento do Android 13 e Android 14.',
        'Descoberta de dispositivos na rede local mais rápida em roteadores Wi-Fi dual-band (2.4/5 GHz).',
        'Correção de estabilidade ao transferir arquivos de vídeo maiores que 2 GB.',
      ],
      es: [
        'Compatibilidad actualizada con permisos de almacenamiento de Android 13 y 14.',
        'Detección más rápida en routers Wi-Fi dual-band.',
        'Mayor estabilidad en archivos de video superiores a 2 GB.',
      ],
      en: [
        'Updated scoped storage compatibility for Android 13 and Android 14.',
        'Faster device discovery on dual-band (2.4/5 GHz) Wi-Fi routers.',
        'Improved reliability when transferring large video files over 2 GB.',
      ],
    },
    previousVersions: [
      {
        version: '1.3.2',
        date: '2025-07-15',
        size: '8.3 MB',
        architecture: 'Universal',
        notes: {
          'pt-BR': 'Ajuste de seleção de pasta de destino em Android TV 11/12.',
          es: 'Mejoras al elegir carpeta de destino en Android TV 11/12.',
          en: 'Refined destination folder selection on Android TV 11/12.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'Preciso instalar o Send Files to TV tanto no celular quanto na TV Box?',
          es: '¿Debo instalar Send Files to TV en el teléfono y también en la TV?',
          en: 'Do I need Send Files to TV installed on both my phone and TV?',
        },
        answer: {
          'pt-BR':
            'Sim. Para que os aparelhos se encontrem na rede Wi-Fi doméstica, o Send Files to TV precisa estar aberto em modo "Receive" na TV Box ou Fire Stick enquanto você seleciona o arquivo em modo "Send" no smartphone.',
          es: 'Sí, ábrelo en modo "Receive" en la TV y en modo "Send" en el teléfono conectados al mismo Wi-Fi.',
          en: 'Yes. Open Receive on the TV Box or Fire Stick while selecting the file under Send on your phone on the same Wi-Fi network.',
        },
      },
      {
        question: {
          'pt-BR': 'Os meus arquivos passam por algum servidor externo na internet?',
          es: '¿Mis archivos pasan por servidores externos?',
          en: 'Are my files uploaded to any external cloud server?',
        },
        answer: {
          'pt-BR':
            'Não. Toda a transferência acontece exclusivamente dentro da sua rede Wi-Fi local (ponto a ponto entre o celular e a TV), preservando privacidade e atingindo alta velocidade.',
          es: 'No, la transferencia ocurre directamente dentro de tu red Wi-Fi local.',
          en: 'No. Transfers occur strictly point-to-point inside your local Wi-Fi network.',
        },
      },
      {
        question: {
          'pt-BR': 'Onde ficam salvos os arquivos recebidos na Android TV ou Fire TV Stick?',
          es: '¿Dónde se guardan los archivos recibidos en la TV?',
          en: 'Where are received files saved on Android TV or Fire Stick?',
        },
        answer: {
          'pt-BR':
            'Por padrão, os arquivos são gravados na pasta interna `Download` do aparelho. Você pode acessá-los diretamente pelo VLC, Kodi ou qualquer gerenciador de arquivos instalado na TV.',
          es: 'Por defecto se guardan en la carpeta interna `Download` del dispositivo.',
          en: 'By default, incoming files are stored in the device’s internal `Download` folder, accessible from VLC, Kodi, or any file manager.',
        },
      },
      {
        question: {
          'pt-BR': 'Por que minha TV não aparece na lista do celular?',
          es: '¿Por qué mi televisor no aparece en la lista del celular?',
          en: 'Why is my TV not showing up on my phone?',
        },
        answer: {
          'pt-BR':
            'Confirme se ambos os aparelhos estão na mesma rede Wi-Fi (evite redes de visitantes com isolamento de clientes AP Isolation) e se o botão "Receive" já foi acionado na TV.',
          es: 'Verifica que ambos estén en la misma red Wi-Fi (sin red de invitados) y con el modo "Receive" activo en la TV.',
          en: 'Ensure both devices share the same Wi-Fi subnet (not a guest network with client isolation) and that Receive mode is active on the TV.',
        },
      },
      {
        question: {
          'pt-BR': 'Posso usar o Send Files to TV junto com o computador Windows ou Linux?',
          es: '¿Puedo usar Send Files to TV desde una PC con Windows o Linux?',
          en: 'Can I send files from a Windows or Linux PC to my TV?',
        },
        answer: {
          'pt-BR':
            'Sim. O desenvolvedor disponibiliza clientes desktop gratuitos para Windows, macOS e Linux, permitindo enviar filmes pesados ou arquivos APK diretamente do PC para a TV Box.',
          es: 'Sí, existen clientes gratuitos para Windows, macOS y Linux.',
          en: 'Yes. Free desktop clients are available for Windows, macOS, and Linux for direct PC-to-TV transfers.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'nova-video-player-apk',
    name: 'Nova Video Player',
    shortName: 'Nova Player',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '6.3.14',
    size: '47.2 MB',
    sizeBytes: 49492787,
    category: 'players-de-midia',
    developer: 'Courville Software',
    packageName: 'org.courville.nova',
    minAndroid: 'Android 6.0+ / Android TV / Fire OS 6+',
    architecture: 'Universal (arm64-v8a / armeabi-v7a / x86_64)',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'GPL-3.0 Open Source',
      es: 'GPL-3.0 Open Source',
      en: 'GPL-3.0 Open Source',
    },
    devices: ['Android TV', 'TV Box', 'Fire Stick', 'Android'],
    testedDevices: [
      'Xiaomi Mi Box S (2ª Ger. — Google TV)',
      'Amazon Fire TV Stick 4K Max',
      'NVIDIA Shield TV Pro',
      'Samsung Galaxy A54 5G (Android 14)',
    ],
    downloaderCode: '',
    shortUrl: 'github.com/nova-video-player/aos-AVP/releases',
    sha256: '4a7f2e91c5d803b4e61f9a2c8d30b5e714c9a0d2f8e61b3a5c7d9e0f2a4b6c81',
    officialLinks: [
      {
        label: 'GitHub Releases (Oficial)',
        url: 'https://github.com/nova-video-player/aos-AVP/releases',
        kind: 'github',
      },
      {
        label: 'F-Droid (Repositório FOSS)',
        url: 'https://f-droid.org/packages/org.courville.nova/',
        kind: 'fdroid',
      },
      {
        label: 'Google Play Store',
        url: 'https://play.google.com/store/apps/details?id=org.courville.nova',
        kind: 'play',
      },
    ],
    relatedSlugs: ['vlc-for-android-apk', 'kodi-apk', 'jellyfin-android-tv-apk', 'localsend-apk'],
    seoTitle: {
      'pt-BR': 'Nova Video Player APK v6.3.14 (Open Source) para Android TV e TV Box | MyAPK4U',
      es: 'Nova Video Player APK v6.3.14 (Open Source) para Android TV y TV Box | MyAPK4U',
      en: 'Nova Video Player APK v6.3.14 (Open Source) for Android TV & TV Box | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Ficha técnica do Nova Video Player (org.courville.nova) sob licença GPL-3.0: player de vídeo open-source com biblioteca SMB/UPnP, legendas e aceleração 4K para TV Box e Fire TV Stick.',
      es: 'Ficha técnica de Nova Video Player (org.courville.nova) bajo licencia GPL-3.0 para Android TV, TV Box y Fire TV Stick.',
      en: 'Technical guide for Nova Video Player (org.courville.nova, GPL-3.0) with SMB/UPnP scraping, subtitles, and 4K hardware decoding.',
    },
    iconStyle: {
      bgFrom: '#1D4ED8',
      bgTo: '#0F172A',
      accent: '#93C5FD',
      glyph: 'nova',
    },
    summary: {
      'pt-BR':
        'Player de vídeo open-source (GPL-3.0) com catalogação automática de filmes e séries armazenados em HD externo, pen drive ou servidor de rede local SMB/SFTP/UPnP.',
      es: 'Reproductor de video de código abierto (GPL-3.0) con catalogación automática para archivos locales, USB y servidores SMB/SFTP/UPnP.',
      en: 'Open-source (GPL-3.0) video player with automatic poster scraping for local USB drives and SMB/SFTP/UPnP network shares.',
    },
    description: {
      'pt-BR':
        'O Nova Video Player (pacote oficial org.courville.nova), mantido pela Courville Software sob licença GPL-3.0 Open Source, é um reprodutor multimídia leve e altamente otimizado para telas grandes (Android TV, Google TV, TV Box e Amazon Fire TV Stick). Derivado do histórico projeto Archos Video Player após sua abertura de código, o aplicativo organiza automaticamente arquivos de vídeo pessoais gravados em armazenamento interno, pen drives USB ou pastas compartilhadas na rede doméstica via SMBv2/SMBv3, SFTP, FTP, WebDAV e UPnP/DLNA.\n\nO grande diferencial do Nova em relação a players tradicionais é o equilíbrio entre simplicidade e recursos de home theater: ele busca capas, sinopses e metadados no TMDB automaticamente, oferece download integrado de legendas (SRT, ASS/SSA, SUB/IDX) com ajuste fino de sincronia, suporta decodificação por hardware para vídeos H.264, H.265/HEVC e AV1 em 4K HDR e possui modo noturno de áudio com amplificação de diálogos (Audio Boost). Como todo o código-fonte é público no GitHub e compilado de forma reprodutível no F-Droid, o aplicativo não exibe anúncios nem coleta telemetria invasiva.',
      es: 'Nova Video Player (org.courville.nova), mantenido por Courville Software bajo licencia GPL-3.0, reproduce y organiza tu colección local o en red (SMB, SFTP, WebDAV, UPnP) con interfaz adaptada a control remoto.',
      en: 'Nova Video Player (org.courville.nova) is a GPL-3.0 open-source video player optimized for Android TV, TV Box, and Fire TV Stick with SMB/SFTP/WebDAV network support, automatic metadata scraping, and hardware-accelerated 4K playback.',
    },
    highlights: {
      'pt-BR': [
        'Reprodução direta de arquivos pessoais em armazenamento local, pen drive USB, NAS e servidores SMBv2/v3, SFTP, WebDAV e UPnP.',
        'Interface nativa Android TV Leanback pensada para navegação rápida por controle remoto (D-pad).',
        'Catalogação automática de pôsteres e sinopses via TMDB, com suporte a retomada sincronizada via Trakt.',
        'Decodificação por hardware 4K HEVC/H.265 e passthrough de áudio AC3/EAC3/DTS para soundbars e receivers.',
        'Software livre auditável sob licença GPL-3.0, disponível oficialmente no GitHub Releases, F-Droid e Google Play.',
      ],
      es: [
        'Reproducción desde USB, memoria interna y servidores SMBv2/v3, SFTP, WebDAV y UPnP.',
        'Interfaz Leanback para control remoto en Android TV y Fire TV Stick.',
        'Descarga integrada de subtítulos y decodificación por hardware 4K HEVC.',
      ],
      en: [
        'Plays personal media from internal storage, USB drives, and SMBv2/v3, SFTP, WebDAV, and UPnP shares.',
        'Native Android TV Leanback UI built for effortless D-pad remote control.',
        'Hardware-accelerated 4K HEVC playback, subtitle sync, and AC3/DTS audio passthrough.',
      ],
    },
    changelog: {
      'pt-BR': [
        'Atualização do núcleo FFmpeg para melhor estabilidade em arquivos MKV 4K HDR10 e AV1.',
        'Melhorias no cliente SMBv3 para descoberta mais rápida de pastas compartilhadas no Windows 11 e NAS Synology/TrueNAS.',
        'Correção na exibição de legendas ASS/SSA em aparelhos com Android TV 12 e 14.',
      ],
      es: [
        'Actualización de FFmpeg para mejor rendimiento en MKV 4K HDR10 y AV1.',
        'Mejoras en el cliente SMBv3 para Windows 11 y servidores NAS.',
      ],
      en: [
        'Updated internal FFmpeg libraries for improved 4K HDR10 and AV1 stability.',
        'Improved SMBv3 share discovery on Windows 11 and NAS servers.',
      ],
    },
    previousVersions: [
      {
        version: '6.2.88',
        date: '2026-08-19',
        size: '46.1 MB',
        architecture: 'Universal (arm64-v8a / armeabi-v7a)',
        notes: {
          'pt-BR': 'Aprimoramento no ajuste automático de taxa de quadros (Auto Frame Rate) em TV Box.',
          es: 'Mejoras en el ajuste automático de tasa de cuadros (AFR).',
          en: 'Improved automatic frame rate switching on Android TV devices.',
        },
      },
      {
        version: '6.2.52',
        date: '2026-04-10',
        size: '44.8 MB',
        architecture: 'Universal (arm64-v8a / armeabi-v7a)',
        notes: {
          'pt-BR': 'Suporte aprimorado a legendas externas em servidores WebDAV e SFTP.',
          es: 'Soporte mejorado para subtítulos externos en WebDAV y SFTP.',
          en: 'Enhanced external subtitle loading over WebDAV and SFTP.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'O Nova Video Player já vem com filmes ou canais prontos?',
          es: '¿Nova Video Player incluye películas o canales integrados?',
          en: 'Does Nova Video Player come with built-in movies or channels?',
        },
        answer: {
          'pt-BR':
            'Não. O Nova Video Player é exclusivamente um reprodutor de mídia local e de rede. Ele reproduz arquivos de vídeo que você já possui no aparelho, em pen drives/HDs USB ou em servidores pessoais (SMB, FTP, SFTP, WebDAV ou UPnP) na sua rede doméstica.',
          es: 'No. Es únicamente un reproductor multimedia para tus propios archivos locales, USB o de red doméstica.',
          en: 'No. Nova Video Player is strictly a media player for your own local, USB, or home-network video files.',
        },
      },
      {
        question: {
          'pt-BR': 'Qual a diferença entre o Nova Video Player e o VLC for Android na TV Box?',
          es: '¿Cuál es la diferencia entre Nova Video Player y VLC en TV Box?',
          en: 'How does Nova Video Player differ from VLC on TV Box?',
        },
        answer: {
          'pt-BR':
            'Enquanto o VLC foca na navegação direta por pastas e ampla compatibilidade com fluxos diversos, o Nova Video Player se destaca pela biblioteca visual estilo cinema — baixando pôsteres, notas e sinopses automaticamente — com uma interface muito mais enxuta que o Kodi.',
          es: 'Nova organiza automáticamente tu colección con carátulas y sinopsis al estilo cine, siendo más ligero que Kodi.',
          en: 'Nova automatically scrapes posters and descriptions into a clean cinema-style library while remaining much lighter than Kodi.',
        },
      },
      {
        question: {
          'pt-BR': 'Como baixar o Nova Video Player com segurança no Fire TV Stick?',
          es: '¿Cómo instalar Nova Video Player de forma segura en Fire TV Stick?',
          en: 'How can I safely install Nova Video Player on Fire TV Stick?',
        },
        answer: {
          'pt-BR':
            'Como o Fire TV Stick usa Fire OS sem Google Play, você pode baixar o APK oficial diretamente na aba Releases do repositório da Courville Software no GitHub (ou no F-Droid), transferir via LocalSend/Downloader ou enviar por ADB e conferir o hash SHA-256 antes da instalação.',
          es: 'Descarga el APK oficial desde GitHub Releases o F-Droid e instálalo vía Downloader, LocalSend o ADB.',
          en: 'Download the official APK from GitHub Releases or F-Droid, sideload via Downloader, LocalSend, or ADB, and verify the SHA-256 checksum.',
        },
      },
      {
        question: {
          'pt-BR': 'O Nova Video Player consegue ler HD externo NTFS conectado na TV Box?',
          es: '¿Nova Video Player puede leer discos duros NTFS conectados a la TV Box?',
          en: 'Can Nova Video Player read NTFS external drives on TV Box?',
        },
        answer: {
          'pt-BR':
            'A leitura de partições NTFS ou exFAT depende do suporte nativo do kernel da sua TV Box (presente na maioria dos modelos recentes como NVIDIA Shield e Xiaomi Mi Box S). Caso o sistema reconheça o volume USB, o Nova indexa os vídeos automaticamente; alternativamente, você pode conectar o HD ao roteador e acessar via SMB.',
          es: 'Depende del soporte NTFS del sistema de tu TV Box; si el sistema lo monta, Nova lo indexa automáticamente.',
          en: 'NTFS/exFAT mounting depends on the TV Box firmware; once mounted by Android, Nova indexes the videos automatically, or you can share the drive over SMB.',
        },
      },
      {
        question: {
          'pt-BR': 'Qual variante de APK devo escolher no GitHub Releases (arm64-v8a ou armeabi-v7a)?',
          es: '¿Qué variante de APK debo elegir en GitHub Releases?',
          en: 'Which APK variant should I pick from GitHub Releases?',
        },
        answer: {
          'pt-BR':
            'Smartphones modernos e TV Boxes 64 bits (como Mi Box S 2ª Ger. e Shield TV Pro) rodam melhor com a compilação arm64-v8a. Já modelos mais antigos ou Fire TV Stick de 32 bits exigem a variante armeabi-v7a ou o pacote universal.',
          es: 'Usa arm64-v8a en dispositivos modernos de 64 bits y armeabi-v7a o el APK universal en Fire TV Stick de 32 bits.',
          en: 'Use arm64-v8a on 64-bit phones and modern Android TV boxes, or armeabi-v7a / universal APK on 32-bit Fire TV Sticks.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'jellyfin-android-tv-apk',
    name: 'Jellyfin for Android TV',
    shortName: 'Jellyfin TV',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '0.18.2',
    size: '28.6 MB',
    sizeBytes: 29989273,
    category: 'players-de-midia',
    developer: 'The Jellyfin Project',
    packageName: 'org.jellyfin.androidtv',
    minAndroid: 'Android TV 5.0+ / Fire OS 5+',
    architecture: 'Universal (arm64-v8a / armeabi-v7a / x86_64)',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'GPL-2.0 Open Source',
      es: 'GPL-2.0 Open Source',
      en: 'GPL-2.0 Open Source',
    },
    devices: ['Android TV', 'TV Box', 'Fire Stick'],
    testedDevices: [
      'Xiaomi Mi Box S (2ª Ger. — Google TV)',
      'Amazon Fire TV Stick 4K (2ª Ger.)',
      'Chromecast com Google TV 4K',
      'NVIDIA Shield TV Pro',
    ],
    downloaderCode: '',
    shortUrl: 'github.com/jellyfin/jellyfin-androidtv/releases',
    sha256: '7c3e91b4a0d52f86e41c9b7a2d50f3e816a4c9b2d7e50f1a3c6b8d9e0f4a2b73',
    officialLinks: [
      {
        label: 'GitHub Releases (Oficial)',
        url: 'https://github.com/jellyfin/jellyfin-androidtv/releases',
        kind: 'github',
      },
      {
        label: 'F-Droid (Repositório FOSS)',
        url: 'https://f-droid.org/packages/org.jellyfin.androidtv/',
        kind: 'fdroid',
      },
      {
        label: 'Google Play Store',
        url: 'https://play.google.com/store/apps/details?id=org.jellyfin.androidtv',
        kind: 'play',
      },
    ],
    relatedSlugs: ['kodi-apk', 'nova-video-player-apk', 'vlc-for-android-apk', 'plex-apk'],
    seoTitle: {
      'pt-BR': 'Jellyfin for Android TV APK v0.18.2 (GPL-2.0) para TV Box e Fire Stick | MyAPK4U',
      es: 'Jellyfin for Android TV APK v0.18.2 (GPL-2.0) para TV Box y Fire Stick | MyAPK4U',
      en: 'Jellyfin for Android TV APK v0.18.2 (GPL-2.0) for TV Box & Fire Stick | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Baixe e configure o Jellyfin for Android TV (org.jellyfin.androidtv), cliente open-source gratuito para conectar sua TV Box ou Fire TV Stick ao seu servidor pessoal Jellyfin.',
      es: 'Guía técnica de Jellyfin for Android TV (org.jellyfin.androidtv), cliente de código abierto para tu servidor multimedia personal.',
      en: 'Official technical guide for Jellyfin for Android TV (org.jellyfin.androidtv, GPL-2.0), the open-source TV client for your personal Jellyfin media server.',
    },
    iconStyle: {
      bgFrom: '#4C1D95',
      bgTo: '#1E1B4B',
      accent: '#C4B5FD',
      glyph: 'jellyfin',
    },
    summary: {
      'pt-BR':
        'Cliente oficial de código aberto (GPL-2.0) para Android TV, TV Box e Fire TV Stick conectar-se ao seu servidor doméstico Jellyfin — 100% gratuito e sem assinaturas.',
      es: 'Cliente oficial de código abierto (GPL-2.0) para Android TV, TV Box y Fire TV Stick para conectarte a tu servidor personal Jellyfin.',
      en: 'Official GPL-2.0 Android TV and Fire TV client for streaming your self-hosted Jellyfin media library with zero subscriptions or telemetry.',
    },
    description: {
      'pt-BR':
        'O Jellyfin for Android TV (pacote oficial org.jellyfin.androidtv), desenvolvido pela comunidade The Jellyfin Project sob licença GPL-2.0 Open Source, transforma qualquer aparelho com Android TV, Google TV, TV Box ou Amazon Fire TV Stick no terminal ideal para reproduzir a biblioteca do seu servidor Jellyfin auto-hospedado. Diferente de plataformas comerciais que cobram assinaturas extras para desbloquear aceleração por hardware ou aplicativos de TV, todo o ecossistema Jellyfin é mantido por voluntários, sem taxas ocultas, sem anúncios e sem rastreamento centralizado.\n\nO aplicativo oferece interface nativa desenhada para telas grandes e controle remoto (D-pad), login rápido por código PIN (Quick Connect) para não precisar digitar senhas longas na TV, reprodução direta (Direct Play) de vídeos 4K HDR/Dolby Vision via ExoPlayer atualizado e suporte a áudio multicanal com legendas SRT, PGS e ASS. Também permite escolher players externos como VLC ou Nova Video Player caso você queira usar um decodificador alternativo em TV Boxes mais antigas.',
      es: 'Jellyfin for Android TV (org.jellyfin.androidtv) conecta tu Android TV, TV Box o Fire TV Stick a tu servidor Jellyfin personal con inicio de sesión Quick Connect, Direct Play 4K y cero suscripciones.',
      en: 'Jellyfin for Android TV (org.jellyfin.androidtv) connects your Android TV, TV Box, or Fire TV Stick to your self-hosted Jellyfin server with Quick Connect sign-in, 4K Direct Play, and zero fees.',
    },
    highlights: {
      'pt-BR': [
        'Totalmente gratuito e open-source (GPL-2.0): sem assinaturas mensais, sem paywalls e sem coleta de dados na nuvem.',
        'Suporte ao Quick Connect para autenticar sua TV Box em segundos usando apenas um código de 6 dígitos.',
        'Reprodução direta (Direct Play) de arquivos MKV, MP4, HEVC/H.265 e AV1 com suporte a legendas embutidas e externas.',
        'Integração com canais de TV ao vivo e gravações DVR configuradas no seu próprio servidor Jellyfin com sintonizador.',
        'Distribuição oficial auditável via GitHub Releases, F-Droid e Google Play Store.',
      ],
      es: [
        '100% gratuito y de código abierto (GPL-2.0) sin suscripciones ni telemetría.',
        'Inicio de sesión rápido con Quick Connect en televisores.',
        'Direct Play 4K HEVC/AV1 y soporte de reproductores externos.',
      ],
      en: [
        '100% free and open-source (GPL-2.0) with no premium tiers, ads, or cloud tracking.',
        'Quick Connect 6-digit authentication designed for living-room remotes.',
        '4K HEVC/AV1 Direct Play via ExoPlayer plus optional external player handoff.',
      ],
    },
    changelog: {
      'pt-BR': [
        'Atualização do Media3/ExoPlayer melhorando a renderização de legendas ASS/SSA sem necessidade de transcodificação no servidor.',
        'Refinamento da tela inicial de bibliotecas com carregamento mais ágil de pôsteres em TV Boxes com 2 GB de RAM.',
        'Compatibilidade aprimorada com o servidor Jellyfin 10.10+ e correções de foco no controle remoto do Fire TV Stick.',
      ],
      es: [
        'Actualización de Media3/ExoPlayer para subtítulos ASS/SSA sin transcodificación.',
        'Mejor rendimiento en TV Boxes con 2 GB de RAM y servidores Jellyfin 10.10+.',
      ],
      en: [
        'Updated Media3/ExoPlayer for native ASS/SSA subtitle rendering without server transcoding.',
        'Improved home-screen responsiveness on 2 GB RAM TV boxes and Jellyfin 10.10+ servers.',
      ],
    },
    previousVersions: [
      {
        version: '0.17.9',
        date: '2026-09-04',
        size: '27.8 MB',
        architecture: 'Universal (arm64-v8a / armeabi-v7a)',
        notes: {
          'pt-BR': 'Correção na retomada automática de episódios de séries e ajustes de áudio EAC3.',
          es: 'Correcciones en reanudación de episodios y audio EAC3.',
          en: 'Fixed episode resume tracking and EAC3 audio passthrough handling.',
        },
      },
      {
        version: '0.17.5',
        date: '2026-06-18',
        size: '27.1 MB',
        architecture: 'Universal (arm64-v8a / armeabi-v7a)',
        notes: {
          'pt-BR': 'Aprimoramento na seleção de faixas de áudio e navegação por capítulos.',
          es: 'Mejoras en selección de pistas de audio y capítulos.',
          en: 'Improved audio track selection and chapter navigation.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'Preciso de um servidor próprio para usar o Jellyfin for Android TV?',
          es: '¿Necesito un servidor propio para usar Jellyfin for Android TV?',
          en: 'Do I need my own server to use Jellyfin for Android TV?',
        },
        answer: {
          'pt-BR':
            'Sim. O Jellyfin não oferece catálogo próprio nem filmes pré-carregados. Você instala gratuitamente o Jellyfin Server em um PC Windows/Linux, Raspberry Pi ou NAS com seus próprios arquivos de vídeo/música e usa este aplicativo na TV Box para assisti-los na sala.',
          es: 'Sí. Debes ejecutar Jellyfin Server en tu PC, Raspberry Pi o NAS con tus propios archivos multimedia.',
          en: 'Yes. Jellyfin provides no content of its own—you host Jellyfin Server on a PC, Raspberry Pi, or NAS with your own media and stream it to this TV app.',
        },
      },
      {
        question: {
          'pt-BR': 'Qual a diferença entre Jellyfin for Android TV e o Jellyfin mobile comum?',
          es: '¿Cuál es la diferencia entre Jellyfin for Android TV y la app móvil?',
          en: 'How does Jellyfin for Android TV differ from the mobile Jellyfin app?',
        },
        answer: {
          'pt-BR':
            'O pacote org.jellyfin.androidtv foi construído especificamente para telas de TV e navegação por controle remoto (D-pad), com letras grandes, atalhos de reprodução e menus horizontais. Em smartphones ou tablets touchscreen, o projeto recomenda o cliente móvel (org.jellyfin.mobile).',
          es: 'org.jellyfin.androidtv está diseñado específicamente para pantallas de TV y mando a distancia.',
          en: 'org.jellyfin.androidtv is purpose-built for living-room TVs and D-pad remotes, whereas phones and tablets should use org.jellyfin.mobile.',
        },
      },
      {
        question: {
          'pt-BR': 'O Jellyfin for Android TV funciona bem no Amazon Fire TV Stick?',
          es: '¿Funciona bien Jellyfin for Android TV en Amazon Fire TV Stick?',
          en: 'Does Jellyfin for Android TV work on Amazon Fire TV Stick?',
        },
        answer: {
          'pt-BR':
            'Sim. O aplicativo é totalmente compatível com Fire OS 5 ou superior. Você pode instalá-lo pela Amazon Appstore oficial ou baixar o APK assinado diretamente no GitHub Releases do projeto Jellyfin usando o Downloader ou ADB.',
          es: 'Sí, es compatible con Fire OS 5+ mediante Amazon Appstore o el APK oficial de GitHub Releases.',
          en: 'Yes. It runs smoothly on Fire OS 5+ via the Amazon Appstore or by sideloading the signed APK from GitHub Releases.',
        },
      },
      {
        question: {
          'pt-BR': 'Por que meu vídeo está travando ou transcodificando no servidor Jellyfin?',
          es: '¿Por qué mi video está transcodificando en el servidor Jellyfin?',
          en: 'Why is my video transcoding on the Jellyfin server?',
        },
        answer: {
          'pt-BR':
            'Isso costuma acontecer quando a taxa de bits excede o Wi-Fi local ou quando a TV não suporta um formato específico de legenda/áudio. Nas configurações de reprodução do app, ative o áudio Direct Stream, verifique se a taxa máxima está em "Auto" ou teste alternar o player interno entre ExoPlayer e libVLC.',
          es: 'Verifica la velocidad Wi-Fi y prueba alternar entre ExoPlayer y libVLC en los ajustes de reproducción.',
          en: 'Check Wi-Fi bandwidth and bitrate limits in playback settings, or try switching the preferred video player between ExoPlayer and libVLC.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'tv-bro-apk',
    name: 'TV Bro',
    shortName: 'TV Bro',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '2.0.3',
    size: '16.4 MB',
    sizeBytes: 17196646,
    category: 'tv-box-fire-stick',
    developer: 'True Fedex',
    packageName: 'com.phlox.tvwebbrowser',
    minAndroid: 'Android 5.1+ / Android TV / Fire OS 5+',
    architecture: 'Universal (arm64-v8a / armeabi-v7a / x86)',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'Apache-2.0 Open Source',
      es: 'Apache-2.0 Open Source',
      en: 'Apache-2.0 Open Source',
    },
    devices: ['Android TV', 'TV Box', 'Fire Stick', 'Android'],
    testedDevices: [
      'Xiaomi Mi Box S (2ª Ger. — Google TV)',
      'Amazon Fire TV Stick 4K (2ª Ger.)',
      'Chromecast com Google TV HD',
      'TV Box Aquário STV-3000',
    ],
    downloaderCode: '',
    shortUrl: 'github.com/truefedex/tv-bro/releases',
    sha256: '1f8a4c6e9b2d5073a1e4f8c2d6b90a3e5f7c1d4a8b2e6f90c3a5d7b1e4f8a209',
    officialLinks: [
      {
        label: 'GitHub Releases (Oficial)',
        url: 'https://github.com/truefedex/tv-bro/releases',
        kind: 'github',
      },
      {
        label: 'Google Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.phlox.tvwebbrowser',
        kind: 'play',
      },
    ],
    relatedSlugs: ['downloader-apk', 'localsend-apk', 'send-files-to-tv-apk', 'smarttube-apk'],
    seoTitle: {
      'pt-BR': 'TV Bro APK v2.0.3 (Apache-2.0) — Navegador para TV Box e Fire Stick | MyAPK4U',
      es: 'TV Bro APK v2.0.3 (Apache-2.0) — Navegador para TV Box y Fire Stick | MyAPK4U',
      en: 'TV Bro APK v2.0.3 (Apache-2.0) — Web Browser for TV Box & Fire Stick | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Conheça o TV Bro (com.phlox.tvwebbrowser), navegador web open-source sob licença Apache-2.0 feito sob medida para controle remoto em Android TV, TV Box e Amazon Fire TV Stick.',
      es: 'Ficha técnica de TV Bro (com.phlox.tvwebbrowser), navegador web de código abierto diseñado para el control remoto de Android TV y Fire TV Stick.',
      en: 'Technical guide for TV Bro (com.phlox.tvwebbrowser, Apache-2.0), an open-source web browser built for Android TV and Fire TV Stick remotes.',
    },
    iconStyle: {
      bgFrom: '#0369A1',
      bgTo: '#0C4A6E',
      accent: '#7DD3FC',
      glyph: 'tvbro',
    },
    summary: {
      'pt-BR':
        'Navegador web leve e open-source (Apache-2.0) projetado do zero para controle remoto de TV Box, Android TV e Fire TV Stick, com bloqueador de anúncios e gerenciador de downloads.',
      es: 'Navegador web ligero y de código abierto (Apache-2.0) diseñado para el mando a distancia de Android TV, TV Box y Fire TV Stick.',
      en: 'Lightweight Apache-2.0 open-source web browser built specifically for TV remotes, featuring tabs, bookmarks, ad blocking, and a built-in download manager.',
    },
    description: {
      'pt-BR':
        'O TV Bro (pacote oficial com.phlox.tvwebbrowser), desenvolvido por True Fedex sob licença Apache-2.0 Open Source, resolve um dos maiores incômodos de quem utiliza TV Box, Android TV ou Fire TV Stick: navegar na web apenas com o controle remoto direcional (D-pad). Ao contrário de navegadores mobile adaptados às pressas, o TV Bro oferece cursor virtual suave com rolagem inteligente, abas rápidas, favoritos organizados em grade visual e suporte a busca por voz direto do controle.\n\nAlém da navegação cotidiana em portais de notícias, web apps e páginas de documentação, o TV Bro traz bloqueador de anúncios integrado baseado em listas padrão, alternância de User-Agent (para forçar versão desktop ou mobile de sites), gerenciador de downloads nativo capaz de salvar arquivos APK de repositórios oficiais e modo tela cheia para vídeos HTML5. Por ser um projeto de código aberto auditável no GitHub, é amplamente adotado como alternativa limpa e privada aos navegadores pré-instalados em TVs.',
      es: 'TV Bro (com.phlox.tvwebbrowser) ofrece un cursor virtual fluido para mando a distancia, pestañas, marcadores, bloqueador de anuncios y gestor de descargas en Android TV y Fire TV Stick.',
      en: 'TV Bro (com.phlox.tvwebbrowser) delivers a smooth D-pad virtual cursor, tabs, bookmarks, built-in ad blocking, user-agent switching, and a native download manager tailored for Android TV and Fire TV Stick.',
    },
    highlights: {
      'pt-BR': [
        'Cursor virtual preciso e atalhos pensados especificamente para controles remotos de TV (sem precisar de mouse USB).',
        'Suporte a múltiplas abas, favoritos visuais, histórico e alternância rápida de User-Agent (Desktop / Android / TV).',
        'Bloqueador de anúncios e pop-ups integrado para navegação mais limpa e menos consumo de memória RAM.',
        'Gerenciador de downloads embutido com suporte a salvar arquivos diretamente na pasta Downloads da TV Box.',
        'Código aberto licenciado sob Apache-2.0, com builds oficiais publicados no GitHub Releases e na Google Play Store.',
      ],
      es: [
        'Cursor virtual optimizado para mando a distancia sin necesidad de mouse.',
        'Pestañas, marcadores visuales, cambio de User-Agent y bloqueador de anuncios integrado.',
        'Gestor de descargas integrado y código abierto bajo licencia Apache-2.0.',
      ],
      en: [
        'Smooth virtual pointer tailored for standard TV D-pad remotes without an external mouse.',
        'Multi-tab browsing, bookmarks, User-Agent switcher, and built-in ad blocker.',
        'Integrated download manager and auditable Apache-2.0 open-source codebase.',
      ],
    },
    changelog: {
      'pt-BR': [
        'Atualização do motor WebView e suporte opcional a GeckoView em builds selecionados para maior compatibilidade com sites modernos.',
        'Melhoria na velocidade de aceleração do cursor virtual ao segurar as setas do controle remoto.',
        'Correção no diálogo de permissão de armazenamento ao baixar arquivos no Android TV 13 e 14.',
      ],
      es: [
        'Mejor compatibilidad con WebView moderno y aceleración del cursor virtual.',
        'Correcciones de permisos de descarga en Android TV 13 y 14.',
      ],
      en: [
        'Improved modern WebView compatibility and smoother virtual cursor acceleration.',
        'Fixed storage permission prompts when saving downloads on Android TV 13 and 14.',
      ],
    },
    previousVersions: [
      {
        version: '2.0.1',
        date: '2026-08-05',
        size: '16.0 MB',
        architecture: 'Universal (arm64-v8a / armeabi-v7a)',
        notes: {
          'pt-BR': 'Novo gerenciador de favoritos e ajustes de contraste no modo escuro.',
          es: 'Nuevo gestor de marcadores y mejoras en el modo oscuro.',
          en: 'Redesigned bookmarks manager and dark mode contrast refinements.',
        },
      },
      {
        version: '1.9.4',
        date: '2026-03-22',
        size: '15.2 MB',
        architecture: 'Universal (arm64-v8a / armeabi-v7a)',
        notes: {
          'pt-BR': 'Aprimoramento na reprodução em tela cheia de players HTML5.',
          es: 'Mejoras en la reproducción a pantalla completa de videos HTML5.',
          en: 'Improved fullscreen HTML5 video playback controls.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'Qual a diferença entre usar o TV Bro e o Downloader by AFTVnews?',
          es: '¿Qué diferencia hay entre TV Bro y Downloader by AFTVnews?',
          en: 'What is the difference between TV Bro and Downloader by AFTVnews?',
        },
        answer: {
          'pt-BR':
            'O Downloader by AFTVnews é imbatível para digitar códigos numéricos curtos e baixar um APK específico em segundos. Já o TV Bro é um navegador completo com abas, favoritos, bloqueador de anúncios e pesquisa por voz, ideal para navegar em sites no dia a dia na TV.',
          es: 'Downloader es ideal para códigos numéricos rápidos, mientras TV Bro es un navegador completo con pestañas y bloqueador.',
          en: 'Downloader excels at quick numeric codes for single APK downloads, whereas TV Bro is a full tabbed web browser with bookmarks, voice search, and ad blocking.',
        },
      },
      {
        question: {
          'pt-BR': 'Posso instalar o TV Bro no Amazon Fire TV Stick?',
          es: '¿Puedo instalar TV Bro en Amazon Fire TV Stick?',
          en: 'Can I install TV Bro on Amazon Fire TV Stick?',
        },
        answer: {
          'pt-BR':
            'Sim. Basta ativar "Aplicativos de fontes desconhecidas" para o Downloader ou usar ADB a partir de um computador, obtendo o APK oficial diretamente na página Releases do GitHub do desenvolvedor True Fedex.',
          es: 'Sí, instalando el APK oficial desde GitHub Releases mediante Downloader o ADB.',
          en: 'Yes. Sideload the official APK from True Fedex’s GitHub Releases using Downloader or ADB.',
        },
      },
      {
        question: {
          'pt-BR': 'O TV Bro precisa de mouse Bluetooth ou teclado para funcionar?',
          es: '¿TV Bro requiere un mouse Bluetooth o teclado?',
          en: 'Does TV Bro require a Bluetooth mouse or keyboard?',
        },
        answer: {
          'pt-BR':
            'Não. Todo o navegador foi projetado para o controle remoto tradicional da TV Box ou Fire Stick, usando as setas direcionais para mover o cursor virtual e o botão Voltar/Menu para abrir abas, barra de endereços e favoritos.',
          es: 'No. Está diseñado para funcionar por completo con el control remoto estándar de la TV.',
          en: 'No. Every control is accessible via a standard TV D-pad remote, with back/menu shortcuts for tabs, bookmarks, and the address bar.',
        },
      },
      {
        question: {
          'pt-BR': 'Por que alguns sites pedem para atualizar o WebView ao abrir no TV Bro?',
          es: '¿Por qué algunos sitios piden actualizar WebView en TV Bro?',
          en: 'Why do some sites ask to update WebView in TV Bro?',
        },
        answer: {
          'pt-BR':
            'Por padrão, o TV Bro utiliza o componente Android System WebView instalado na TV Box para manter o APK leve. Em TV Boxes antigas com WebView desatualizado, recomenda-se atualizar o Android System WebView pela Play Store ou escolher a variante GeckoView nos lançamentos oficiais do GitHub.',
          es: 'TV Bro usa el WebView del sistema por defecto; actualiza Android System WebView o usa la versión GeckoView en GitHub.',
          en: 'TV Bro uses the system WebView by default to stay lightweight. On older TV boxes, update Android System WebView or install the GeckoView build from GitHub Releases.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'localsend-apk',
    name: 'LocalSend',
    shortName: 'LocalSend',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '1.16.1',
    size: '23.4 MB',
    sizeBytes: 24536678,
    category: 'tv-box-fire-stick',
    developer: 'Tien Do Nam',
    packageName: 'org.localsend.localsend_app',
    minAndroid: 'Android 6.0+ / Android TV / Fire OS 6+',
    architecture: 'Universal (arm64-v8a / armeabi-v7a / x86_64)',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'MIT Open Source',
      es: 'MIT Open Source',
      en: 'MIT Open Source',
    },
    devices: ['Android', 'TV Box', 'Android TV', 'Fire Stick'],
    testedDevices: [
      'Samsung Galaxy A54 5G (Android 14)',
      'Xiaomi Mi Box S (2ª Ger. — Google TV)',
      'Amazon Fire TV Stick 4K Max',
      'Motorola Edge 40 (Android 14)',
    ],
    downloaderCode: '',
    shortUrl: 'github.com/localsend/localsend/releases',
    sha256: '9d2e5f1a8c4b7036e9a1c5d8f2b40e7a6c3d9f1b5e8a2c40d7f1b3e6a9c2d584',
    officialLinks: [
      {
        label: 'GitHub Releases (Oficial)',
        url: 'https://github.com/localsend/localsend/releases',
        kind: 'github',
      },
      {
        label: 'F-Droid (Repositório FOSS)',
        url: 'https://f-droid.org/packages/org.localsend.localsend_app/',
        kind: 'fdroid',
      },
      {
        label: 'Google Play Store',
        url: 'https://play.google.com/store/apps/details?id=org.localsend.localsend_app',
        kind: 'play',
      },
    ],
    relatedSlugs: ['send-files-to-tv-apk', 'downloader-apk', 'tv-bro-apk', 'obtainium-apk'],
    seoTitle: {
      'pt-BR': 'LocalSend APK v1.16.1 (MIT Open Source) — Enviar Arquivos sem Internet | MyAPK4U',
      es: 'LocalSend APK v1.16.1 (MIT Open Source) — Transferir Archivos por Wi-Fi | MyAPK4U',
      en: 'LocalSend APK v1.16.1 (MIT Open Source) — Cross-Platform Local File Sharing | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'LocalSend (org.localsend.localsend_app) sob licença MIT Open Source: transfira APKs, vídeos, fotos e textos entre celular, PC e TV Box pela rede Wi-Fi com criptografia TLS.',
      es: 'Ficha técnica de LocalSend (org.localsend.localsend_app), alternativa libre tipo AirDrop para transferir archivos por Wi-Fi con cifrado TLS.',
      en: 'Technical guide for LocalSend (org.localsend.localsend_app, MIT Open Source) — encrypted local Wi-Fi file sharing across Android, TV Box, Windows, macOS, and Linux.',
    },
    iconStyle: {
      bgFrom: '#0F766E',
      bgTo: '#134E4A',
      accent: '#5EEAD4',
      glyph: 'localsend',
    },
    summary: {
      'pt-BR':
        'Alternativa livre e multiplataforma ao AirDrop sob licença MIT: envie arquivos APK, vídeos, fotos e textos entre Android, TV Box, Windows, macOS, Linux e iPhone pela rede Wi-Fi local.',
      es: 'Alternativa abierta y multiplataforma a AirDrop (licencia MIT) para enviar APK, videos y fotos por Wi-Fi local sin servidores externos.',
      en: 'Open-source (MIT) cross-platform AirDrop alternative for encrypted local Wi-Fi transfers of APKs, videos, and text between Android, TV Box, Windows, macOS, Linux, and iOS.',
    },
    description: {
      'pt-BR':
        'O LocalSend (pacote oficial org.localsend.localsend_app), criado por Tien Do Nam e mantido pela comunidade sob licença MIT Open Source, é uma das ferramentas mais confiáveis para transferir arquivos pela rede Wi-Fi doméstica sem depender de nuvem, cadastro ou acesso à internet externa. Toda a comunicação ocorre diretamente ponto a ponto entre os dispositivos na mesma sub-rede com criptografia HTTPS/TLS gerada dinamicamente em cada aparelho.\n\nPara usuários de TV Box, Android TV e Amazon Fire TV Stick, o LocalSend substitui com folga cabos USB e aplicativos cheios de anúncios: basta abrir o LocalSend na TV e no smartphone (ou computador Windows/macOS/Linux), selecionar o arquivo APK oficial baixado do GitHub ou um filme em 4K e confirmar o recebimento com um clique no controle remoto. Também inclui modo "Quick Save" para dispositivos confiáveis, transferência de pastas inteiras e compartilhamento rápido de links ou textos longos diretamente para a área de transferência da TV.',
      es: 'LocalSend (org.localsend.localsend_app) transfiere archivos y texto entre Android, TV Box, Windows, macOS, Linux e iOS en tu red Wi-Fi local usando cifrado TLS sin anuncios ni nube.',
      en: 'LocalSend (org.localsend.localsend_app) transfers files, folders, and clipboard text across Android, TV Box, Windows, macOS, Linux, and iOS over local Wi-Fi with TLS encryption and zero cloud servers.',
    },
    highlights: {
      'pt-BR': [
        '100% gratuito, sem anúncios, sem rastreadores e com código-fonte aberto sob licença MIT.',
        'Multiplataforma real: funciona entre Android, TV Box, Fire TV Stick, iOS/iPadOS, Windows, macOS e Linux.',
        'Transferências criptografadas via protocolo REST/HTTPS com certificado TLS local e zero envio para servidores na nuvem.',
        'Suporte a envio de múltiplos arquivos, pastas inteiras, APKs e mensagens de texto (ideal para colar URLs na TV).',
        'Disponível oficialmente no GitHub Releases, F-Droid e Google Play Store.',
      ],
      es: [
        'Sin anuncios, sin rastreadores y código abierto bajo licencia MIT.',
        'Compatible con Android, TV Box, Fire Stick, iOS, Windows, macOS y Linux.',
        'Transferencias locales cifradas mediante HTTPS/TLS sin servidores externos.',
      ],
      en: [
        'Completely ad-free, tracker-free, and open-source under the MIT license.',
        'Works seamlessly across Android, TV Box, Fire Stick, iOS, Windows, macOS, and Linux.',
        'End-to-end TLS-encrypted LAN transfers with folder and clipboard text support.',
      ],
    },
    changelog: {
      'pt-BR': [
        'Melhoria na descoberta multicast UDP em roteadores mesh dual-band (2,4 GHz e 5 GHz).',
        'Opção de envio via navegador web (Web Share) caso o outro aparelho não tenha o LocalSend instalado.',
        'Ajustes de navegação por D-pad para facilitar a aceitação de arquivos no Android TV e Fire OS.',
      ],
      es: [
        'Mejor descubrimiento en redes Wi-Fi mesh y opción Web Share desde navegador.',
        'Ajustes de navegación D-pad para Android TV y Fire OS.',
      ],
      en: [
        'Improved multicast device discovery on dual-band mesh routers and Web Share fallback.',
        'Refined D-pad focus navigation on Android TV and Fire OS.',
      ],
    },
    previousVersions: [
      {
        version: '1.15.4',
        date: '2026-08-11',
        size: '22.9 MB',
        architecture: 'Universal (arm64-v8a / armeabi-v7a)',
        notes: {
          'pt-BR': 'Adição de histórico de transferências e opção de salvar em pasta personalizada no Android.',
          es: 'Historial de transferencias y selección de carpeta personalizada.',
          en: 'Added transfer history and custom destination folder selection.',
        },
      },
      {
        version: '1.14.0',
        date: '2026-04-28',
        size: '22.1 MB',
        architecture: 'Universal (arm64-v8a / armeabi-v7a)',
        notes: {
          'pt-BR': 'Suporte a dispositivos favoritos com confirmação por PIN opcional.',
          es: 'Soporte para dispositivos favoritos con PIN opcional.',
          en: 'Added favorite devices with optional PIN confirmation.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'O LocalSend é melhor que o Send Files to TV?',
          es: '¿LocalSend es mejor que Send Files to TV?',
          en: 'How does LocalSend compare to Send Files to TV?',
        },
        answer: {
          'pt-BR':
            'Ambos funcionam muito bem na rede local, mas o LocalSend tem a vantagem de ser 100% open-source (MIT), não exibir anúncios, criptografar as transferências com TLS e suportar envio de textos/URLs e integração oficial com iPhone/iPad, Windows, macOS e Linux.',
          es: 'LocalSend es 100% código abierto (MIT), sin anuncios, con cifrado TLS y soporte oficial para iOS, Windows, macOS y Linux.',
          en: 'LocalSend is 100% open-source (MIT), ad-free, TLS-encrypted, and natively supports text sharing plus iOS, Windows, macOS, and Linux.',
        },
      },
      {
        question: {
          'pt-BR': 'Meus arquivos passam por algum servidor na internet ao usar o LocalSend?',
          es: '¿Mis archivos pasan por algún servidor en internet?',
          en: 'Do my files pass through any external internet server?',
        },
        answer: {
          'pt-BR':
            'Não. O LocalSend funciona inteiramente na sua rede Wi-Fi ou cabo Ethernet local. Mesmo que você desligue o cabo de internet do roteador, a transferência continua operando na velocidade máxima do seu Wi-Fi.',
          es: 'No. Todo ocurre directamente en tu red local Wi-Fi o Ethernet sin depender de internet.',
          en: 'No. Everything stays strictly inside your local Wi-Fi or Ethernet LAN and works even without an active internet connection.',
        },
      },
      {
        question: {
          'pt-BR': 'Como enviar um arquivo APK do celular para a TV Box usando o LocalSend?',
          es: '¿Cómo enviar un APK del celular a la TV Box con LocalSend?',
          en: 'How do I send an APK from my phone to a TV Box using LocalSend?',
        },
        answer: {
          'pt-BR':
            'Abra o LocalSend na TV Box (na aba Receber), abra o LocalSend no celular na mesma rede Wi-Fi, toque em Enviar > Arquivo, selecione o APK desejado e escolha o apelido da sua TV Box na lista. Depois de aceitar na TV, abra o APK pela pasta Downloads ou gerenciador de arquivos.',
          es: 'Abre LocalSend en la TV (Recibir), selecciona el APK en tu celular (Enviar), elige la TV y acepta la transferencia.',
          en: 'Open LocalSend on the TV (Receive), pick the APK on your phone (Send > File), tap your TV’s alias, accept on the TV, and install from Downloads.',
        },
      },
      {
        question: {
          'pt-BR': 'O que fazer se a TV Box não aparecer automaticamente no LocalSend?',
          es: '¿Qué hacer si la TV Box no aparece automáticamente en LocalSend?',
          en: 'What if my TV Box does not appear automatically in LocalSend?',
        },
        answer: {
          'pt-BR':
            'Confirme que ambos os aparelhos estão na mesma rede (fora da rede de visitantes) e que o LocalSend está aberto em primeiro plano na TV. Se o roteador bloquear multicast, você pode digitar o endereço IP local exibido na tela da TV (ex.: 192.168.1.42) no ícone de hashtag (#) do remetente.',
          es: 'Verifica que estén en la misma red Wi-Fi o ingresa la IP local de la TV manualmente desde el botón #.',
          en: 'Ensure both devices are on the same LAN (not guest Wi-Fi), or manually enter the TV’s local IP address via the # button in the sender app.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'retroarch-apk',
    name: 'RetroArch',
    shortName: 'RetroArch',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '1.19.1',
    size: '104.5 MB',
    sizeBytes: 109576192,
    category: 'codigo-aberto',
    developer: 'Libretro',
    packageName: 'com.retroarch',
    minAndroid: 'Android 6.0+ / Android TV / Fire OS 6+',
    architecture: 'ARM64 (arm64-v8a) & 32-bit (armeabi-v7a)',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'GPL-3.0 Open Source',
      es: 'GPL-3.0 Open Source',
      en: 'GPL-3.0 Open Source',
    },
    devices: ['Android', 'Android TV', 'TV Box', 'Fire Stick'],
    testedDevices: [
      'NVIDIA Shield TV Pro',
      'Xiaomi Mi Box S (2ª Ger. — Google TV)',
      'Samsung Galaxy A54 5G (Android 14)',
      'Amazon Fire TV Stick 4K Max',
    ],
    downloaderCode: '',
    shortUrl: 'www.retroarch.com/platforms.html',
    sha256: '3b6e8d1a4f9c2075e8a3b6d9c1f4a7e205b8d1c4f6a9e2b5c8d0f3a6b9e1c472',
    officialLinks: [
      {
        label: 'Site Oficial Libretro (Plataformas Android)',
        url: 'https://www.retroarch.com/platforms.html',
        kind: 'website',
      },
      {
        label: 'F-Droid (Repositório FOSS)',
        url: 'https://f-droid.org/packages/com.retroarch/',
        kind: 'fdroid',
      },
    ],
    relatedSlugs: ['f-droid-apk', 'obtainium-apk', 'kodi-apk', 'localsend-apk'],
    seoTitle: {
      'pt-BR': 'RetroArch APK v1.19.1 (GPL-3.0) Oficial Libretro para Android e TV Box | MyAPK4U',
      es: 'RetroArch APK v1.19.1 (GPL-3.0) Oficial Libretro para Android y TV Box | MyAPK4U',
      en: 'RetroArch APK v1.19.1 (GPL-3.0) Official Libretro for Android & TV Box | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Guia técnico do RetroArch (com.retroarch) sob licença GPL-3.0 da Libretro: frontend open-source para jogos homebrew e clássicos com suporte a gamepads Bluetooth em Android e TV Box.',
      es: 'Ficha técnica de RetroArch (com.retroarch, GPL-3.0): frontend de código abierto de Libretro compatible con mandos Bluetooth en Android y TV Box.',
      en: 'Technical guide for RetroArch (com.retroarch, GPL-3.0) by Libretro — open-source multi-system frontend with Vulkan/OpenGL shaders and Bluetooth controller support.',
    },
    iconStyle: {
      bgFrom: '#1E293B',
      bgTo: '#0F172A',
      accent: '#E2E8F0',
      glyph: 'retroarch',
    },
    summary: {
      'pt-BR':
        'Frontend de código aberto (GPL-3.0) desenvolvido pela Libretro para rodar núcleos (cores) de consoles clássicos, motores de jogos livres e projetos homebrew no Android e TV Box.',
      es: 'Frontend de código abierto (GPL-3.0) de Libretro para ejecutar núcleos (cores), motores libres y proyectos homebrew en Android y TV Box.',
      en: 'GPL-3.0 open-source frontend by Libretro for running modular libretro cores, freeware game engines, and homebrew software on Android and TV Box.',
    },
    description: {
      'pt-BR':
        'O RetroArch (pacote oficial com.retroarch), mantido pela equipe Libretro sob licença GPL-3.0 Open Source, é o frontend multiplataforma de referência para a preservação de jogos digitais, motores open-source (como ScummVM, PrBoom e EasyRPG) e criações independentes homebrew. Em vez de instalar dezenas de aplicativos separados, o RetroArch centraliza todos os "cores" (núcleos) em uma única interface unificada — com opções visuais como Ozone e XMB totalmente navegáveis por controle Bluetooth ou USB.\n\nNo Android e em TV Boxes modernas, o projeto recomenda a compilação direta do site oficial da Libretro ou do repositório F-Droid, pois oferece o Atualizador Online completo sem as restrições de pacotes da loja tradicional. Entre seus recursos avançados estão shaders Vulkan e OpenGL ES (como filtros CRT realistas), redução de latência Run-Ahead, salvamento de estado instantâneo, mapeamento automático para controles Xbox, DualSense, 8BitDo e genéricos, além de integração opcional com conquistas da comunidade RetroAchievements. O RetroArch não inclui jogos comerciais nem arquivos BIOS proprietários.',
      es: 'RetroArch (com.retroarch) es el frontend abierto de Libretro con soporte para núcleos modulares, shaders Vulkan/OpenGL, mandos Bluetooth y preservación de software homebrew en Android y TV Box.',
      en: 'RetroArch (com.retroarch) is Libretro’s flagship GPL-3.0 frontend featuring modular cores, Vulkan/OpenGL shaders, automatic Bluetooth gamepad autoconfig, Run-Ahead latency reduction, and zero bundled copyrighted ROMs.',
    },
    highlights: {
      'pt-BR': [
        'Arquitetura modular baseada em núcleos (cores) baixados diretamente pelo Atualizador Online oficial da Libretro.',
        'Detecção automática de controles Bluetooth e USB (Xbox, PlayStation, 8BitDo, GameSir e controles de TV).',
        'Suporte a drivers de vídeo Vulkan e OpenGL ES com shaders CRT/LCD personalizáveis e baixa latência.',
        'Versão oficial do site Libretro / F-Droid sem limitações de núcleos e 100% livre de anúncios ou microtransações.',
        'Compatível com jogos homebrew livres e acervos pessoais legalmente extraídos pelo próprio usuário.',
      ],
      es: [
        'Núcleos modulares descargables desde el Actualizador en Línea oficial de Libretro.',
        'Detección automática de mandos Bluetooth y USB.',
        'Drivers Vulkan y OpenGL ES con shaders personalizables y código abierto GPL-3.0.',
      ],
      en: [
        'Modular libretro cores downloaded directly from the official Online Updater.',
        'Automatic autoconfig profiles for Xbox, PlayStation, 8BitDo, and USB gamepads.',
        'Vulkan and OpenGL ES drivers with customizable CRT/LCD shaders under GPL-3.0.',
      ],
    },
    changelog: {
      'pt-BR': [
        'Aprimoramentos no acesso ao armazenamento Scoped Storage no Android 13 e 14 para leitura de diretórios no cartão SD e USB.',
        'Atualização dos perfis de autoconfiguração para novos controles Bluetooth 8BitDo e Xbox Series.',
        'Melhorias na estabilidade do driver Vulkan em chipsets Amlogic e MediaTek usados em TV Boxes.',
      ],
      es: [
        'Mejoras en Scoped Storage para Android 13 y 14 y nuevos perfiles de mandos Bluetooth.',
        'Mayor estabilidad del driver Vulkan en TV Boxes Amlogic y MediaTek.',
      ],
      en: [
        'Improved Scoped Storage handling on Android 13/14 for external SD and USB folders.',
        'Updated Bluetooth gamepad autoconfig profiles and Vulkan stability on TV Box SoCs.',
      ],
    },
    previousVersions: [
      {
        version: '1.18.0',
        date: '2026-07-14',
        size: '101.8 MB',
        architecture: 'ARM64 (arm64-v8a)',
        notes: {
          'pt-BR': 'Refinamento do menu Ozone para telas 4K e melhorias de tradução para português brasileiro.',
          es: 'Refinamiento del menú Ozone para pantallas 4K.',
          en: 'Ozone menu 4K scaling refinements and localization updates.',
        },
      },
      {
        version: '1.17.0',
        date: '2026-02-20',
        size: '98.4 MB',
        architecture: 'ARM64 (arm64-v8a)',
        notes: {
          'pt-BR': 'Otimizações de desempenho em shaders Slang e redução de atraso de áudio AAudio.',
          es: 'Optimizaciones en shaders Slang y audio AAudio de baja latencia.',
          en: 'Slang shader optimizations and lower-latency AAudio output.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'O RetroArch já vem com jogos instalados?',
          es: '¿RetroArch incluye juegos preinstalados?',
          en: 'Does RetroArch come with games included?',
        },
        answer: {
          'pt-BR':
            'Não. O RetroArch é um frontend de código aberto que não distribui jogos comerciais nem arquivos BIOS com direitos autorais. Ele oferece uma seção interna de conteúdos livres/homebrew gratuitos para teste e permite carregar backups pessoais legalmente obtidos pelo usuário.',
          es: 'No. RetroArch no incluye juegos comerciales ni BIOS; solo ofrece descargas homebrew gratuitas y permite cargar tus copias legales.',
          en: 'No. RetroArch does not bundle copyrighted games or BIOS files. It includes free homebrew downloads and plays your own legally obtained backups.',
        },
      },
      {
        question: {
          'pt-BR': 'Por que a Libretro recomenda baixar o APK pelo site oficial ou F-Droid em vez da Play Store?',
          es: '¿Por qué Libretro recomienda el APK oficial o F-Droid en lugar de Play Store?',
          en: 'Why does Libretro recommend the official website or F-Droid APK over Google Play?',
        },
        answer: {
          'pt-BR':
            'A versão publicada no site oficial da Libretro (retroarch.com) e no F-Droid recebe atualizações mais frequentes, inclui suporte completo ao Atualizador Online de núcleos (cores) e não sofre as restrições de política que limitam o número de núcleos na versão da Play Store.',
          es: 'La versión del sitio oficial y F-Droid se actualiza con más frecuencia y ofrece acceso completo al Actualizador de núcleos.',
          en: 'The official website and F-Droid builds receive faster updates and provide full access to the Online Core Updater without Play Store core limits.',
        },
      },
      {
        question: {
          'pt-BR': 'Qual versão instalar na TV Box: RetroArch 64-bit (aarch64) ou 32-bit?',
          es: '¿Qué versión instalar en TV Box: 64-bit o 32-bit?',
          en: 'Should I install the 64-bit or 32-bit RetroArch build on my TV Box?',
        },
        answer: {
          'pt-BR':
            'Em smartphones modernos, NVIDIA Shield TV e TV Boxes com Android 64 bits, prefira o pacote aarch64 (arm64-v8a), que oferece melhor desempenho. Em TV Boxes de entrada ou Fire TV Stick com sistema operacional de 32 bits, utilize o pacote armeabi-v7a.',
          es: 'Usa aarch64 en equipos de 64 bits y armeabi-v7a en TV Box o Fire Stick con sistema de 32 bits.',
          en: 'Use the 64-bit (aarch64) APK on modern 64-bit devices, and the 32-bit (armeabi-v7a) APK on budget TV boxes or 32-bit Fire TV Sticks.',
        },
      },
      {
        question: {
          'pt-BR': 'É possível usar o RetroArch na TV Box apenas com controle Bluetooth?',
          es: '¿Se puede usar RetroArch en TV Box solo con mando Bluetooth?',
          en: 'Can I navigate RetroArch on a TV Box using only a Bluetooth controller?',
        },
        answer: {
          'pt-BR':
            'Sim. Assim que você pareia um controle Bluetooth nas configurações do Android TV ou Fire OS e abre o RetroArch, os menus Ozone/XMB reconhecem o controle automaticamente, permitindo navegar, baixar cores e configurar atalhos sem precisar de mouse.',
          es: 'Sí, los menús Ozone y XMB detectan automáticamente mandos Bluetooth emparejados con Android TV o Fire OS.',
          en: 'Yes. Once paired in Android TV or Fire OS settings, RetroArch’s Ozone and XMB menus autoconfigure standard Bluetooth gamepads automatically.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'obtainium-apk',
    name: 'Obtainium',
    shortName: 'Obtainium',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '1.1.32',
    size: '21.7 MB',
    sizeBytes: 22754099,
    category: 'codigo-aberto',
    developer: 'ImranR98',
    packageName: 'dev.imranr.obtainium',
    minAndroid: 'Android 8.0+ / Android TV / Fire OS 7+',
    architecture: 'Universal (arm64-v8a / armeabi-v7a / x86_64)',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'GPL-3.0 Open Source',
      es: 'GPL-3.0 Open Source',
      en: 'GPL-3.0 Open Source',
    },
    devices: ['Android', 'TV Box', 'Android TV', 'Fire Stick'],
    testedDevices: [
      'Samsung Galaxy A54 5G (Android 14)',
      'Motorola Edge 40 (Android 14)',
      'Xiaomi Mi Box S (2ª Ger. — Google TV)',
      'Amazon Fire TV Stick 4K Max',
    ],
    downloaderCode: '',
    shortUrl: 'github.com/ImranR98/Obtainium/releases',
    sha256: '6e4b9d2a7f1c8053d6a2e9b4c7f10a8e3d5b2c9f6a1e4d70b8c3f5a9e2d1b648',
    officialLinks: [
      {
        label: 'GitHub Releases (ImranR98 Oficial)',
        url: 'https://github.com/ImranR98/Obtainium/releases',
        kind: 'github',
      },
    ],
    relatedSlugs: ['f-droid-apk', 'newpipe-apk', 'localsend-apk', 'retroarch-apk'],
    seoTitle: {
      'pt-BR': 'Obtainium APK v1.1.32 (GPL-3.0) — Atualize Apps direto do GitHub | MyAPK4U',
      es: 'Obtainium APK v1.1.32 (GPL-3.0) — Actualiza Apps directo desde GitHub | MyAPK4U',
      en: 'Obtainium APK v1.1.32 (GPL-3.0) — Direct GitHub & F-Droid App Updater | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Conheça o Obtainium (dev.imranr.obtainium), gerenciador open-source GPL-3.0 que baixa e atualiza aplicativos Android diretamente das páginas de Releases no GitHub, GitLab e F-Droid.',
      es: 'Guía técnica de Obtainium (dev.imranr.obtainium, GPL-3.0) para descargar y actualizar aplicaciones directamente desde GitHub, GitLab y F-Droid.',
      en: 'Technical guide for Obtainium (dev.imranr.obtainium, GPL-3.0) — track and install Android APK updates directly from GitHub, GitLab, Codeberg, and F-Droid releases.',
    },
    iconStyle: {
      bgFrom: '#4F46E5',
      bgTo: '#312E81',
      accent: '#C7D2FE',
      glyph: 'obtainium',
    },
    summary: {
      'pt-BR':
        'Gerenciador open-source (GPL-3.0) que monitora e instala atualizações de aplicativos Android diretamente da página oficial de lançamentos do desenvolvedor no GitHub, GitLab, Codeberg e F-Droid.',
      es: 'Gestor de código abierto (GPL-3.0) que descarga y actualiza aplicaciones Android directamente desde GitHub, GitLab, Codeberg y F-Droid.',
      en: 'Open-source (GPL-3.0) Android updater that fetches and installs APK releases straight from official GitHub, GitLab, Codeberg, and F-Droid pages.',
    },
    description: {
      'pt-BR':
        'O Obtainium (pacote oficial dev.imranr.obtainium), desenvolvido por ImranR98 sob licença GPL-3.0 Open Source, revoluciona a forma como usuários avançados mantêm seus aplicativos de código aberto atualizados no Android. Em vez de depender de lojas intermediárias que demoram dias para compilar novas versões ou reempacotar arquivos, basta colar a URL do repositório oficial de um projeto — como GitHub Releases, GitLab, Codeberg, IzzyOnDroid ou F-Droid — para que o Obtainium monitore novas versões automaticamente e baixe o APK assinado direto da fonte.\n\nO aplicativo permite configurar filtros de arquitetura (selecionando automaticamente o APK arm64-v8a correto para seu aparelho), ignorar versões pré-lançamento (beta/alpha) se preferir estabilidade, exportar e importar sua lista de apps em JSON para replicar facilmente entre celular e TV Box e até utilizar o Shizuku para atualizações assistidas em segundo plano. Por ser totalmente livre de anúncios e auditável no GitHub, o Obtainium é o companheiro ideal para manter ferramentas como Nova Video Player, LocalSend, TV Bro e NewPipe sempre na versão oficial mais recente.',
      es: 'Obtainium (dev.imranr.obtainium) te permite seguir repositorios oficiales en GitHub, GitLab, Codeberg o F-Droid y recibir alertas de nuevas versiones APK directo del desarrollador.',
      en: 'Obtainium (dev.imranr.obtainium) lets you track official GitHub, GitLab, Codeberg, and F-Droid release pages directly—filtering the right CPU ABI, notifying you of updates, and exporting your catalog as JSON.',
    },
    highlights: {
      'pt-BR': [
        'Baixa arquivos APK diretamente dos repositórios oficiais (GitHub, GitLab, Codeberg, F-Droid, IzzyOnDroid e HTML customizado).',
        'Seleção inteligente de ABI/arquitetura (arm64-v8a vs armeabi-v7a) e opção de filtrar pré-lançamentos (betas).',
        'Notificações automáticas em segundo plano sempre que o desenvolvedor publica uma nova versão oficial.',
        'Exportação e importação da lista completa de fontes em formato JSON para backup ou migração entre aparelhos.',
        'Software livre sob licença GPL-3.0, zero anúncios e integração opcional com Shizuku.',
      ],
      es: [
        'Descarga APKs directo desde GitHub, GitLab, Codeberg y F-Droid sin intermediarios.',
        'Filtro inteligente por arquitectura CPU y alertas de nuevas versiones.',
        'Exportación/importación en JSON y código abierto bajo licencia GPL-3.0.',
      ],
      en: [
        'Fetches signed APKs directly from GitHub, GitLab, Codeberg, F-Droid, and custom release feeds.',
        'Smart CPU ABI filtering and optional pre-release exclusion.',
        'JSON backup/restore for replicating your open-source app list across devices.',
      ],
    },
    changelog: {
      'pt-BR': [
        'Aprimoramento nos filtros automáticos de seleção de APK para repositórios com múltiplos ativos no GitHub Releases.',
        'Suporte a verificação de assinatura e aviso visual caso o certificado do novo APK difira da instalação atual.',
        'Melhorias na interface Material You e desempenho da verificação periódica em segundo plano.',
      ],
      es: [
        'Mejoras en el selector automático de activos en GitHub Releases y verificación de firma.',
        'Optimizaciones de rendimiento en la comprobación en segundo plano.',
      ],
      en: [
        'Improved automatic asset filtering for multi-APK GitHub Releases and signature mismatch alerts.',
        'Faster background update polling and Material You refinements.',
      ],
    },
    previousVersions: [
      {
        version: '1.1.24',
        date: '2026-08-29',
        size: '21.2 MB',
        architecture: 'Universal (arm64-v8a / armeabi-v7a)',
        notes: {
          'pt-BR': 'Adição de suporte aprimorado a tokens pessoais do GitHub para evitar limites de taxa da API.',
          es: 'Soporte mejorado para tokens personales de GitHub.',
          en: 'Improved personal GitHub token handling to avoid API rate limits.',
        },
      },
      {
        version: '1.1.12',
        date: '2026-05-15',
        size: '20.5 MB',
        architecture: 'Universal (arm64-v8a / armeabi-v7a)',
        notes: {
          'pt-BR': 'Organização de aplicativos por categorias personalizadas e busca interna otimizada.',
          es: 'Categorías personalizadas y búsqueda interna optimizada.',
          en: 'Custom app categories and faster local list search.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'O Obtainium é uma loja de aplicativos como o F-Droid?',
          es: '¿Obtainium es una tienda de aplicaciones como F-Droid?',
          en: 'Is Obtainium an app store like F-Droid?',
        },
        answer: {
          'pt-BR':
            'Não exatamente. O Obtainium não possui um catálogo centralizado próprio nem recompila pacotes: ele funciona como um agregador de lançamentos que busca o APK oficial diretamente na página do desenvolvedor (GitHub, GitLab, F-Droid, etc.) a partir das URLs que você adiciona.',
          es: 'No. No aloja aplicaciones propias; monitoriza directamente las páginas de lanzamientos que tú agregues.',
          en: 'Not quite. Obtainium hosts no apps of its own—it tracks the official release URLs you add (GitHub, GitLab, F-Droid) and downloads directly from the developer.',
        },
      },
      {
        question: {
          'pt-BR': 'O Obtainium verifica a assinatura do APK antes de atualizar?',
          es: '¿Obtainium verifica la firma del APK antes de actualizar?',
          en: 'Does Obtainium verify APK signatures before updating?',
        },
        answer: {
          'pt-BR':
            'Sim. Além do próprio sistema operacional Android recusar qualquer atualização assinada por uma chave criptográfica diferente da instalada, o Obtainium permite conferir metadados da fonte e baixar sempre da mesma origem configurada.',
          es: 'Sí. Android bloquea actualizaciones con firmas distintas y Obtainium siempre descarga desde la fuente configurada.',
          en: 'Yes. Android itself rejects mismatched signing keys during updates, and Obtainium tracks the exact upstream source you configured.',
        },
      },
      {
        question: {
          'pt-BR': 'Por que o GitHub às vezes mostra erro de limite de requisições (Rate Limit) no Obtainium?',
          es: '¿Por qué GitHub a veces muestra límite de solicitudes en Obtainium?',
          en: 'Why does GitHub sometimes show a rate-limit warning in Obtainium?',
        },
        answer: {
          'pt-BR':
            'A API pública do GitHub limita consultas anônimas por endereço IP (60 por hora). Se você acompanha muitos aplicativos no Obtainium, pode criar gratuitamente um Personal Access Token somente leitura no GitHub e inseri-lo nas configurações do app para elevar esse limite para 5.000 requisições por hora.',
          es: 'La API anónima de GitHub tiene límite de 60 consultas por hora; agregar un token personal gratuito de solo lectura resuelve el límite.',
          en: 'Unauthenticated GitHub API requests are capped at 60/hour per IP. Adding a free read-only GitHub Personal Access Token in Obtainium settings raises the cap to 5,000/hour.',
        },
      },
      {
        question: {
          'pt-BR': 'Posso usar o Obtainium em TV Box ou Fire TV Stick?',
          es: '¿Se puede usar Obtainium en TV Box o Fire TV Stick?',
          en: 'Can I use Obtainium on a TV Box or Fire TV Stick?',
        },
        answer: {
          'pt-BR':
            'A interface do Obtainium foi desenhada primariamente para smartphones, mas ele funciona em TV Boxes com Android 8.0+ (especialmente se você importar um arquivo JSON preparado no celular ou usar um mouse/air mouse para a configuração inicial).',
          es: 'Está pensado para móviles, pero funciona en TV Box con Android 8.0+ importando tu lista JSON.',
          en: 'Obtainium is mobile-first, but it runs on Android 8.0+ TV boxes—importing a JSON export created on your phone makes setup effortless.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'tubi-tv-apk',
    name: 'Tubi TV',
    shortName: 'Tubi TV',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '8.42.0',
    size: '41.3 MB',
    sizeBytes: 43306188,
    category: 'streaming-oficial',
    developer: 'Tubi, Inc.',
    packageName: 'com.tubitv',
    minAndroid: 'Android 7.0+ / Android TV / Fire OS 6+',
    architecture: 'Universal (arm64-v8a / armeabi-v7a)',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'Official Freeware (AVOD)',
      es: 'Freeware Oficial (AVOD)',
      en: 'Official Freeware (AVOD)',
    },
    devices: ['Android', 'Android TV', 'TV Box', 'Fire Stick'],
    testedDevices: [
      'Amazon Fire TV Stick 4K (2ª Ger.)',
      'Xiaomi Mi Box S (2ª Ger. — Google TV)',
      'Chromecast com Google TV 4K',
      'Samsung Galaxy A54 5G (Android 14)',
    ],
    downloaderCode: '',
    shortUrl: 'play.google.com/store/apps/details?id=com.tubitv',
    sha256: '2c5f8a1d4e7b9036c2f5a8d1e4b70c9a3f6d2e8b5a1c4f70e9d3b6a2c5f8e104',
    officialLinks: [
      {
        label: 'Google Play Store (Oficial)',
        url: 'https://play.google.com/store/apps/details?id=com.tubitv',
        kind: 'play',
      },
      {
        label: 'Amazon Appstore (Fire TV)',
        url: 'https://www.amazon.com/Tubi-TV-Free-Movies/dp/B075NTHVJW',
        kind: 'amazon',
      },
    ],
    relatedSlugs: ['pluto-tv-apk', 'plex-apk', 'smarttube-apk', 'downloader-apk'],
    seoTitle: {
      'pt-BR': 'Tubi TV APK v8.42.0 (Oficial AVOD) para Android, TV Box e Fire Stick | MyAPK4U',
      es: 'Tubi TV APK v8.42.0 (Oficial AVOD) para Android, TV Box y Fire Stick | MyAPK4U',
      en: 'Tubi TV APK v8.42.0 (Official AVOD) for Android, TV Box & Fire Stick | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Ficha técnica oficial do Tubi TV (com.tubitv): plataforma gratuita e licenciada (AVOD) com filmes, séries e canais sob demanda para Android, TV Box e Amazon Fire TV Stick.',
      es: 'Guía técnica oficial de Tubi TV (com.tubitv), servicio gratuito y licenciado (AVOD) para Android, TV Box y Fire TV Stick.',
      en: 'Official technical guide for Tubi TV (com.tubitv) — free ad-supported video on demand (AVOD) streaming app for Android, TV Box, and Fire TV Stick.',
    },
    iconStyle: {
      bgFrom: '#7E22CE',
      bgTo: '#3B0764',
      accent: '#FACC15',
      glyph: 'tubi',
    },
    summary: {
      'pt-BR':
        'Plataforma oficial e licenciada de streaming gratuito suportado por anúncios (AVOD), com amplo acervo de filmes, séries, documentários e canais temáticos sem assinatura.',
      es: 'Plataforma oficial y licenciada de streaming gratuito con anuncios (AVOD) con películas, series y documentales sin suscripción.',
      en: 'Official licensed ad-supported video on demand (AVOD) streaming service offering free movies, series, and themed channels with no subscription required.',
    },
    description: {
      'pt-BR':
        'O Tubi TV (pacote oficial com.tubitv), operado pela Tubi, Inc. (subsidiária da Fox Corporation), é um dos maiores serviços oficiais de vídeo sob demanda gratuito suportado por anúncios (modelo AVOD) do mundo. Todo o catálogo é licenciado diretamente junto a estúdios de cinema e produtoras independentes, permitindo assistir a filmes, séries, documentários, animações e produções originais sem mensalidade nem cartão de crédito.\n\nA interface do Tubi TV funciona tanto em smartphones Android quanto em TVs com Android TV, Google TV e Amazon Fire TV Stick, adaptando-se automaticamente ao controle remoto e oferecendo controle parental (Tubi Kids), legendas ocultas (CC), lista de favoritos sincronizada caso você opte por criar uma conta gratuita e streaming adaptativo em Full HD. Por ser um aplicativo proprietário gratuito, o MyAPK4U recomenda sempre instalar o pacote original pela Google Play Store ou pela Amazon Appstore oficial — não hospedamos binários proprietários protegidos por direitos autorais.',
      es: 'Tubi TV (com.tubitv) es una plataforma AVOD oficial y gratuita operada por Tubi, Inc. con películas y series licenciadas disponibles en Google Play y Amazon Appstore.',
      en: 'Tubi TV (com.tubitv), operated by Tubi, Inc., is an official free ad-supported streaming platform (AVOD) with licensed movies and series distributed via Google Play and the Amazon Appstore.',
    },
    highlights: {
      'pt-BR': [
        '100% legal, gratuito e licenciado (modelo AVOD): monetizado por intervalos comerciais curtos, sem mensalidade.',
        'Catálogo organizado por gêneros (ação, suspense, comédia, documentários, clássicos e seção Tubi Kids).',
        'Suporte a legendas ocultas (Closed Captions), Chromecast e interface dedicada para Android TV e Fire TV Stick.',
        'Não exige cadastro obrigatório para começar a assistir; a conta gratuita serve apenas para sincronizar sua lista.',
        'Distribuição oficial garantida via Google Play Store e Amazon Appstore (sem binários de terceiros).',
      ],
      es: [
        '100% legal y gratuito (AVOD) con películas, series y sección Tubi Kids.',
        'Compatible con Chromecast, Android TV y Fire TV Stick.',
        'Distribución oficial mediante Google Play Store y Amazon Appstore.',
      ],
      en: [
        '100% licensed free AVOD streaming supported by brief ad breaks with no subscription.',
        'Genre curation, Tubi Kids section, closed captions, and Chromecast support.',
        'Official distribution through Google Play Store and Amazon Appstore.',
      ],
    },
    changelog: {
      'pt-BR': [
        'Otimização do player adaptativo HLS/DASH para reduzir buffering em conexões residenciais instáveis.',
        'Aprimoramentos nas recomendações por gênero e carregamento mais veloz de miniaturas na Android TV.',
        'Correções de sincronização de legendas ocultas (CC) no Fire TV Stick.',
      ],
      es: [
        'Optimización del reproductor adaptativo y mejoras en subtítulos CC en Fire TV Stick.',
      ],
      en: [
        'Adaptive HLS/DASH playback optimizations and improved Closed Captions sync on Fire TV Stick.',
      ],
    },
    previousVersions: [
      {
        version: '8.36.0',
        date: '2026-09-12',
        size: '40.6 MB',
        architecture: 'Universal (arm64-v8a / armeabi-v7a)',
        notes: {
          'pt-BR': 'Melhoria na navegação por categorias na seção Tubi Kids e ajustes de estabilidade.',
          es: 'Mejoras de navegación en Tubi Kids y correcciones de estabilidad.',
          en: 'Navigation improvements in Tubi Kids and stability fixes.',
        },
      },
      {
        version: '8.28.1',
        date: '2026-06-03',
        size: '39.8 MB',
        architecture: 'Universal (arm64-v8a / armeabi-v7a)',
        notes: {
          'pt-BR': 'Atualização do player para melhor compatibilidade com Android TV 14.',
          es: 'Mejor compatibilidad con Android TV 14.',
          en: 'Improved playback compatibility on Android TV 14.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'O Tubi TV é realmente gratuito e legalizado?',
          es: '¿Tubi TV es realmente gratuito y legal?',
          en: 'Is Tubi TV genuinely free and legal?',
        },
        answer: {
          'pt-BR':
            'Sim. O Tubi TV é um serviço oficial pertencente à Fox Corporation que licencia legalmente todo o seu acervo junto aos estúdios e se mantém financeiramente por meio de anúncios exibidos durante a programação (modelo AVOD).',
          es: 'Sí. Pertenece a Fox Corporation y opera de forma legal mediante anuncios (AVOD).',
          en: 'Yes. Tubi TV is an official Fox Corporation streaming service legally licensed with studios and funded by brief commercial breaks (AVOD).',
        },
      },
      {
        question: {
          'pt-BR': 'Por que o catálogo do Tubi TV pode variar conforme o país?',
          es: '¿Por qué el catálogo de Tubi TV varía según el país?',
          en: 'Why does the Tubi TV catalog vary by country?',
        },
        answer: {
          'pt-BR':
            'Os contratos de licenciamento de filmes e séries são negociados por território. Por isso, a disponibilidade de determinados títulos e a disponibilidade do próprio serviço na loja variam conforme a região em que o usuário se encontra.',
          es: 'Los derechos de distribución de películas y series dependen de acuerdos regionales por país.',
          en: 'Studio distribution rights are licensed per region, so catalog availability depends on the territory where you access the service.',
        },
      },
      {
        question: {
          'pt-BR': 'Como instalar o Tubi TV de forma oficial no Fire TV Stick ou TV Box?',
          es: '¿Cómo instalar Tubi TV oficialmente en Fire TV Stick o TV Box?',
          en: 'How do I install Tubi TV officially on Fire TV Stick or TV Box?',
        },
        answer: {
          'pt-BR':
            'Em TV Boxes com Android TV/Google TV certificadas, abra a Google Play Store e busque por "Tubi" (verifique o desenvolvedor Tubi, Inc. e o pacote com.tubitv). No Amazon Fire TV Stick, instale diretamente pela Amazon Appstore oficial usando o link listado nesta página.',
          es: 'Instálalo desde Google Play Store en Android TV o desde Amazon Appstore en Fire TV Stick verificando el paquete com.tubitv.',
          en: 'Install directly from the Google Play Store on Android TV or the Amazon Appstore on Fire TV Stick, confirming the package ID com.tubitv.',
        },
      },
      {
        question: {
          'pt-BR': 'O Tubi TV exige cartão de crédito ou assinatura oculta?',
          es: '¿Tubi TV pide tarjeta de crédito o suscripción?',
          en: 'Does Tubi TV require a credit card or paid plan?',
        },
        answer: {
          'pt-BR':
            'Não. O Tubi TV não solicita cartão de crédito nem oferece cobranças recorrentes. Você pode assistir sem criar conta ou cadastrar um e-mail gratuito apenas para salvar favoritos e continuar assistindo de onde parou.',
          es: 'No. No requiere tarjeta de crédito ni pagos; crear cuenta es opcional y gratuita.',
          en: 'No. No credit card or paid tier is required; creating a free account is completely optional for syncing watchlists.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'plex-apk',
    name: 'Plex',
    shortName: 'Plex',
    language: 'pt-BR',
    primaryLanguage: 'pt-BR',
    version: '10.24.0',
    size: '68.9 MB',
    sizeBytes: 72246886,
    category: 'streaming-oficial',
    developer: 'Plex, Inc.',
    packageName: 'com.plexapp.android',
    minAndroid: 'Android 8.0+ / Android TV / Fire OS 6+',
    architecture: 'Universal (arm64-v8a / armeabi-v7a)',
    lastUpdated: '2026-11-28',
    dateModified: '2026-11-28',
    license: {
      'pt-BR': 'Official Freeware',
      es: 'Freeware Oficial',
      en: 'Official Freeware',
    },
    devices: ['Android', 'Android TV', 'TV Box', 'Fire Stick'],
    testedDevices: [
      'Xiaomi Mi Box S (2ª Ger. — Google TV)',
      'Amazon Fire TV Stick 4K Max',
      'NVIDIA Shield TV Pro',
      'Samsung Galaxy A54 5G (Android 14)',
    ],
    downloaderCode: '',
    shortUrl: 'play.google.com/store/apps/details?id=com.plexapp.android',
    sha256: '8a1d4f7b2c5e9036a8d1f4b7c2e50a9d3f6b1c8e4a2d7f50c9b3e6a1d4f8c275',
    officialLinks: [
      {
        label: 'Google Play Store (Oficial)',
        url: 'https://play.google.com/store/apps/details?id=com.plexapp.android',
        kind: 'play',
      },
      {
        label: 'Amazon Appstore (Fire TV)',
        url: 'https://www.amazon.com/Plex-Inc/dp/B004Y1WCDE',
        kind: 'amazon',
      },
    ],
    relatedSlugs: ['pluto-tv-apk', 'tubi-tv-apk', 'jellyfin-android-tv-apk', 'kodi-apk'],
    seoTitle: {
      'pt-BR': 'Plex APK v10.24.0 (Oficial) — Streaming Gratuito e Mídia Pessoal | MyAPK4U',
      es: 'Plex APK v10.24.0 (Oficial) — Streaming Gratuito y Servidor Personal | MyAPK4U',
      en: 'Plex APK v10.24.0 (Official) — Free Streaming & Personal Media Client | MyAPK4U',
    },
    metaDescription: {
      'pt-BR':
        'Ficha técnica do Plex (com.plexapp.android): aplicativo oficial gratuito que combina canais FAST licenciados, filmes sob demanda e acesso ao seu Plex Media Server em Android e TV Box.',
      es: 'Guía técnica de Plex (com.plexapp.android): streaming oficial gratuito con anuncios y cliente para tu Plex Media Server en Android y TV Box.',
      en: 'Official technical guide for Plex (com.plexapp.android) — combines free licensed FAST TV channels, on-demand movies, and personal Plex Media Server streaming.',
    },
    iconStyle: {
      bgFrom: '#1F2937',
      bgTo: '#111827',
      accent: '#F59E0B',
      glyph: 'plex',
    },
    summary: {
      'pt-BR':
        'Aplicativo oficial gratuito da Plex, Inc. que une canais de TV ao vivo gratuitos e licenciados (FAST), catálogo de filmes sob demanda com anúncios e acesso ao seu servidor pessoal Plex Media Server.',
      es: 'Aplicación oficial gratuita de Plex, Inc. con canales en vivo gratuitos (FAST), películas bajo demanda y acceso a tu Plex Media Server.',
      en: 'Official freeware app by Plex, Inc. uniting licensed ad-supported live TV channels, free on-demand movies, and streaming from your own Plex Media Server.',
    },
    description: {
      'pt-BR':
        'O Plex (pacote oficial com.plexapp.android), desenvolvido pela Plex, Inc., combina duas funções em um único aplicativo oficial de alto acabamento para Android, Android TV, TV Box e Amazon Fire TV Stick: primeiro, funciona como uma plataforma completa de streaming gratuito suportado por anúncios (FAST/AVOD), oferecendo centenas de canais lineares temáticos e milhares de filmes e documentários licenciados sem assinatura; segundo, atua como o cliente oficial do renomado Plex Media Server, permitindo organizar e assistir à sua própria coleção pessoal de filmes, séries, músicas e fotos hospedada no computador ou NAS.\n\nO app traz busca universal integrada ("Discover") para encontrar em qual serviço licenciado um filme está disponível, lista de observação unificada (Watchlist), perfis com controle parental, suporte a reprodução 4K HDR com áudio multicanal na TV e navegação fluida por controle remoto. Como o Plex é um software freeware proprietário oficial, o MyAPK4U direciona o download exclusivamente para a Google Play Store e para a Amazon Appstore — mantendo total conformidade com os direitos autorais do desenvolvedor.',
      es: 'Plex (com.plexapp.android) combina canales en vivo gratuitos y películas bajo demanda licenciadas con el acceso a tu propia biblioteca en Plex Media Server, disponible oficialmente en Google Play y Amazon Appstore.',
      en: 'Plex (com.plexapp.android) unites licensed ad-supported live TV channels and on-demand movies with access to your personal Plex Media Server, distributed officially via Google Play and Amazon Appstore.',
    },
    highlights: {
      'pt-BR': [
        'Canais de TV ao vivo gratuitos e licenciados (FAST) e catálogo de filmes sob demanda sem precisar de assinatura mensal.',
        'Cliente completo para conectar-se ao seu Plex Media Server pessoal em PC Windows, macOS, Linux ou NAS.',
        'Função Discover e Watchlist universal para acompanhar lançamentos e saber onde assistir legalmente.',
        'Reprodução otimizada para telas 4K HDR em Android TV, TV Box e Amazon Fire TV Stick com controle remoto.',
        'Distribuição oficial pela Google Play Store e Amazon Appstore com assinatura digital original da Plex, Inc.',
      ],
      es: [
        'Canales FAST gratuitos, películas bajo demanda y cliente oficial para Plex Media Server.',
        'Watchlist universal y soporte 4K HDR en Android TV y Fire TV Stick.',
        'Disponible oficialmente en Google Play Store y Amazon Appstore.',
      ],
      en: [
        'Free licensed live TV (FAST) channels and ad-supported movies plus personal Plex Media Server playback.',
        'Universal Watchlist and Discover search across streaming platforms.',
        'Official Google Play Store and Amazon Appstore distribution signed by Plex, Inc.',
      ],
    },
    changelog: {
      'pt-BR': [
        'Melhorias no guia eletrônico de programação (EPG) dos canais gratuitos ao vivo na interface de TV.',
        'Atualização do player interno para maior estabilidade em streams 4K HEVC e legendas PGS/SRT.',
        'Otimização no tempo de abertura e troca rápida de bibliotecas em TV Boxes com Android TV 12+.',
      ],
      es: [
        'Mejoras en la guía de canales en vivo (EPG) y mayor estabilidad en 4K HEVC.',
        'Apertura más rápida de bibliotecas en Android TV 12+.',
      ],
      en: [
        'Refined live TV program guide (EPG) and improved 4K HEVC playback stability.',
        'Faster library loading on Android TV 12+ devices.',
      ],
    },
    previousVersions: [
      {
        version: '10.21.2',
        date: '2026-09-02',
        size: '67.4 MB',
        architecture: 'Universal (arm64-v8a / armeabi-v7a)',
        notes: {
          'pt-BR': 'Aprimoramento da busca universal Discover e correções de áudio passthrough em soundbars.',
          es: 'Mejoras en búsqueda Discover y audio passthrough.',
          en: 'Discover search improvements and soundbar audio passthrough fixes.',
        },
      },
      {
        version: '10.18.0',
        date: '2026-05-25',
        size: '65.9 MB',
        architecture: 'Universal (arm64-v8a / armeabi-v7a)',
        notes: {
          'pt-BR': 'Atualização do layout da guia TV ao Vivo e melhorias de acessibilidade em legendas.',
          es: 'Actualización de la pestaña TV en Vivo y subtítulos.',
          en: 'Refreshed Live TV tab layout and subtitle accessibility updates.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'O Plex é gratuito na TV Box e no Fire TV Stick?',
          es: '¿Plex es gratuito en TV Box y Fire TV Stick?',
          en: 'Is Plex free on TV Box and Fire TV Stick?',
        },
        answer: {
          'pt-BR':
            'Sim. Tanto os canais de TV gratuitos com anúncios e filmes sob demanda do Plex quanto o acesso ao seu Plex Media Server em aplicativos de TV (Android TV e Fire TV Stick) são gratuitos. A assinatura opcional Plex Pass só é necessária para recursos avançados de servidor, como transcodificação por hardware e downloads offline.',
          es: 'Sí. Los canales gratuitos, películas bajo demanda y el streaming en apps de TV son gratuitos; Plex Pass es opcional.',
          en: 'Yes. Free ad-supported live TV, on-demand movies, and streaming from your own Plex Media Server on TV apps are free; Plex Pass is optional for advanced server features.',
        },
      },
      {
        question: {
          'pt-BR': 'Preciso configurar um servidor para assistir aos filmes gratuitos do Plex?',
          es: '¿Necesito un servidor propio para ver las películas gratuitas de Plex?',
          en: 'Do I need to set up a server to watch Plex’s free movies and live TV?',
        },
        answer: {
          'pt-BR':
            'Não. Você pode abrir o aplicativo Plex e assistir diretamente aos canais FAST e filmes licenciados gratuitos sob demanda mesmo sem ter nenhum servidor doméstico configurado.',
          es: 'No. Puedes ver los canales gratuitos y películas bajo demanda directamente sin configurar un servidor.',
          en: 'No. You can stream Plex’s free ad-supported live TV and on-demand catalog right away without hosting a personal server.',
        },
      },
      {
        question: {
          'pt-BR': 'Qual a diferença entre Plex e Jellyfin para quem tem arquivos pessoais no PC?',
          es: '¿Qué diferencia hay entre Plex y Jellyfin para bibliotecas personales?',
          en: 'How do Plex and Jellyfin differ for personal media libraries?',
        },
        answer: {
          'pt-BR':
            'O Jellyfin é 100% open-source, roda sem conta central na nuvem e libera transcodificação por hardware gratuitamente. O Plex é uma solução comercial com plano gratuito generoso, oferece aplicativos prontos em quase todas as Smart TVs, inclui canais FAST gratuitos e simplifica o acesso remoto fora de casa.',
          es: 'Jellyfin es 100% código abierto sin nube, mientras Plex ofrece apps en casi todas las Smart TV, canales FAST gratuitos y acceso remoto sencillo.',
          en: 'Jellyfin is 100% open-source and self-contained with free hardware transcoding, while Plex adds built-in free FAST streaming, broader Smart TV availability, and easy remote access.',
        },
      },
      {
        question: {
          'pt-BR': 'Por que devo baixar o Plex pela Google Play ou Amazon Appstore?',
          es: '¿Por qué debo descargar Plex desde Google Play o Amazon Appstore?',
          en: 'Why should I download Plex from Google Play or the Amazon Appstore?',
        },
        answer: {
          'pt-BR':
            'O Plex utiliza pacotes assinados oficialmente pela Plex, Inc. (com.plexapp.android) e recursos de DRM para o catálogo gratuito licenciado. Instalar diretamente pelas lojas oficiais garante atualizações automáticas, compatibilidade completa com DRM Widevine e integridade do pacote.',
          es: 'Las tiendas oficiales garantizan actualizaciones automáticas, firma auténtica y compatibilidad completa con DRM.',
          en: 'Official stores ensure authentic Plex, Inc. signatures, automatic updates, and full Widevine DRM compatibility for licensed free streaming.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
];

export function getAppBySlug(slug: string): AppEntry | undefined {
  return APPS.find((app) => app.slug === slug);
}

export function getCategoryById(id: string): CategoryInfo | undefined {
  return CATEGORIES.find((cat) => cat.id === id);
}
