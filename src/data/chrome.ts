import type { Language } from '../types/app.ts';

export interface ChromeStrings {
  editorTitle: string;
  reviewedOn: string;
  methodology: string;
  hashFallback: string;
  sourcesTitle: string;
  sourcesText: (appName: string, developer: string) => string;
  relatedApps: string;
  legal: Record<string, string>;
}

export const CHROME: Record<'pt-BR' | 'es', ChromeStrings> = {
  'pt-BR': {
    editorTitle: 'Equipe Editorial MyAPK4U — Especialistas em Android & TV Box',
    reviewedOn: 'Ficha técnica revisada com base nas fontes oficiais do desenvolvedor em',
    methodology: 'Conheça nossa metodologia',
    hashFallback:
      'O hash SHA-256 oficial é publicado pelo desenvolvedor na página de release. Use os links da seção “Fontes Oficiais” e confira o hash antes de instalar um APK baixado fora de uma loja.',
    sourcesTitle: 'Fontes Oficiais e Repositórios',
    sourcesText: (appName, developer) =>
      `Obtenha o ${appName} diretamente nos canais oficiais mantidos por ${developer}. O MyAPK4U não hospeda binários proprietários com direitos autorais.`,
    relatedApps: 'Aplicativos Complementares em',
    legal: {},
  },
  es: {
    editorTitle: 'Equipo editorial MyAPK4U — Android y TV Box',
    reviewedOn: 'Ficha técnica revisada con base en las fuentes oficiales del desarrollador el',
    methodology: 'Conoce nuestra metodología (PT)',
    hashFallback:
      'El hash SHA-256 oficial lo publica el desarrollador en su página de releases. Usa los enlaces de “Fuentes oficiales” y comprueba el hash antes de instalar un APK descargado fuera de una tienda.',
    sourcesTitle: 'Fuentes oficiales y repositorios',
    sourcesText: (appName, developer) =>
      `Obtén ${appName} directamente en los canales oficiales mantenidos por ${developer}. MyAPK4U no aloja binarios propietarios protegidos por derechos de autor.`,
    relatedApps: 'Aplicaciones complementarias en',
    legal: {
      sobre: 'Sobre nosotros (PT)',
      contato: 'Contacto (PT)',
      privacidade: 'Política de privacidad (PT)',
      termos: 'Términos de uso (PT)',
      dmca: 'DMCA (PT)',
    },
  },
};

export function getChrome(lang: Language): ChromeStrings {
  return lang === 'es' ? CHROME.es : CHROME['pt-BR'];
}
