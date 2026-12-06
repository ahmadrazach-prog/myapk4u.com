import type { AppEntry } from '../types/app.ts';

/**
 * A SHA-256 is published on a page ONLY if it is listed here.
 * Generate entries with: npm run verify-hashes (computed from the official file with sha256sum; package name and version read from the APK itself).
 */
export interface VerifiedHash {
  sha256: string;
  sourceUrl: string;
  version: string;
  fileName: string;
  verifiedAt: string; // ISO YYYY-MM-DD
}

export const VERIFIED_HASHES: Record<string, VerifiedHash> = {
  'f-droid-apk': {
    sha256: 'dac55a0d17b1edf7e7286b48cfbd70c7c52fbb32a00af062c68830a437c47959',
    sourceUrl: 'https://f-droid.org/F-Droid.apk',
    version: '2.0.3',
    fileName: 'F-Droid.apk',
    verifiedAt: '2026-12-06',
  },
};

export function getVerifiedHash(app: AppEntry): VerifiedHash | undefined {
  const entry = VERIFIED_HASHES[app.slug];
  if (!entry || entry.version !== app.version) return undefined;
  if (!/^[a-f0-9]{64}$/.test(entry.sha256)) return undefined;
  return entry;
}
