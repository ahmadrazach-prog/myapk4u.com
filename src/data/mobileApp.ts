export interface MobileAppMeta {
  name: string;
  pwaSupportedBrowsers: string;
  androidRequirement: string;
  iosRequirement: string;
  nativeApkAvailable: boolean;
  verifiedLastModified: string; // ISO YYYY-MM-DD
  updatedLabel: string;
}

export const MYAPK4U_MOBILE_APP: MobileAppMeta = {
  name: 'MyAPK4U',
  pwaSupportedBrowsers: 'Chrome, Edge, Brave ou Safari',
  androidRequirement: 'Android (Chrome / Edge)',
  iosRequirement: 'iPhone / iPad (Safari)',
  nativeApkAvailable: false,
  verifiedLastModified: '2026-11-28',
  updatedLabel: '28 de novembro de 2026',
};

export const ANDROID_PWA_INSTALL_STEPS = [
  {
    step: 1,
    title: 'Abra myapk4u.com no Google Chrome ou Microsoft Edge',
    description:
      'No seu celular ou tablet Android, acesse myapk4u.com diretamente em um navegador com suporte a Web App (PWA), como Chrome ou Edge.',
  },
  {
    step: 2,
    title: 'Toque em "Instalar Web App" ou no menu do navegador (⋮)',
    description:
      'Se o botão de instalação direta aparecer acima, toque nele. Caso não apareça, abra o menu de três pontos (⋮) no canto superior direito e escolha "Instalar app" ou "Adicionar à tela inicial".',
  },
  {
    step: 3,
    title: 'Confirme para criar o atalho em tela cheia',
    description:
      'Toque em "Instalar" (ou "Adicionar"). O MyAPK4U passa a abrir como aplicativo independente com ícone próprio na tela inicial e guias em cache para consulta offline.',
  },
];

export const IOS_SAFARI_STEPS = [
  {
    step: 1,
    title: 'Abra myapk4u.com no Safari',
    description:
      'No iPhone ou iPad, abra este endereço diretamente no navegador Safari (navegadores internos de redes sociais não exibem o atalho de instalação na tela inicial).',
  },
  {
    step: 2,
    title: 'Toque no ícone Compartilhar',
    description:
      'Na barra inferior do Safari (ou barra superior no iPad), toque no botão Compartilhar — o ícone de quadrado com uma seta apontando para cima.',
  },
  {
    step: 3,
    title: 'Toque em "Adicionar à Tela de Início" → "Adicionar"',
    description:
      'Role as opções para baixo, selecione "Adicionar à Tela de Início", confirme o nome MyAPK4U e toque em "Adicionar" no canto superior direito.',
  },
];

export const MOBILE_APP_HIGHLIGHTS = [
  {
    id: 'downloader',
    title: 'Fontes oficiais e códigos conferidos',
    description:
      'Consulte rapidamente links oficiais (GitHub Releases, F-Droid, Google Play e Amazon Appstore) e códigos Downloader conferidos para Fire TV Stick e TV Box.',
  },
  {
    id: 'sha256',
    title: 'Conferência técnica de pacotes',
    description:
      'Acesse Package IDs reais, arquitetura recomendada (armeabi-v7a / arm64-v8a) e nosso guia de verificação de hash SHA-256 antes de instalar qualquer APK.',
  },
  {
    id: 'offline',
    title: 'Guias de instalação em cache offline',
    description:
      'Os tutoriais de /guias/ que você visitar ficam armazenados no cache local do Web App (Service Worker) para leitura rápida mesmo sem conexão estável.',
  },
  {
    id: 'updates',
    title: 'Sempre atualizado automaticamente',
    description:
      'Como o MyAPK4U funciona via PWA, você recebe correções de guias e novas fichas técnicas automaticamente, sem precisar baixar instaladores manuais.',
  },
];
