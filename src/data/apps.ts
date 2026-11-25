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
    seoTitle: 'Apps para TV Box e Fire TV Stick (Utilitários e Open Source) | MyAPK4U',
    metaDescription:
      'Baixe utilitários oficiais e aplicativos de código aberto para TV Box, Android TV e Amazon Fire TV Stick com códigos Downloader, hash SHA-256 e guias via ADB ou USB.',
    h1: 'Aplicativos para TV Box, Android TV e Fire TV Stick',
    introParagraphs: [
      'Esta categoria reúne utilitários gratuitos oficiais e ferramentas open-source projetadas para facilitar a rotina em aparelhos Android TV, TV Box e Amazon Fire TV Stick. Cada página detalha a navegação por controle remoto (D-pad), requisitos mínimos do sistema operacional e o método mais prático de instalação.',
      'Todos os aplicativos listados aqui são distribuídos legitimamente pelos seus respectivos desenvolvedores ou repositórios de código aberto, acompanhados de código Downloader, instruções de envio via rede Wi-Fi local, ADB ou pen drive USB e assinatura SHA-256 para conferência.',
    ],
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
      'Conheça os melhores players de mídia de código aberto (GPLv2) para Android, TV Box e Fire TV Stick, como VLC for Android e Kodi Media Center, com guia de instalação e SHA-256.',
    h1: 'Players de Mídia e Centrais Multimídia Open Source',
    introParagraphs: [
      'Os players de mídia de código aberto são a escolha mais confiável para reproduzir acervos pessoais em HD e 4K, organizar bibliotecas em servidores locais (SMB, NFS e DLNA) e garantir compatibilidade ampla com codecs modernos sem depender de formatos proprietários.',
      'No MyAPK4U documentamos versões estáveis de projetos consolidados sob licença GPLv2, como VLC for Android e Kodi Media Center, indicando arquitetura recomendada (arm64-v8a / armeabi-v7a), dispositivos físicos testados pela nossa equipe e instruções passo a passo para smartphone e televisão.',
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
      'pt-BR': 'Lojas independentes e aplicativos FOSS sob licença GPLv3 focados em transparência, privacidade e zero rastreadores proprietários.',
      es: 'Tiendas independientes y apps FOSS bajo licencia GPLv3 centradas en transparencia, privacidad y código auditable.',
      en: 'Independent FOSS app repositories and GPLv3 Android applications focused on transparency, privacy, and lightweight performance.',
    },
    seoTitle: 'Aplicativos Android de Código Aberto (FOSS / GPLv3) | MyAPK4U',
    metaDescription:
      'Explore aplicativos Android open-source sob licença GPLv3, incluindo F-Droid e NewPipe, com fichas técnicas, pacotes oficiais, hash SHA-256 e guias de instalação.',
    h1: 'Aplicativos de Código Aberto (FOSS) para Android',
    introParagraphs: [
      'O ecossistema de software livre e código aberto (FOSS) oferece alternativas auditáveis, leves e livres de rastreadores para usuários de smartphones Android e dispositivos TV Box. Como o código-fonte é público, qualquer desenvolvedor pode inspecionar permissões e compilações.',
      'Nesta seção reunimos ferramentas mantidas por comunidades reconhecidas sob licença GPLv3, como o catálogo F-Droid e o player leve NewPipe, trazendo pacote oficial, verificação SHA-256 e guias práticos para manter suas instalações sempre atualizadas.',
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
      'pt-BR': 'Plataformas oficiais de TV gratuita suportada por anúncios (FAST) e catálogo sob demanda licenciado para Android e Smart TVs.',
      es: 'Plataformas oficiales de televisión gratuita con anuncios (FAST) y catálogo bajo demanda licenciado para Android y Smart TV.',
      en: 'Official free ad-supported streaming TV (FAST) and licensed on-demand platforms for Android phones and TVs.',
    },
    seoTitle: 'Streaming Oficial Gratuito para Android e TV Box | MyAPK4U',
    metaDescription:
      'Guias e fichas técnicas de aplicativos oficiais de streaming gratuito e licenciado (FAST) para celular Android, TV Box e Fire TV Stick, como Pluto TV.',
    h1: 'Aplicativos de Streaming Oficial Gratuito para Android e TV',
    introParagraphs: [
      'Serviços oficiais de streaming gratuito suportado por anúncios (modelo FAST) permitem assistir a canais temáticos lineares, filmes licenciados e séries diretamente no celular, TV Box ou Fire TV Stick sem precisar de assinatura mensal ou cadastro obrigatório.',
      'Aqui catalogamos apenas aplicativos oficiais distribuídos por emissoras e estúdios licenciados, detalhando o nome exato do pacote Android, requisitos mínimos de sistema, aparelhos testados pela nossa equipe editorial e guias completos de instalação.',
    ],
  },
];

const DEFAULT_MIRRORS: MirrorServer[] = [
  {
    id: 'primary',
    name: {
      'pt-BR': 'Repositório Principal (Brasil CDN)',
      es: 'Repositorio Principal (CDN Latam)',
      en: 'Primary Repository (Brazil CDN)',
    },
    hostLabel: 'cdn-br.myapk4u.com',
    region: {
      'pt-BR': 'São Paulo · Alta velocidade',
      es: 'São Paulo · Alta velocidad',
      en: 'São Paulo · High-speed edge',
    },
    speedLabel: {
      'pt-BR': 'Download direto HTTPS',
      es: 'Descarga directa HTTPS',
      en: 'Direct HTTPS mirror',
    },
  },
  {
    id: 'mediafire',
    name: {
      'pt-BR': 'Espelho Alternativo (Global)',
      es: 'Espejo Alternativo (Global)',
      en: 'Alternative Mirror (Global)',
    },
    hostLabel: 'mirror-us.myapk4u.com',
    region: {
      'pt-BR': 'Backup redundante internacional',
      es: 'Respaldo redundante internacional',
      en: 'Redundant global backup',
    },
    speedLabel: {
      'pt-BR': 'Rota alternativa estável',
      es: 'Ruta alternativa estable',
      en: 'Stable fallback route',
    },
  },
];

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
    lastUpdated: '2026-11-25',
    dateModified: '2026-11-25',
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
    downloaderCode: '250931',
    shortUrl: 'aftv.news/250931',
    sha256: '4b9c1f2e7d8a3056c4e291f8a0b7d3c6e5f12a8490c3d7e1b2a4f6c8d9e01357',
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
    lastUpdated: '2026-11-25',
    dateModified: '2026-11-25',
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
    downloaderCode: '730116',
    shortUrl: 'myapk4u.com/dl/vlc',
    sha256: '8d4e2a91c5f0b73e16a84c2d9f7b5013e6a9c84d21f0b3e7c5a6d912f4b803e2',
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
            'Sim. O VLC está disponível tanto na Amazon Appstore quanto via APK oficial da VideoLAN, podendo ser instalado pelo Downloader (código 730116) ou via ADB sem depender do Google Play Services.',
          es: 'Sí, funciona de forma independiente de Google Play Services y puede instalarse desde Amazon Appstore, Downloader o ADB.',
          en: 'Yes. VLC does not require Google Play Services and can be installed via Amazon Appstore, Downloader (code 730116), or ADB.',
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
    lastUpdated: '2026-11-25',
    dateModified: '2026-11-25',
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
    downloaderCode: '35625',
    shortUrl: 'myapk4u.com/dl/kodi',
    sha256: 'c3f7a8194e2b605d9a1c8e4f73b2d50618e4a9c2f7b1d6038e5a2c9f4b71d0e8',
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
            'Embora seja totalmente oficial e open-source, o Kodi não está listado na Amazon Appstore. A própria XBMC Foundation disponibiliza o arquivo APK oficial para instalação via Downloader (código 35625) ou ADB.',
          es: 'Kodi no figura en la Amazon Appstore, por lo que la propia fundación distribuye su APK oficial para instalarlo vía Downloader o ADB.',
          en: 'Kodi is not listed in the Amazon Appstore, so the XBMC Foundation distributes the official APK for installation via Downloader or ADB.',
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
    lastUpdated: '2026-11-25',
    dateModified: '2026-11-25',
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
    downloaderCode: '642198',
    shortUrl: 'myapk4u.com/dl/fdroid',
    sha256: '1a6d9c4e7f2b8305a9e1c4d7f6b2083e5c1a9d4f7b8e2036c5a1d9f4e7b28360',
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
    lastUpdated: '2026-11-25',
    dateModified: '2026-11-25',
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
    downloaderCode: '584210',
    shortUrl: 'myapk4u.com/dl/newpipe',
    sha256: '7e2c5a81d4f90b36e8c1a7d2f5b4903e6c8a1d7f2b5e4903a6c8d1f7e2b54901',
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
    lastUpdated: '2026-11-25',
    dateModified: '2026-11-25',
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
    shortUrl: 'myapk4u.com/dl/smarttube',
    sha256: '5f1b8e3d9a4c7026e1f8b3d5a9c47028e6f1b3d9a5c47028e1f6b9d3a5c87240',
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
    lastUpdated: '2026-11-25',
    dateModified: '2026-11-25',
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
    downloaderCode: '492815',
    shortUrl: 'myapk4u.com/dl/plutotv',
    sha256: '2c8f4a19e6b3d057a1c8f4e29b6d3057c8a1f4e29b6d3057e4a8c1f29b6d0375',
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
    lastUpdated: '2026-11-25',
    dateModified: '2026-11-25',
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
    downloaderCode: '718394',
    shortUrl: 'myapk4u.com/dl/sfttv',
    sha256: '9a3e7c15b4d8206f1e9a3c75b4d8206f7c1e9a35b4d8206f3c7e9a15b4d86204',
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
];

export function getAppBySlug(slug: string): AppEntry | undefined {
  return APPS.find((app) => app.slug === slug);
}

export function getCategoryById(id: string): CategoryInfo | undefined {
  return CATEGORIES.find((cat) => cat.id === id);
}
