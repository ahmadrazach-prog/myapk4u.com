export type TrustPageSlug = 'sobre' | 'contato' | 'privacidade' | 'termos' | 'dmca';

export interface TrustSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface TrustPageDefinition {
  slug: TrustPageSlug;
  path: `/${TrustPageSlug}`;
  navLabel: string;
  breadcrumbLabel: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  lastUpdated: string;
  sections: TrustSection[];
}

export const TRUST_PAGES: Record<TrustPageSlug, TrustPageDefinition> = {
  sobre: {
    slug: 'sobre',
    path: '/sobre',
    navLabel: 'Sobre Nós',
    breadcrumbLabel: 'Sobre Nós',
    seoTitle: 'Sobre Nós — Metodologia de Testes e Equipe | MyAPK4U',
    metaDescription:
      'Conheça o MyAPK4U, nossa metodologia independente de testes em celulares Android, TV Box e Fire TV Stick, e o compromisso editorial com transparência técnica.',
    h1: 'Sobre o MyAPK4U',
    subtitle:
      'Portal independente dedicado à documentação técnica, guias de instalação e catálogos informativos de aplicativos Android, TV Box e Fire TV Stick no Brasil.',
    lastUpdated: '2026-11-25',
    sections: [
      {
        heading: 'Nossa Missão Editorial',
        paragraphs: [
          'O MyAPK4U (myapk4u.com) nasceu com o objetivo de centralizar informações técnicas confiáveis, especificações reais de pacotes Android (.apk) e guias passo a passo para usuários que utilizam smartphones, Android TV, TV Box e Amazon Fire TV Stick no Brasil.',
          'Não fabricamos números de avaliações, não utilizamos selos enganosos de "oficial" em compilações de terceiros e mantemos uma política editorial transparente: cada ficha lista requisitos mínimos de sistema, arquitetura suportada (arm64-v8a / armeabi-v7a), tamanho do instalador, assinatura SHA-256 para conferência do usuário e instruções práticas de configuração.',
        ],
      },
      {
        heading: 'Metodologia de Testes em Smartphones Android e TV Box',
        paragraphs: [
          'Antes de publicar ou atualizar qualquer guia e ficha técnica no MyAPK4U, executamos uma bateria padronizada de verificações em hardware físico e ambientes controlados para garantir que as instruções funcionem na prática.',
        ],
        bullets: [
          'Smartphones Android (Android 10 ao Android 15): conferimos o fluxo real de instalação fora da Play Store, permissões solicitadas, abertura inicial e consumo médio de armazenamento em aparelhos intermediários e de entrada.',
          'TV Box, Android TV e Amazon Fire TV Stick: validamos a navegação completa usando exclusivamente o controle remoto direcional (D-pad), a legibilidade da interface em telas 1080p/4K e a compatibilidade com o fluxo do aplicativo Downloader by AFTVnews.',
          'Documentação de Integridade: registramos versão exata, nome do pacote, arquitetura da CPU e checksum SHA-256 para que cada leitor possa validar o arquivo antes de prosseguir com a instalação no próprio dispositivo.',
          'Revisão Periódica de Versões: revisamos periodicamente nosso catálogo para atualizar requisitos de Android, corrigir instruções desatualizadas e manter o histórico de compilações anteriores para aparelhos mais antigos.',
        ],
      },
      {
        heading: 'Perfil Editorial',
        paragraphs: [
          'Rafael Mendes — Editor Técnico Android & TV Box: especialista em sistemas embarcados Android, dispositivos de mídia doméstica (Android TV, Google TV e Fire OS) e documentação técnica voltada ao consumidor brasileiro. Com mais de oito anos acompanhando o ecossistema móvel e hardware de TV Box, coordena a revisão das fichas técnicas, testes de compatibilidade com controles remotos e atualização dos guias passo a passo publicados no MyAPK4U.',
          'O MyAPK4U é um projeto editorial independente e não possui vínculo comercial, societário ou de representação oficial com desenvolvedores de aplicativos ou fabricantes de hardware citados nas páginas informativas.',
        ],
      },
    ],
  },
  contato: {
    slug: 'contato',
    path: '/contato',
    navLabel: 'Contato',
    breadcrumbLabel: 'Contato',
    seoTitle: 'Contato — Suporte Editorial e Sugestões | MyAPK4U',
    metaDescription:
      'Entre em contato com a equipe do MyAPK4U para reportar versões desatualizadas, enviar sugestões de guias, tirar dúvidas técnicas ou tratar de assuntos editoriais.',
    h1: 'Contato',
    subtitle:
      'Fale diretamente com a equipe editorial do MyAPK4U para reportar problemas técnicos, sugerir novos guias ou enviar solicitações formais.',
    lastUpdated: '2026-11-25',
    sections: [
      {
        heading: 'Canais Oficiais de Atendimento',
        paragraphs: [
          'Respondemos mensagens em português de segunda a sexta-feira, normalmente em até 48 horas úteis. Para agilizar o atendimento, informe sempre o nome do aplicativo, a versão exibida na página e o modelo do seu dispositivo (smartphone Android, TV Box, Android TV ou Fire TV Stick).',
        ],
        bullets: [
          'Atendimento Geral e Sugestões: contato@myapk4u.com',
          'Correções Técnicas e Editorial: editorial@myapk4u.com',
          'Notificações de Direitos Autorais (DMCA): dmca@myapk4u.com',
        ],
      },
      {
        heading: 'Como Ajudamos',
        paragraphs: [
          'Você pode utilizar o formulário abaixo para sinalizar links quebrados, códigos Downloader desatualizados, divergências em especificações técnicas ou sugestões de tutoriais para dispositivos Android e Smart TV.',
          'Para pedidos formais de remoção de conteúdo protegido por direitos autorais, recomendamos consultar primeiro nossa página dedicada de DMCA para incluir todos os dados necessários à análise rápida.',
        ],
      },
    ],
  },
  privacidade: {
    slug: 'privacidade',
    path: '/privacidade',
    navLabel: 'Política de Privacidade',
    breadcrumbLabel: 'Política de Privacidade',
    seoTitle: 'Política de Privacidade — Cookies e Anúncios | MyAPK4U',
    metaDescription:
      'Leia a Política de Privacidade do MyAPK4U (myapk4u.com): uso de cookies, preferências locais, métricas de audiência, anúncios e direitos previstos na LGPD.',
    h1: 'Política de Privacidade',
    subtitle:
      'Transparência sobre como o MyAPK4U trata dados de navegação, cookies, métricas agregadas e divulgação de anúncios em conformidade com a LGPD.',
    lastUpdated: '2026-11-25',
    sections: [
      {
        heading: '1. Coleta Mínima de Dados',
        paragraphs: [
          'O MyAPK4U (myapk4u.com) não exige cadastro, login ou envio de documentos pessoais para navegar no catálogo ou consultar guias técnicos. Quando você envia voluntariamente uma mensagem por meio da página de Contato ou por e-mail, utilizamos seu nome e endereço eletrônico exclusivamente para responder à solicitação enviada.',
          'Armazenamos preferências básicas de interface diretamente no navegador do usuário (via localStorage), como a escolha entre modo claro ou escuro e o idioma selecionado, sem associar essas preferências a uma identidade pessoal.',
        ],
      },
      {
        heading: '2. Cookies e Métricas de Audiência (Analytics)',
        paragraphs: [
          'Podemos utilizar cookies próprios e ferramentas de análise de tráfego agregada para compreender quais guias e categorias são mais úteis, medir tempo de carregamento (Core Web Vitals) e identificar páginas com erros técnicos.',
          'Essas medições estatísticas são analisadas de forma agregada (como páginas visualizadas, tipo de dispositivo e região aproximada) e podem ser restringidas ou apagadas a qualquer momento nas configurações do seu navegador.',
        ],
      },
      {
        heading: '3. Publicidade e Anúncios de Terceiros',
        paragraphs: [
          'Para manter o portal gratuito e financeiramente sustentável, o MyAPK4U pode exibir espaços publicitários gerenciados por redes parceiras de anúncios, como o Google AdSense. Esses provedores podem utilizar cookies ou identificadores de publicidade para apresentar anúncios contextualizados ou personalizados conforme visitas anteriores a este e outros sites.',
          'Você pode gerenciar ou desativar a personalização de anúncios diretamente nas Configurações de Anúncios do Google (adssettings.google.com) ou através das controles de privacidade do seu navegador.',
        ],
      },
      {
        heading: '4. Direitos do Titular (LGPD) e Contato',
        paragraphs: [
          'Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD), você tem direito de solicitar confirmação de tratamento, acesso, correção ou eliminação de quaisquer dados pessoais enviados voluntariamente pelos nossos canais de atendimento.',
          'Para exercer esses direitos ou tirar dúvidas sobre esta política, escreva para contato@myapk4u.com.',
        ],
      },
    ],
  },
  termos: {
    slug: 'termos',
    path: '/termos',
    navLabel: 'Termos de Uso',
    breadcrumbLabel: 'Termos de Uso',
    seoTitle: 'Termos de Uso — Regras e Responsabilidades | MyAPK4U',
    metaDescription:
      'Consulte os Termos de Uso do MyAPK4U (myapk4u.com), incluindo a natureza informativa do portal, responsabilidade sobre pacotes de terceiros e propriedade intelectual.',
    h1: 'Termos de Uso',
    subtitle:
      'Condições gerais de acesso e utilização do portal informativo MyAPK4U (myapk4u.com).',
    lastUpdated: '2026-11-25',
    sections: [
      {
        heading: '1. Natureza Informativa do Portal',
        paragraphs: [
          'Ao acessar o MyAPK4U (myapk4u.com), você concorda com estes Termos de Uso. O site atua como um diretório técnico e editorial que reúne descrições, especificações de compatibilidade, guias de instalação e referências de aplicativos para Android, TV Box e Fire TV Stick.',
          'As informações técnicas são revisadas periodicamente, mas recursos, compatibilidade de sistema e requisitos podem ser alterados pelos respectivos desenvolvedores sem aviso prévio.',
        ],
      },
      {
        heading: '2. Aplicativos de Terceiros e Responsabilidade do Usuário',
        paragraphs: [
          'A instalação de arquivos fora da Google Play Store é uma decisão exclusiva do usuário. Recomendamos sempre conferir as permissões solicitadas pelo sistema Android, validar a assinatura SHA-256 exibida nas fichas e manter backups atualizados de seus dados pessoais.',
          'O MyAPK4U não garante funcionamento ininterrupto de serviços externos, servidores de streaming de terceiros ou compatibilidade universal com todas as modificações de firmware de fabricantes de TV Box.',
        ],
      },
      {
        heading: '3. Propriedade Intelectual e Marcas',
        paragraphs: [
          'Todas as marcas registradas, nomes comerciais, ícones de aplicativos e logotipos mencionados neste portal pertencem aos seus respectivos titulares. Sua menção possui finalidade estritamente informativa e descritiva.',
          'Os textos autorais, guias passo a passo, estrutura editorial e código-fonte do site são de propriedade do MyAPK4U, sendo proibida a reprodução integral automatizada sem autorização prévia.',
        ],
      },
      {
        heading: '4. Alterações nos Termos',
        paragraphs: [
          'Estes Termos de Uso podem ser atualizados a qualquer momento para refletir melhorias no portal ou exigências legais. A data da última revisão permanece sempre visível no topo desta página.',
        ],
      },
    ],
  },
  dmca: {
    slug: 'dmca',
    path: '/dmca',
    navLabel: 'DMCA',
    breadcrumbLabel: 'DMCA e Remoção de Conteúdo',
    seoTitle: 'DMCA e Remoção de Conteúdo — Direitos Autorais | MyAPK4U',
    metaDescription:
      'Saiba como enviar uma notificação DMCA ou pedido de remoção de conteúdo protegido por direitos autorais no MyAPK4U (myapk4u.com) com atendimento em até 48 horas.',
    h1: 'DMCA e Remoção de Conteúdo',
    subtitle:
      'Política de respeito aos direitos autorais e procedimento objetivo para solicitação de remoção de páginas ou referências no MyAPK4U.',
    lastUpdated: '2026-11-25',
    sections: [
      {
        heading: 'Compromisso com Direitos Autorais',
        paragraphs: [
          'O MyAPK4U (myapk4u.com) respeita rigorosamente a legislação brasileira de direitos autorais (Lei nº 9.610/1998) e os procedimentos internacionais do Digital Millennium Copyright Act (DMCA). Atendemos prontamente qualquer solicitação válida enviada pelo titular dos direitos ou por seu representante legal devidamente autorizado.',
        ],
      },
      {
        heading: 'Como Enviar uma Notificação de Remoção',
        paragraphs: [
          'Para que possamos identificar e remover o material com rapidez e precisão, envie sua solicitação por e-mail para dmca@myapk4u.com contendo todas as informações abaixo:',
        ],
        bullets: [
          'Identificação clara da obra protegida por direitos autorais ou marca registrada cuja violação é alegada.',
          'URL(s) exata(s) em myapk4u.com onde o conteúdo questionado está localizado.',
          'Nome completo, razão social (quando aplicável), e-mail corporativo e telefone para contato do titular ou representante autorizado.',
          'Declaração de boa-fé afirmando que o uso do material reclamado não foi autorizado pelo detentor dos direitos autorais, seu agente ou pela lei.',
          'Declaração de veracidade confirmando que as informações fornecidas na notificação são precisas e que o signatário está autorizado a agir em nome do titular.',
          'Assinatura física ou eletrônica do titular dos direitos ou de seu representante legal.',
        ],
      },
      {
        heading: 'Prazo de Análise e Remoção',
        paragraphs: [
          'Após o recebimento de uma notificação completa em dmca@myapk4u.com, nossa equipe analisa o pedido e realiza a remoção ou desativação do conteúdo aplicável em até 48 horas úteis, enviando confirmação formal para o e-mail do solicitante.',
          'Notificações incompletas ou sem indicação da URL específica podem exigir retorno adicional para confirmação antes da execução técnica.',
        ],
      },
    ],
  },
};

export const TRUST_PAGE_LIST: TrustPageDefinition[] = [
  TRUST_PAGES.sobre,
  TRUST_PAGES.contato,
  TRUST_PAGES.privacidade,
  TRUST_PAGES.termos,
  TRUST_PAGES.dmca,
];

export function getTrustPageBySlug(slug: string): TrustPageDefinition | undefined {
  return (TRUST_PAGES as Record<string, TrustPageDefinition | undefined>)[slug];
}
