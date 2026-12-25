import type { GuideEntry } from '../types/guide.ts';

export const GUIDES_PART_1: GuideEntry[] = [
  {
    slug: 'como-instalar-apk-fire-tv-stick-downloader',
    h1: 'Instalar APK no Fire TV Stick com o Downloader: passo a passo para Fire OS 7 e 8',
    title: 'Como Instalar APK no Fire TV Stick com Downloader (Guia 2026)',
    shortTitle: 'Instalar APK no Fire TV Stick com Downloader',
    seoTitle: 'Instalar APK no Fire Stick com Downloader (2026) | MyAPK4U',
    metaDescription:
      'Passo a passo para instalar APK oficial no Fire TV Stick com o Downloader: Opções de Desenvolvedor, URL do GitHub e solução de erros.',
    categoryLabel: 'Fire TV Stick & Fire OS',
    readingTimeMinutes: 8,
    totalTimeIso: 'PT8M',
    lastUpdated: '2026-11-28',
    verifiedLastModified: '2026-11-28',
    summary:
      'Passo a passo atualizado para ativar as Opções de Desenvolvedor no Fire OS 7 e 8, configurar o Downloader by AFTVnews e instalar aplicativos oficiais e open-source como SmartTube e Kodi com segurança.',
    introParagraphs: [
      'O Amazon Fire TV Stick roda o Fire OS — uma variante do Android profundamente adaptada pela Amazon que utiliza a Amazon Appstore como loja padrão, sem acesso nativo à Google Play Store. Embora essa arquitetura ofereça estabilidade e excelente integração com a Alexa, muitos aplicativos open-source amplamente auditados — como o SmartTube para vídeos em 4K HDR sem distrações, o Kodi Media Center para acervos em rede local e o Nova Video Player — não estão publicados na loja oficial da Amazon.',
      'A forma mais prática, rápida e segura de instalar pacotes APK legítimos no Fire TV Stick sem precisar de computador é por meio do aplicativo Downloader by AFTVnews (pacote oficial com.esaba.downloader), disponível gratuitamente dentro da própria Amazon Appstore. Neste guia técnico atualizado para 2026, detalhamos como revelar o menu oculto de Opções de Desenvolvedor no Fire OS 6, 7 e 8, conceder permissão granular por aplicativo ("Instalar aplicativos desconhecidos"), inserir códigos numéricos curtos ou URLs diretas do GitHub Releases e limpar o instalador após a conclusão para preservar o armazenamento interno limitado do dispositivo.',
    ],
    prerequisites: [
      'Amazon Fire TV Stick Lite, HD, 4K ou 4K Max (2ª Geração) atualizado e conectado à rede Wi-Fi.',
      'Pelo menos 250 MB de espaço livre em Configurações > Meu Fire TV > Sobre > Armazenamento.',
      'Controle remoto Alexa Voice Remote (ou app Amazon Fire TV no celular para digitar URLs longas).',
      'URL oficial do repositório (GitHub Releases, F-Droid) ou código numérico curto do aplicativo desejado.',
    ],
    stepsHeading: 'Passo a passo completo para instalar APK via Downloader no Fire TV Stick',
    steps: [
      {
        name: 'Instalar o Downloader by AFTVnews pela Amazon Appstore oficial',
        text: 'Na tela inicial do Fire TV Stick, navegue até o ícone da lupa (Pesquisar) à esquerda do menu principal. Digite "Downloader", selecione o aplicativo com ícone laranja desenvolvido pela AFTVnews (Elias Saba) e clique em Baixar. Aguarde a instalação concluir, mas ainda não abra o aplicativo antes de liberar a permissão de instalação nas configurações do sistema.',
        tip: 'Se preferir agilidade, pressione o botão do microfone no controle Alexa e diga "Downloader" para abrir o resultado oficial diretamente.',
      },
      {
        name: 'Desbloquear o menu oculto Opções de Desenvolvedor no Fire OS',
        text: 'Volte para a tela inicial do Fire TV Stick e acesse o ícone de engrenagem (Configurações) no canto direito. Abra "Meu Fire TV" e selecione "Sobre". Destaque a primeira linha com o nome do seu aparelho (por exemplo, "Fire TV Stick 4K Max") e pressione o botão central de confirmação (OK/Select) 7 vezes consecutivas em ritmo constante. Na parte inferior da tela aparecerá a contagem regressiva até a mensagem "Não é necessário, você já é um desenvolvedor".',
        tip: 'No Fire OS 8 recente, o menu "Opções de Desenvolvedor" só fica visível depois desses 7 cliques exatos no nome do dispositivo dentro de Sobre.',
      },
      {
        name: 'Ativar a permissão "Instalar aplicativos desconhecidos" apenas para o Downloader',
        text: 'Pressione o botão Voltar uma vez para retornar a "Meu Fire TV". Agora você verá o menu "Opções de Desenvolvedor" logo abaixo de "Sobre". Abra-o, selecione "Instalar aplicativos desconhecidos" (no Fire OS 7 e 8) e ative a chave exclusivamente para o aplicativo Downloader. Se o seu aparelho ainda usar Fire OS 6 mais antigo, ative a opção geral "Apps de fontes desconhecidas". Deixe "Depuração ADB" desativada caso não pretenda enviar comandos por um PC.',
      },
      {
        name: 'Abrir o Downloader e conceder permissão de acesso aos arquivos locais',
        text: 'Retorne à lista de aplicativos (ícone de três quadrados com o sinal de mais) e abra o Downloader by AFTVnews. Na primeira execução, o Fire OS exibirá um aviso perguntando se o app pode acessar fotos, mídia e arquivos no dispositivo — clique em "Permitir" para que o Downloader consiga gravar o arquivo APK na pasta interna Download e acionar o instalador nativo do Android.',
      },
      {
        name: 'Digitar o código numérico curto ou a URL oficial do GitHub Releases',
        text: 'Na aba "Início" (Home) do Downloader, destaque o campo de texto central e insira um código numérico curto conferido — por exemplo, o código do SmartTube estável (28544) ou o código AFTVnews do Kodi 21.3 32-bit ARM (2100, específico para armeabi-v7a) — ou digite a URL oficial do desenvolvedor (como https://f-droid.org/F-Droid.apk ou https://kodi.tv/download/android/ para outras arquiteturas). Pressione "Go" para iniciar o redirecionamento e o download seguro via HTTPS.',
        tip: 'Nunca aceite pop-ups ou banners que peçam para atualizar navegadores falsos: sempre confira o domínio final na barra superior antes de confirmar a instalação.',
      },
      {
        name: 'Conferir as permissões do pacote e concluir a instalação',
        text: 'Assim que o download chegar a 100%, o Downloader abrirá automaticamente a tela de instalação do pacote do Fire OS. Revise o nome do aplicativo e as permissões solicitadas, navegue até o canto inferior direito e clique em "Instalar". Ao término, clique em "Concluído" (em vez de Abrir imediatamente) para voltar ao Downloader.',
      },
      {
        name: 'Apagar o arquivo APK temporário para liberar memória no Fire Stick',
        text: 'De volta à janela do Downloader, aparecerá um pop-up oferecendo a opção "Excluir" (Delete) para o arquivo APK que acabou de ser instalado. Selecione "Excluir" e confirme novamente. Isso remove apenas o instalador temporário, mantendo o aplicativo instalado funcionando normalmente e economizando dezenas de megabytes nos 8 GB ou 16 GB de armazenamento interno do Fire TV Stick.',
      },
    ],
    deepDiveHeading: 'Boas práticas de segurança e desempenho após o sideload no Fire OS',
    deepDiveParagraphs: [
      'Depois de instalar aplicativos open-source como o Kodi ou o SmartTube pelo Downloader, vale organizar a tela inicial do Fire TV Stick para acessá-los sem entrar em submenus. Acesse a grade completa de aplicativos, destaque o ícone recém-instalado, pressione o botão Menu (três linhas horizontais) no controle remoto e escolha "Mover para a frente". Em modelos Fire TV Stick 4K e 4K Max com armazenamento de 8 GB ou 16 GB, manter o hábito de excluir os arquivos .apk na aba "Arquivos" (Files) do Downloader evita lentidão no sistema e falhas de atualização do próprio Fire OS.',
      'Outro cuidado técnico essencial envolve a arquitetura do processador. Embora gerações recentes do Fire TV Stick 4K Max utilizem processadores ARMv8 de 64 bits, o sistema operacional Fire OS na maioria dos modelos ainda executa aplicativos em modo userspace 32 bits (armeabi-v7a). Por isso, ao baixar pacotes diretamente do GitHub Releases — seja do Kodi Media Center, do Nova Video Player ou do VLC — escolha sempre a compilação "armeabi-v7a" ou "universal" caso o APK "arm64-v8a" apresente mensagem de erro durante a instalação. Caso queira validar a integridade antes de rodar qualquer arquivo, consulte também nosso guia de verificação de hash SHA-256.',
    ],
    table: {
      title: 'Diagnóstico rápido de erros comuns no Downloader do Fire TV Stick',
      subtitle: 'Causas técnicas mais frequentes durante a instalação via sideload no Fire OS e como corrigir cada cenário.',
      headers: ['Sintoma / Mensagem de Erro', 'Causa Técnica Provável', 'Solução Recomendada'],
      rows: [
        [
          'Menu "Opções de Desenvolvedor" não aparece',
          'O menu vem oculto de fábrica desde a atualização do Fire OS 7.2.8+ e Fire OS 8.',
          'Vá em Configurações > Meu Fire TV > Sobre e clique 7 vezes seguidas no nome do dispositivo.',
        ],
        [
          'Botão "Instalar" fica cinza ou não responde',
          'Permissão granular "Instalar aplicativos desconhecidos" desativada para o Downloader ou overlay ativo.',
          'Ative a permissão especificamente para o Downloader em Opções de Desenvolvedor e reinicie o Fire Stick.',
        ],
        [
          'App não instalado (App Not Installed)',
          'Arquitetura incompatível (arm64 em Fire OS 32 bits), assinatura conflitante ou pouco espaço livre.',
          'Baixe a variante armeabi-v7a / universal, libere 300 MB de espaço ou desinstale a versão anterior.',
        ],
        [
          'Erro de redirecionamento ou código expirado',
          'Código digitado incorretamente, URL encurtada fora do ar ou DNS bloqueando o domínio.',
          'Confira o código oficial na tabela do MyAPK4U ou digite a URL direta do GitHub Releases / F-Droid.',
        ],
        [
          'Armazenamento criticamente baixo após vários downloads',
          'Arquivos .apk antigos acumulados na pasta interna Download do Downloader.',
          'Abra a aba "Arquivos" dentro do Downloader e exclua todos os arquivos .apk já instalados.',
        ],
      ],
    },
    faqs: [
      {
        question: 'Instalar aplicativos APK via Downloader anula a garantia do Fire TV Stick?',
        answer:
          'Não. A instalação de aplicativos Android compatíveis (sideloading) é um recurso previsto pelo próprio sistema operacional Fire OS por meio das Opções de Desenvolvedor. Desde que você instale apenas softwares legítimos e de fontes oficiais (como GitHub Releases, F-Droid e desenvolvedores reconhecidos), o aparelho não sofre alterações no firmware nem perde garantia.',
      },
      {
        question: 'Por que o APK arm64-v8a falhou no meu Fire TV Stick 4K?',
        answer:
          'Mesmo com hardware moderno, diversas gerações do Fire TV Stick operam o ambiente Android (userspace) em 32 bits (ABI armeabi-v7a). Sempre que um pacote arm64-v8a retornar "App não instalado", baixe a versão armeabi-v7a ou o pacote Universal do mesmo projeto.',
      },
      {
        question: 'A Amazon remove aplicativos instalados pelo Downloader após atualizações?',
        answer:
          'Aplicativos open-source legítimos como Kodi, VLC, SmartTube, Nova Video Player e LocalSend funcionam normalmente após atualizações rotineiras do Fire OS. Apenas aplicativos identificados como maliciosos ou que violam políticas de segurança da plataforma podem ser bloqueados pelo sistema.',
      },
      {
        question: 'Consigo atualizar apps instalados via Downloader sem perder minhas configurações?',
        answer:
          'Sim. Desde que o novo arquivo APK possua o mesmo nome de pacote (package ID) e a mesma assinatura criptográfica do desenvolvedor original, basta instalar a nova versão por cima da antiga. Projetos como o SmartTube inclusive possuem atualizador interno automático via GitHub.',
      },
      {
        question: 'Qual a alternativa se eu não quiser digitar URLs longas no controle remoto do Fire Stick?',
        answer:
          'Você pode usar o aplicativo oficial Amazon Fire TV no smartphone para colar URLs pelo teclado do celular, utilizar códigos curtos no Downloader ou transferir o APK diretamente do celular para a TV pela rede Wi-Fi usando o LocalSend ou Send Files to TV.',
      },
    ],
    relatedAppSlugs: ['downloader-apk', 'smarttube-apk', 'kodi-apk'],
    relatedGuideSlugs: [
      'como-instalar-smarttube-tv-box-fire-stick',
      'como-instalar-kodi-tv-box-fire-stick',
      'como-instalar-apk-tv-box-sem-play-store',
      'erro-ao-analisar-o-pacote-apk-como-resolver',
      'como-verificar-sha256-arquivo-apk',
    ],
    devices: ['Fire TV Stick', 'Fire OS 6/7/8'],
  },
  {
    slug: 'como-instalar-apk-tv-box-sem-play-store',
    title: 'Como Instalar APK na TV Box sem Play Store via Pen Drive ou Wi-Fi',
    shortTitle: 'Instalar APK na TV Box sem Play Store',
    seoTitle: 'Instalar APK na TV Box sem Play Store | MyAPK4U',
    metaDescription:
      'Como instalar APK na TV Box sem Play Store por pen drive ou Wi-Fi: ative fontes desconhecidas, escolha a arquitetura certa e evite erros.',
    categoryLabel: 'TV Box & Android TV',
    readingTimeMinutes: 9,
    totalTimeIso: 'PT10M',
    lastUpdated: '2026-11-25',
    summary:
      'Guia técnico definitivo para instalar aplicativos em TV Boxes certificadas ou genéricas sem depender da Google Play Store — usando pen drive USB, transferência Wi-Fi local (LocalSend / Send Files to TV) ou catálogo F-Droid.',
    introParagraphs: [
      'Nem toda TV Box oferece acesso completo aos aplicativos que você precisa pela Google Play Store. Em modelos certificados com Android TV ou Google TV (como Xiaomi Mi Box S, Chromecast e Realme Stick), a loja exibe apenas uma fração filtrada do catálogo Android; já em TV Boxes AOSP genéricas ou aparelhos mais antigos, a Play Store muitas vezes apresenta erros de autenticação, incompatibilidade artificial de dispositivo ou simplesmente não vem pré-instalada.',
      'Felizmente, o Android permite instalar pacotes APK legítimos e de código aberto de forma totalmente independente da loja do Google, sem precisar fazer root nem alterar a ROM do aparelho. Neste tutorial prático, explicamos passo a passo os três métodos mais confiáveis e documentados: envio sem fio na rede local usando LocalSend ou Send Files to TV, instalação offline por pen drive USB formatado em FAT32 e instalação da loja aberta F-Droid para manter aplicativos FOSS atualizados automaticamente direto na TV.',
    ],
    prerequisites: [
      'TV Box com Android AOSP, Android TV ou Google TV (Android 5.0 ou superior).',
      'Para o método USB: pen drive formatado em FAT32 (compatível com 100% das TV Boxes) e um gerenciador de arquivos simples.',
      'Para o método Wi-Fi: smartphone Android/iOS ou computador conectado na mesma rede Wi-Fi da TV Box (evite redes de visitantes com AP Isolation).',
      'Pacotes APK baixados exclusivamente de fontes oficiais (GitHub Releases, F-Droid ou site oficial do desenvolvedor).',
    ],
    stepsHeading: 'Como instalar APKs na TV Box sem Google Play (USB, Wi-Fi e F-Droid)',
    steps: [
      {
        name: 'Preparar o arquivo APK oficial no celular ou computador',
        text: 'Antes de mexer na TV Box, baixe o arquivo .apk desejado no seu smartphone ou computador acessando o repositório oficial do projeto (por exemplo, F-Droid.apk em f-droid.org, LocalSend no GitHub Releases ou VLC no site da VideoLAN). Confira se o arquivo terminou o download por completo e anote se a sua TV Box usa arquitetura arm64-v8a ou armeabi-v7a.',
      },
      {
        name: 'Liberar a permissão "Instalar apps desconhecidos" na TV Box',
        text: 'Na TV Box, abra Configurações > Apps > Acesso especial a apps > Instalar apps desconhecidos (em aparelhos com Android 7 ou inferior, vá em Configurações > Segurança e Privacidade > Fontes desconhecidas). Selecione o aplicativo que você usará para abrir o APK — seja o gerenciador de arquivos, o LocalSend ou o Send Files to TV — e alterne a permissão para "Permitido".',
        tip: 'No Android TV 11 ou superior, a permissão é individual por aplicativo. Conceder acesso apenas ao gerenciador de arquivos ou ao F-Droid mantém o restante do sistema protegido.',
      },
      {
        name: 'Método 1 (Offline via Pen Drive USB): formatar em FAT32 e copiar o APK',
        text: 'Conecte o pen drive ao computador, confirme que o sistema de arquivos está em FAT32 (partições NTFS e exFAT podem não ser montadas em TV Boxes de entrada) e copie os arquivos .apk para a raiz do pen drive. Remova o dispositivo com segurança, plugue-o na porta USB da TV Box e abra o gerenciador de arquivos da TV (como Files, Cx File Explorer ou File Manager+). Navegue até a unidade USB, clique no arquivo .apk e confirme em "Instalar".',
      },
      {
        name: 'Método 2 (Sem fios via Wi-Fi): transferir com LocalSend ou Send Files to TV',
        text: 'Se você já tem o LocalSend (open-source, licença MIT, sem anúncios) ou o Send Files to TV instalados na TV Box e no smartphone/PC, abra o aplicativo na TV no modo "Receber" (Receive). No celular ou computador conectado ao mesmo roteador Wi-Fi, abra o app em modo "Enviar" (Send), escolha o arquivo APK e selecione o nome da sua TV Box. A transferência ocorre na velocidade máxima do seu Wi-Fi doméstico e o APK é gravado diretamente na pasta interna Download da TV.',
        tip: 'Se a TV Box não aparecer na lista de descoberta automática do LocalSend, clique no ícone "#" no remetente e informe o endereço IP local exibido na tela da TV (ex.: 192.168.1.35).',
      },
      {
        name: 'Método 3 (Autônomo via F-Droid): instalar a loja open-source na TV Box',
        text: 'Para não repetir transferências manuais sempre que sair uma atualização, instale o APK oficial do F-Droid (org.fdroid.fdroid) na TV Box usando o Método 1 ou 2. Ao abrir o F-Droid, aguarde a sincronização inicial do índice de repositórios e pesquise por ferramentas como VLC, Kodi, Nova Video Player, Jellyfin for Android TV ou LocalSend — todas compiladas a partir do código-fonte público e assinadas com verificação criptográfica.',
      },
      {
        name: 'Método 4 (Avançado via ADB): enviar o APK diretamente pelo computador',
        text: 'Em TV Boxes sem nenhum gerenciador de arquivos instalado e sem entrada USB livre, ative a "Depuração USB / Depuração de rede" nas Opções de Desenvolvedor da TV Box, anote o endereço IP em Configurações > Rede e execute os comandos ADB a partir do terminal do seu computador Windows, macOS ou Linux para instalar o APK silenciosamente pela rede local.',
        command: 'adb connect 192.168.1.35:5555\nadb install -r F-Droid.apk',
      },
    ],
    deepDiveHeading: 'Qual método escolher para o seu modelo de TV Box?',
    deepDiveParagraphs: [
      'A escolha entre pen drive USB, transferência Wi-Fi e ADB depende das portas físicas e dos utilitários pré-instalados na sua TV Box. Aparelhos compactos em formato HDMI stick (como Chromecast com Google TV e Xiaomi TV Stick) não possuem porta USB-A livre sem um hub OTG energizado; nesses casos, o envio via Wi-Fi com LocalSend ou Send Files to TV — ou a instalação inicial do Downloader by AFTVnews — é muito mais prático do que comprar adaptadores extras.',
      'Por outro lado, TV Boxes de mesa tradicionais (como Xiaomi Mi Box S, Aquário STV-3000, Intelbras Izy Play e NVIDIA Shield TV Pro) contam com porta USB nativa, tornando o pen drive FAT32 a alternativa perfeita para configurar vários dispositivos offline ou recuperar uma TV Box recém-formatada. Independentemente do método escolhido, lembre-se de conferir a arquitetura de CPU do aparelho e verificar se o app instalado aparece na tela inicial do launcher Android TV (aplicativos puramente mobile podem ficar visíveis apenas em Configurações > Apps ou em launchers alternativos).',
    ],
    table: {
      title: 'Comparativo dos métodos de instalação de APK sem Play Store na TV Box',
      subtitle: 'Avalie velocidade, requisitos de hardware e facilidade de uso antes de escolher seu método.',
      headers: ['Método', 'Requer Internet na TV?', 'Hardware Adicional', 'Melhor Cenário de Uso'],
      rows: [
        [
          'Pen Drive USB (FAT32)',
          'Não (100% offline)',
          'Pen drive + porta USB ou cabo OTG',
          'TV Boxes recém-formatadas, sem internet ou com vários APKs grandes.',
        ],
        [
          'LocalSend (Wi-Fi LAN)',
          'Apenas rede Wi-Fi local',
          'Celular ou PC na mesma rede',
          'Envio rápido sem anúncios entre Android, iOS, Windows, Linux e TV Box.',
        ],
        [
          'Send Files to TV (Wi-Fi LAN)',
          'Apenas rede Wi-Fi local',
          'Celular Android ou PC',
          'Transferência direta de APKs e vídeos pesados para a pasta Download.',
        ],
        [
          'Loja F-Droid (FOSS)',
          'Sim',
          'Nenhum após instalado',
          'Manter apps open-source (VLC, Kodi, Nova, LocalSend) sempre atualizados.',
        ],
        [
          'ADB via Rede (PC)',
          'Apenas rede local',
          'Computador com Platform-Tools',
          'Dispositivos travados sem gerenciador de arquivos ou instalação em lote.',
        ],
      ],
    },
    faqs: [
      {
        question: 'Por que minha TV Box não reconhece o pen drive na hora de instalar o APK?',
        answer:
          'Na grande maioria dos casos, o pen drive está formatado em NTFS ou exFAT, formatos que muitas TV Boxes Android econômicas não montam nativamente. Faça backup dos seus dados e formate o pen drive em FAT32 (em Windows, usando o formatador padrão para drives até 32 GB ou ferramentas como Rufus/GUIFormat para capacidades maiores).',
      },
      {
        question: 'Posso usar um iPhone para enviar um arquivo APK para a minha TV Box?',
        answer:
          'Sim! Usando o aplicativo open-source LocalSend instalado no iPhone (App Store) e na TV Box, você pode baixar o APK no Safari/Arquivos do iOS e enviá-lo pela rede Wi-Fi local diretamente para a TV Box com criptografia TLS.',
      },
      {
        question: 'O aplicativo instalou na TV Box, mas o ícone não aparece na tela inicial. O que fazer?',
        answer:
          'O launcher oficial do Android TV/Google TV exibe na grade principal apenas aplicativos que declaram o banner Leanback no manifesto. Se você instalou um APK feito originalmente para celulares, abra-o acessando Configurações > Apps > Ver todos os apps, ou use um atalho/launcher compatível.',
      },
      {
        question: 'É seguro deixar a opção "Instalar apps desconhecidos" ativada permanentemente?',
        answer:
          'O ideal é mantê-la ativa apenas para gerenciadores confiáveis que você utiliza frequentemente (como o F-Droid ou o Obtainium) e desativá-la para navegadores genéricos após concluir a instalação, evitando instalações acidentais.',
      },
    ],
    relatedAppSlugs: ['send-files-to-tv-apk', 'localsend-apk', 'f-droid-apk'],
    relatedGuideSlugs: [
      'melhores-aplicativos-gratis-tv-box',
      'aplicativos-tv-box-mxq-pro-4k-5g',
      'como-instalar-apk-fire-tv-stick-downloader',
      'como-atualizar-apps-open-source-android-automaticamente',
      'erro-ao-analisar-o-pacote-apk-como-resolver',
    ],
    devices: ['TV Box', 'Android TV', 'Google TV'],
  },
  {
    slug: 'como-verificar-sha256-arquivo-apk',
    h1: 'Verificar o hash SHA-256 de um APK no Windows, Linux, macOS e Android',
    title: 'Como Verificar Hash SHA-256 de um Arquivo APK Antes de Instalar',
    shortTitle: 'Verificar Hash SHA-256 de Arquivo APK',
    seoTitle: 'Verificar SHA-256 de um APK antes de Instalar | MyAPK4U',
    metaDescription:
      'Aprenda a conferir o checksum SHA-256 e a assinatura criptográfica de qualquer arquivo APK no Windows, Linux, macOS e Android antes da instalação.',
    categoryLabel: 'Segurança & Integridade',
    readingTimeMinutes: 8,
    totalTimeIso: 'PT6M',
    lastUpdated: '2026-11-25',
    summary:
      'Entenda o que é o checksum SHA-256, por que ele garante que um APK não foi corrompido nem adulterado e como executar a validação em segundos no Windows, Linux, macOS ou direto no Android.',
    introParagraphs: [
      'Sempre que você baixa um pacote APK fora da Google Play Store — seja diretamente do GitHub Releases de um projeto open-source, de um espelho da comunidade ou transferido para uma TV Box — uma pergunta técnica precisa ser respondida antes de tocar em "Instalar": este arquivo é idêntico, bit por bit, à compilação original publicada pelo desenvolvedor?',
      'A resposta objetiva para essa checagem é o hash criptográfico SHA-256 (Secure Hash Algorithm 256-bit). Trata-se de uma impressão digital única de 64 caracteres hexadecimais calculada matematicamente sobre todo o conteúdo do arquivo APK. Alterar um único byte — seja por falha na conexão durante o download ou por injeção maliciosa de código por terceiros — muda completamente o resultado do hash. Neste guia prático, ensinamos como gerar e comparar o SHA-256 usando ferramentas nativas já presentes no Windows, Linux e macOS (sem precisar instalar programas suspeitos), além de mostrar como o F-Droid e o Obtainium automatizam a conferência de assinatura no dia a dia.',
    ],
    prerequisites: [
      'O arquivo .apk baixado no computador ou smartphone.',
      'O hash SHA-256 oficial publicado na página de Releases do desenvolvedor (GitHub, F-Droid ou ficha técnica verificada no MyAPK4U).',
      'Terminal nativo do sistema (PowerShell/CMD no Windows, Terminal no Linux/macOS) ou app de inspeção no Android.',
    ],
    stepsHeading: 'Como calcular e comparar o SHA-256 de um APK em qualquer sistema',
    steps: [
      {
        name: 'Obter o hash SHA-256 de referência na fonte oficial',
        text: 'Antes de calcular o hash do arquivo local, copie o checksum SHA-256 oficial fornecido na página de lançamentos do desenvolvedor (geralmente em um arquivo SHA256SUMS.txt no GitHub Releases, na página do pacote no F-Droid ou na seção de assinatura da ficha técnica do MyAPK4U). Desconfie se o site de origem não divulgar nenhum dado de integridade ou assinatura.',
      },
      {
        name: 'Verificar o SHA-256 no Windows via PowerShell ou Prompt de Comando (CMD)',
        text: 'Abra a pasta onde o APK foi salvo, clique com o botão direito em um espaço vazio segurando Shift e escolha "Abrir janela do PowerShell aqui" (ou abra o Prompt de Comando e navegue até a pasta Downloads). Execute o comando nativo certutil ou Get-FileHash substituindo pelo nome exato do seu arquivo APK.',
        command: 'certutil -hashfile app-release.apk SHA256\n# Ou no PowerShell:\nGet-FileHash .\\app-release.apk -Algorithm SHA256',
        tip: 'O PowerShell retorna o hash em letras maiúsculas e o Linux em minúsculas. Como o hexadecimal não diferencia maiúsculas de minúsculas, ambos representam exatamente o mesmo valor.',
      },
      {
        name: 'Verificar o SHA-256 no Linux (Ubuntu, Debian, Fedora, Arch)',
        text: 'Abra o Terminal na pasta onde o pacote foi baixado e utilize o utilitário padrão sha256sum (parte do pacote GNU coreutils, já presente em praticamente todas as distribuições Linux). O comando exibirá os 64 caracteres seguidos pelo nome do arquivo.',
        command: 'sha256sum app-release.apk',
      },
      {
        name: 'Verificar o SHA-256 no macOS via Terminal',
        text: 'No Mac, abra o aplicativo Terminal (via Spotlight com Command + Espaço) e execute o comando shasum especificando o algoritmo 256. Você pode digitar "shasum -a 256 " com um espaço no final e arrastar o arquivo APK do Finder diretamente para dentro da janela do Terminal para preencher o caminho automaticamente.',
        command: 'shasum -a 256 ~/Downloads/app-release.apk',
      },
      {
        name: 'Comparar o resultado automaticamente sem depender da leitura visual',
        text: 'Comparar 64 caracteres a olho nu pode gerar erros de leitura. No PowerShell, você pode validar com uma comparação booleana exata (retornando True ou False); no Linux/macOS, basta passar o hash esperado para o sha256sum -c via pipe. Qualquer divergência de um único caractere significa que o arquivo está corrompido ou foi modificado e NÃO deve ser instalado.',
        command: '# Linux:\necho "SEU_HASH_OFICIAL_AQUI  app-release.apk" | sha256sum -c -\n\n# Windows PowerShell:\n(Get-FileHash .\\app-release.apk -Algorithm SHA256).Hash -eq "SEU_HASH_OFICIAL_AQUI"',
      },
      {
        name: 'Automatizar a validação no Android usando F-Droid ou Obtainium',
        text: 'Se você instala e atualiza apps open-source frequentemente no celular ou na TV Box, usar o cliente oficial F-Droid (que verifica assinaturas criptográficas e builds reprodutíveis automaticamente) ou o Obtainium (que baixa diretamente do repositório oficial no GitHub Releases e respeita a verificação de assinatura do Android) elimina quase totalmente o risco de baixar pacotes adulterados.',
      },
    ],
    deepDiveHeading: 'Diferença entre SHA-256 do arquivo APK e SHA-256 do certificado de assinatura',
    deepDiveParagraphs: [
      'Um erro técnico muito comum entre usuários intermediários é confundir o hash SHA-256 do arquivo .apk com o fingerprint SHA-256 do certificado de assinatura digital do desenvolvedor. O SHA-256 do arquivo .apk muda a cada nova versão lançada (pois o código compilado mudou) e serve para confirmar que o download não foi corrompido nem alterado por um servidor intermediário.',
      'Já o fingerprint SHA-256 do certificado de assinatura (inspecionável via apksigner verify --print-certs arquivo.apk ou no aplicativo AppVerifier no Android) permanece idêntico em todas as versões legítimas do mesmo desenvolvedor ao longo dos anos. É graças a essa assinatura criptográfica que o próprio sistema operacional Android bloqueia qualquer tentativa de instalar uma versão falsa por cima de um aplicativo já existente: se a chave privada não bater, o instalador recusa o pacote imediatamente. Combinar a checagem de hash do arquivo com a origem oficial (GitHub Releases, F-Droid ou lojas oficiais) cria uma camada de segurança de nível profissional.',
    ],
    table: {
      title: 'Referência rápida de comandos para verificação SHA-256 por plataforma',
      subtitle: 'Ferramentas nativas já instaladas em cada sistema operacional — zero software extra necessário.',
      headers: ['Sistema Operacional', 'Ferramenta Nativa', 'Comando Exato', 'Tipo de Verificação'],
      rows: [
        [
          'Windows 10 / 11 (CMD)',
          'certutil.exe',
          'certutil -hashfile arquivo.apk SHA256',
          'Hash SHA-256 do arquivo APK',
        ],
        [
          'Windows 10 / 11 (PowerShell)',
          'Get-FileHash',
          'Get-FileHash .\\arquivo.apk -Algorithm SHA256',
          'Hash SHA-256 do arquivo APK',
        ],
        [
          'Linux (qualquer distro)',
          'sha256sum',
          'sha256sum arquivo.apk',
          'Hash SHA-256 do arquivo APK',
        ],
        [
          'macOS',
          'shasum',
          'shasum -a 256 arquivo.apk',
          'Hash SHA-256 do arquivo APK',
        ],
        [
          'Android SDK (PC)',
          'apksigner',
          'apksigner verify --print-certs arquivo.apk',
          'Certificado digital do desenvolvedor',
        ],
      ],
    },
    faqs: [
      {
        question: 'Se apenas uma letra ou número do SHA-256 estiver diferente, o APK ainda pode ser instalado?',
        answer:
          'Não! Pelo efeito avalanche da criptografia SHA-256, qualquer diferença indica que o arquivo está incompleto (download corrompido) ou foi modificado em relação ao original. Apague o arquivo imediatamente e baixe novamente da fonte oficial.',
      },
      {
        question: 'Por que letras maiúsculas e minúsculas aparecem diferentes entre Windows e Linux?',
        answer:
          'O hash SHA-256 é representado em base hexadecimal (dígitos 0–9 e letras A–F). Tanto "a7f3..." quanto "A7F3..." representam exatamente o mesmo valor binário — a capitalização não altera a validade do checksum.',
      },
      {
        question: 'É possível verificar o SHA-256 de um APK diretamente no celular Android sem PC?',
        answer:
          'Sim. Você pode usar o terminal open-source Termux (executando sha256sum ~/storage/downloads/arquivo.apk) ou aplicativos auditáveis de código aberto disponíveis no F-Droid, como o Hash Droid ou o AppVerifier (que também valida certificados de assinatura).',
      },
      {
        question: 'Conferir o SHA-256 substitui a verificação da fonte oficial do desenvolvedor?',
        answer:
          'Não — os dois passos trabalham juntos. O SHA-256 prova que o arquivo baixado corresponde ao hash publicado; por isso, o hash de referência precisa vir de um canal confiável e direto do projeto, como o repositório oficial no GitHub, o catálogo F-Droid ou o site oficial do desenvolvedor.',
      },
    ],
    relatedAppSlugs: ['f-droid-apk', 'obtainium-apk'],
    relatedGuideSlugs: [
      'como-atualizar-apps-open-source-android-automaticamente',
      'erro-ao-analisar-o-pacote-apk-como-resolver',
      'como-instalar-apk-tv-box-sem-play-store',
    ],
    devices: ['Android', 'Windows', 'Linux', 'macOS'],
  },
];
