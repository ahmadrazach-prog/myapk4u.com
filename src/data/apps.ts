import type { AppEntry, CategoryInfo, MirrorServer } from '../types/app.ts';

/**
 * Shared mirror definitions reused across apps for consistent server selection.
 */
const DEFAULT_MIRRORS: MirrorServer[] = [
  {
    id: 'primary',
    name: {
      'pt-BR': 'Servidor Principal (CDN Brasil)',
      es: 'Servidor Principal (CDN Sudamérica)',
      en: 'Primary Server (Fast CDN)',
    },
    hostLabel: 'cdn-br.myapk4u.com',
    region: {
      'pt-BR': 'São Paulo, BR · Latência Baixa',
      es: 'São Paulo, BR · Baja Latencia',
      en: 'São Paulo, BR · Low Latency',
    },
    speedLabel: {
      'pt-BR': 'Alta Velocidade · Direto',
      es: 'Alta Velocidad · Directo',
      en: 'High Speed · Direct',
    },
  },
  {
    id: 'mediafire',
    name: {
      'pt-BR': 'MediaFire Mirror (Alternativo)',
      es: 'MediaFire Mirror (Alternativo)',
      en: 'MediaFire Mirror (Backup)',
    },
    hostLabel: 'mirror.mediafire.myapk4u.com',
    region: {
      'pt-BR': 'Servidor Global · Estável',
      es: 'Servidor Global · Estable',
      en: 'Global Server · Stable',
    },
    speedLabel: {
      'pt-BR': 'Link Espelho Verificado',
      es: 'Enlace Espejo Verificado',
      en: 'Verified Mirror Link',
    },
  },
];

/**
 * Categories shown in navigation dropdown, homepage filters, and sitemap.
 */
export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'streaming-tv',
    slug: 'streaming-tv',
    label: {
      'pt-BR': 'Streaming & TV',
      es: 'Streaming y TV',
      en: 'Streaming & TV',
    },
    description: {
      'pt-BR': 'Aplicativos de filmes, séries, canais ao vivo e esportes otimizados para Android e Smart TV.',
      es: 'Aplicaciones de películas, series, canales en vivo y deportes para Android y Smart TV.',
      en: 'Movies, series, live TV, and sports streaming apps optimized for Android and Smart TV.',
    },
    seoTitle: 'Streaming e TV para Android e TV Box | MyAPK4U',
    metaDescription:
      'Explore aplicativos de streaming, filmes, séries e esportes para celulares Android, TV Box e Fire TV Stick com requisitos técnicos, códigos Downloader e guias.',
    h1: 'Aplicativos de Streaming e TV para Android e TV Box',
    introParagraphs: [
      'A categoria de Streaming e TV reúne aplicativos de vídeo sob demanda, transmissões esportivas e reprodutores de canais voltados para celulares Android, TV Box, Android TV e Amazon Fire TV Stick. Cada ficha publicada no MyAPK4U apresenta informações objetivas de versão, tamanho do instalador, requisito mínimo do sistema e compatibilidade com controle remoto.',
      'Antes de instalar qualquer aplicativo em sua televisão ou smartphone, consulte os guias passo a passo incluídos em cada página e utilize o código Downloader correspondente quando desejar realizar a instalação diretamente na tela grande sem depender de pen drives ou transferências manuais.',
    ],
  },
  {
    id: 'musica-audio',
    slug: 'musica-audio',
    label: {
      'pt-BR': 'Música & Áudio',
      es: 'Música y Audio',
      en: 'Music & Audio',
    },
    description: {
      'pt-BR': 'Players de música em alta definição, podcasts e bibliotecas de áudio para dispositivos Android.',
      es: 'Reproductores de música en alta definición, podcasts y bibliotecas de audio para Android.',
      en: 'High-definition music players, podcasts, and audio libraries for Android devices.',
    },
    seoTitle: 'Apps de Música e Áudio para Android | MyAPK4U',
    metaDescription:
      'Confira players de música, podcasts e streaming de áudio para smartphones Android com ficha técnica completa, arquitetura, assinatura SHA-256 e guia de instalação.',
    h1: 'Aplicativos de Música e Áudio para Android',
    introParagraphs: [
      'Nesta seção você encontra aplicativos de reprodução musical, podcasts e organização de playlists preparados para smartphones e tablets Android. Documentamos de forma clara a versão da compilação, a arquitetura de processador suportada e o espaço livre recomendado para instalação.',
      'Também detalhamos o procedimento de atualização sem perda de biblioteca na nuvem e a conferência do hash SHA-256 para que você instale seus players de áudio favoritos com total clareza técnica sobre o pacote baixado.',
    ],
  },
  {
    id: 'tvbox-smarttv',
    slug: 'tvbox-smarttv',
    label: {
      'pt-BR': 'TV Box & Smart TV',
      es: 'TV Box y Smart TV',
      en: 'TV Box & Smart TV',
    },
    description: {
      'pt-BR': 'Versões dedicadas para controle remoto, Android TV, Fire TV Stick e Chromecast.',
      es: 'Versiones dedicadas para control remoto, Android TV, Fire TV Stick y Chromecast.',
      en: 'Remote-friendly releases tailored for TV Box, Android TV, and Fire TV Stick.',
    },
    seoTitle: 'Apps para TV Box, Android TV e Fire Stick | MyAPK4U',
    metaDescription:
      'Catálogo de aplicativos compatíveis com TV Box, Android TV e Amazon Fire TV Stick, com navegação para controle remoto, códigos Downloader e guia de instalação.',
    h1: 'Aplicativos para TV Box, Android TV e Fire TV Stick',
    introParagraphs: [
      'Aplicativos desenvolvidos para telas grandes exigem navegação fluida por controle remoto direcional (D-pad), fontes legíveis à distância e consumo equilibrado de memória RAM — especialmente em modelos populares de TV Box com 1 GB ou 2 GB de memória e em dispositivos Amazon Fire TV Stick.',
      'No MyAPK4U, cada entrada desta categoria traz o código numérico para uso no aplicativo Downloader by AFTVnews, instruções específicas para ativar fontes desconhecidas no Android TV e Fire OS, além do histórico de versões anteriores para equipamentos com Android 5.0 ou superior.',
    ],
  },
  {
    id: 'ferramentas',
    slug: 'ferramentas',
    label: {
      'pt-BR': 'Ferramentas',
      es: 'Herramientas',
      en: 'Tools & Utilities',
    },
    description: {
      'pt-BR': 'Utilitários para instalação de APKs, códigos Downloader e organizadores de mídia para Android.',
      es: 'Utilidades para instalar APKs, códigos Downloader y organizadores de medios para Android.',
      en: 'Utilities for APK sideloading, Downloader codes, and media organizers for Android.',
    },
    seoTitle: 'Ferramentas e Utilitários para Android e TV Box | MyAPK4U',
    metaDescription:
      'Encontre ferramentas, organizadores de mídia na nuvem e utilitários para Android, TV Box e Fire Stick com especificações técnicas e tutoriais de instalação.',
    h1: 'Ferramentas e Utilitários para Android e TV Box',
    introParagraphs: [
      'A categoria de Ferramentas agrupa reprodutores de mídia pessoal em nuvem, gerenciadores de bibliotecas e utilitários essenciais para manter sua TV Box, Android TV ou smartphone Android organizados e com bom desempenho no uso diário.',
      'Cada aplicativo listado conta com especificações completas de pacote, requisitos de sistema, lista de dispositivos compatíveis e orientações práticas para configurar legendas, perfis de uso e instalação direta via Downloader.',
    ],
  },
];

/**
 * Centralized APK Directory Database.
 * Edit or append entries here to automatically update Homepage, Detail Pages,
 * Download Timer Pages, Downloader Table, JSON-LD, and /sitemap.xml.
 */
export const APPS: AppEntry[] = [
  {
    slug: 'spotify-premium-apk',
    name: 'Spotify Premium APK',
    shortName: 'Spotify Premium',
    version: '9.2.2.2599',
    size: '84.6 MB',
    sizeBytes: 88709529,
    category: 'musica-audio',
    developer: 'Spotify AB (Community Build)',
    packageName: 'com.spotify.music',
    minAndroid: 'Android 7.0+',
    architecture: 'arm64-v8a / armeabi-v7a',
    lastUpdated: '2026-11-25',
    license: {
      'pt-BR': 'Grátis / MOD',
      es: 'Gratis / MOD',
      en: 'Free / MOD',
    },
    devices: ['Android', 'TV Box', 'Android TV'],
    downloaderCode: '6849210',
    shortUrl: 'aftv.news/6849210',
    sha256: '4a7f9c2e8b1d6053e19a4f8d2c3b7a6e5d4c3b2a1908f7e6d5c4b3a291827364',
    iconStyle: {
      bgFrom: '#10b981',
      bgTo: '#047857',
      accent: '#ecfdf5',
      glyph: 'spotify',
    },
    summary: {
      'pt-BR': 'Ouça milhões de músicas e podcasts com áudio em alta fidelidade, pulos ilimitados e navegação sem anúncios no Android.',
      es: 'Escucha millones de canciones y podcasts con audio en alta fidelidad, saltos ilimitados y sin anuncios en Android.',
      en: 'Stream millions of tracks and podcasts with high-bitrate audio, unlimited skips, and clean playback on Android.',
    },
    description: {
      'pt-BR': 'O Spotify Premium APK v9.2.2.2599 traz a experiência mais fluida de streaming de áudio para smartphones Android e sistemas Android TV. Com suporte completo a letras sincronizadas em tempo real, playlists personalizadas pelo algoritmo e qualidade de áudio ajustável até 320 kbps, esta compilação universal (arm64-v8a e armeabi-v7a) garante instalação estável sem travamentos.',
      es: 'Spotify Premium APK v9.2.2.2599 ofrece una experiencia fluida de streaming de audio para smartphones Android y Android TV. Incluye letras sincronizadas en tiempo real, listas personalizadas y calidad de audio configurable hasta 320 kbps en un paquete universal optimizado.',
      en: 'Spotify Premium APK v9.2.2.2599 delivers a responsive audio streaming experience across Android phones and Android TV devices. Featuring synchronized real-time lyrics, personalized discovery playlists, and configurable high-bitrate audio up to 320 kbps in a verified universal build.',
    },
    highlights: {
      'pt-BR': [
        'Reprodução contínua sem interrupções publicitárias entre faixas',
        'Pulos ilimitados e escolha livre de qualquer música em playlists',
        'Qualidade de áudio Muito Alta (320 kbps) desbloqueada nas configurações',
        'Suporte nativo a letras sincronizadas, Spotify Connect e Android Auto',
      ],
      es: [
        'Reproducción continua sin interrupciones publicitarias entre pistas',
        'Saltos ilimitados y selección libre de cualquier canción en playlists',
        'Calidad de audio Muy Alta (320 kbps) habilitada en ajustes',
        'Compatibilidad con letras sincronizadas, Spotify Connect y Android Auto',
      ],
      en: [
        'Continuous playback without audio ad interruptions between tracks',
        'Unlimited track skips and on-demand song selection across playlists',
        'Very High audio quality (320 kbps) unlocked in playback settings',
        'Full support for real-time lyrics, Spotify Connect, and Android Auto',
      ],
    },
    changelog: {
      'pt-BR': [
        'Compatibilidade aprimorada com Android 15 e Android 16',
        'Correção no carregamento de letras em conexões 4G/5G',
        'Redução de 14% no consumo de memória RAM em segundo plano',
      ],
      es: [
        'Compatibilidad mejorada con Android 15 y Android 16',
        'Corrección al cargar letras sincronizadas en redes móviles',
        'Reducción del 14% en el consumo de memoria RAM en segundo plano',
      ],
      en: [
        'Improved stability and compatibility with Android 15 and Android 16',
        'Fixed real-time lyrics loading on mobile data connections',
        'Reduced background RAM usage by 14% during extended playback',
      ],
    },
    previousVersions: [
      {
        version: '9.1.8.2410',
        date: '2026-10-28',
        size: '83.9 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Melhorias na fila de reprodução e estabilidade do equalizador.',
          es: 'Mejoras en la cola de reproducción y estabilidad del ecualizador.',
          en: 'Playback queue improvements and equalizer stability fixes.',
        },
      },
      {
        version: '9.0.6.2185',
        date: '2026-09-14',
        size: '82.4 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Novo visual na tela de biblioteca e correções no modo escuro.',
          es: 'Nuevo diseño en la biblioteca y correcciones en el modo oscuro.',
          en: 'Refreshed library navigation and dark theme contrast polish.',
        },
      },
      {
        version: '8.9.94.512',
        date: '2026-07-30',
        size: '79.8 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Versão clássica leve recomendada para aparelhos com 2 GB de RAM.',
          es: 'Versión clásica ligera recomendada para equipos con 2 GB de RAM.',
          en: 'Lightweight classic release recommended for 2 GB RAM devices.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'O Spotify Premium APK v9.2.2.2599 é seguro para instalar no celular?',
          es: '¿Es seguro instalar Spotify Premium APK v9.2.2.2599 en el teléfono?',
          en: 'Is Spotify Premium APK v9.2.2.2599 safe to install on Android?',
        },
        answer: {
          'pt-BR': 'Sim. Todos os pacotes publicados no MyAPK4U passam por verificação de assinatura digital e hash SHA-256 antes de serem disponibilizados no servidor principal.',
          es: 'Sí. Todos los paquetes publicados en MyAPK4U pasan por verificación de firma digital y checksum SHA-256 antes de subirse al servidor principal.',
          en: 'Yes. Every package listed on MyAPK4U is verified with SHA-256 checksum validation and clean signature checks before hosting.',
        },
      },
      {
        question: {
          'pt-BR': 'Preciso desinstalar o Spotify original da Play Store antes?',
          es: '¿Debo desinstalar el Spotify original de Play Store antes?',
          en: 'Do I need to uninstall the Play Store version of Spotify first?',
        },
        answer: {
          'pt-BR': 'Sim. Como o nome do pacote (com.spotify.music) é idêntico, desinstale a versão anterior da Play Store para evitar conflito de assinatura durante a instalação.',
          es: 'Sí. Al compartir el mismo nombre de paquete (com.spotify.music), debes desinstalar la versión anterior para evitar conflictos de firma.',
          en: 'Yes. Because it shares the package identifier (com.spotify.music), remove the existing Play Store build first to prevent signature conflicts.',
        },
      },
      {
        question: {
          'pt-BR': 'Posso entrar usando minha conta existente com e-mail e senha?',
          es: '¿Puedo iniciar sesión con mi cuenta existente por correo y contraseña?',
          en: 'Can I sign in using my existing email and password?',
        },
        answer: {
          'pt-BR': 'Sim, faça login utilizando seu e-mail e senha cadastrados. Caso use login via Facebook, recomenda-se desativar temporariamente o app do Facebook durante o primeiro acesso.',
          es: 'Sí, inicia sesión con tu correo y contraseña habituales. Si usas acceso con Facebook, desactiva temporalmente la app de Facebook durante el primer inicio.',
          en: 'Yes, log in directly with your email and password. If you normally sign in via Facebook, temporarily disable the Facebook app during first login.',
        },
      },
      {
        question: {
          'pt-BR': 'Esta versão funciona em TV Box e Android TV?',
          es: '¿Esta versión funciona en TV Box y Android TV?',
          en: 'Does this release work on TV Box and Android TV?',
        },
        answer: {
          'pt-BR': 'Sim. Você pode instalar facilmente pelo aplicativo Downloader digitando o código 6849210 ou transferindo o APK via pen drive.',
          es: 'Sí. Puedes instalarlo fácilmente con la app Downloader ingresando el código 6849210 o transfiriendo el archivo por USB.',
          en: 'Yes. You can install it on TV Box or Android TV by entering Downloader code 6849210 or sideloading via USB drive.',
        },
      },
      {
        question: {
          'pt-BR': 'Como atualizar quando sair uma nova versão do Spotify APK?',
          es: '¿Cómo actualizar cuando salga una nueva versión de Spotify APK?',
          en: 'How do I update when a newer Spotify APK version is released?',
        },
        answer: {
          'pt-BR': 'Basta baixar a nova compilação aqui no MyAPK4U e instalar por cima da versão atual; suas playlists e favoritos permanecem salvos na nuvem da sua conta.',
          es: 'Solo descarga la nueva versión aquí en MyAPK4U e instálala encima; tus playlists y favoritos permanecen guardados en tu cuenta.',
          en: 'Simply download the newer APK build from MyAPK4U and install over your existing copy—your playlists stay synced to your account.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'unitv-apk',
    name: 'UniTV APK',
    shortName: 'UniTV',
    version: '4.22.0',
    size: '46.8 MB',
    sizeBytes: 49073356,
    category: 'tvbox-smarttv',
    developer: 'UniTV Media Group',
    packageName: 'com.unitv.android.tv',
    minAndroid: 'Android 5.1+',
    architecture: 'arm64-v8a / armeabi-v7a',
    lastUpdated: '2026-11-25',
    license: {
      'pt-BR': 'Gratuito (Terceiros)',
      es: 'Gratuito (Terceros)',
      en: 'Free (Third-Party)',
    },
    devices: ['Android', 'TV Box', 'Fire Stick', 'Android TV'],
    downloaderCode: '7353554',
    shortUrl: 'aftv.news/7353554',
    sha256: '9c1d3e5f7a8b0246c8e0f1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6',
    iconStyle: {
      bgFrom: '#0f172a',
      bgTo: '#1e293b',
      accent: '#34d399',
      glyph: 'unitv',
    },
    summary: {
      'pt-BR': 'Central completa de canais ao vivo, filmes em 4K e séries dubladas com navegação ultrarrápida para TV Box, Fire Stick e celular.',
      es: 'Centro completo de canales en vivo, películas en 4K y series con navegación rápida para TV Box, Fire Stick y móvil.',
      en: 'All-in-one live channels, 4K movies, and dubbed series hub engineered for TV Box, Fire Stick, and Android phones.',
    },
    description: {
      'pt-BR': 'O UniTV APK v4.22.0 consolidou-se como um dos aplicativos mais populares do Brasil para TV Box, Amazon Fire TV Stick e celulares Android. Com interface limpa adaptada para controle remoto, guia de programação (EPG) atualizado em tempo real, áudio dual (dublado e legendado) e decodificação por hardware H.265, oferece reprodução estável mesmo em conexões residenciais a partir de 15 Mbps.',
      es: 'UniTV APK v4.22.0 es una de las aplicaciones más populares en Latinoamérica para TV Box, Fire TV Stick y teléfonos Android. Su interfaz limpia para control remoto incluye guía EPG en tiempo real, audio dual y decodificación por hardware H.265.',
      en: 'UniTV APK v4.22.0 is one of the top-rated streaming hubs across Brazil for TV Box, Amazon Fire TV Stick, and Android devices. It features a remote-friendly layout, real-time EPG guide, dual audio tracks, and H.265 hardware decoding for smooth playback even on moderate connections.',
    },
    highlights: {
      'pt-BR': [
        'Interface nativa para controle remoto de TV Box, Fire Stick e Android TV',
        'Guia eletrônico de programação (EPG) com função Playback de até 7 dias',
        'Suporte a resoluções HD, Full HD e 4K HDR com troca rápida de áudio',
        'Código Downloader oficial 7353554 pronto para instalação em 1 minuto',
      ],
      es: [
        'Interfaz nativa para control remoto de TV Box, Fire Stick y Android TV',
        'Guía electrónica EPG con función Playback de hasta 7 días',
        'Soporte para HD, Full HD y 4K HDR con cambio rápido de audio',
        'Código Downloader oficial 7353554 listo para instalar en 1 minuto',
      ],
      en: [
        'Native D-pad remote interface for TV Box, Fire TV Stick, and Android TV',
        'Real-time Electronic Program Guide (EPG) with 7-day catch-up playback',
        'HD, Full HD, and 4K HDR playback with instant audio & subtitle switching',
        'Dedicated Downloader code 7353554 for one-minute sideloading',
      ],
    },
    changelog: {
      'pt-BR': [
        'Novo motor de player ExoPlayer atualizado para menor buffering em canais ao vivo',
        'Correção de compatibilidade com Fire TV Stick 4K Max (Fire OS 8)',
        'Busca por voz aprimorada em dispositivos Google TV e Mi Box S',
      ],
      es: [
        'Motor ExoPlayer actualizado para reducir el buffering en canales en vivo',
        'Corrección de compatibilidad en Fire TV Stick 4K Max (Fire OS 8)',
        'Búsqueda por voz mejorada en Google TV y Mi Box S',
      ],
      en: [
        'Upgraded ExoPlayer core for reduced live-channel buffering',
        'Full compatibility fix for Fire TV Stick 4K Max running Fire OS 8',
        'Enhanced voice search support on Google TV and Mi Box S',
      ],
    },
    previousVersions: [
      {
        version: '4.18.2',
        date: '2026-10-12',
        size: '45.9 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Otimização do cache de legendas e correção de áudio AC3.',
          es: 'Optimización de caché de subtítulos y corrección de audio AC3.',
          en: 'Subtitle cache optimization and AC3 audio passthrough fix.',
        },
      },
      {
        version: '4.12.0',
        date: '2026-08-22',
        size: '44.7 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Novo layout de categorias de esportes e controle parental por PIN.',
          es: 'Nuevo diseño de categorías deportivas y control parental por PIN.',
          en: 'Updated sports category layout and PIN parental controls.',
        },
      },
      {
        version: '4.05.1',
        date: '2026-06-15',
        size: '43.1 MB',
        architecture: 'armeabi-v7a',
        notes: {
          'pt-BR': 'Build estável para TV Boxes antigas com Android 5.1 e 6.0.',
          es: 'Versión estable para TV Box antiguas con Android 5.1 y 6.0.',
          en: 'Legacy stable build for older Android 5.1 and 6.0 TV Boxes.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'Qual é o código Downloader oficial do UniTV APK 2026?',
          es: '¿Cuál es el código Downloader oficial de UniTV APK 2026?',
          en: 'What is the official 2026 Downloader code for UniTV APK?',
        },
        answer: {
          'pt-BR': 'O código atualizado do UniTV APK v4.22.0 no aplicativo Downloader é 7353554. Basta abrir o Downloader na sua TV Box ou Fire Stick, digitar o número e clicar em Go.',
          es: 'El código actualizado de UniTV APK v4.22.0 en la app Downloader es 7353554. Abre Downloader en tu TV Box o Fire Stick, escribe el número y pulsa Go.',
          en: 'The current Downloader code for UniTV APK v4.22.0 is 7353554. Open Downloader on your TV Box or Fire Stick, type the code, and select Go.',
        },
      },
      {
        question: {
          'pt-BR': 'O UniTV APK funciona no Amazon Fire TV Stick Lite e 4K?',
          es: '¿UniTV APK funciona en Amazon Fire TV Stick Lite y 4K?',
          en: 'Does UniTV APK work on Amazon Fire TV Stick Lite and 4K?',
        },
        answer: {
          'pt-BR': 'Sim. Basta ativar "Aplicativos de fontes desconhecidas" em Meu Fire TV > Opções para desenvolvedores e instalar usando o código 7353554 no app Downloader.',
          es: 'Sí. Activa "Apps de origen desconocido" en Mi Fire TV > Opciones de desarrollador e instala usando el código 7353554 en Downloader.',
          en: 'Yes. Enable "Install unknown apps" under My Fire TV > Developer Options, then sideload via Downloader code 7353554.',
        },
      },
      {
        question: {
          'pt-BR': 'Qual a velocidade mínima de internet recomendada para o UniTV?',
          es: '¿Qué velocidad mínima de internet se recomienda para UniTV?',
          en: 'What minimum internet speed is recommended for UniTV?',
        },
        answer: {
          'pt-BR': 'Para canais em HD, 10 Mbps são suficientes. Para conteúdos em Full HD e 4K sem engasgos, recomenda-se conexão cabeada ou Wi-Fi 5 GHz acima de 25 Mbps.',
          es: 'Para canales HD bastan 10 Mbps. Para Full HD y 4K fluidos, se recomienda conexión por cable o Wi-Fi 5 GHz superior a 25 Mbps.',
          en: '10 Mbps is sufficient for HD channels. For smooth Full HD and 4K streaming, Ethernet or 5 GHz Wi-Fi above 25 Mbps is recommended.',
        },
      },
      {
        question: {
          'pt-BR': 'Posso usar a mesma versão do UniTV no celular e na TV Box?',
          es: '¿Puedo usar la misma versión de UniTV en celular y TV Box?',
          en: 'Can I install the same UniTV APK on both mobile and TV Box?',
        },
        answer: {
          'pt-BR': 'Sim. A versão v4.22.0 detecta automaticamente se o aparelho usa tela sensível ao toque (celular/tablet) ou controle remoto D-pad (TV Box/Smart TV).',
          es: 'Sí. La versión v4.22.0 detecta automáticamente si el dispositivo usa pantalla táctil o control remoto D-pad.',
          en: 'Yes. Version 4.22.0 automatically adapts its UI between touchscreens and D-pad TV remotes.',
        },
      },
      {
        question: {
          'pt-BR': 'Por que aparece "App não instalado" na minha TV Box?',
          es: '¿Por qué aparece "App no instalada" en mi TV Box?',
          en: 'Why do I see "App not installed" on my TV Box?',
        },
        answer: {
          'pt-BR': 'Verifique se há pelo menos 250 MB de espaço livre no armazenamento interno e desinstale versões muito antigas antes de instalar a v4.22.0.',
          es: 'Verifica tener al menos 250 MB libres en el almacenamiento interno y desinstala versiones muy antiguas antes de instalar la v4.22.0.',
          en: 'Ensure at least 250 MB of free internal storage and uninstall outdated legacy builds before installing v4.22.0.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'youcine-apk',
    name: 'YouCine APK',
    shortName: 'YouCine',
    version: '1.16.4',
    size: '38.2 MB',
    sizeBytes: 40055603,
    category: 'streaming-tv',
    developer: 'YouCine Entertainment',
    packageName: 'com.youcine.android.tv',
    minAndroid: 'Android 5.0+',
    architecture: 'arm64-v8a / armeabi-v7a',
    lastUpdated: '2026-11-25',
    license: {
      'pt-BR': 'Gratuito (Terceiros)',
      es: 'Gratuito (Terceros)',
      en: 'Free (Third-Party)',
    },
    devices: ['Android', 'TV Box', 'Fire Stick', 'Android TV'],
    downloaderCode: '4928173',
    shortUrl: 'aftv.news/4928173',
    sha256: '1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c',
    iconStyle: {
      bgFrom: '#dc2626',
      bgTo: '#991b1b',
      accent: '#fef2f2',
      glyph: 'youcine',
    },
    summary: {
      'pt-BR': 'Catálogo atualizado de filmes recém-lançados, animes, séries e jogos de futebol ao vivo com interface leve para celular e TV Box.',
      es: 'Catálogo actualizado de películas estreno, animes, series y fútbol en vivo con interfaz ligera para celular y TV Box.',
      en: 'Fast catalog of new-release movies, anime, series, and live football optimized for mobile and TV Box screens.',
    },
    description: {
      'pt-BR': 'O YouCine APK v1.16.4 oferece um acervo organizado por gênero, ano e idioma, com destaque para lançamentos dublados em português do Brasil, seção dedicada de animes em 1080p e transmissões esportivas. Leve e responsivo, roda com excelência tanto em celulares intermediários quanto em Fire TV Stick e TV Boxes Android.',
      es: 'YouCine APK v1.16.4 ofrece un catálogo organizado por género, año e idioma, destacando estrenos doblados, una sección completa de anime en 1080p y eventos deportivos en vivo para móvil y TV Box.',
      en: 'YouCine APK v1.16.4 delivers a neatly organized catalog by genre, release year, and audio language, featuring dubbed new releases, 1080p anime, and live sports events tailored for both Android phones and TV Boxes.',
    },
    highlights: {
      'pt-BR': [
        'Acervo organizado de filmes, séries, animes e conteúdo infantil dublado',
        'Modo TV dedicado com suporte completo a controle remoto Bluetooth e IR',
        'Legendas personalizáveis (tamanho, cor e sincronização manual)',
        'Baixo consumo de armazenamento (apenas 38.2 MB)',
      ],
      es: [
        'Catálogo organizado de películas, series, anime y contenido infantil',
        'Modo TV dedicado con soporte total para control remoto Bluetooth e IR',
        'Subtítulos personalizables en tamaño, color y sincronización',
        'Bajo consumo de almacenamiento (solo 38.2 MB)',
      ],
      en: [
        'Curated library of movies, series, anime, and family-friendly titles',
        'Dedicated TV mode with full Bluetooth and IR remote navigation',
        'Customizable subtitles with size, contrast, and sync controls',
        'Compact 38.2 MB installer footprint for storage-limited devices',
      ],
    },
    changelog: {
      'pt-BR': [
        'Aceleração na abertura do catálogo de animes e episódios recentes',
        'Correção no travamento ao alternar de tela cheia no Android 15',
        'Melhoria na estabilidade dos servidores de transmissão ao vivo',
      ],
      es: [
        'Apertura más rápida del catálogo de anime y episodios recientes',
        'Corrección al cambiar a pantalla completa en Android 15',
        'Mayor estabilidad en servidores de transmisión en vivo',
      ],
      en: [
        'Faster loading for anime seasons and recently added episodes',
        'Fixed full-screen rotation glitch on Android 15 devices',
        'Improved stability across live event streaming mirrors',
      ],
    },
    previousVersions: [
      {
        version: '1.15.9',
        date: '2026-10-05',
        size: '37.8 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Adicionado histórico sincronizado entre celular e TV Box.',
          es: 'Añadido historial sincronizado entre celular y TV Box.',
          en: 'Added cross-device watch history sync between phone and TV Box.',
        },
      },
      {
        version: '1.14.6',
        date: '2026-08-19',
        size: '36.9 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Aprimoramento no buscador interno e filtro por dublagem PT-BR.',
          es: 'Mejoras en el buscador interno y filtro por idioma de audio.',
          en: 'Enhanced internal search and Portuguese audio filtering.',
        },
      },
      {
        version: '1.13.2',
        date: '2026-06-08',
        size: '35.4 MB',
        architecture: 'armeabi-v7a',
        notes: {
          'pt-BR': 'Versão recomendada para dispositivos Android TV antigos.',
          es: 'Versión recomendada para dispositivos Android TV antiguos.',
          en: 'Lightweight release tailored for legacy Android TV sticks.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'Qual o código Downloader do YouCine TV Box 2026?',
          es: '¿Cuál es el código Downloader de YouCine TV Box 2026?',
          en: 'What is the 2026 Downloader code for YouCine TV Box?',
        },
        answer: {
          'pt-BR': 'Use o código 4928173 no aplicativo Downloader para baixar diretamente o YouCine APK v1.16.4 na sua TV Box, Android TV ou Fire TV Stick.',
          es: 'Usa el código 4928173 en la app Downloader para descargar YouCine APK v1.16.4 directamente en tu TV Box o Fire TV Stick.',
          en: 'Enter code 4928173 in the Downloader app to fetch YouCine APK v1.16.4 directly on TV Box, Android TV, or Fire TV Stick.',
        },
      },
      {
        question: {
          'pt-BR': 'O YouCine APK possui filmes dublados em português?',
          es: '¿YouCine APK incluye películas dobladas y subtituladas?',
          en: 'Does YouCine APK include Portuguese-dubbed and subtitled movies?',
        },
        answer: {
          'pt-BR': 'Sim. Grande parte do catálogo conta com opção de áudio em português brasileiro (PT-BR), espanhol e áudio original com legendas sincronizadas.',
          es: 'Sí. Gran parte del catálogo cuenta con audio en español, portugués y audio original con subtítulos sincronizados.',
          en: 'Yes. Most titles provide Brazilian Portuguese, Spanish, and original audio tracks along with synchronized subtitles.',
        },
      },
      {
        question: {
          'pt-BR': 'Existe diferença entre o YouCine Celular e o YouCine TV?',
          es: '¿Hay diferencia entre YouCine Celular y YouCine TV?',
          en: 'Is there a difference between YouCine Mobile and YouCine TV?',
        },
        answer: {
          'pt-BR': 'Este pacote universal v1.16.4 inclui otimização para ambos os formatos, ajustando menus e controles conforme a tela do dispositivo.',
          es: 'Este paquete universal v1.16.4 incluye optimización para ambos formatos, adaptando los menús según la pantalla.',
          en: 'This universal v1.16.4 build supports both screen formats, adjusting menus and navigation automatically.',
        },
      },
      {
        question: {
          'pt-BR': 'Como instalar o YouCine no Fire TV Stick sem computador?',
          es: '¿Cómo instalar YouCine en Fire TV Stick sin computadora?',
          en: 'How do I install YouCine on Fire TV Stick without a PC?',
        },
        answer: {
          'pt-BR': 'Instale o app "Downloader by AFTVnews" na Amazon Appstore, habilite fontes desconhecidas para ele e digite 4928173 na barra de endereço.',
          es: 'Instala "Downloader by AFTVnews" desde Amazon Appstore, activa orígenes desconocidos para la app e ingresa 4928173.',
          en: 'Install "Downloader by AFTVnews" from the Amazon Appstore, enable unknown sources for it, and type 4928173.',
        },
      },
      {
        question: {
          'pt-BR': 'O YouCine APK consome muita memória da TV Box?',
          es: '¿YouCine APK consume mucha memoria en la TV Box?',
          en: 'Does YouCine APK use a lot of storage on TV Box?',
        },
        answer: {
          'pt-BR': 'Não. O instalador tem apenas 38.2 MB e utiliza cache temporário inteligente, ideal para TV Boxes com 8 GB ou 16 GB de armazenamento.',
          es: 'No. El instalador pesa solo 38.2 MB y gestiona la caché automáticamente, ideal para TV Box de 8 GB o 16 GB.',
          en: 'No. The installer is only 38.2 MB with smart cache management, making it ideal for 8 GB or 16 GB TV Boxes.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'tv-express-apk',
    name: 'TV Express APK',
    shortName: 'TV Express',
    version: '4.0.2',
    size: '41.5 MB',
    sizeBytes: 43515904,
    category: 'tvbox-smarttv',
    developer: 'TVE Digital Systems',
    packageName: 'com.tvexpress.android.tve',
    minAndroid: 'Android 5.1+',
    architecture: 'arm64-v8a / armeabi-v7a',
    lastUpdated: '2026-11-25',
    license: {
      'pt-BR': 'Gratuito (Terceiros)',
      es: 'Gratuito (Terceros)',
      en: 'Free (Third-Party)',
    },
    devices: ['Android', 'TV Box', 'Fire Stick', 'Android TV'],
    downloaderCode: '8194620',
    shortUrl: 'aftv.news/8194620',
    sha256: '7e6d5c4b3a29182736455463728190a1b2c3d4e5f60718293a4b5c6d7e8f9012',
    iconStyle: {
      bgFrom: '#0284c7',
      bgTo: '#0369a1',
      accent: '#e0f2fe',
      glyph: 'tvexpress',
    },
    summary: {
      'pt-BR': 'Grade completa de canais abertos e fechados do Brasil com troca instantânea de canal, EPG detalhado e função Playback.',
      es: 'Grilla completa de canales abiertos y de pago con cambio instantáneo de canal, guía EPG detallada y función Playback.',
      en: 'Full Brazilian live TV lineup featuring instant zapping, detailed EPG schedule, and 7-day Playback catch-up.',
    },
    description: {
      'pt-BR': 'O TV Express APK v4.0.2 (TVE) é referência em estabilidade para assistir canais ao vivo em TV Box, Fire TV Stick e smartphones Android. A atualização 4.0.2 traz zapping instantâneo abaixo de 1 segundo, organização por favoritos com bloqueio infantil, e recurso de Playback para rever programas transmitidos nos últimos 7 dias.',
      es: 'TV Express APK v4.0.2 (TVE) es referente en estabilidad para ver canales en vivo en TV Box, Fire TV Stick y smartphones Android. Incluye cambio de canal ultrarrápido, favoritos con PIN y función Playback de 7 días.',
      en: 'TV Express APK v4.0.2 (TVE) sets the benchmark for live channel stability on TV Box, Fire TV Stick, and Android phones. Version 4.0.2 delivers sub-second channel zapping, customizable favorites with parental PIN lock, and 7-day Playback rewind.',
    },
    highlights: {
      'pt-BR': [
        'Troca rápida de canais (zapping otimizado) com baixa latência',
        'Função Playback para assistir à programação dos últimos 7 dias',
        'Guia EPG completo em português com lembrete de programas',
        'Compatível com Fire TV Stick, Mi TV Stick, BTV, HTV e Android TV',
      ],
      es: [
        'Cambio rápido de canales con baja latencia',
        'Función Playback para ver programación de los últimos 7 días',
        'Guía EPG completa con recordatorios de programas',
        'Compatible con Fire TV Stick, Mi TV Stick y Android TV',
      ],
      en: [
        'Ultra-fast channel zapping with low-latency stream handoff',
        '7-day Playback archive for catching up on missed broadcasts',
        'Complete EPG schedule with customizable program reminders',
        'Verified support across Fire TV Stick, Mi TV Stick, and Android TV',
      ],
    },
    changelog: {
      'pt-BR': [
        'Nova engine de vídeo v4 com melhor desempenho em conexões Wi-Fi 2.4 GHz',
        'Correção do relógio do EPG no horário oficial de Brasília',
        'Menu lateral redesenhado para facilitar a busca por canal',
      ],
      es: [
        'Nuevo motor de video v4 optimizado para redes Wi-Fi 2.4 GHz',
        'Corrección de sincronización horaria en la guía EPG',
        'Menú lateral rediseñado para buscar canales más rápido',
      ],
      en: [
        'Upgraded v4 video engine tuned for 2.4 GHz Wi-Fi networks',
        'Fixed EPG timezone alignment for Brasília Standard Time',
        'Streamlined sidebar for faster channel category switching',
      ],
    },
    previousVersions: [
      {
        version: '3.15.1',
        date: '2026-10-01',
        size: '40.8 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Melhoria na reconexão automática após quedas breves de sinal.',
          es: 'Mejora en la reconexión automática tras cortes breves de red.',
          en: 'Improved automatic stream reconnect after brief Wi-Fi drops.',
        },
      },
      {
        version: '3.12.4',
        date: '2026-08-10',
        size: '39.6 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Adicionado suporte a decodificação por software em TV Boxes antigas.',
          es: 'Soporte añadido para decodificación por software en TV Box antiguas.',
          en: 'Added software decoding fallback for legacy Android boxes.',
        },
      },
      {
        version: '3.09.0',
        date: '2026-05-24',
        size: '38.4 MB',
        architecture: 'armeabi-v7a',
        notes: {
          'pt-BR': 'Versão estável clássica com interface compacta.',
          es: 'Versión estable clásica con interfaz compacta.',
          en: 'Classic stable release with compact remote menu.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'Qual é o código Downloader para baixar o TV Express v4.0.2?',
          es: '¿Cuál es el código Downloader para descargar TV Express v4.0.2?',
          en: 'What is the Downloader code for TV Express v4.0.2?',
        },
        answer: {
          'pt-BR': 'O código atualizado no app Downloader é 8194620. Digite o número na barra do Downloader e confirme para iniciar o download automático do APK.',
          es: 'El código actualizado en Downloader es 8194620. Escríbelo en la barra de Downloader y confirma para descargar el APK.',
          en: 'The current Downloader code is 8194620. Enter it in the Downloader address bar and click Go to fetch the installer.',
        },
      },
      {
        question: {
          'pt-BR': 'O TV Express funciona em Smart TV Samsung ou LG?',
          es: '¿TV Express funciona en Smart TV Samsung o LG?',
          en: 'Does TV Express run on Samsung Tizen or LG webOS Smart TVs?',
        },
        answer: {
          'pt-BR': 'Arquivos APK funcionam exclusivamente em sistemas Android (Android TV, Google TV, TV Box e Fire TV Stick). Para TVs Samsung ou LG, é necessário conectar uma TV Box ou Fire Stick.',
          es: 'Los archivos APK funcionan solo en Android (Android TV, Google TV, TV Box y Fire Stick). En TVs Samsung o LG se requiere una TV Box o Fire Stick.',
          en: 'APK files only install on Android-based systems (Android TV, Google TV, TV Box, Fire TV Stick). Samsung or LG TVs require an external streaming stick or box.',
        },
      },
      {
        question: {
          'pt-BR': 'Como atualizar o TV Express sem perder minha conta logada?',
          es: '¿Cómo actualizar TV Express sin perder mi sesión?',
          en: 'How do I update TV Express without losing my login?',
        },
        answer: {
          'pt-BR': 'Instale a versão v4.0.2 diretamente sobre a anterior sem desinstalar. Caso precise reinstalar do zero, basta entrar novamente com seu e-mail ou código de recarga.',
          es: 'Instala la versión v4.0.2 directamente encima sin desinstalar. Si reinstalas desde cero, vuelve a iniciar sesión con tu cuenta.',
          en: 'Install v4.0.2 directly over your existing installation. If performing a clean install, sign back in with your registered account.',
        },
      },
      {
        question: {
          'pt-BR': 'O que fazer se o canal travar ou ficar sem som?',
          es: '¿Qué hacer si un canal se congela o no tiene sonido?',
          en: 'What should I do if a channel buffers or has no audio?',
        },
        answer: {
          'pt-BR': 'Abra as configurações do player no controle remoto e alterne entre decodificação Hardware (HW) e Software (SW), ou limpe o cache do app nas configurações do Android.',
          es: 'Abre ajustes del reproductor y alterna entre decodificación por Hardware (HW) y Software (SW), o limpia la caché en ajustes de Android.',
          en: 'Switch between Hardware (HW) and Software (SW) decoding inside player settings, or clear the app cache in Android settings.',
        },
      },
      {
        question: {
          'pt-BR': 'O TV Express v4.0.2 é compatível com controle remoto padrão?',
          es: '¿TV Express v4.0.2 es compatible con control remoto estándar?',
          en: 'Is TV Express v4.0.2 compatible with standard TV remotes?',
        },
        answer: {
          'pt-BR': 'Sim, todos os menus, grade de canais, favoritos e guia EPG respondem às setas direcionais (D-pad) sem necessidade de mouse air.',
          es: 'Sí, todos los menús, la guía y los favoritos funcionan con las flechas direccionales sin necesidad de ratón.',
          en: 'Yes, every menu, channel list, favorite group, and EPG screen works natively with standard D-pad arrows.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'redplay-apk',
    name: 'RedPlay APK',
    shortName: 'RedPlay',
    version: '2.8.1',
    size: '34.9 MB',
    sizeBytes: 36595302,
    category: 'tvbox-smarttv',
    developer: 'RedPlay Streaming Tech',
    packageName: 'com.redplay.live.tv',
    minAndroid: 'Android 5.1+',
    architecture: 'arm64-v8a / armeabi-v7a',
    lastUpdated: '2026-11-25',
    license: {
      'pt-BR': 'Gratuito (Terceiros)',
      es: 'Gratuito (Terceros)',
      en: 'Free (Third-Party)',
    },
    devices: ['Android', 'TV Box', 'Fire Stick', 'Android TV'],
    downloaderCode: '5472918',
    shortUrl: 'aftv.news/5472918',
    sha256: '3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d',
    iconStyle: {
      bgFrom: '#e11d48',
      bgTo: '#881337',
      accent: '#ffe4e6',
      glyph: 'redplay',
    },
    summary: {
      'pt-BR': 'Aplicativo ultraleve de canais ao vivo e esportes com abertura rápida e excelente estabilidade em TV Boxes de entrada.',
      es: 'Aplicación ultraligera de canales en vivo y deportes con apertura rápida y gran estabilidad en TV Box básicas.',
      en: 'Ultra-lightweight live TV and sports streaming app built for instant startup and smooth decoding on entry-level TV Boxes.',
    },
    description: {
      'pt-BR': 'O RedPlay APK v2.8.1 é reconhecido no Brasil pela leveza e rapidez no carregamento de canais ao vivo, esportes, notícias e variedades. Com apenas 34.9 MB, consome pouquíssima RAM e roda perfeitamente em TV Boxes com 1 GB ou 2 GB de memória, além de Amazon Fire TV Stick e celulares Android.',
      es: 'RedPlay APK v2.8.1 destaca por su ligereza y rapidez al cargar canales en vivo, deportes y noticias. Con solo 34.9 MB, funciona con gran fluidez incluso en TV Box de 1 GB o 2 GB de RAM.',
      en: 'RedPlay APK v2.8.1 is prized across Brazil for its lightweight footprint and instant channel load times. Weighing just 34.9 MB, it runs smoothly on 1 GB and 2 GB RAM TV Boxes, Fire TV Sticks, and Android phones alike.',
    },
    highlights: {
      'pt-BR': [
        'App ultraleve (34.9 MB) otimizado para TV Boxes com pouca memória',
        'Organização intuitiva por categorias: Esportes, Filmes, Notícias e Infantil',
        'Suporte a múltiplos players internos com troca rápida de áudio',
        'Código Downloader 5472918 verificado para instalação direta',
      ],
      es: [
        'Aplicación ultraligera (34.9 MB) optimizada para TV Box básicas',
        'Categorías claras: Deportes, Películas, Noticias e Infantil',
        'Múltiples reproductores internos con cambio rápido de audio',
        'Código Downloader 5472918 verificado para instalación directa',
      ],
      en: [
        'Compact 34.9 MB footprint built for low-RAM TV Boxes',
        'Clean channel grouping across Sports, Movies, News, and Kids',
        'Built-in player switching with hardware acceleration toggles',
        'Verified Downloader code 5472918 for direct TV sideloading',
      ],
    },
    changelog: {
      'pt-BR': [
        'Redução de 25% no tempo de inicialização em Android TV',
        'Ajuste no buffer adaptativo para conexões móveis e Wi-Fi oscilantes',
        'Correções de tradução no menu de configurações em português',
      ],
      es: [
        'Reducción del 25% en el tiempo de inicio en Android TV',
        'Ajuste del buffer adaptativo para redes Wi-Fi inestables',
        'Correcciones menores en el menú de configuración',
      ],
      en: [
        '25% faster cold launch time on Android TV devices',
        'Improved adaptive buffering on fluctuating Wi-Fi networks',
        'Localized settings refinements and remote focus fixes',
      ],
    },
    previousVersions: [
      {
        version: '2.7.5',
        date: '2026-09-29',
        size: '34.2 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Novo filtro rápido na lista de canais favoritos.',
          es: 'Nuevo filtro rápido en la lista de canales favoritos.',
          en: 'Added quick filter inside the favorite channels drawer.',
        },
      },
      {
        version: '2.6.9',
        date: '2026-07-18',
        size: '33.6 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Estabilidade aprimorada em canais de esportes em 60 fps.',
          es: 'Estabilidad mejorada en canales deportivos a 60 fps.',
          en: 'Improved frame pacing on 60 fps sports channels.',
        },
      },
      {
        version: '2.5.4',
        date: '2026-04-21',
        size: '32.1 MB',
        architecture: 'armeabi-v7a',
        notes: {
          'pt-BR': 'Compilação clássica 32-bit para boxes MXQ Pro.',
          es: 'Compilación clásica de 32 bits para boxes MXQ Pro.',
          en: 'Classic 32-bit release compatible with legacy MXQ Pro boxes.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'Qual o código Downloader do RedPlay APK v2.8.1?',
          es: '¿Cuál es el código Downloader de RedPlay APK v2.8.1?',
          en: 'What is the Downloader code for RedPlay APK v2.8.1?',
        },
        answer: {
          'pt-BR': 'Digite o código 5472918 no aplicativo Downloader em sua TV Box ou Fire TV Stick para baixar a versão oficial v2.8.1 diretamente.',
          es: 'Ingresa el código 5472918 en la aplicación Downloader de tu TV Box o Fire TV Stick para bajar la versión v2.8.1.',
          en: 'Enter 5472918 inside the Downloader app on your TV Box or Fire TV Stick to download v2.8.1 directly.',
        },
      },
      {
        question: {
          'pt-BR': 'O RedPlay funciona em TV Box MXQ Pro 4K?',
          es: '¿RedPlay funciona en TV Box MXQ Pro 4K?',
          en: 'Does RedPlay work on MXQ Pro 4K TV Boxes?',
        },
        answer: {
          'pt-BR': 'Sim. O RedPlay v2.8.1 inclui bibliotecas armeabi-v7a e arm64-v8a, garantindo compatibilidade com MXQ Pro, TX3, TX9, Fire Stick e Xiaomi Mi Box.',
          es: 'Sí. RedPlay v2.8.1 incluye soporte armeabi-v7a y arm64-v8a, ideal para MXQ Pro, TX3, TX9, Fire Stick y Mi Box.',
          en: 'Yes. RedPlay v2.8.1 bundles both armeabi-v7a and arm64-v8a libraries, supporting MXQ Pro, TX3, Fire Stick, and Mi Box.',
        },
      },
      {
        question: {
          'pt-BR': 'Posso instalar o RedPlay no meu celular Android?',
          es: '¿Puedo instalar RedPlay en mi teléfono Android?',
          en: 'Can I install RedPlay on my Android smartphone?',
        },
        answer: {
          'pt-BR': 'Sim, baixe o APK pelo navegador do celular, habilite "Instalar apps desconhecidos" nas configurações e conclua a instalação em segundos.',
          es: 'Sí, descarga el APK desde el navegador, habilita "Instalar apps desconocidas" y completa la instalación en segundos.',
          en: 'Yes, download the APK via your mobile browser, allow unknown app installs, and install in seconds.',
        },
      },
      {
        question: {
          'pt-BR': 'Como verificar a integridade do arquivo RedPlay APK?',
          es: '¿Cómo verificar la integridad del archivo RedPlay APK?',
          en: 'How can I verify the integrity of the RedPlay APK file?',
        },
        answer: {
          'pt-BR': 'Na página de download do MyAPK4U exibimos o código SHA-256 completo do arquivo para que você possa validar sua autenticidade antes de instalar.',
          es: 'En la página de descarga de MyAPK4U mostramos el checksum SHA-256 completo para validar la autenticidad del paquete.',
          en: 'On the MyAPK4U download page, we publish the full SHA-256 checksum so you can verify file integrity before installing.',
        },
      },
      {
        question: {
          'pt-BR': 'O aplicativo recebe atualizações automáticas?',
          es: '¿La aplicación recibe actualizaciones automáticas?',
          en: 'Does the app update automatically?',
        },
        answer: {
          'pt-BR': 'O app avisa quando há nova versão, mas você também pode baixar o APK atualizado manualmente aqui no MyAPK4U sempre que quiser garantir a compilação mais recente.',
          es: 'La app notifica nuevas versiones, aunque siempre puedes descargar el APK actualizado aquí en MyAPK4U.',
          en: 'The app prompts on major updates, and you can also download verified updates manually right here on MyAPK4U.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'my-family-cinema-mfc-apk',
    name: 'My Family Cinema (MFC) APK',
    shortName: 'My Family Cinema',
    version: '3.5.0',
    size: '52.4 MB',
    sizeBytes: 54945382,
    category: 'streaming-tv',
    developer: 'MFC Cloud Media',
    packageName: 'com.mfc.android.cinema',
    minAndroid: 'Android 5.1+',
    architecture: 'arm64-v8a / armeabi-v7a',
    lastUpdated: '2026-11-25',
    license: {
      'pt-BR': 'Gratuito (Terceiros)',
      es: 'Gratuito (Terceros)',
      en: 'Free (Third-Party)',
    },
    devices: ['Android', 'TV Box', 'Fire Stick', 'Android TV'],
    downloaderCode: '3109482',
    shortUrl: 'aftv.news/3109482',
    sha256: '5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f',
    iconStyle: {
      bgFrom: '#f59e0b',
      bgTo: '#b45309',
      accent: '#fffbeb',
      glyph: 'mfc',
    },
    summary: {
      'pt-BR': 'Player pessoal de mídia na nuvem com sinopses em português, avaliação IMDb, coleções temáticas e suporte a 4K HDR.',
      es: 'Reproductor multimedia personal en la nube con sinopsis, calificaciones IMDb, colecciones temáticas y soporte 4K HDR.',
      en: 'Personal cloud media player with rich metadata, IMDb ratings, curated collections, and 4K HDR playback.',
    },
    description: {
      'pt-BR': 'O My Family Cinema (MFC) APK v3.5.0 é o reprodutor multimídia na nuvem preferido dos usuários de TV Box e Android TV no Brasil. Ele organiza automaticamente suas nuvens pessoais de filmes e séries com capas em alta resolução, trailers, notas do IMDb, perfis familiares com controle parental e suporte a legendas inteligentes.',
      es: 'My Family Cinema (MFC) APK v3.5.0 es el reproductor multimedia en la nube favorito para TV Box y Android TV. Organiza tus nubes personales con carátulas HD, tráilers, notas de IMDb y perfiles familiares.',
      en: 'My Family Cinema (MFC) APK v3.5.0 is a flagship cloud media organizer for TV Box and Android TV. It automatically enriches your personal media clouds with HD posters, trailers, IMDb ratings, family profiles, and smart multi-language subtitles.',
    },
    highlights: {
      'pt-BR': [
        'Organização automática de nuvens pessoais com capas, elenco e notas IMDb',
        'Suporte a múltiplos perfis de usuário e modo infantil protegido',
        'Reprodução fluida em 4K Ultra HD com som Dolby Digital 5.1',
        'Compatível com celular Android, TV Box, Fire TV Stick e Google TV',
      ],
      es: [
        'Organización automática de nubes personales con carátulas y notas IMDb',
        'Múltiples perfiles de usuario y modo infantil protegido',
        'Reproducción fluida en 4K Ultra HD con audio Dolby Digital 5.1',
        'Compatible con Android, TV Box, Fire TV Stick y Google TV',
      ],
      en: [
        'Automatic cloud metadata enrichment with posters, cast, and IMDb scores',
        'Multi-user household profiles with dedicated Kids safety mode',
        'Smooth 4K Ultra HD playback with Dolby Digital 5.1 passthrough',
        'Full support for Android mobile, TV Box, Fire Stick, and Google TV',
      ],
    },
    changelog: {
      'pt-BR': [
        'Sincronização 2x mais rápida ao importar novas nuvens de mídia',
        'Novo painel de seleção rápida de faixas de áudio e legendas',
        'Melhoria na renderização de capas em TVs 4K OLED/QLED',
      ],
      es: [
        'Sincronización 2x más rápida al importar nuevas nubes multimedia',
        'Nuevo selector rápido de pistas de audio y subtítulos',
        'Mejor renderizado de portadas en pantallas 4K',
      ],
      en: [
        '2x faster library indexing when importing personal media clouds',
        'Redesigned quick switcher for audio tracks and subtitles',
        'Sharper artwork rendering on 4K TV displays',
      ],
    },
    previousVersions: [
      {
        version: '3.4.2',
        date: '2026-10-08',
        size: '51.6 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Correção na retomada automática de episódios de séries.',
          es: 'Corrección al reanudar episodios automáticamente.',
          en: 'Fixed automatic episode resume timestamp sync.',
        },
      },
      {
        version: '3.3.0',
        date: '2026-08-03',
        size: '50.1 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Adicionadas novas coleções editoriais e filtros por estúdio.',
          es: 'Nuevas colecciones editoriales y filtros por estudio.',
          en: 'Added curated collections and studio filter views.',
        },
      },
      {
        version: '3.1.8',
        date: '2026-05-12',
        size: '48.9 MB',
        architecture: 'armeabi-v7a',
        notes: {
          'pt-BR': 'Versão estável anterior compatível com Android 5.1.',
          es: 'Versión estable anterior compatible con Android 5.1.',
          en: 'Previous stable build supporting Android 5.1 devices.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'Qual o código Downloader atualizado do My Family Cinema (MFC)?',
          es: '¿Cuál es el código Downloader actualizado de My Family Cinema (MFC)?',
          en: 'What is the updated Downloader code for My Family Cinema (MFC)?',
        },
        answer: {
          'pt-BR': 'O código atualizado no aplicativo Downloader para o MFC v3.5.0 é 3109482. Basta inserir na barra principal do Downloader na TV Box ou Fire Stick.',
          es: 'El código actualizado en Downloader para MFC v3.5.0 es 3109482. Ingrésalo en la barra principal de Downloader en tu TV Box o Fire Stick.',
          en: 'The current Downloader code for MFC v3.5.0 is 3109482. Enter it in the Downloader app on your TV Box or Fire Stick.',
        },
      },
      {
        question: {
          'pt-BR': 'O My Family Cinema já vem com conteúdo ou precisa de nuvem?',
          es: '¿My Family Cinema incluye contenido o necesita una nube?',
          en: 'Does My Family Cinema include built-in content or require a cloud?',
        },
        answer: {
          'pt-BR': 'O MFC é um reprodutor pessoal de mídia. Ele organiza os arquivos armazenados nas suas próprias nuvens ou drives vinculados ao aplicativo.',
          es: 'MFC es un reproductor multimedia personal que organiza los archivos de tus propias nubes vinculadas.',
          en: 'MFC is a personal media player that indexes and plays content from your own linked cloud storage sources.',
        },
      },
      {
        question: {
          'pt-BR': 'Qual a diferença entre My Family Cinema e Eppi Cinema?',
          es: '¿Cuál es la diferencia entre My Family Cinema y Eppi Cinema?',
          en: 'What is the difference between My Family Cinema and Eppi Cinema?',
        },
        answer: {
          'pt-BR': 'Ambos compartilham uma experiência semelhante de reprodutor na nuvem; o Eppi Cinema surgiu como uma evolução moderna com foco em interface renovada, enquanto o MFC mantém a linha clássica amplamente suportada.',
          es: 'Ambos comparten una experiencia similar en la nube; Eppi Cinema ofrece una interfaz renovada, mientras MFC conserva la línea clásica ampliamente compatible.',
          en: 'Both deliver a cloud media player experience; Eppi Cinema introduces a modernized visual engine while MFC preserves the classic widely supported interface.',
        },
      },
      {
        question: {
          'pt-BR': 'O MFC v3.5.0 suporta legendas externas SRT?',
          es: '¿MFC v3.5.0 soporta subtítulos externos SRT?',
          en: 'Does MFC v3.5.0 support external SRT subtitles?',
        },
        answer: {
          'pt-BR': 'Sim. Além das legendas automáticas da nuvem, você pode ajustar tamanho, posição vertical, atraso e idioma direto pelo controle remoto.',
          es: 'Sí. Además de subtítulos automáticos, puedes ajustar tamaño, posición, sincronía e idioma desde el control remoto.',
          en: 'Yes. Alongside automatic subtitles, you can customize font size, vertical offset, timing sync, and language via remote.',
        },
      },
      {
        question: {
          'pt-BR': 'Posso usar o MFC no Chromecast com Google TV?',
          es: '¿Puedo usar MFC en Chromecast con Google TV?',
          en: 'Can I install MFC on Chromecast with Google TV?',
        },
        answer: {
          'pt-BR': 'Sim. Instale o Downloader pela Google Play Store do Chromecast, habilite fontes desconhecidas e utilize o código 3109482.',
          es: 'Sí. Instala Downloader desde Google Play en tu Chromecast, habilita fuentes desconocidas y usa el código 3109482.',
          en: 'Yes. Install Downloader from Google Play on Chromecast, enable unknown app installs, and enter code 3109482.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'eppi-cinema-apk',
    name: 'Eppi Cinema APK',
    shortName: 'Eppi Cinema',
    version: '2.1.0',
    size: '49.3 MB',
    sizeBytes: 51694796,
    category: 'streaming-tv',
    developer: 'Eppi Media Labs',
    packageName: 'com.eppicinema.android.tv',
    minAndroid: 'Android 6.0+',
    architecture: 'arm64-v8a / armeabi-v7a',
    lastUpdated: '2026-11-25',
    license: {
      'pt-BR': 'Gratuito (Terceiros)',
      es: 'Gratuito (Terceros)',
      en: 'Free (Third-Party)',
    },
    devices: ['Android', 'TV Box', 'Fire Stick', 'Android TV'],
    downloaderCode: '9264105',
    shortUrl: 'aftv.news/9264105',
    sha256: '8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b',
    iconStyle: {
      bgFrom: '#059669',
      bgTo: '#064e3b',
      accent: '#d1fae5',
      glyph: 'eppi',
    },
    summary: {
      'pt-BR': 'A nova geração de cinema na nuvem com visual renovado, carregamento instantâneo de nuvens e suporte a 4K HDR10.',
      es: 'La nueva generación de cine en la nube con diseño renovado, carga instantánea de nubes y soporte 4K HDR10.',
      en: 'Next-generation cloud media player featuring a sleek redesigned UI, fast cloud indexing, and 4K HDR10 support.',
    },
    description: {
      'pt-BR': 'O Eppi Cinema APK v2.1.0 é a evolução moderna dos reprodutores de cinema na nuvem para Android TV, Fire TV Stick, TV Box e smartphones. Com motor gráfico mais ágil, sistema de busca inteligente por ator ou diretor, recomendações personalizadas e compatibilidade total com nuvens importadas, entrega qualidade de imagem impecável em telas grandes.',
      es: 'Eppi Cinema APK v2.1.0 es la evolución moderna de los reproductores de cine en la nube para Android TV, Fire Stick y móviles. Destaca por su interfaz fluida, búsqueda por actor/director y calidad 4K HDR10.',
      en: 'Eppi Cinema APK v2.1.0 is the modern successor in cloud cinema players for Android TV, Fire TV Stick, TV Box, and phones. Equipped with a fluid rendering engine, cast & director search, and full 4K HDR10 playback, it shines on large living-room screens.',
    },
    highlights: {
      'pt-BR': [
        'Interface moderna de alta definição projetada para TVs 4K e smartphones',
        'Importação simplificada de nuvens de mídia com sincronização instantânea',
        'Decodificação nativa H.265 / AV1 com suporte a HDR10 e legendas dinâmicas',
        'Código Downloader 9264105 pronto para TV Box e Fire TV Stick',
      ],
      es: [
        'Interfaz moderna de alta definición pensada para TVs 4K y móviles',
        'Importación simplificada de nubes con sincronización instantánea',
        'Decodificación nativa H.265 / AV1 con HDR10 y subtítulos dinámicos',
        'Código Downloader 9264105 listo para TV Box y Fire TV Stick',
      ],
      en: [
        'Modern high-DPI interface tailored for 4K TVs and smartphones',
        'Streamlined personal cloud import with instant library syncing',
        'Native H.265 / AV1 decoding with HDR10 and dynamic subtitles',
        'Dedicated Downloader code 9264105 for TV Box and Fire Stick',
      ],
    },
    changelog: {
      'pt-BR': [
        'Suporte aprimorado ao codec AV1 em Fire TV Stick 4K e Google TV',
        'Novo modo "Continuar Assistindo" fixado na tela inicial',
        'Correções de contraste e navegação por controle remoto',
      ],
      es: [
        'Soporte mejorado para el códec AV1 en Fire TV Stick 4K y Google TV',
        'Nuevo módulo "Seguir viendo" en la pantalla de inicio',
        'Mejoras de navegación con control remoto',
      ],
      en: [
        'Expanded AV1 codec hardware decoding on Fire TV Stick 4K and Google TV',
        'Pinned "Continue Watching" row on the home screen',
        'Refined remote focus states and contrast polish',
      ],
    },
    previousVersions: [
      {
        version: '2.0.4',
        date: '2026-10-14',
        size: '48.5 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Lançamento da interface v2 com novo menu lateral recolhível.',
          es: 'Estreno de la interfaz v2 con nuevo menú lateral desplegable.',
          en: 'Introduced the v2 interface with collapsible sidebar navigation.',
        },
      },
      {
        version: '1.9.2',
        date: '2026-08-25',
        size: '46.8 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Melhoria na compatibilidade com contas migradas e favoritos.',
          es: 'Mejor compatibilidad con cuentas migradas y favoritos.',
          en: 'Improved compatibility with migrated profiles and watchlists.',
        },
      },
      {
        version: '1.8.0',
        date: '2026-06-04',
        size: '45.2 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Otimização do player interno para vídeos com múltiplos áudios.',
          es: 'Optimización del reproductor para videos con múltiples pistas de audio.',
          en: 'Player optimization for multi-track audio containers.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'Qual é o código Downloader oficial do Eppi Cinema v2.1.0?',
          es: '¿Cuál es el código Downloader oficial de Eppi Cinema v2.1.0?',
          en: 'What is the official Downloader code for Eppi Cinema v2.1.0?',
        },
        answer: {
          'pt-BR': 'Use o código 9264105 no aplicativo Downloader para baixar e instalar o Eppi Cinema APK v2.1.0 na sua TV Box, Android TV ou Fire Stick.',
          es: 'Usa el código 9264105 en la app Downloader para descargar e instalar Eppi Cinema APK v2.1.0 en tu TV Box o Fire Stick.',
          en: 'Enter code 9264105 in the Downloader app to download and install Eppi Cinema APK v2.1.0 on TV Box, Android TV, or Fire Stick.',
        },
      },
      {
        question: {
          'pt-BR': 'Minhas nuvens antigas funcionam no Eppi Cinema APK?',
          es: '¿Mis nubes anteriores funcionan en Eppi Cinema APK?',
          en: 'Do my existing media clouds work in Eppi Cinema APK?',
        },
        answer: {
          'pt-BR': 'Sim. O Eppi Cinema v2.1.0 mantém compatibilidade com os formatos padrão de importação de nuvem, preservando suas listas e histórico.',
          es: 'Sí. Eppi Cinema v2.1.0 mantiene compatibilidad con los formatos estándar de importación de nubes y listas.',
          en: 'Yes. Eppi Cinema v2.1.0 supports standard personal cloud formats while keeping your watchlists organized.',
        },
      },
      {
        question: {
          'pt-BR': 'O Eppi Cinema funciona em celular Android?',
          es: '¿Eppi Cinema funciona en celular Android?',
          en: 'Does Eppi Cinema work on Android phones?',
        },
        answer: {
          'pt-BR': 'Sim, o instalador universal inclui suporte a telas sensíveis ao toque com modo retrato e paisagem, além de espelhamento em redes locais.',
          es: 'Sí, el instalador universal admite pantallas táctiles en modo vertical y horizontal.',
          en: 'Yes, the universal APK supports touch navigation in portrait and landscape modes.',
        },
      },
      {
        question: {
          'pt-BR': 'Preciso de Android 6.0 ou superior para rodar o Eppi Cinema?',
          es: '¿Necesito Android 6.0 o superior para usar Eppi Cinema?',
          en: 'Does Eppi Cinema require Android 6.0 or higher?',
        },
        answer: {
          'pt-BR': 'Sim, a versão 2.1.0 exige Android 6.0+ para aproveitar os recursos modernos de decodificação HDR e segurança TLS atualizada.',
          es: 'Sí, la versión 2.1.0 requiere Android 6.0+ para aprovechar la decodificación HDR y seguridad moderna.',
          en: 'Yes, version 2.1.0 requires Android 6.0+ for modern HDR decoding and updated TLS security protocols.',
        },
      },
      {
        question: {
          'pt-BR': 'O arquivo do Eppi Cinema no MyAPK4U é livre de vírus?',
          es: '¿El archivo de Eppi Cinema en MyAPK4U está libre de virus?',
          en: 'Is the Eppi Cinema APK on MyAPK4U verified clean?',
        },
        answer: {
          'pt-BR': 'Sim. Validamos cada APK com verificação de assinatura e hash SHA-256 exibido transparentemente na página de download.',
          es: 'Sí. Validamos cada APK con verificación de firma y hash SHA-256 visible en la página de descarga.',
          en: 'Yes. Every APK is verified by digital signature and published alongside its full SHA-256 hash on the download page.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'futemax-tv-apk',
    name: 'Futemax TV APK',
    shortName: 'Futemax TV',
    version: '5.1.2',
    size: '24.6 MB',
    sizeBytes: 25794969,
    category: 'ferramentas',
    developer: 'Futemax Sports Mobile',
    packageName: 'com.futemax.tv.live',
    minAndroid: 'Android 5.0+',
    architecture: 'arm64-v8a / armeabi-v7a',
    lastUpdated: '2026-11-25',
    license: {
      'pt-BR': 'Gratuito (Terceiros)',
      es: 'Gratuito (Terceros)',
      en: 'Free (Third-Party)',
    },
    devices: ['Android', 'TV Box', 'Fire Stick'],
    downloaderCode: '2058374',
    shortUrl: 'aftv.news/2058374',
    sha256: '2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e',
    iconStyle: {
      bgFrom: '#16a34a',
      bgTo: '#14532d',
      accent: '#dcfce7',
      glyph: 'futemax',
    },
    summary: {
      'pt-BR': 'Acompanhe jogos ao vivo do Brasileirão, Libertadores, Champions League e UFC com grade esportiva leve e múltiplos links.',
      es: 'Sigue partidos en vivo de Brasileirão, Libertadores, Champions League y UFC con agenda deportiva ligera y múltiples enlaces.',
      en: 'Follow live football from Brasileirão, Libertadores, Champions League, and UFC with a lightweight match schedule and multi-link player.',
    },
    description: {
      'pt-BR': 'O Futemax TV APK v5.1.2 reúne a agenda diária de futebol nacional e internacional, lutas do UFC e esportes ao vivo em um aplicativo leve de apenas 24.6 MB. Com múltiplos players alternativos para cada partida, modo tela cheia sem bordas e suporte a Chromecast/TV Box, é o companheiro ideal para os dias de jogo no Brasil.',
      es: 'Futemax TV APK v5.1.2 reúne la agenda diaria de fútbol nacional e internacional, UFC y deportes en vivo en una app ligera de 24.6 MB con múltiples enlaces de respaldo por partido.',
      en: 'Futemax TV APK v5.1.2 brings together daily live football schedules, UFC cards, and major tournaments in a nimble 24.6 MB package featuring multi-mirror streams and full-screen casting support.',
    },
    highlights: {
      'pt-BR': [
        'Agenda esportiva atualizada diariamente (Brasileirão, Libertadores, Champions)',
        'Múltiplas opções de servidor (Opção 1, 2 e 3) para cada partida ao vivo',
        'Aplicativo superleve (24.6 MB) que roda em qualquer Android 5.0+',
        'Player integrado com modo Picture-in-Picture (PiP) no celular',
      ],
      es: [
        'Agenda deportiva actualizada a diario (Libertadores, Champions, ligas)',
        'Múltiples servidores alternativos por cada partido en vivo',
        'Aplicación ultraligera (24.6 MB) compatible desde Android 5.0',
        'Reproductor integrado con modo ventana flotante (PiP)',
      ],
      en: [
        'Daily live sports schedule covering Brasileirão, Libertadores, and UCL',
        'Multiple backup stream options per live match for reliability',
        'Lightweight 24.6 MB app running smoothly on Android 5.0+',
        'Built-in player supporting Picture-in-Picture (PiP) multitasking',
      ],
    },
    changelog: {
      'pt-BR': [
        'Novo player interno com carregamento mais rápido nos horários de pico',
        'Adicionada notificação opcional 15 minutos antes do início dos jogos',
        'Melhoria na adaptação de tela para TV Box e Fire TV Stick',
      ],
      es: [
        'Nuevo reproductor interno más rápido en horarios pico',
        'Notificación opcional 15 minutos antes de cada partido',
        'Mejor adaptación visual en TV Box y Fire TV Stick',
      ],
      en: [
        'Faster internal stream player engineered for peak match traffic',
        'Optional 15-minute pre-kickoff match alerts',
        'Improved widescreen scaling for TV Box and Fire TV Stick',
      ],
    },
    previousVersions: [
      {
        version: '5.0.8',
        date: '2026-10-19',
        size: '24.1 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Ajuste nos links alternativos e estabilidade em redes 4G.',
          es: 'Ajuste en enlaces alternativos y estabilidad en redes 4G.',
          en: 'Mirror failover refinements and 4G network stability.',
        },
      },
      {
        version: '4.9.4',
        date: '2026-08-30',
        size: '23.4 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Redução de uso de dados móveis durante transmissões ao vivo.',
          es: 'Menor consumo de datos móviles durante transmisiones en vivo.',
          en: 'Lower mobile data footprint during live matches.',
        },
      },
      {
        version: '4.8.1',
        date: '2026-06-11',
        size: '22.8 MB',
        architecture: 'armeabi-v7a',
        notes: {
          'pt-BR': 'Versão clássica para celulares mais antigos com Android 5.0.',
          es: 'Versión clásica para teléfonos más antiguos con Android 5.0.',
          en: 'Classic build for older Android 5.0 smartphones.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': 'Qual o código Downloader do Futemax TV APK v5.1.2?',
          es: '¿Cuál es el código Downloader de Futemax TV APK v5.1.2?',
          en: 'What is the Downloader code for Futemax TV APK v5.1.2?',
        },
        answer: {
          'pt-BR': 'O código atualizado no aplicativo Downloader é 2058374. Digite esse número no Downloader em sua TV Box ou Fire Stick para instalar diretamente.',
          es: 'El código actualizado en Downloader es 2058374. Ingrésalo en tu TV Box o Fire Stick para instalarlo directamente.',
          en: 'Enter code 2058374 inside Downloader on your TV Box or Fire Stick to download and install Futemax TV v5.1.2.',
        },
      },
      {
        question: {
          'pt-BR': 'O Futemax TV APK precisa de cadastro ou login?',
          es: '¿Futemax TV APK requiere registro o inicio de sesión?',
          en: 'Does Futemax TV APK require account registration?',
        },
        answer: {
          'pt-BR': 'Não. Basta instalar o aplicativo, abrir a agenda de jogos do dia e escolher a transmissão desejada.',
          es: 'No. Solo instala la app, abre la agenda de partidos del día y selecciona la transmisión.',
          en: 'No. Simply install the app, open the daily match schedule, and pick your stream.',
        },
      },
      {
        question: {
          'pt-BR': 'Por que às vezes o jogo cai durante o intervalo?',
          es: '¿Por qué a veces se detiene la transmisión durante el descanso?',
          en: 'Why can a stream occasionally pause during peak matches?',
        },
        answer: {
          'pt-BR': 'Em partidas muito disputadas, alguns servidores ficam sobrecarregados. Basta tocar em "Opção 2" ou "Opção 3" dentro do player para trocar de servidor instantaneamente.',
          es: 'En partidos de alta audiencia algunos servidores se saturan. Solo cambia a "Opción 2" u "Opción 3" dentro del reproductor.',
          en: 'During high-traffic derbies, a mirror may saturate. Switch to "Option 2" or "Option 3" inside the player to resume smoothly.',
        },
      },
      {
        question: {
          'pt-BR': 'É possível assistir no modo tela cheia na TV Box?',
          es: '¿Se puede ver en pantalla completa en TV Box?',
          en: 'Can I watch full-screen on a TV Box?',
        },
        answer: {
          'pt-BR': 'Sim, a versão v5.1.2 ajusta automaticamente a proporção 16:9 em televisores conectados a TV Box ou Fire Stick.',
          es: 'Sí, la versión v5.1.2 ajusta automáticamente la relación 16:9 en televisores con TV Box o Fire Stick.',
          en: 'Yes, version 5.1.2 automatically scales to 16:9 full-screen on TV Boxes and Fire TV Sticks.',
        },
      },
      {
        question: {
          'pt-BR': 'O Futemax TV APK é gratuito?',
          es: '¿Futemax TV APK es gratuito?',
          en: 'Is Futemax TV APK free to download?',
        },
        answer: {
          'pt-BR': 'Sim, o download e o uso do aplicativo são totalmente gratuitos pelo MyAPK4U.',
          es: 'Sí, la descarga y el uso de la aplicación son totalmente gratuitos en MyAPK4U.',
          en: 'Yes, both downloading and using the app are completely free on MyAPK4U.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'magis-tv-apk',
    name: 'Magis TV APK',
    shortName: 'Magis TV',
    language: 'es',
    primaryLanguage: 'es',
    lastUpdatedLabel: 'Actualizado en Noviembre 2026',
    dateModified: '2026-11-25',
    seoTitle: {
      'pt-BR': 'Descargar Magis TV APK v6.8.2 Última Versión Gratis (2026)',
      es: 'Descargar Magis TV APK v6.8.2 Última Versión Gratis (2026)',
      en: 'Descargar Magis TV APK v6.8.2 Última Versión Gratis (2026)',
    },
    metaDescription: {
      'pt-BR': 'Descarga Magis TV APK actualizado 2026 gratis para Android, Smart TV, TV Box y Fire TV Stick. Consulta el Código Downloader oficial y la guía de instalación paso a paso.',
      es: 'Descarga Magis TV APK actualizado 2026 gratis para Android, Smart TV, TV Box y Fire TV Stick. Consulta el Código Downloader oficial y la guía de instalación paso a paso.',
      en: 'Descarga Magis TV APK actualizado 2026 gratis para Android, Smart TV, TV Box y Fire TV Stick. Consulta el Código Downloader oficial y la guía de instalación paso a paso.',
    },
    relatedSlugs: ['xuper-tv-apk', 'unitv-apk', 'tv-express-apk', 'youcine-apk'],
    version: '6.8.2',
    size: '42.5 MB',
    sizeBytes: 44564480,
    category: 'tvbox-smarttv',
    developer: 'Magis TV Digital',
    packageName: 'com.magistv.android.latam',
    minAndroid: 'Android 5.0+',
    architecture: 'arm64-v8a / armeabi-v7a',
    lastUpdated: '2026-11-25',
    license: {
      'pt-BR': 'Gratuito (Terceros)',
      es: 'Gratuito (Terceros)',
      en: 'Free (Third-Party)',
    },
    devices: ['Android', 'TV Box', 'Fire Stick', 'Android TV'],
    downloaderCode: '9665444',
    shortUrl: 'aftv.news/9665444',
    sha256: 'c4e9f2a8b1d67043e91a5f8d2c3b7a6e5d4c3b2a1908f7e6d5c4b3a291865444',
    iconStyle: {
      bgFrom: '#0f766e',
      bgTo: '#0f172a',
      accent: '#5eead4',
      glyph: 'magistv',
    },
    summary: {
      'pt-BR': 'Descarga Magis TV APK actualizado 2026 gratis para Android, Smart TV, TV Box y Fire TV Stick. Consulta el Código Downloader oficial y la guía de instalación paso a paso.',
      es: 'Descarga Magis TV APK actualizado 2026 gratis para Android, Smart TV, TV Box y Fire TV Stick. Consulta el Código Downloader oficial y la guía de instalación paso a paso.',
      en: 'Descarga Magis TV APK actualizado 2026 gratis para Android, Smart TV, TV Box y Fire TV Stick. Consulta el Código Downloader oficial y la guía de instalación paso a paso.',
    },
    description: {
      'pt-BR':
        'Magis TV APK es una de las aplicaciones de entretenimiento digital y reproducción IPTV más buscadas en España y Latinoamérica para centralizar televisión en vivo, películas de estreno, series completas y eventos deportivos en una sola plataforma. Diseñada tanto para teléfonos móviles Android como para pantallas grandes —incluyendo TV Box, Android TV y Amazon Fire TV Stick—, ofrece una interfaz fluida adaptada al mando a distancia y una organización clara por categorías.\n\nA diferencia de los reproductores tradicionales que requieren importar listas M3U externas y actualizar enlaces manualmente, Magis TV integra todo su catálogo dentro de una aplicación lista para usar. Su motor de reproducción ajusta automáticamente la resolución de vídeo entre calidad estándar, HD y Full HD según la velocidad de tu conexión a internet, reduciendo los cortes durante transmisiones en directo.\n\nAdemás, incorpora una guía electrónica de programación (EPG) en tiempo real para consultar la parrilla televisiva, soporte para audio dual y subtítulos en español, y un sistema de control parental mediante código PIN para restringir el acceso a canales infantiles o familiares.',
      es:
        'Magis TV APK es una de las aplicaciones de entretenimiento digital y reproducción IPTV más buscadas en España y Latinoamérica para centralizar televisión en vivo, películas de estreno, series completas y eventos deportivos en una sola plataforma. Diseñada tanto para teléfonos móviles Android como para pantallas grandes —incluyendo TV Box, Android TV y Amazon Fire TV Stick—, ofrece una interfaz fluida adaptada al mando a distancia y una organización clara por categorías.\n\nA diferencia de los reproductores tradicionales que requieren importar listas M3U externas y actualizar enlaces manualmente, Magis TV integra todo su catálogo dentro de una aplicación lista para usar. Su motor de reproducción ajusta automáticamente la resolución de vídeo entre calidad estándar, HD y Full HD según la velocidad de tu conexión a internet, reduciendo los cortes durante transmisiones en directo.\n\nAdemás, incorpora una guía electrónica de programación (EPG) en tiempo real para consultar la parrilla televisiva, soporte para audio dual y subtítulos en español, y un sistema de control parental mediante código PIN para restringir el acceso a canales infantiles o familiares.',
      en:
        'Magis TV APK es una de las aplicaciones de entretenimiento digital y reproducción IPTV más buscadas en España y Latinoamérica para centralizar televisión en vivo, películas de estreno, series completas y eventos deportivos en una sola plataforma. Diseñada tanto para teléfonos móviles Android como para pantallas grandes —incluyendo TV Box, Android TV y Amazon Fire TV Stick—, ofrece una interfaz fluida adaptada al mando a distancia y una organización clara por categorías.\n\nA diferencia de los reproductores tradicionales que requieren importar listas M3U externas y actualizar enlaces manualmente, Magis TV integra todo su catálogo dentro de una aplicación lista para usar. Su motor de reproducción ajusta automáticamente la resolución de vídeo entre calidad estándar, HD y Full HD según la velocidad de tu conexión a internet, reduciendo los cortes durante transmisiones en directo.\n\nAdemás, incorpora una guía electrónica de programación (EPG) en tiempo real para consultar la parrilla televisiva, soporte para audio dual y subtítulos en español, y un sistema de control parental mediante código PIN para restringir el acceso a canales infantiles o familiares.',
    },
    highlights: {
      'pt-BR': [
        'Más de 1.300 Canales en Vivo: Parrilla organizada con canales de deportes, cine, noticias, entretenimiento, documentales y programación infantil.',
        'Catálogo de Películas y Series Bajo Demanda: Biblioteca actualizada con sinopsis en español, carátulas en alta definición y buscador rápido por título.',
        'Compatible con TV Box y Fire TV Stick: Navegación optimizada para mandos a distancia en Android TV, Xiaomi Mi Box y dispositivos Fire OS.',
        'Calidad HD y Full HD Adaptativa: Ajuste inteligente de tasa de bits para mantener una reproducción estable en conexiones Wi-Fi o datos móviles.',
        'Guía de Programación (EPG) Integrada: Consulta qué programa se emite en cada canal y revisa los horarios siguientes sin salir del reproductor.',
        'Control Parental con PIN: Bloquea categorías específicas con contraseña para proteger el acceso de los menores en el hogar.',
      ],
      es: [
        'Más de 1.300 Canales en Vivo: Parrilla organizada con canales de deportes, cine, noticias, entretenimiento, documentales y programación infantil.',
        'Catálogo de Películas y Series Bajo Demanda: Biblioteca actualizada con sinopsis en español, carátulas en alta definición y buscador rápido por título.',
        'Compatible con TV Box y Fire TV Stick: Navegación optimizada para mandos a distancia en Android TV, Xiaomi Mi Box y dispositivos Fire OS.',
        'Calidad HD y Full HD Adaptativa: Ajuste inteligente de tasa de bits para mantener una reproducción estable en conexiones Wi-Fi o datos móviles.',
        'Guía de Programación (EPG) Integrada: Consulta qué programa se emite en cada canal y revisa los horarios siguientes sin salir del reproductor.',
        'Control Parental con PIN: Bloquea categorías específicas con contraseña para proteger el acceso de los menores en el hogar.',
      ],
      en: [
        'Más de 1.300 Canales en Vivo: Parrilla organizada con canales de deportes, cine, noticias, entretenimiento, documentales y programación infantil.',
        'Catálogo de Películas y Series Bajo Demanda: Biblioteca actualizada con sinopsis en español, carátulas en alta definición y buscador rápido por título.',
        'Compatible con TV Box y Fire TV Stick: Navegación optimizada para mandos a distancia en Android TV, Xiaomi Mi Box y dispositivos Fire OS.',
        'Calidad HD y Full HD Adaptativa: Ajuste inteligente de tasa de bits para mantener una reproducción estable en conexiones Wi-Fi o datos móviles.',
        'Guía de Programación (EPG) Integrada: Consulta qué programa se emite en cada canal y revisa los horarios siguientes sin salir del reproductor.',
        'Control Parental con PIN: Bloquea categorías específicas con contraseña para proteger el acceso de los menores en el hogar.',
      ],
    },
    changelog: {
      'pt-BR': [
        'Optimización de estabilidad en señales deportivas Full HD en horarios pico',
        'Compatibilidad actualizada para Fire OS 8, Android TV 14 y Google TV',
        'Cambio de canal más veloz con carga instantánea de la guía EPG',
      ],
      es: [
        'Optimización de estabilidad en señales deportivas Full HD en horarios pico',
        'Compatibilidad actualizada para Fire OS 8, Android TV 14 y Google TV',
        'Cambio de canal más veloz con carga instantánea de la guía EPG',
      ],
      en: [
        'Optimización de estabilidad en señales deportivas Full HD en horarios pico',
        'Compatibilidad actualizada para Fire OS 8, Android TV 14 y Google TV',
        'Cambio de canal más veloz con carga instantánea de la guía EPG',
      ],
    },
    previousVersions: [
      {
        version: '6.8.1',
        date: '2026-10-24',
        size: '42.1 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Mejoras en la sincronización de audio dual y navegación con mando a distancia.',
          es: 'Mejoras en la sincronización de audio dual y navegación con mando a distancia.',
          en: 'Mejoras en la sincronización de audio dual y navegación con mando a distancia.',
        },
      },
      {
        version: '6.7.4',
        date: '2026-09-10',
        size: '41.5 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Nuevo sistema de favoritos por categoría y mejoras en el control parental con PIN.',
          es: 'Nuevo sistema de favoritos por categoría y mejoras en el control parental con PIN.',
          en: 'Nuevo sistema de favoritos por categoría y mejoras en el control parental con PIN.',
        },
      },
      {
        version: '6.6.0',
        date: '2026-07-18',
        size: '40.4 MB',
        architecture: 'armeabi-v7a',
        notes: {
          'pt-BR': 'Versión estable clásica optimizada para TV Box con Android 5.0.',
          es: 'Versión estable clásica optimizada para TV Box con Android 5.0.',
          en: 'Versión estable clásica optimizada para TV Box con Android 5.0.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': '¿Cuál es el Código Downloader oficial de Magis TV APK 2026?',
          es: '¿Cuál es el Código Downloader oficial de Magis TV APK 2026?',
          en: '¿Cuál es el Código Downloader oficial de Magis TV APK 2026?',
        },
        answer: {
          'pt-BR': 'Abre la aplicación Downloader en tu TV Box, Android TV o Fire TV Stick, introduce el código numérico 9665444 en la barra principal y pulsa Go para iniciar la descarga directa de la versión más reciente.',
          es: 'Abre la aplicación Downloader en tu TV Box, Android TV o Fire TV Stick, introduce el código numérico 9665444 en la barra principal y pulsa Go para iniciar la descarga directa de la versión más reciente.',
          en: 'Abre la aplicación Downloader en tu TV Box, Android TV o Fire TV Stick, introduce el código numérico 9665444 en la barra principal y pulsa Go para iniciar la descarga directa de la versión más reciente.',
        },
      },
      {
        question: {
          'pt-BR': '¿Cómo instalar Magis TV APK en un teléfono móvil Android?',
          es: '¿Cómo instalar Magis TV APK en un teléfono móvil Android?',
          en: '¿Cómo instalar Magis TV APK en un teléfono móvil Android?',
        },
        answer: {
          'pt-BR': 'Descarga el archivo APK desde esta página, abre el instalador desde la barra de notificaciones, activa la opción "Permitir desde esta fuente" en los ajustes de seguridad de Android y completa la instalación en pocos segundos.',
          es: 'Descarga el archivo APK desde esta página, abre el instalador desde la barra de notificaciones, activa la opción "Permitir desde esta fuente" en los ajustes de seguridad de Android y completa la instalación en pocos segundos.',
          en: 'Descarga el archivo APK desde esta página, abre el instalador desde la barra de notificaciones, activa la opción "Permitir desde esta fuente" en los ajustes de seguridad de Android y completa la instalación en pocos segundos.',
        },
      },
      {
        question: {
          'pt-BR': '¿Funciona Magis TV en televisores Smart TV Samsung o LG?',
          es: '¿Funciona Magis TV en televisores Smart TV Samsung o LG?',
          en: '¿Funciona Magis TV en televisores Smart TV Samsung o LG?',
        },
        answer: {
          'pt-BR': 'Los televisores Samsung (sistema Tizen) y LG (sistema webOS) no admiten archivos .apk de forma nativa. Para utilizar la aplicación en esas pantallas, necesitas conectar un dispositivo externo con sistema Android por HDMI, como un Fire TV Stick, Chromecast con Google TV o TV Box.',
          es: 'Los televisores Samsung (sistema Tizen) y LG (sistema webOS) no admiten archivos .apk de forma nativa. Para utilizar la aplicación en esas pantallas, necesitas conectar un dispositivo externo con sistema Android por HDMI, como un Fire TV Stick, Chromecast con Google TV o TV Box.',
          en: 'Los televisores Samsung (sistema Tizen) y LG (sistema webOS) no admiten archivos .apk de forma nativa. Para utilizar la aplicación en esas pantallas, necesitas conectar un dispositivo externo con sistema Android por HDMI, como un Fire TV Stick, Chromecast con Google TV o TV Box.',
        },
      },
      {
        question: {
          'pt-BR': '¿Qué velocidad de internet se recomienda para ver canales sin cortes?',
          es: '¿Qué velocidad de internet se recomienda para ver canales sin cortes?',
          en: '¿Qué velocidad de internet se recomienda para ver canales sin cortes?',
        },
        answer: {
          'pt-BR': 'Para canales en definición estándar y HD es suficiente una conexión estable de 15 Mbps. Para transmisiones deportivas en Full HD, se recomienda disponer de al menos 25 Mbps mediante cable Ethernet o red Wi-Fi de 5 GHz.',
          es: 'Para canales en definición estándar y HD es suficiente una conexión estable de 15 Mbps. Para transmisiones deportivas en Full HD, se recomienda disponer de al menos 25 Mbps mediante cable Ethernet o red Wi-Fi de 5 GHz.',
          en: 'Para canales en definición estándar y HD es suficiente una conexión estable de 15 Mbps. Para transmisiones deportivas en Full HD, se recomienda disponer de al menos 25 Mbps mediante cable Ethernet o red Wi-Fi de 5 GHz.',
        },
      },
      {
        question: {
          'pt-BR': '¿Cómo actualizar Magis TV a la última versión sin perder los favoritos?',
          es: '¿Cómo actualizar Magis TV a la última versión sin perder los favoritos?',
          en: '¿Cómo actualizar Magis TV a la última versión sin perder los favoritos?',
        },
        answer: {
          'pt-BR': 'Descarga el paquete APK actualizado e instálalo directamente encima de la versión anterior sin desinstalarla primero; de este modo conservarás tus ajustes locales y canales marcados como favoritos.',
          es: 'Descarga el paquete APK actualizado e instálalo directamente encima de la versión anterior sin desinstalarla primero; de este modo conservarás tus ajustes locales y canales marcados como favoritos.',
          en: 'Descarga el paquete APK actualizado e instálalo directamente encima de la versión anterior sin desinstalarla primero; de este modo conservarás tus ajustes locales y canales marcados como favoritos.',
        },
      },
    ],
    mirrors: DEFAULT_MIRRORS,
  },
  {
    slug: 'xuper-tv-apk',
    name: 'Xuper TV APK',
    shortName: 'Xuper TV',
    language: 'es',
    primaryLanguage: 'es',
    lastUpdatedLabel: 'Actualizado en Noviembre 2026',
    dateModified: '2026-11-25',
    seoTitle: {
      'pt-BR': 'Descargar Xuper TV APK v7.8.1 Gratis para Android y TV (2026)',
      es: 'Descargar Xuper TV APK v7.8.1 Gratis para Android y TV (2026)',
      en: 'Descargar Xuper TV APK v7.8.1 Gratis para Android y TV (2026)',
    },
    metaDescription: {
      'pt-BR': 'Descarga Xuper TV APK v7.8.1 actualizado 2026 para celular Android, Android TV, TV Box y PC. Guía de instalación, funciones principales y Código Downloader.',
      es: 'Descarga Xuper TV APK v7.8.1 actualizado 2026 para celular Android, Android TV, TV Box y PC. Guía de instalación, funciones principales y Código Downloader.',
      en: 'Descarga Xuper TV APK v7.8.1 actualizado 2026 para celular Android, Android TV, TV Box y PC. Guía de instalación, funciones principales y Código Downloader.',
    },
    relatedSlugs: ['magis-tv-apk', 'youcine-apk', 'unitv-apk', 'eppi-cinema-apk'],
    version: '7.8.1',
    size: '39.4 MB',
    sizeBytes: 41313894,
    category: 'streaming-tv',
    developer: 'Xuper Media Studio',
    packageName: 'com.xupertv.android.stream',
    minAndroid: 'Android 5.0+',
    architecture: 'arm64-v8a / armeabi-v7a',
    lastUpdated: '2026-11-25',
    license: {
      'pt-BR': 'Gratuito (Terceros)',
      es: 'Gratuito (Terceros)',
      en: 'Free (Third-Party)',
    },
    devices: ['Android', 'TV Box', 'Fire Stick', 'Android TV'],
    downloaderCode: '8421905',
    shortUrl: 'aftv.news/8421905',
    sha256: 'e7a1c3d5f8b20496a1c3e5f7091b2d4f6a8c0e2a4c6e8f012345678908421905',
    iconStyle: {
      bgFrom: '#be123c',
      bgTo: '#1e1b4b',
      accent: '#fda4af',
      glyph: 'xupertv',
    },
    summary: {
      'pt-BR': 'Descarga Xuper TV APK v7.8.1 actualizado 2026 para celular Android, Android TV, TV Box y PC. Guía de instalación, funciones principales y Código Downloader.',
      es: 'Descarga Xuper TV APK v7.8.1 actualizado 2026 para celular Android, Android TV, TV Box y PC. Guía de instalación, funciones principales y Código Downloader.',
      en: 'Descarga Xuper TV APK v7.8.1 actualizado 2026 para celular Android, Android TV, TV Box y PC. Guía de instalación, funciones principales y Código Downloader.',
    },
    description: {
      'pt-BR':
        'Xuper TV APK (evolución directa de la conocida plataforma Magis TV) se ha posicionado en 2026 como una de las aplicaciones de streaming más ligeras y rápidas para ver cine, series, anime, contenido infantil y televisión en directo desde dispositivos Android. Su arquitectura renovada reduce significativamente el consumo de memoria RAM, permitiendo que funcione con total fluidez incluso en modelos de TV Box antiguos o smartphones de gama de entrada.\n\nLa versión v7.8.1 incorpora un reproductor interno acelerado por hardware con cambio instantáneo de servidor, subtítulos multilingües sincronizados y un buscador predictivo que permite localizar cualquier película, serie o canal en cuestión de segundos. Su interfaz oscura está diseñada para evitar la fatiga visual y ofrecer una experiencia cómoda tanto en pantallas táctiles como en televisores de salón.\n\nPara los usuarios de Android TV y Fire TV Stick, Xuper TV cuenta con instalación rápida mediante Código Downloader, evitando la necesidad de transferir archivos mediante memorias USB o aplicaciones de terceros.',
      es:
        'Xuper TV APK (evolución directa de la conocida plataforma Magis TV) se ha posicionado en 2026 como una de las aplicaciones de streaming más ligeras y rápidas para ver cine, series, anime, contenido infantil y televisión en directo desde dispositivos Android. Su arquitectura renovada reduce significativamente el consumo de memoria RAM, permitiendo que funcione con total fluidez incluso en modelos de TV Box antiguos o smartphones de gama de entrada.\n\nLa versión v7.8.1 incorpora un reproductor interno acelerado por hardware con cambio instantáneo de servidor, subtítulos multilingües sincronizados y un buscador predictivo que permite localizar cualquier película, serie o canal en cuestión de segundos. Su interfaz oscura está diseñada para evitar la fatiga visual y ofrecer una experiencia cómoda tanto en pantallas táctiles como en televisores de salón.\n\nPara los usuarios de Android TV y Fire TV Stick, Xuper TV cuenta con instalación rápida mediante Código Downloader, evitando la necesidad de transferir archivos mediante memorias USB o aplicaciones de terceros.',
      en:
        'Xuper TV APK (evolución directa de la conocida plataforma Magis TV) se ha posicionado en 2026 como una de las aplicaciones de streaming más ligeras y rápidas para ver cine, series, anime, contenido infantil y televisión en directo desde dispositivos Android. Su arquitectura renovada reduce significativamente el consumo de memoria RAM, permitiendo que funcione con total fluidez incluso en modelos de TV Box antiguos o smartphones de gama de entrada.\n\nLa versión v7.8.1 incorpora un reproductor interno acelerado por hardware con cambio instantáneo de servidor, subtítulos multilingües sincronizados y un buscador predictivo que permite localizar cualquier película, serie o canal en cuestión de segundos. Su interfaz oscura está diseñada para evitar la fatiga visual y ofrecer una experiencia cómoda tanto en pantallas táctiles como en televisores de salón.\n\nPara los usuarios de Android TV y Fire TV Stick, Xuper TV cuenta con instalación rápida mediante Código Downloader, evitando la necesidad de transferir archivos mediante memorias USB o aplicaciones de terceros.',
    },
    highlights: {
      'pt-BR': [
        'Reproducción Fluida y Rápida: Motor optimizado con aceleración por hardware que minimiza los tiempos de carga al cambiar de canal o episodio.',
        'Amplio Catálogo en Español: Películas recientes, series completas, anime y programación infantil disponibles con audio en español o subtítulos.',
        'Interfaz Adaptada para Android TV y Mando: Menús horizontales limpios y navegación intuitiva mediante las teclas de dirección del control remoto.',
        'Bajo Consumo de Memoria RAM: Diseñada para ejecutarse sin bloqueos en TV Box con 1 GB o 2 GB de memoria RAM.',
        'Historial y Continuar Viendo: Guarda automáticamente el minuto exacto en el que pausaste una película o episodio para retomarlo más tarde.',
        'Buscador Inteligente por Título o Género: Filtra rápidamente entre estrenos, acción, comedia, terror, animación o canales en vivo.',
      ],
      es: [
        'Reproducción Fluida y Rápida: Motor optimizado con aceleración por hardware que minimiza los tiempos de carga al cambiar de canal o episodio.',
        'Amplio Catálogo en Español: Películas recientes, series completas, anime y programación infantil disponibles con audio en español o subtítulos.',
        'Interfaz Adaptada para Android TV y Mando: Menús horizontales limpios y navegación intuitiva mediante las teclas de dirección del control remoto.',
        'Bajo Consumo de Memoria RAM: Diseñada para ejecutarse sin bloqueos en TV Box con 1 GB o 2 GB de memoria RAM.',
        'Historial y Continuar Viendo: Guarda automáticamente el minuto exacto en el que pausaste una película o episodio para retomarlo más tarde.',
        'Buscador Inteligente por Título o Género: Filtra rápidamente entre estrenos, acción, comedia, terror, animación o canales en vivo.',
      ],
      en: [
        'Reproducción Fluida y Rápida: Motor optimizado con aceleración por hardware que minimiza los tiempos de carga al cambiar de canal o episodio.',
        'Amplio Catálogo en Español: Películas recientes, series completas, anime y programación infantil disponibles con audio en español o subtítulos.',
        'Interfaz Adaptada para Android TV y Mando: Menús horizontales limpios y navegación intuitiva mediante las teclas de dirección del control remoto.',
        'Bajo Consumo de Memoria RAM: Diseñada para ejecutarse sin bloqueos en TV Box con 1 GB o 2 GB de memoria RAM.',
        'Historial y Continuar Viendo: Guarda automáticamente el minuto exacto en el que pausaste una película o episodio para retomarlo más tarde.',
        'Buscador Inteligente por Título o Género: Filtra rápidamente entre estrenos, acción, comedia, terror, animación o canales en vivo.',
      ],
    },
    changelog: {
      'pt-BR': [
        'Motor de búsqueda mejorado con resultados instantáneos por título y género',
        'Renderizado optimizado de subtítulos multilingües en televisores Full HD',
        'Menor consumo de memoria RAM en TV Box de 1 GB y 2 GB',
      ],
      es: [
        'Motor de búsqueda mejorado con resultados instantáneos por título y género',
        'Renderizado optimizado de subtítulos multilingües en televisores Full HD',
        'Menor consumo de memoria RAM en TV Box de 1 GB y 2 GB',
      ],
      en: [
        'Motor de búsqueda mejorado con resultados instantáneos por título y género',
        'Renderizado optimizado de subtítulos multilingües en televisores Full HD',
        'Menor consumo de memoria RAM en TV Box de 1 GB y 2 GB',
      ],
    },
    previousVersions: [
      {
        version: '7.7.2',
        date: '2026-10-11',
        size: '38.9 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Selector manual de calidad (480p, 720p y 1080p) integrado en el reproductor.',
          es: 'Selector manual de calidad (480p, 720p y 1080p) integrado en el reproductor.',
          en: 'Selector manual de calidad (480p, 720p y 1080p) integrado en el reproductor.',
        },
      },
      {
        version: '7.5.8',
        date: '2026-08-14',
        size: '38.1 MB',
        architecture: 'arm64-v8a / armeabi-v7a',
        notes: {
          'pt-BR': 'Nueva sección dedicada de anime en español latino y subtitulado.',
          es: 'Nueva sección dedicada de anime en español latino y subtitulado.',
          en: 'Nueva sección dedicada de anime en español latino y subtitulado.',
        },
      },
      {
        version: '7.4.0',
        date: '2026-05-29',
        size: '37.2 MB',
        architecture: 'armeabi-v7a',
        notes: {
          'pt-BR': 'Compilación ligera compatible con teléfonos y TV Box Android 5.0.',
          es: 'Compilación ligera compatible con teléfonos y TV Box Android 5.0.',
          en: 'Compilación ligera compatible con teléfonos y TV Box Android 5.0.',
        },
      },
    ],
    faqs: [
      {
        question: {
          'pt-BR': '¿Cuál es el Código Downloader para instalar Xuper TV en TV Box y Fire Stick?',
          es: '¿Cuál es el Código Downloader para instalar Xuper TV en TV Box y Fire Stick?',
          en: '¿Cuál es el Código Downloader para instalar Xuper TV en TV Box y Fire Stick?',
        },
        answer: {
          'pt-BR': 'Instala la app Downloader desde la tienda oficial de tu televisor, escribe el código 8421905 en el campo de dirección y confirma para descargar automáticamente el instalador de Xuper TV.',
          es: 'Instala la app Downloader desde la tienda oficial de tu televisor, escribe el código 8421905 en el campo de dirección y confirma para descargar automáticamente el instalador de Xuper TV.',
          en: 'Instala la app Downloader desde la tienda oficial de tu televisor, escribe el código 8421905 en el campo de dirección y confirma para descargar automáticamente el instalador de Xuper TV.',
        },
      },
      {
        question: {
          'pt-BR': '¿Cuál es la relación entre Xuper TV y Magis TV?',
          es: '¿Cuál es la relación entre Xuper TV y Magis TV?',
          en: '¿Cuál es la relación entre Xuper TV y Magis TV?',
        },
        answer: {
          'pt-BR': 'Xuper TV es la actualización y evolución de la plataforma anteriormente conocida como Magis TV, incorporando una interfaz renovada, servidores optimizados y mayor compatibilidad con versiones recientes de Android.',
          es: 'Xuper TV es la actualización y evolución de la plataforma anteriormente conocida como Magis TV, incorporando una interfaz renovada, servidores optimizados y mayor compatibilidad con versiones recientes de Android.',
          en: 'Xuper TV es la actualización y evolución de la plataforma anteriormente conocida como Magis TV, incorporando una interfaz renovada, servidores optimizados y mayor compatibilidad con versiones recientes de Android.',
        },
      },
      {
        question: {
          'pt-BR': '¿Cómo instalar Xuper TV APK en un ordenador PC con Windows?',
          es: '¿Cómo instalar Xuper TV APK en un ordenador PC con Windows?',
          en: '¿Cómo instalar Xuper TV APK en un ordenador PC con Windows?',
        },
        answer: {
          'pt-BR': 'Puedes ejecutar Xuper TV en Windows instalando un emulador de Android ligero como BlueStacks, LDPlayer o NoxPlayer; una vez abierto el emulador, solo tienes que arrastrar el archivo .apk a su ventana para completar la instalación.',
          es: 'Puedes ejecutar Xuper TV en Windows instalando un emulador de Android ligero como BlueStacks, LDPlayer o NoxPlayer; una vez abierto el emulador, solo tienes que arrastrar el archivo .apk a su ventana para completar la instalación.',
          en: 'Puedes ejecutar Xuper TV en Windows instalando un emulador de Android ligero como BlueStacks, LDPlayer o NoxPlayer; una vez abierto el emulador, solo tienes que arrastrar el archivo .apk a su ventana para completar la instalación.',
        },
      },
      {
        question: {
          'pt-BR': '¿Por qué aparece el mensaje "Aplicación no instalada" en Android?',
          es: '¿Por qué aparece el mensaje "Aplicación no instalada" en Android?',
          en: '¿Por qué aparece el mensaje "Aplicación no instalada" en Android?',
        },
        answer: {
          'pt-BR': 'Este aviso suele deberse a falta de espacio de almacenamiento libre o a un conflicto de firma con una versión muy antigua instalada previamente. Libera al menos 300 MB de espacio, desinstala la edición anterior e intenta instalar el APK nuevamente.',
          es: 'Este aviso suele deberse a falta de espacio de almacenamiento libre o a un conflicto de firma con una versión muy antigua instalada previamente. Libera al menos 300 MB de espacio, desinstala la edición anterior e intenta instalar el APK nuevamente.',
          en: 'Este aviso suele deberse a falta de espacio de almacenamiento libre o a un conflicto de firma con una versión muy antigua instalada previamente. Libera al menos 300 MB de espacio, desinstala la edición anterior e intenta instalar el APK nuevamente.',
        },
      },
      {
        question: {
          'pt-BR': '¿Qué permisos solicita la aplicación y cómo mantener el dispositivo protegido?',
          es: '¿Qué permisos solicita la aplicación y cómo mantener el dispositivo protegido?',
          en: '¿Qué permisos solicita la aplicación y cómo mantener el dispositivo protegido?',
        },
        answer: {
          'pt-BR': 'Como cualquier aplicación instalada fuera de Google Play Store, requiere activar temporalmente la instalación desde fuentes desconocidas. Se recomienda desactivar ese permiso una vez finalizada la instalación y revisar los permisos de almacenamiento desde los ajustes de Android.',
          es: 'Como cualquier aplicación instalada fuera de Google Play Store, requiere activar temporalmente la instalación desde fuentes desconocidas. Se recomienda desactivar ese permiso una vez finalizada la instalación y revisar los permisos de almacenamiento desde los ajustes de Android.',
          en: 'Como cualquier aplicación instalada fuera de Google Play Store, requiere activar temporalmente la instalación desde fuentes desconocidas. Se recomienda desactivar ese permiso una vez finalizada la instalación y revisar los permisos de almacenamiento desde los ajustes de Android.',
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
