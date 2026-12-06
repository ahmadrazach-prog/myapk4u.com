export type Language = 'pt-BR' | 'es' | 'en';

export type CategoryId =
  | 'tv-box-fire-stick'
  | 'players-de-midia'
  | 'codigo-aberto'
  | 'streaming-oficial';

export type DeviceType = 'Android' | 'TV Box' | 'Fire Stick' | 'Android TV';

export interface LocalizedText {
  'pt-BR': string;
  es: string;
  en: string;
}

export interface LocalizedList {
  'pt-BR': string[];
  es: string[];
  en: string[];
}

export interface AppFAQ {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface PreviousVersion {
  version: string;
  date: string; // ISO YYYY-MM-DD
  size: string;
  architecture: string;
  notes: LocalizedText;
}

export interface MirrorServer {
  id: 'primary' | 'mediafire';
  name: LocalizedText;
  hostLabel: string;
  region: LocalizedText;
  speedLabel: LocalizedText;
}

export interface OfficialSourceLink {
  label: string;
  url: string;
  kind: 'github' | 'fdroid' | 'play' | 'amazon' | 'website' | 'direct';
}

export type AppGlyph =
  | 'downloader'
  | 'vlc'
  | 'kodi'
  | 'fdroid'
  | 'newpipe'
  | 'smarttube'
  | 'plutotv'
  | 'sendfiles'
  | 'nova'
  | 'jellyfin'
  | 'tvbro'
  | 'localsend'
  | 'retroarch'
  | 'obtainium'
  | 'tubi'
  | 'plex';

export interface AppEntry {
  slug: string;
  name: string;
  shortName: string;
  language?: Language;
  primaryLanguage?: Language;
  lastUpdatedLabel?: string;
  dateModified?: string; // ISO YYYY-MM-DD (only when verified)
  seoTitle?: LocalizedText;
  metaDescription?: LocalizedText;
  relatedSlugs?: string[];
  version: string;
  size: string;
  sizeBytes: number;
  category: CategoryId;
  developer: string;
  packageName: string;
  minAndroid: string;
  architecture: string;
  lastUpdated: string; // ISO YYYY-MM-DD
  license: LocalizedText;
  devices: DeviceType[];
  testedDevices: string[]; // leave empty unless the devices were really tested
  downloaderCode: string; // Empty string when no verified official short code exists
  downloaderCodeNote?: LocalizedText;
  shortUrl: string; // Verified official URL or aftv.news short URL
  officialLinks?: OfficialSourceLink[];
  iconStyle: {
    bgFrom: string;
    bgTo: string;
    accent: string;
    glyph: AppGlyph;
  };
  summary: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedList;
  changelog: LocalizedList;
  previousVersions: PreviousVersion[];
  faqs: AppFAQ[];
  mirrors: MirrorServer[];
}

export interface CategoryInfo {
  id: CategoryId;
  slug: CategoryId;
  label: LocalizedText;
  description: LocalizedText;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  introParagraphs: [string, string];
  lastModified?: string; // ISO YYYY-MM-DD (set only when verified)
}
