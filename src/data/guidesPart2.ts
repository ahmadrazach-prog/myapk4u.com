import type { GuideEntry } from '../types/guide.ts';

export const GUIDES_PART_2: GuideEntry[] = [
  {
    slug: 'melhores-players-video-android-tv-box',
    title: 'VLC vs Kodi vs Nova Video Player: Qual o Melhor Player para TV Box?',
    shortTitle: 'VLC vs Kodi vs Nova Video Player na TV Box',
    seoTitle: 'VLC vs Kodi vs Nova Video Player: Qual o Melhor para TV Box? | MyAPK4U',
    metaDescription:
      'Comparativo técnico completo entre VLC for Android, Kodi Media Center, Nova Video Player e Jellyfin for Android TV em 2026: codecs 4K, RAM, rede SMB/NAS e controle remoto.',
    categoryLabel: 'Comparativo de Players',
    readingTimeMinutes: 9,
    totalTimeIso: 'PT10M',
    lastUpdated: '2026-11-25',
    summary:
      'Análise técnica imparcial comparando VLC for Android, Kodi Media Center, Nova Video Player e Jellyfin em TV Boxes de 2 GB a 4 GB de RAM, codecs HEVC/AV1, passthrough de áudio e bibliotecas SMB/NAS.',
    introParagraphs: [
      'Escolher o melhor player de vídeo para Android TV, TV Box ou Amazon Fire TV Stick não é uma questão de preferência estética — é uma decisão técnica que impacta diretamente a fluidez em arquivos 4K HDR, o consumo de memória RAM em aparelhos de entrada (como modelos com 2 GB de RAM) e a facilidade de navegar usando apenas o controle remoto direcional (D-pad).',
      'Neste comparativo aprofundado, colocamos frente a frente os três reprodutores open-source mais consolidados para acervos locais e em rede — VLC for Android (GPLv2), Kodi Media Center (GPLv2) e Nova Video Player (GPL-3.0) — além de explicar em que cenário vale migrar para uma arquitetura cliente-servidor com o Jellyfin for Android TV. Testamos cada ferramenta em dispositivos físicos reais como Xiaomi Mi Box S, NVIDIA Shield TV Pro e Fire TV Stick 4K para mostrar exatamente qual player resolve melhor cada perfil de uso.',
    ],
    prerequisites: [
      'TV Box, Android TV, Google TV ou Amazon Fire TV Stick conectado à rede doméstica ou com entrada USB.',
      'Arquivos pessoais de mídia em armazenamento interno, pen drive/HD externo ou pasta compartilhada na rede (SMB/NFS/UPnP/Jellyfin).',
      'Soundbar ou receiver HDMI ARC/eARC caso você utilize áudio passthrough AC3, EAC3, DTS ou TrueHD.',
    ],
    stepsHeading: 'Como testar e escolher o player ideal para a sua TV Box em 6 passos',
    steps: [
      {
        name: 'Identificar o perfil do seu acervo (pen drive simples vs rede local vs servidor)',
        text: 'Antes de instalar qualquer aplicativo, defina onde seus vídeos estão guardados. Se você apenas pluga um pen drive esporadicamente e quer dar play em um arquivo MKV ou MP4 sem configurar nada, o VLC for Android é imbatível pela rapidez. Se você mantém dezenas ou centenas de filmes e séries organizados em um HD no roteador ou NAS via SMB/SFTP e quer pôsteres e sinopses estilo streaming, o Nova Video Player e o Kodi entram em cena.',
      },
      {
        name: 'Verificar a memória RAM e o armazenamento livre da sua TV Box',
        text: 'TV Boxes econômicas e Fire TV Sticks com 1,5 GB a 2 GB de RAM sofrem quando o Kodi carrega skins pesadas e milhares de fanarts em cache. Nesses aparelhos modestos, o VLC (consumo mínimo de RAM) e o Nova Video Player (interface nativa Android TV Leanback muito leve) entregam navegação consideravelmente mais rápida e estável do que o Kodi.',
        tip: 'Se você usa Kodi em um aparelho com apenas 8 GB de armazenamento, mantenha a skin padrão Estuary e evite acumular miniaturas em 4K sem limpar o cache periodicamente.',
      },
      {
        name: 'Avaliar a necessidade de catalogação automática (capas, sinopses e legendas)',
        text: 'O VLC exibe pastas e nomes de arquivos de forma direta — ótimo para gravações pessoais, aulas ou vídeos soltos. Já o Nova Video Player escaneia pastas locais e compartilhamentos SMB/WebDAV automaticamente usando o TMDB para montar uma biblioteca limpa com capas, notas, marcação de episódios assistidos e download embutido de legendas SRT. O Kodi leva essa personalização ao extremo, com suporte a bibliotecas avançadas, coleções personalizadas, perfis de usuário e extensões oficiais.',
      },
      {
        name: 'Testar decodificação por hardware (HEVC 10-bit / AV1) e ajuste de taxa de quadros',
        text: 'Reproduza um arquivo 4K HEVC/H.265 de teste com taxa de bits alta (acima de 30 Mbps) para confirmar que o player está usando aceleração por hardware (MediaCodec) e não sobrecarregando a CPU. Tanto o Kodi quanto o Nova Video Player oferecem troca automática de taxa de quadros (Auto Frame Rate / 24 Hz) em TVs compatíveis para eliminar trepidações (judder) em filmes cinematográficos.',
      },
      {
        name: 'Conferir passthrough de áudio surround para soundbars e receivers',
        text: 'Para sistemas de home theater com receiver AVR ou soundbar Dolby Atmos/DTS:X, o Kodi Media Center segue como a referência absoluta no Android TV por oferecer controle granular de passthrough IEC61937 (AC3, EAC3, DTS, DTS-HD MA e Dolby TrueHD). O Nova Video Player também suporta passthrough confiável em AC3/EAC3/DTS com um modo prático de amplificação de diálogos (Audio Boost) para quem usa os alto-falantes da própria TV.',
      },
      {
        name: 'Considerar o Jellyfin for Android TV se você compartilha mídia em vários cômodos',
        text: 'Se você assiste ao mesmo acervo na TV da sala, no quarto e no smartphone — e quer continuar exatamente do minuto onde parou em qualquer aparelho, inclusive com transcodificação automática quando o Wi-Fi estiver lento —, instale o Jellyfin Server gratuito no seu PC ou NAS e use o aplicativo oficial Jellyfin for Android TV na TV Box.',
      },
    ],
    deepDiveHeading: 'Veredito técnico: quando escolher VLC, Kodi, Nova Video Player ou Jellyfin',
    deepDiveParagraphs: [
      'Não existe um único vencedor absoluto porque os quatro aplicativos open-source atendem níveis diferentes de complexidade. Escolha o VLC for Android se você quer um "canivete suíço" instantâneo que abre praticamente qualquer formato de vídeo ou áudio (MKV, AVI, FLAC, ISO, streams de rede) com zero configuração inicial e baixíssimo consumo de recursos. Escolha o Nova Video Player se você quer a experiência visual mais equilibrada para TV Box: interface Leanback nativa feita sob medida para controle remoto, pôsteres automáticos via SMB/USB, legendas integradas e leveza exemplar em aparelhos com 2 GB de RAM.',
      'Escolha o Kodi Media Center se você é entusiasta de home theater, usa hardware mais robusto (como NVIDIA Shield TV Pro ou TV Box 4 GB), exige controle absoluto sobre passthrough de áudio lossless, skins personalizadas, sintonizadores PVR/DVR e bibliotecas imensas. Por fim, escolha o Jellyfin for Android TV se o seu acervo já vive em um computador ligado em casa ou servidor NAS e você quer sincronização multiusuário entre vários televisores sem pagar nenhuma assinatura mensal.',
    ],
    table: {
      title: 'Tabela comparativa técnica: VLC vs Kodi vs Nova Video Player vs Jellyfin',
      subtitle: 'Comparação direta de licença, peso, recursos de biblioteca, protocolos de rede e áudio em Android TV / TV Box.',
      headers: ['Critério Técnico', 'VLC for Android', 'Nova Video Player', 'Kodi Media Center', 'Jellyfin Android TV'],
      rows: [
        [
          'Licença Open Source',
          'GPL-2.0',
          'GPL-3.0',
          'GPL-2.0',
          'GPL-2.0',
        ],
        [
          'Consumo de RAM / Armazenamento',
          'Muito baixo (leve)',
          'Baixo (enxuto)',
          'Médio a alto (cache de capas)',
          'Baixo (processamento no servidor)',
        ],
        [
          'Biblioteca com Capas e Sinopses',
          'Não (foco em pastas)',
          'Sim (automático via TMDB)',
          'Sim (altamente customizável)',
          'Sim (gerenciado pelo servidor)',
        ],
        [
          'Protocolos de Rede Suportados',
          'SMB, NFS, FTP, SFTP, UPnP',
          'SMBv2/v3, SFTP, FTP, WebDAV, UPnP',
          'SMB, NFS, WebDAV, UPnP, SFTP',
          'Servidor Jellyfin (HTTP/HTTPS)',
        ],
        [
          'Passthrough Áudio Surround',
          'Básico (AC3 / DTS)',
          'Bom (AC3, EAC3, DTS + Boost)',
          'Excelente (TrueHD / DTS-HD MA)',
          'Ótimo (ExoPlayer / libVLC)',
        ],
        [
          'Ideal para',
          'Play instantâneo de qualquer arquivo',
          'Biblioteca bonita e leve em TV Box',
          'Home theater avançado e personalização',
          'Várias TVs sincronizadas com PC/NAS',
        ],
      ],
    },
    faqs: [
      {
        question: 'Qual o player mais leve para TV Box antiga com apenas 2 GB de RAM?',
        answer:
          'O VLC for Android é o mais leve de todos por não manter um banco de dados pesado de pôsteres. Se você ainda quiser uma biblioteca visual com capas e sinopses sem travar uma TV Box de 2 GB de RAM, o Nova Video Player entrega desempenho significativamente mais fluido que o Kodi.',
      },
      {
        question: 'Posso ter o VLC, o Kodi e o Nova Video Player instalados ao mesmo tempo na TV Box?',
        answer:
          'Sim. Cada aplicativo possui um identificador de pacote distinto (org.videolan.vlc, org.xbmc.kodi e org.courville.nova) e não entra em conflito. Inclusive, muitos usuários mantêm o Nova ou Jellyfin para filmes catalogados e o VLC para reproduzir vídeos avulsos de pen drives.',
      },
      {
        question: 'Qual desses players baixa legendas em português (PT-BR) automaticamente?',
        answer:
          'O Nova Video Player possui download de legendas integrado direto na interface de reprodução, com sincronização fina em milissegundos. O Kodi também baixa legendas em PT-BR instalando complementos oficiais de legendas pelo próprio repositório do Kodi, e o VLC oferece busca de legendas dentro do menu do player.',
      },
      {
        question: 'Preciso pagar alguma assinatura para usar qualquer um desses quatro players?',
        answer:
          'Não. VLC for Android, Kodi Media Center, Nova Video Player e Jellyfin for Android TV são projetos 100% gratuitos, open-source (GPL) e sem anúncios — nunca pague por versões de terceiros nem baixe builds modificados.',
      },
    ],
    relatedAppSlugs: [
      'vlc-for-android-apk',
      'kodi-apk',
      'nova-video-player-apk',
      'jellyfin-android-tv-apk',
    ],
    relatedGuideSlugs: [
      'como-instalar-apk-tv-box-sem-play-store',
      'como-instalar-apk-fire-tv-stick-downloader',
      'erro-ao-analisar-o-pacote-apk-como-resolver',
    ],
    devices: ['Android TV', 'TV Box', 'Fire TV Stick', 'Android'],
  },
  {
    slug: 'erro-ao-analisar-o-pacote-apk-como-resolver',
    title: 'Erro ao Analisar o Pacote APK no Android e TV Box: 6 Soluções Reais',
    shortTitle: 'Erro ao Analisar o Pacote APK: 6 Soluções',
    seoTitle: 'Erro ao Analisar o Pacote APK no Android e TV Box: 6 Soluções | MyAPK4U',
    metaDescription:
      'Recebeu "Houve um problema ao analisar o pacote" ao instalar um APK no celular Android, TV Box ou Fire Stick? Veja as 6 causas técnicas reais e como corrigir cada uma.',
    categoryLabel: 'Solução de Problemas',
    readingTimeMinutes: 8,
    totalTimeIso: 'PT8M',
    lastUpdated: '2026-11-25',
    summary:
      'Entenda por que o instalador do Android exibe "Houve um problema ao analisar o pacote" (Parse Error) e aplique 6 correções técnicas definitivas para smartphones, TV Boxes e Fire TV Stick.',
    introParagraphs: [
      'Poucas mensagens frustram tanto quem tenta instalar um aplicativo fora da loja quanto o aviso "Houve um problema ao analisar o pacote" (ou "There was a problem parsing the package", no Android em inglês). Embora pareça um erro genérico, essa mensagem vem diretamente do PackageInstaller do sistema operacional Android sempre que ele tenta ler o arquivo AndroidManifest.xml, verificar a assinatura digital ou validar a compatibilidade de SDK/ABI dentro do arquivo .apk e encontra uma barreira técnica.',
      'Ao contrário de dicas genéricas que mandam reiniciar o celular sem explicar o motivo, o Parse Error quase sempre aponta para uma de seis causas concretas: download corrompido ou truncado, incompatibilidade entre a versão mínima do Android exigida (minSdkVersion) e o sistema da sua TV Box, erro de arquitetura do processador (arm64-v8a vs armeabi-v7a), conflito de assinatura com uma versão já instalada, arquivo dividido (APKS/XAPK) renomeado indevidamente ou restrição de permissão/armazenamento. Abaixo detalhamos como diagnosticar e resolver cada caso passo a passo.',
    ],
    prerequisites: [
      'Saber a versão exata do Android da sua TV Box ou celular (Configurações > Sobre o dispositivo).',
      'Conhecer a arquitetura de CPU do aparelho (32 bits armeabi-v7a ou 64 bits arm64-v8a).',
      'Usar um navegador/baixador confiável como Downloader by AFTVnews ou TV Bro para garantir downloads íntegros.',
    ],
    stepsHeading: '6 soluções reais para corrigir "Houve um problema ao analisar o pacote"',
    steps: [
      {
        name: 'Solução 1: Verificar se o download foi interrompido e conferir o tamanho / SHA-256',
        text: 'A causa número 1 do erro de análise é um arquivo APK incompleto ou corrompido durante o download (comum em redes Wi-Fi oscilantes ou quando um redirecionamento salva uma página HTML de erro com extensão .apk). Compare o tamanho do arquivo salvo na pasta Downloads com o tamanho informado na ficha técnica oficial — se o arquivo tiver apenas alguns kilobytes ou tamanho menor que o esperado, apague-o e baixe novamente usando o Downloader by AFTVnews ou o TV Bro, validando o hash SHA-256 em seguida.',
      },
      {
        name: 'Solução 2: Conferir a versão mínima do Android (minSdkVersion) exigida pelo APK',
        text: 'Cada arquivo APK declara no seu manifesto qual é o nível mínimo de API do Android necessário para rodar (por exemplo, Android 8.0 Oreo / API 26 para o Obtainium e o Plex). Se você tentar instalar esse pacote em uma TV Box antiga com Android 6.0 ou 7.1, o instalador interromperá imediatamente com "Erro ao analisar o pacote". Verifique sua versão em Configurações > Sobre e, se o hardware for antigo, procure uma versão anterior compatível (Versões Anteriores) ou uma alternativa com requisito Android 5.0+.',
      },
      {
        name: 'Solução 3: Escolher a arquitetura correta da CPU (armeabi-v7a vs arm64-v8a)',
        text: 'Muitos projetos open-source no GitHub Releases publicam arquivos separados por ABI: arm64-v8a (64 bits), armeabi-v7a (32 bits), x86_64 e universal. Instalar um APK exclusivo arm64-v8a em uma TV Box econômica ou em um Fire TV Stick cujo sistema operacional roda em 32 bits provoca falha de análise ou "App não instalado". Na dúvida, baixe sempre a compilação "universal" ou "armeabi-v7a".',
        tip: 'Se você tiver um PC com ADB conectado à TV Box, pode consultar a lista exata de arquiteturas suportadas pelo sistema em um segundo com o comando abaixo.',
        command: 'adb shell getprop ro.product.cpu.abilist',
      },
      {
        name: 'Solução 4: Desinstalar versões conflitantes assinadas por outra fonte',
        text: 'Se o aplicativo já estiver instalado a partir de outra loja ou build de testes (por exemplo, uma compilação F-Droid versus uma compilação direta do GitHub ou Google Play), as assinaturas criptográficas serão diferentes mesmo com o mesmo Package ID. O Android se recusa a sobrescrever o pacote. Faça backup das configurações internas do app, desinstale completamente a versão antiga em Configurações > Apps e instale o novo APK do zero.',
      },
      {
        name: 'Solução 5: Conferir se o arquivo não é um Split APK (.apks / .xapk / .apkm) ou ZIP renomeado',
        text: 'Aplicativos modernos empacotados em Android App Bundle frequentemente são distribuídos fora da Play Store como conjuntos divididos (.apks ou .xapk). Renomear um arquivo .xapk para .apk manualmente sempre gera "Erro ao analisar o pacote", porque ele é um arquivo compactado contendo vários APKs internos (base.apk + config.arm64.apk + idioma). Em vez de renomear, baixe o APK completo standalone no GitHub Releases/F-Droid ou instale pela loja oficial correspondente.',
      },
      {
        name: 'Solução 6: Liberar espaço interno, renomear caracteres especiais e testar permissões',
        text: 'Verifique se o dispositivo tem ao menos 300 MB a 500 MB livres (o Android precisa descompactar bibliotecas nativas durante a análise do pacote). Além disso, evite nomes de arquivo com espaços múltiplos, acentos ou símbolos estranhos quando transferir via pen drive USB — renomeie para algo limpo como "app.apk" — e confirme que a permissão "Instalar apps desconhecidos" está concedida ao aplicativo que está abrindo o instalador (Downloader, TV Bro ou Gerenciador de Arquivos).',
      },
    ],
    deepDiveHeading: 'Como descobrir o código exato da falha usando ADB no computador',
    deepDiveParagraphs: [
      'A interface gráfica do Android TV e do smartphone quase sempre resume dezenas de erros técnicos diferentes na mesma frase vaga ("Houve um problema ao analisar o pacote" ou "App não instalado"). Se você testou as verificações básicas e o problema persiste, conectar o aparelho ao computador via ADB e executar "adb install arquivo.apk" revela o código exato devolvido pelo PackageManager — eliminando qualquer tentativa e erro.',
      'Por exemplo: o código INSTALL_FAILED_OLDER_SDK confirma imediatamente que a versão do Android na TV Box é antiga demais para aquele APK; INSTALL_FAILED_NO_MATCHING_ABIS prova que você baixou a arquitetura de processador errada (como arm64-v8a em um aparelho 32 bits); INSTALL_FAILED_UPDATE_INCOMPATIBLE indica conflito de assinatura com uma versão já instalada; e INSTALL_PARSE_FAILED_NOT_APK revela que o arquivo baixado foi corrompido ou na verdade é uma página HTML salva por engano.',
    ],
    table: {
      title: 'Tabela de diagnóstico: código interno do erro APK e correção imediata',
      subtitle: 'Relação direta entre a causa raiz no Android PackageManager e o que fazer para resolver.',
      headers: ['Sintoma / Código ADB', 'Significado Técnico', 'Correção Exata'],
      rows: [
        [
          'INSTALL_PARSE_FAILED_NOT_APK',
          'Arquivo corrompido, download incompleto ou HTML salvo como .apk.',
          'Apague o arquivo, baixe novamente via Downloader/TV Bro e valide o SHA-256.',
        ],
        [
          'INSTALL_FAILED_OLDER_SDK',
          'O app exige uma versão do Android mais recente que a da sua TV Box.',
          'Instale uma versão anterior compatível ou atualize o firmware do aparelho.',
        ],
        [
          'INSTALL_FAILED_NO_MATCHING_ABIS',
          'Arquitetura incompatível (ex.: APK arm64-v8a em TV Box / Fire Stick 32 bits).',
          'Baixe a compilação armeabi-v7a ou Universal do mesmo aplicativo.',
        ],
        [
          'INSTALL_FAILED_UPDATE_INCOMPATIBLE',
          'Já existe um app com o mesmo Package ID assinado por outra chave.',
          'Desinstale completamente a versão antiga antes de instalar o novo APK.',
        ],
        [
          'INSTALL_FAILED_INSUFFICIENT_STORAGE',
          'Espaço insuficiente para extrair bibliotecas nativas e cache ART/DEX.',
          'Libere no mínimo 500 MB apagando APKs antigos e limpando caches.',
        ],
        [
          'INSTALL_PARSE_FAILED_NO_CERTIFICATES',
          'Pacote sem assinatura v2/v3 válida (comum em compilações de teste quebradas).',
          'Nunca instale pacotes sem assinatura; baixe apenas lançamentos oficiais.',
        ],
      ],
    },
    faqs: [
      {
        question: 'Ativar a "Depuração USB" resolve o erro ao analisar o pacote sozinho?',
        answer:
          'Não. Ativar a Depuração USB não corrige um APK corrompido ou incompatível — ela apenas permite conectar o aparelho ao computador via ADB para instalar o pacote pelo terminal e ler o código técnico exato da falha (como INSTALL_FAILED_OLDER_SDK ou NO_MATCHING_ABIS).',
      },
      {
        question: 'Por que o mesmo APK instala no meu celular, mas dá erro de análise na TV Box?',
        answer:
          'Existem duas razões muito comuns: o celular roda Android 13/14 em 64 bits (arm64-v8a), enquanto muitas TV Boxes ainda rodam Android 7/9/10 ou sistema em 32 bits (armeabi-v7a). Sempre confira os requisitos mínimos e a arquitetura da TV Box antes de transferir o arquivo.',
      },
      {
        question: 'O Google Play Protect pode causar "Erro ao analisar o pacote"?',
        answer:
          'Normalmente o Play Protect exibe uma janela própria de aviso ("Bloqueado pelo Play Protect") em vez de um Parse Error. Porém, se um antivírus ou filtro de rede interceptar o download pela metade, o arquivo resultante fica truncado e gera o erro de análise.',
      },
      {
        question: 'Renomear um arquivo .xapk ou .zip para .apk faz ele instalar na TV Box?',
        answer:
          'Não. Arquivos .xapk e .apks são contêineres com múltiplos pacotes divididos (Split APKs). Renomeá-los para .apk sempre causa erro de análise. Dê preferência aos arquivos .apk universais oficiais publicados no GitHub Releases ou F-Droid.',
      },
    ],
    relatedAppSlugs: ['downloader-apk', 'tv-bro-apk'],
    relatedGuideSlugs: [
      'como-verificar-sha256-arquivo-apk',
      'como-instalar-apk-fire-tv-stick-downloader',
      'como-instalar-apk-tv-box-sem-play-store',
    ],
    devices: ['Android', 'TV Box', 'Fire TV Stick'],
  },
  {
    slug: 'como-atualizar-apps-open-source-android-automaticamente',
    h1: 'Atualizar apps open-source no Android com F-Droid e Obtainium',
    title: 'Como Atualizar Apps Open-Source no Android via F-Droid e Obtainium',
    shortTitle: 'Atualizar Apps Open-Source com F-Droid e Obtainium',
    seoTitle: 'Como Atualizar Apps Open-Source no Android via F-Droid e Obtainium | MyAPK4U',
    metaDescription:
      'Mantenha NewPipe, VLC, LocalSend, Nova Video Player e outros apps FOSS sempre atualizados no Android usando F-Droid e Obtainium direto do GitHub Releases.',
    categoryLabel: 'Código Aberto (FOSS)',
    readingTimeMinutes: 8,
    totalTimeIso: 'PT8M',
    lastUpdated: '2026-11-25',
    summary:
      'Aprenda a automatizar atualizações de aplicativos open-source no Android sem depender da Google Play Store — combinando a curadoria auditável do F-Droid com a velocidade instantânea do Obtainium direto do GitHub.',
    introParagraphs: [
      'Quem instala aplicativos de código aberto (FOSS) por arquivos APK avulsos logo percebe um desafio prático: como saber quando saiu uma correção de segurança crítica ou uma atualização importante do NewPipe, do LocalSend, do Nova Video Player ou do RetroArch sem precisar visitar manualmente dezenas de páginas do GitHub toda semana?',
      'No ecossistema Android open-source, existem duas ferramentas padrão-ouro que resolvem esse problema de formas complementares: o F-Droid (pacote org.fdroid.fdroid) e o Obtainium (pacote dev.imranr.obtainium). Enquanto o F-Droid funciona como um repositório curado que compila o código-fonte público de forma independente e audita "anti-features", o Obtainium monitora diretamente as páginas oficiais de lançamento do desenvolvedor (GitHub Releases, GitLab, Codeberg e F-Droid) e avisa no instante em que uma nova versão assinada é publicada. Neste guia, mostramos como configurar ambos corretamente e evitar conflitos de assinatura.',
    ],
    prerequisites: [
      'Smartphone Android 8.0+ (ou TV Box compatível) com conexão à internet.',
      'Permissão "Instalar apps desconhecidos" concedida ao F-Droid e/ou ao Obtainium.',
      'Lista das URLs oficiais dos repositórios GitHub dos projetos que você deseja acompanhar.',
    ],
    stepsHeading: 'Configurando atualizações automáticas com F-Droid e Obtainium passo a passo',
    steps: [
      {
        name: 'Instalar o cliente oficial F-Droid e atualizar o índice de repositórios',
        text: 'Baixe o instalador oficial F-Droid.apk em f-droid.org (ou pela nossa ficha técnica do F-Droid), instale-o no Android e abra o aplicativo. Na primeira inicialização, aguarde a sincronização completa do índice principal. Em Configurações > Atualizações automáticas, ative o intervalo de verificação (por exemplo, a cada 24 horas apenas via Wi-Fi) para receber notificações sempre que novos builds forem publicados.',
      },
      {
        name: 'Adicionar o repositório oficial do NewPipe (ou IzzyOnDroid) no F-Droid quando necessário',
        text: 'Alguns projetos open-source com ciclos de atualização muito rápidos — como o NewPipe — mantêm um repositório F-Droid próprio para liberar correções no mesmo dia, sem esperar o ciclo de compilação de 3 a 5 dias do repositório principal. No F-Droid, acesse Configurações > Repositórios > Adicionar novo repositório e cole a URL e o fingerprint oficial divulgados no site do projeto.',
        tip: 'No Android 12 ou superior, o F-Droid utiliza a API nativa SessionInstaller do sistema para atualizar seus próprios apps em segundo plano sem pedir confirmação manual a cada pacote!',
      },
      {
        name: 'Instalar o Obtainium para acompanhar apps diretamente do GitHub Releases',
        text: 'Para aplicativos que você prefere baixar direto do desenvolvedor no minuto em que o lançamento sai no GitHub (como LocalSend, Nova Video Player, Jellyfin ou TV Bro), instale o Obtainium (dev.imranr.obtainium) a partir da página oficial GitHub Releases ou F-Droid. Na abertura, conceda permissão de notificações para ser alertado sobre novas versões.',
      },
      {
        name: 'Adicionar seu primeiro aplicativo no Obtainium colando a URL do GitHub',
        text: 'Toque na aba "Adicionar App" na barra inferior do Obtainium e cole o link principal do repositório oficial — por exemplo, https://github.com/TeamNewPipe/NewPipe ou https://github.com/localsend/localsend. Toque em "Adicionar": o Obtainium detectará automaticamente a última versão estável (ignorando pré-lançamentos beta por padrão), filtrará a arquitetura arm64-v8a compatível com seu celular e oferecerá o botão "Instalar".',
      },
      {
        name: 'Configurar verificações em segundo plano e filtro de arquitetura (ABI)',
        text: 'Acesse as Configurações do Obtainium e ajuste o intervalo de verificação em segundo plano (por exemplo, a cada 6 ou 12 horas somente no Wi-Fi). Caso você acompanhe mais de 15 repositórios no GitHub, adicione um Personal Access Token gratuito (somente leitura) nas configurações do Obtainium para evitar o limite de 60 consultas/hora da API anônima do GitHub.',
      },
      {
        name: 'Fazer backup da sua lista do Obtainium em JSON para migrar entre dispositivos',
        text: 'Em Importar/Exportar no Obtainium, salve um arquivo JSON com todas as suas fontes configuradas. Sempre que trocar de smartphone ou configurar uma TV Box nova, basta importar esse único arquivo para reinstalar todo o seu catálogo open-source diretamente das fontes oficiais em poucos minutos.',
      },
    ],
    deepDiveHeading: 'Regra de ouro: nunca misture assinaturas entre F-Droid e GitHub no mesmo app',
    deepDiveParagraphs: [
      'A principal dúvida de quem usa F-Droid e Obtainium juntos é entender por que um app instalado pelo repositório principal do F-Droid às vezes não pode ser atualizado pelo Obtainium (e vice-versa). Isso acontece porque o repositório principal do F-Droid compila o código-fonte em seus próprios servidores auditados e assina o APK com a chave criptográfica do F-Droid — exceto nos projetos configurados com "Reproducible Builds", onde o F-Droid valida que a compilação gerou o mesmo binário idêntico e preserva a assinatura original do desenvolvedor.',
      'Na prática, a estratégia mais organizada é definir um único gerenciador responsável por cada aplicativo: use o F-Droid para projetos que você quer auditar pelo selo de compilação independente e zero rastreadores, e use o Obtainium para projetos que exigem atualizações imediatas direto do GitHub Releases (como o NewPipe quando há mudanças na API de vídeo). Em ambos os casos, todas as atualizações mantêm a verificação criptográfica nativa do Android intacta.',
    ],
    table: {
      title: 'F-Droid vs Obtainium: qual gerenciador usar para atualizar seus apps open-source?',
      subtitle: 'Comparativo prático entre o repositório curado FOSS e o rastreador direto de Releases.',
      headers: ['Característica', 'F-Droid', 'Obtainium'],
      rows: [
        [
          'Origem dos arquivos APK',
          'Compilados a partir do código-fonte pelos servidores do F-Droid',
          'Baixados diretamente do GitHub, GitLab, Codeberg ou F-Droid do autor',
        ],
        [
          'Velocidade das atualizações',
          '2 a 5 dias após o lançamento (ou instantâneo em repos próprios)',
          'Imediata (minutos após o desenvolvedor publicar a Release)',
        ],
        [
          'Descoberta de novos apps',
          'Sim — possui catálogo navegável por categorias e buscas',
          'Não — você cola a URL do repositório oficial que deseja seguir',
        ],
        [
          'Atualização silenciosa (Android 12+)',
          'Sim, nativa via SessionInstaller para apps instalados por ele',
          'Opcional via integração Shizuku (ou 1 clique padrão)',
        ],
        [
          'Indicação de Anti-Features (rastreadores/dependências)',
          'Sim, auditado pela equipe editorial do F-Droid',
          'Depende da inspeção do repositório feita pelo usuário',
        ],
        [
          'Melhor uso combinado',
          'Base segura de apps FOSS e descoberta no celular/TV Box',
          'Apps críticos de atualização rápida (NewPipe, LocalSend, etc.)',
        ],
      ],
    },
    faqs: [
      {
        question: 'Posso usar o F-Droid e o Obtainium instalados no mesmo smartphone Android?',
        answer:
          'Sim! Eles funcionam perfeitamente lado a lado. Apenas evite rastrear o mesmo aplicativo nos dois gerenciadores simultaneamente para não receber notificações duplicadas nem conflitos de assinatura criptográfica.',
      },
      {
        question: 'O Obtainium substitui a Google Play Store completamente?',
        answer:
          'Ele substitui a Play Store apenas para aplicativos que publicam arquivos APK oficiais em repositórios abertos (GitHub, GitLab, Codeberg, F-Droid, IzzyOnDroid). Aplicativos bancários e apps proprietários fechados (como Tubi TV e Plex) continuam devendo ser atualizados pela Google Play Store ou Amazon Appstore.',
      },
      {
        question: 'O F-Droid consome muita bateria em segundo plano?',
        answer:
          'Não. O F-Droid utiliza agendadores nativos (WorkManager) do Android para baixar apenas um pequeno índice compactado uma vez por dia — preferencialmente quando o aparelho está no Wi-Fi —, com impacto insignificante na bateria.',
      },
      {
        question: 'Por que o NewPipe às vezes demora para atualizar no repositório padrão do F-Droid?',
        answer:
          'Porque o repositório principal do F-Droid passa por uma fila automatizada de compilação e assinatura de todos os aplicativos FOSS. Para receber correções do NewPipe no mesmo dia do lançamento, adicione o repositório F-Droid oficial do NewPipe ou acompanhe o GitHub do TeamNewPipe pelo Obtainium.',
      },
      {
        question: 'O Obtainium funciona sem root para atualizar aplicativos?',
        answer:
          'Sim, o Obtainium funciona 100% sem root em qualquer Android 8.0+. Por padrão ele baixa o APK oficial e abre a caixa de confirmação do Android com um toque; se você quiser atualizações totalmente automáticas sem root, pode pareá-lo opcionalmente com o Shizuku via depuração sem fio.',
      },
    ],
    relatedAppSlugs: ['f-droid-apk', 'obtainium-apk', 'newpipe-apk'],
    relatedGuideSlugs: [
      'como-verificar-sha256-arquivo-apk',
      'como-instalar-apk-tv-box-sem-play-store',
      'erro-ao-analisar-o-pacote-apk-como-resolver',
    ],
    devices: ['Android 8.0+', 'TV Box', 'FOSS'],
  },
];
