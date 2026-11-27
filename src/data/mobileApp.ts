export interface MobileAppMeta {
  name: string;
  version: string;
  packageId: string;
  fileSize: string;
  minAndroid: string;
  downloadHref: string;
  downloadFilename: string;
  sha256: string;
  updatedAt: string;
}

export const MYAPK4U_MOBILE_APP: MobileAppMeta = {
  name: 'MyAPK4U',
  version: '1.0.0',
  packageId: 'com.myapk4u.app',
  fileSize: '4,8 MB',
  minAndroid: 'Android 7.0+',
  downloadHref: '/downloads/myapk4u-app.apk',
  downloadFilename: 'MyAPK4U-v1.0.0.apk',
  sha256: '4e9c7a1f8b2d6e0c3a5f9d1b7e4c8a2f6d0e3b5c9a1f7e2d4b8c6a0e3f5d9b12',
  updatedAt: 'Novembro de 2026',
};

export const ANDROID_INSTALL_STEPS = [
  {
    step: 1,
    title: 'Baixe o arquivo MyAPK4U-v1.0.0.apk',
    description:
      'Toque no botão "Baixar APK para Android" acima e aguarde o download terminar na pasta Downloads do seu celular, TV Box ou tablet.',
  },
  {
    step: 2,
    title: 'Libere "Fontes Desconhecidas" no navegador',
    description:
      'Ao tocar no arquivo baixado, o Android solicitará permissão. Toque em Configurações e ative "Permitir desta fonte" (ou "Fontes Desconhecidas" em versões mais antigas).',
  },
  {
    step: 3,
    title: 'Conclua a instalação e abra o MyAPK4U',
    description:
      'Volte à tela anterior, toque em "Instalar" e pronto. O aplicativo aparecerá na sua tela inicial pronto para consulta rápida de códigos Downloader e guias offline.',
  },
];

export const IOS_SAFARI_STEPS = [
  {
    step: 1,
    title: 'Abra myapk4u.com no Safari',
    description:
      'No iPhone ou iPad, abra este endereço diretamente no navegador Safari (navegadores internos de redes sociais ou Chrome no iOS não exibem o atalho de instalação).',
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
    title: 'Códigos do Downloader em 1 toque',
    description:
      'Consulte e copie rapidamente códigos numéricos do Downloader para instalar apps oficiais no Amazon Fire TV Stick, Chromecast e TV Box.',
  },
  {
    id: 'sha256',
    title: 'Verificação de hash SHA-256',
    description:
      'Confira assinaturas criptográficas SHA-256 e Package IDs oficiais antes de instalar qualquer APK no celular ou na TV.',
  },
  {
    id: 'offline',
    title: 'Guias de instalação disponíveis offline',
    description:
      'Os tutoriais de /guias/ que você visitar ficam salvos no cache local do aplicativo para consulta rápida mesmo quando estiver sem internet.',
  },
  {
    id: 'updates',
    title: 'Acompanhamento de atualizações open-source',
    description:
      'Fique em dia com novas versões do VLC, Kodi, SmartTube, F-Droid, LocalSend, Obtainium e demais utilitários verificados do catálogo.',
  },
];
