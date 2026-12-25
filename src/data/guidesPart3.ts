import type { GuideEntry } from '../types/guide.ts';

export const GUIDES_PART_3: GuideEntry[] = [
  {
    slug: 'melhores-aplicativos-gratis-tv-box',
    h1: 'Melhores aplicativos grátis e legais para TV Box e Android TV em 2026',
    title: 'Melhores Aplicativos Grátis e Legais para TV Box em 2026',
    shortTitle: 'Melhores aplicativos grátis para TV Box',
    seoTitle: 'Melhores Aplicativos Grátis para TV Box em 2026 | MyAPK4U',
    metaDescription:
      'Lista dos melhores aplicativos grátis e legais para TV Box: SmartTube, Kodi, VLC, Jellyfin, Pluto TV e Tubi, com fonte oficial e como instalar.',
    categoryLabel: 'TV Box & Android TV',
    readingTimeMinutes: 8,
    totalTimeIso: 'PT8M',
    lastUpdated: '2026-12-10',
    summary:
      'Seleção de aplicativos gratuitos e legais para TV Box, Android TV e Fire Stick, separados por finalidade, com a fonte oficial de download de cada um e dicas para escolher a versão certa.',
    introParagraphs: [
      'Quem compra uma TV Box costuma ouvir que ela "já vem com tudo", mas o aparelho só ganha utilidade de verdade quando recebe bons aplicativos. A boa notícia é que existe uma lista sólida de apps gratuitos, mantidos por desenvolvedores conhecidos e legais de usar: players de mídia, clientes para o seu servidor doméstico, canais de TV gratuitos e utilitários para instalar e atualizar tudo.',
      'Esta seleção reúne apenas aplicativos oficiais ou de código aberto, cada um com a fonte de download do próprio desenvolvedor. Não listamos aplicativos modificados (MOD) nem serviços de IPTV pirata: eles violam direitos autorais, mudam sem aviso e são um caminho comum para malware em TV Box. Por isso removemos esse tipo de página do site.',
    ],
    prerequisites: [
      'TV Box, Android TV ou Fire TV Stick conectado à internet.',
      'Saber qual é o sistema do aparelho: Android TV / Google TV, Android genérico (TV Box) ou Fire OS (Fire Stick).',
      'Cerca de 300 MB livres para instalar um ou dois aplicativos de cada vez.',
      'Para apps fora da loja: permissão para instalar de fontes desconhecidas (veja os guias relacionados).',
    ],
    stepsHeading: 'Como escolher e instalar os aplicativos certos para a sua TV Box',
    steps: [
      {
        name: 'Descubra o sistema e o processador do aparelho',
        text: 'Abra Configurações > Sobre (ou Informações do dispositivo) e anote o modelo e a versão do Android ou do Fire OS. Em TV Box baratas e em muitos Fire Sticks o sistema roda em 32 bits (armeabi-v7a); aparelhos mais novos aceitam também arm64-v8a. Essa informação decide qual arquivo você deve baixar.',
        tip: 'Quando o desenvolvedor oferece uma versão universal, ela funciona nos dois tipos de aparelho. Na dúvida, prefira a universal ou a armeabi-v7a.',
      },
      {
        name: 'Escolha o aplicativo pelo que você quer fazer',
        text: 'Para assistir vídeos de plataformas online em uma interface feita para TV, o SmartTube é a opção mais conhecida. Para filmes e séries guardados em HD externo, pen drive ou servidor da casa, use Kodi, VLC, Nova Video Player ou o cliente do Jellyfin. Para TV ao vivo gratuita e licenciada, há Pluto TV, Tubi e Plex.',
      },
      {
        name: 'Baixe sempre da fonte do desenvolvedor',
        text: 'Use o GitHub Releases, o site oficial, o F-Droid, a Google Play ou a Amazon Appstore. Evite sites que renomeiam o APK, pedem para desativar proteções ou oferecem a versão "premium liberada". Cada ficha do MyAPK4U aponta para a fonte oficial e, nos apps em que já conferimos o arquivo, mostra o hash SHA-256.',
      },
      {
        name: 'Instale um aplicativo de cada vez',
        text: 'Abra o arquivo, confira o nome do aplicativo e as permissões e conclua a instalação. Teste antes de instalar o próximo: se algo falhar, você sabe qual app causou o problema. Depois apague o instalador (.apk) para liberar espaço na memória da TV Box.',
      },
      {
        name: 'Ajuste idioma, resolução e taxa de quadros',
        text: 'Nas configurações de cada app, escolha o português do Brasil e a resolução que a sua TV suporta. Players como o SmartTube e o Kodi permitem ajustar a taxa de quadros para combinar com o vídeo, o que deixa as imagens em movimento mais suaves.',
      },
      {
        name: 'Mantenha os aplicativos atualizados',
        text: 'Apps de loja se atualizam sozinhos. Para os de código aberto instalados por APK, use o F-Droid ou o Obtainium para receber avisos de novas versões, em vez de baixar arquivos soltos de sites desconhecidos.',
      },
    ],
    deepDiveHeading: 'O que evitar ao procurar aplicativos para TV Box',
    deepDiveParagraphs: [
      'Pesquisas como "apk tv box grátis" misturam resultados legítimos com páginas que oferecem aplicativos modificados, listas de canais piratas e "códigos" para baixar apps de origem desconhecida. Além do risco legal de acessar conteúdo pirata, esses arquivos já foram alterados por terceiros, então ninguém garante o que existe dentro do APK.',
      'Uma regra simples ajuda: se o app promete filmes, canais pagos ou futebol "de graça" sem ser um serviço conhecido, desconfie. Prefira os que têm repositório público, histórico de versões e página oficial. Para conferir um arquivo, o guia de verificação de hash SHA-256 explica como comparar o valor publicado com o do arquivo que você baixou.',
    ],
    table: {
      title: 'Aplicativos grátis e legais para TV Box: resumo',
      subtitle: 'Finalidade, licença e fonte oficial de cada aplicativo desta lista.',
      headers: ['Aplicativo', 'Para que serve', 'Licença / modelo', 'Fonte oficial'],
      rows: [
        ['SmartTube', 'Player de vídeo feito para telas de TV, com 4K HDR e Auto Frame Rate', 'Código aberto (GPLv3)', 'GitHub Releases'],
        ['Kodi', 'Central multimídia para acervos locais e de rede', 'Código aberto (GPLv2)', 'kodi.tv'],
        ['VLC for Android', 'Player que abre quase todos os formatos de vídeo e áudio', 'Código aberto (GPLv2)', 'videolan.org'],
        ['Jellyfin for Android TV', 'Cliente para o seu servidor doméstico Jellyfin', 'Código aberto (GPL-2.0)', 'GitHub Releases ou F-Droid'],
        ['Nova Video Player', 'Organiza filmes e séries de HD externo ou rede local', 'Código aberto (GPL-3.0)', 'GitHub Releases ou F-Droid'],
        ['Pluto TV', 'Canais ao vivo e catálogo sob demanda, grátis com anúncios', 'Serviço oficial gratuito', 'Google Play, Amazon Appstore ou pluto.tv'],
        ['Tubi TV', 'Filmes e séries gratuitos com anúncios', 'Serviço oficial gratuito', 'Google Play ou Amazon Appstore'],
        ['Downloader', 'Instala APK usando só o controle remoto', 'Freeware oficial', 'Google Play, Amazon Appstore ou aftvnews.com'],
      ],
    },
    faqs: [
      {
        question: 'Qual é o melhor aplicativo grátis para TV Box?',
        answer:
          'Não existe um só: depende do uso. Para vídeos na TV, o SmartTube; para filmes guardados em HD ou servidor, Kodi, VLC ou Jellyfin; para TV ao vivo gratuita e legal, Pluto TV ou Tubi. A tabela acima ajuda a escolher.',
      },
      {
        question: 'É legal baixar APK para TV Box?',
        answer:
          'Baixar o APK de um aplicativo diretamente do desenvolvedor é legal, assim como instalar pela loja. O que pode ser ilegal é o conteúdo: aplicativos modificados e IPTV pirata distribuem material protegido por direitos autorais. Os aplicativos desta lista são oficiais ou de código aberto.',
      },
      {
        question: 'Preciso da Play Store para instalar esses aplicativos?',
        answer:
          'Não. Muitos têm APK oficial no GitHub, no F-Droid ou no site do desenvolvedor, e os Fire Sticks usam a Amazon Appstore. Os guias de instalação do MyAPK4U explicam o passo a passo para TV Box e Fire Stick.',
      },
      {
        question: 'Esses aplicativos têm anúncios ou assinatura?',
        answer:
          'Todos os listados são gratuitos para uso básico e os de código aberto não cobram assinatura. Os anúncios, quando existem, vêm do próprio serviço, como em Pluto TV, Tubi e na versão gratuita do Plex.',
      },
    ],
    relatedAppSlugs: ['smarttube-apk', 'kodi-apk', 'vlc-for-android-apk', 'jellyfin-android-tv-apk', 'pluto-tv-apk', 'tubi-tv-apk'],
    relatedGuideSlugs: [
      'como-instalar-apk-tv-box-sem-play-store',
      'como-instalar-apk-fire-tv-stick-downloader',
      'como-verificar-sha256-arquivo-apk',
      'aplicativos-tv-box-mxq-pro-4k-5g',
    ],
    devices: ['TV Box', 'Android TV', 'Fire Stick'],
  },
  {
    slug: 'como-instalar-smarttube-tv-box-fire-stick',
    h1: 'Como instalar o SmartTube na TV Box, Android TV e Fire Stick',
    title: 'Como Instalar o SmartTube na TV Box e no Fire Stick',
    shortTitle: 'Instalar o SmartTube na TV Box e Fire Stick',
    seoTitle: 'Como Instalar o SmartTube na TV Box e Fire Stick | MyAPK4U',
    metaDescription:
      'Passo a passo para instalar o SmartTube (GPLv3) na TV Box, Android TV e Fire Stick: download no GitHub oficial, arquitetura certa e solução de erros.',
    categoryLabel: 'SmartTube',
    readingTimeMinutes: 7,
    totalTimeIso: 'PT7M',
    lastUpdated: '2026-12-10',
    summary:
      'Guia para baixar o SmartTube pela fonte oficial no GitHub, escolher a variante do processador, instalar na TV Box, Android TV ou Fire Stick e manter o app atualizado.',
    introParagraphs: [
      'O SmartTube é um aplicativo de vídeo de código aberto (GPLv3), criado para telas de TV e controle remoto. A distribuição oficial é feita pelo GitHub, onde ficam o código-fonte e as versões liberadas, e por isso a instalação costuma ser feita por APK.',
      'Este guia mostra o caminho mais seguro: baixar sempre da página oficial de releases, escolher a variante compatível com o processador e instalar uma versão estável. No fim há uma tabela com os erros mais comuns e como resolvê-los. Uma observação importante sobre o uso de clientes não oficiais está nas perguntas frequentes.',
    ],
    prerequisites: [
      'TV Box, Android TV ou Fire Stick com Android 4.2 ou superior (ou Fire OS equivalente).',
      'Conexão à internet e cerca de 200 MB livres.',
      'Permissão para instalar apps de fontes desconhecidas (veja os guias de instalação por Downloader ou por pen drive).',
      'Saber se o aparelho roda em 32 ou 64 bits.',
    ],
    stepsHeading: 'Passo a passo para instalar o SmartTube',
    steps: [
      {
        name: 'Confira a compatibilidade do aparelho',
        text: 'A ficha do SmartTube no MyAPK4U indica Android 4.2 ou superior (Android TV / Fire OS) e variantes arm64-v8a e armeabi-v7a. Veja a versão do sistema em Configurações > Sobre antes de baixar qualquer arquivo.',
      },
      {
        name: 'Libere a instalação de fontes desconhecidas',
        text: 'Na TV Box ou no Android TV, permita a instalação para o app que vai abrir o APK (o Downloader ou um gerenciador de arquivos), em Configurações > Segurança e restrições. No Fire Stick, ative Opções de Desenvolvedor > Instalar aplicativos desconhecidos apenas para o Downloader.',
      },
      {
        name: 'Abra a página oficial de releases',
        text: 'No Downloader, digite o endereço github.com/yuliskov/SmartTube/releases. Você também pode usar o código curto do Downloader exibido na ficha do SmartTube, mas confira que o endereço final carregado é do GitHub antes de baixar.',
        tip: 'Digitar URLs longas no controle remoto é cansativo. No Fire Stick, o app Amazon Fire TV no celular permite colar o endereço pelo teclado do telefone.',
      },
      {
        name: 'Escolha a versão estável e a variante certa',
        text: 'Prefira a release marcada como estável (stable) em vez de beta. Entre os arquivos, escolha o APK compatível com o seu processador: arm64-v8a para aparelhos de 64 bits e armeabi-v7a para 32 bits, ou o universal se existir. Na dúvida, o de 32 bits costuma funcionar nos dois tipos de aparelho.',
      },
      {
        name: 'Instale e abra o aplicativo',
        text: 'Baixe o arquivo, toque em Instalar, confira o nome do pacote (org.smarttube.stable) e as permissões e conclua a instalação. Depois apague o APK para liberar espaço na memória do aparelho.',
      },
      {
        name: 'Configure e mantenha atualizado',
        text: 'Nas configurações do app, ajuste resolução, taxa de quadros automática (AFR) e codecs conforme a sua TV. O SmartTube tem verificador de atualizações: quando houver versão nova, confirme a atualização direto na tela. Para receber avisos, você também pode monitorar o repositório com o Obtainium.',
      },
    ],
    deepDiveHeading: 'Por que baixar o SmartTube apenas do GitHub oficial',
    deepDiveParagraphs: [
      'Como o SmartTube não depende de uma loja, páginas de terceiros costumam hospedar cópias do APK. Elas podem estar desatualizadas ou alteradas. O endereço do repositório e o nome do pacote são as duas coisas mais fáceis de conferir: o repositório é github.com/yuliskov/SmartTube e o pacote instalado deve ser org.smarttube.stable.',
      'Se o arquivo que você baixou tiver um hash publicado pelo desenvolvedor, compare com o valor do seu arquivo; o guia de SHA-256 mostra como fazer. Ainda não publicamos o hash do SmartTube no MyAPK4U porque não conferimos esse arquivo por conta própria, e só exibimos hashes que verificamos.',
    ],
    table: {
      title: 'Erros comuns ao instalar o SmartTube',
      subtitle: 'Sintomas frequentes na TV Box, no Android TV e no Fire Stick e como resolver cada um.',
      headers: ['Sintoma', 'Causa provável', 'Como resolver'],
      rows: [
        ['"App não instalado"', 'Variante de processador incompatível, falta de espaço ou versão antiga com assinatura diferente.', 'Baixe a variante armeabi-v7a ou universal, libere espaço e desinstale a versão anterior antes de reinstalar.'],
        ['O botão Instalar não responde', 'Instalação de fontes desconhecidas bloqueada para o app que abriu o APK.', 'Libere a permissão para o Downloader ou para o gerenciador de arquivos e tente de novo.'],
        ['O app abre e fecha sozinho', 'Versão beta instável ou aparelho com pouca memória.', 'Instale a release estável, feche outros apps e reinicie a TV Box.'],
        ['Sem 4K ou HDR', 'A TV, o cabo HDMI ou a saída de vídeo do aparelho limitam a resolução.', 'Confira a resolução nas configurações da TV Box e do app e use um cabo HDMI compatível.'],
        ['Não aparece atualização', 'Verificador desativado ou aparelho sem internet.', 'Ative a checagem nas configurações ou baixe a nova release no GitHub e instale por cima.'],
      ],
    },
    faqs: [
      {
        question: 'O SmartTube é gratuito e seguro?',
        answer:
          'É gratuito e de código aberto (GPLv3), com código-fonte público no GitHub. A segurança depende de baixar o arquivo da página oficial e conferir o nome do pacote. Como em qualquer APK fora de loja, evite cópias de sites desconhecidos.',
      },
      {
        question: 'O SmartTube funciona no Fire Stick?',
        answer:
          'Sim, a ficha lista o Fire TV Stick como dispositivo compatível. A instalação é feita com o Downloader; veja o guia de instalação de APK no Fire TV Stick.',
      },
      {
        question: 'Posso instalar o SmartTube por pen drive?',
        answer:
          'Sim. Baixe o APK em um computador, copie para o pen drive e abra com um gerenciador de arquivos na TV Box depois de liberar a instalação de fontes desconhecidas. O guia de instalação sem Play Store mostra cada etapa.',
      },
      {
        question: 'Usar o SmartTube é permitido?',
        answer:
          'O aplicativo é legal e de código aberto, mas é um cliente não oficial: o uso pode contrariar os termos de serviço da plataforma de vídeo que ele acessa. Se você prefere uma opção totalmente oficial, use o aplicativo da própria plataforma na loja do seu aparelho.',
      },
    ],
    relatedAppSlugs: ['smarttube-apk', 'downloader-apk', 'obtainium-apk'],
    relatedGuideSlugs: [
      'como-instalar-apk-fire-tv-stick-downloader',
      'como-instalar-apk-tv-box-sem-play-store',
      'como-verificar-sha256-arquivo-apk',
    ],
    devices: ['TV Box', 'Android TV', 'Fire Stick'],
  },
  {
    slug: 'como-instalar-kodi-tv-box-fire-stick',
    h1: 'Como instalar o Kodi na TV Box, Android TV e Fire Stick (versão 21.3)',
    title: 'Como Instalar o Kodi na TV Box e no Fire Stick',
    shortTitle: 'Instalar o Kodi na TV Box e Fire Stick',
    seoTitle: 'Como Instalar o Kodi na TV Box e no Fire Stick | MyAPK4U',
    metaDescription:
      'Instale o Kodi 21.3 Omega na TV Box, Android TV e Fire Stick pela fonte oficial: escolha 32 ou 64 bits, configure o idioma e adicione sua biblioteca.',
    categoryLabel: 'Kodi',
    readingTimeMinutes: 8,
    totalTimeIso: 'PT8M',
    lastUpdated: '2026-12-10',
    summary:
      'Como baixar o Kodi 21.3 no site oficial, escolher entre 32 e 64 bits, instalar na TV Box ou no Fire Stick, configurar o idioma em português e adicionar a sua biblioteca de mídia.',
    introParagraphs: [
      'O Kodi é uma central multimídia de código aberto (GPLv2), mantida pela XBMC Foundation e pensada para a sala: interface para controle remoto, biblioteca de filmes, séries, músicas e fotos, e acesso a arquivos em HD externo, pen drive ou rede local. Ele organiza e reproduz o que você já tem; não vem com conteúdo próprio.',
      'Neste guia você baixa o Kodi 21.3 (Omega) na fonte oficial, escolhe a versão certa para o processador e deixa o app pronto para uso em português. Também explicamos por que vale instalar complementos apenas do repositório oficial.',
    ],
    prerequisites: [
      'TV Box, Android TV ou Fire Stick com Android 5.0 ou superior (ou Fire OS equivalente).',
      'Cerca de 300 MB livres para instalar; a biblioteca e os dados do Kodi ocupam mais com o uso.',
      'Permissão para instalar apps de fontes desconhecidas.',
      'Saber se o aparelho é 32 bits (ARM) ou 64 bits (ARM64).',
    ],
    stepsHeading: 'Passo a passo para instalar e configurar o Kodi',
    steps: [
      {
        name: 'Descubra se o aparelho é de 32 ou 64 bits',
        text: 'O Kodi oferece versões separadas para ARMv8a (64 bits, arm64-v8a) e ARMv7a (32 bits). Muitos Fire Sticks e TV Box mais antigas usam 32 bits. Se a versão de 64 bits falhar com "App não instalado", use a de 32 bits.',
      },
      {
        name: 'Baixe o instalador no site oficial',
        text: 'Acesse kodi.tv/download/android (ou mirrors.kodi.tv/releases/android) e baixe a versão 21.3 Omega da arquitetura correta. Evite sites que oferecem "Kodi com complementos prontos": são cópias alteradas do programa.',
      },
      {
        name: 'Libere fontes desconhecidas e instale',
        text: 'Permita a instalação para o app que vai abrir o arquivo (Downloader, gerenciador de arquivos ou navegador), toque no APK e confirme. O pacote instalado deve se chamar org.xbmc.kodi.',
      },
      {
        name: 'Coloque a interface em português',
        text: 'Abra o Kodi e vá em Configurações (ícone de engrenagem) > Interface > Regional > Idioma, e escolha Portuguese (Brazil). O Kodi baixa o pacote de idioma e traduz os menus.',
      },
      {
        name: 'Adicione suas pastas de filmes, séries e músicas',
        text: 'Na seção Filmes (ou Séries), entre em "Arquivos" e use "Adicionar vídeos...". Escolha a pasta no HD externo, no pen drive ou no compartilhamento de rede (SMB) e defina o tipo de conteúdo, para o Kodi buscar capas e sinopses.',
        tip: 'Nomes de arquivo no formato "Nome do Filme (Ano)" ajudam o Kodi a reconhecer cada título.',
      },
      {
        name: 'Instale complementos apenas do repositório oficial',
        text: 'Em Complementos > Instalar do repositório, use somente o repositório oficial do Kodi. Repositórios de terceiros que prometem canais e filmes pagos de graça costumam distribuir conteúdo pirata e podem comprometer o aparelho.',
      },
    ],
    deepDiveHeading: 'Kodi, Jellyfin ou VLC: qual usar na TV Box?',
    deepDiveParagraphs: [
      'O Kodi é o mais completo para montar uma biblioteca local com capas e informações. Se você já tem um servidor em casa, o cliente do Jellyfin costuma ser mais simples de usar; para apenas abrir um vídeo avulso, o VLC for Android é mais direto. O guia que compara VLC, Kodi e Nova Video Player detalha as diferenças.',
      'Sobre o hash: a ficha do Kodi no MyAPK4U mostra o SHA-256 do arquivo arm64-v8a da versão 21.3, que baixamos do espelho oficial. O valor vale apenas para esse arquivo; se você usar a variante de 32 bits, o hash será diferente e deve ser calculado a partir do seu próprio arquivo.',
    ],
    table: {
      title: 'Erros comuns ao instalar o Kodi',
      subtitle: 'Problemas frequentes na TV Box e no Fire Stick e como resolver cada um.',
      headers: ['Sintoma', 'Causa provável', 'Como resolver'],
      rows: [
        ['"App não instalado"', 'Versão de 64 bits em aparelho que roda 32 bits, pouco espaço ou assinatura diferente da versão antiga.', 'Use a versão ARMv7a (32 bits), libere espaço e desinstale a versão anterior.'],
        ['Menus em inglês', 'O idioma padrão do Kodi é inglês.', 'Vá em Settings > Interface > Regional > Language e escolha Portuguese (Brazil).'],
        ['Biblioteca sem capas e sinopses', 'A pasta foi adicionada sem tipo de conteúdo definido ou os arquivos têm nomes fora do padrão.', 'Adicione a pasta definindo o tipo de conteúdo e renomeie os arquivos como "Nome do Filme (Ano)".'],
        ['Travamentos em vídeos 4K', 'Aparelho com pouca memória ou decodificação feita por software.', 'Ative a aceleração por hardware nas configurações de Player e feche outros apps.'],
      ],
    },
    faqs: [
      {
        question: 'O Kodi é legal?',
        answer:
          'Sim. O Kodi é um software legal e de código aberto. A legalidade depende do conteúdo que você reproduz: use arquivos próprios e serviços licenciados.',
      },
      {
        question: 'Qual versão do Kodi devo baixar, 32 ou 64 bits?',
        answer:
          'Se o aparelho aceita 64 bits (arm64-v8a), use a ARMv8a. Se ocorrer erro de instalação, ou se for um Fire Stick que roda em 32 bits, a versão ARMv7a costuma funcionar.',
      },
      {
        question: 'O Kodi vem com filmes e canais?',
        answer:
          'Não. Ele só reproduz e organiza o que você adiciona. Para canais gratuitos e legais, veja Pluto TV e Tubi no guia dos melhores aplicativos grátis para TV Box.',
      },
      {
        question: 'Como atualizar o Kodi?',
        answer:
          'Baixe a nova versão no site oficial e instale por cima da atual: biblioteca e configurações são mantidas quando o pacote e a assinatura são os mesmos. Se a sua biblioteca for grande, faça um backup antes.',
      },
    ],
    relatedAppSlugs: ['kodi-apk', 'vlc-for-android-apk', 'jellyfin-android-tv-apk'],
    relatedGuideSlugs: [
      'melhores-players-video-android-tv-box',
      'como-instalar-apk-fire-tv-stick-downloader',
      'melhores-aplicativos-gratis-tv-box',
    ],
    devices: ['TV Box', 'Android TV', 'Fire Stick'],
  },
  {
    slug: 'aplicativos-tv-box-mxq-pro-4k-5g',
    h1: 'Aplicativos para TV Box MXQ Pro 4K 5G e outras TV Box genéricas: o que instalar',
    title: 'Aplicativos para TV Box MXQ Pro 4K 5G: o que Instalar',
    shortTitle: 'Aplicativos para TV Box MXQ Pro 4K 5G',
    seoTitle: 'Aplicativos para TV Box MXQ Pro 4K 5G | MyAPK4U',
    metaDescription:
      'Quais aplicativos instalar na TV Box MXQ Pro 4K 5G e outras genéricas: como ver a versão do Android, escolher o arquivo certo e baixar da fonte oficial.',
    categoryLabel: 'TV Box & Android TV',
    readingTimeMinutes: 7,
    totalTimeIso: 'PT7M',
    lastUpdated: '2026-12-25',
    summary:
      'Guia para quem tem uma TV Box genérica, como a MXQ Pro 4K 5G: como descobrir a versão do Android e o tipo de processador, quais aplicativos oficiais funcionam em aparelhos mais simples e onde baixar cada um.',
    introParagraphs: [
      'A MXQ Pro 4K 5G é um dos nomes mais comuns entre as TV Box genéricas vendidas em lojas online. Esses aparelhos parecem iguais por fora, mas as especificações mudam de lote para lote: o que vem escrito na caixa nem sempre corresponde ao Android e ao processador que estão dentro. Por isso, antes de baixar qualquer aplicativo, vale conferir o que o seu aparelho realmente tem.',
      'Neste guia você descobre a versão do Android e o tipo de arquivo que o seu aparelho aceita, vê quais aplicativos gratuitos e oficiais costumam funcionar em TV Box mais simples e aprende a baixá-los da fonte do desenvolvedor. Não indicamos aplicativos modificados (MOD) nem listas de IPTV pirata, que são o principal motivo de problemas e de malware nesse tipo de aparelho.',
    ],
    prerequisites: [
      'TV Box genérica (MXQ Pro 4K 5G ou similar) ligada à TV e conectada à internet.',
      'Controle remoto ou um mouse USB para navegar nas configurações.',
      'Permissão para instalar aplicativos de fontes desconhecidas, caso a TV Box não tenha a Play Store.',
      'Cerca de 300 MB livres para instalar um ou dois aplicativos de cada vez.',
    ],
    stepsHeading: 'Como escolher e instalar aplicativos na sua TV Box genérica',
    steps: [
      {
        name: 'Veja a versão do Android do aparelho',
        text: 'Abra Configurações > Sobre (ou Informações do dispositivo) e anote a versão do Android. Ela decide quais aplicativos você consegue instalar, porque cada app exige uma versão mínima. Desconfie do número anunciado na embalagem: confira sempre o que o próprio aparelho mostra.',
        tip: 'O "5G" no nome de muitas dessas TV Box costuma se referir ao Wi-Fi de 5 GHz, não à rede móvel.',
      },
      {
        name: 'Descubra se o aparelho é de 32 ou 64 bits',
        text: 'Muitas TV Box baratas usam sistema de 32 bits (armeabi-v7a), mesmo com processador capaz de 64 bits. Para saber, instale um aplicativo de informações do sistema ou use a tela de informações do Kodi depois de instalado. Essa informação decide qual versão do arquivo você deve baixar.',
        tip: 'Quando o desenvolvedor oferece uma versão universal, ela serve nos dois casos. Na dúvida, prefira a universal ou a armeabi-v7a.',
      },
      {
        name: 'Escolha apps compatíveis com a sua versão do Android',
        text: 'Compare o Android do seu aparelho com a tabela abaixo. O SmartTube e o VLC rodam desde o Android 4.2, o Kodi e o Downloader desde o 5.0, e o Nova Video Player e o Jellyfin desde o 6.0. Se o seu aparelho for mais antigo do que o mínimo do app, o arquivo não instala.',
      },
      {
        name: 'Baixe da fonte do desenvolvedor',
        text: 'Use o site oficial, o GitHub Releases, o F-Droid ou a loja que o aparelho tiver. Cada ficha do MyAPK4U indica a fonte oficial do aplicativo. Evite sites que renomeiam o arquivo, pedem para desativar proteções ou oferecem a versão "premium liberada".',
      },
      {
        name: 'Permita a instalação de fontes desconhecidas e instale',
        text: 'Se a TV Box não tem a Play Store, ative a instalação de fontes desconhecidas para o navegador ou para o Downloader em Configurações > Segurança. Abra o arquivo, confira o nome do aplicativo e as permissões e conclua a instalação. Instale um aplicativo de cada vez para saber qual causou o problema, se algo falhar.',
      },
      {
        name: 'Não use aplicativos que já vieram na caixa sem conferir',
        text: 'Algumas TV Box genéricas chegam com lojas e aplicativos de origem desconhecida pré-instalados, muitos deles de IPTV pirata. Não são oficiais, ninguém garante o que fazem e podem pôr os seus dados em risco. Prefira instalar apenas os aplicativos de fonte conhecida listados neste guia.',
      },
    ],
    deepDiveHeading: 'Por que as TV Box genéricas dão mais problemas com aplicativos',
    deepDiveParagraphs: [
      'Nas TV Box de marca, a versão do Android e o hardware são documentados e atualizados. Nas genéricas, o mesmo nome pode corresponder a modelos diferentes, com pouca memória e sem atualizações de sistema. Isso explica por que um aplicativo funciona em uma MXQ Pro e trava em outra com a mesma aparência.',
      'Ao escolher um aplicativo, dê preferência aos mais leves e que aceitam versões antigas do Android, como o VLC e o SmartTube, e evite instalar vários ao mesmo tempo. Se o aplicativo travar, feche os outros, libere espaço e reinicie a caixa antes de reinstalar.',
    ],
    table: {
      title: 'Aplicativos oficiais que costumam funcionar em TV Box genérica',
      subtitle: 'Versão mínima do Android e que arquivo baixar. Confira sempre a versão do seu aparelho.',
      headers: ['Aplicativo', 'Android mínimo', 'Para que serve', 'Qual arquivo baixar'],
      rows: [
        ['SmartTube', 'Android 4.2+', 'Player de vídeo feito para telas de TV', 'Versão universal'],
        ['VLC for Android', 'Android 4.2+', 'Abre quase todos os formatos de vídeo e áudio', 'Escolha armeabi-v7a (32 bits) ou arm64-v8a (64 bits)'],
        ['Kodi', 'Android 5.0+', 'Central multimídia para HD externo e rede', 'Escolha ARMV7A (32 bits) ou ARMV8A (64 bits)'],
        ['Downloader', 'Android 5.0+', 'Baixa e instala APK pelo controle remoto', 'Pela loja do aparelho ou pelo site oficial'],
        ['Nova Video Player', 'Android 6.0+', 'Organiza filmes e séries de HD ou rede local', 'Versão universal'],
        ['Jellyfin for Android TV', 'Android 6.0+', 'Cliente para o seu servidor doméstico', 'Siga a ficha do aplicativo'],
      ],
    },
    faqs: [
      {
        question: 'Quais aplicativos posso instalar na TV Box MXQ Pro 4K 5G?',
        answer:
          'Depende da versão do Android do seu aparelho. Aplicativos oficiais como SmartTube, VLC, Kodi, Downloader, Nova Video Player e Jellyfin funcionam em muitos modelos, desde que a versão mínima do Android seja atendida. Veja a tabela acima e confira em Configurações > Sobre.',
      },
      {
        question: 'Por que o aplicativo não instala na minha TV Box?',
        answer:
          'Os motivos mais comuns são o Android do aparelho ser mais antigo do que o mínimo do aplicativo, o arquivo ser de outra arquitetura (64 bits em um sistema de 32 bits) ou faltar espaço. Baixe a versão armeabi-v7a ou a universal e confira a memória livre.',
      },
      {
        question: 'A TV Box vem com aplicativos de filmes e canais. Posso usar?',
        answer:
          'Não recomendamos. Aplicativos que já vêm na caixa e prometem filmes, séries ou canais pagos de graça costumam ser de IPTV pirata e de origem desconhecida. Prefira aplicativos oficiais ou de código aberto, com fonte de download conhecida.',
      },
      {
        question: 'Preciso da Play Store na TV Box para instalar esses aplicativos?',
        answer:
          'Não. Basta permitir a instalação de fontes desconhecidas e instalar o arquivo oficial do desenvolvedor. O guia de instalação sem Play Store explica o passo a passo.',
      },
    ],
    relatedAppSlugs: ['smarttube-apk', 'vlc-for-android-apk', 'kodi-apk', 'downloader-apk', 'nova-video-player-apk', 'jellyfin-android-tv-apk'],
    relatedGuideSlugs: [
      'como-instalar-apk-tv-box-sem-play-store',
      'melhores-aplicativos-gratis-tv-box',
      'como-verificar-sha256-arquivo-apk',
    ],
    devices: ['TV Box', 'Android TV'],
  },
];
