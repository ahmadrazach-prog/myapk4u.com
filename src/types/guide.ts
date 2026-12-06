export interface GuideStep {
  name: string;
  text: string;
  tip?: string;
  command?: string;
}

export interface GuideTable {
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
}

export interface GuideFAQ {
  question: string;
  answer: string;
}

export interface GuideEntry {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  h1?: string; // optional on-page heading when it should differ from `title`/seoTitle
  metaDescription: string;
  categoryLabel: string;
  readingTimeMinutes: number;
  totalTimeIso: string; // Schema.org HowTo totalTime, e.g. 'PT10M'
  lastUpdated: string; // ISO YYYY-MM-DD
  verifiedLastModified?: string; // ISO YYYY-MM-DD (emitted in sitemap/JSON-LD only when verified)
  summary: string;
  introParagraphs: string[];
  prerequisites: string[];
  stepsHeading: string;
  steps: GuideStep[];
  deepDiveHeading: string;
  deepDiveParagraphs: string[];
  table: GuideTable;
  faqs: GuideFAQ[];
  relatedAppSlugs: string[];
  relatedGuideSlugs: string[];
  devices: string[];
}
