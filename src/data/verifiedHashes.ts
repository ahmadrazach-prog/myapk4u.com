import type { AppEntry } from '../types/app.ts';

/**
 * A SHA-256 is published on a page ONLY if it is listed here.
 * Generate entries with: npm run verify-hashes (never type one by hand).
 */
export interface VerifiedHash {
  sha256: string;
  sourceUrl: string;
  version: string;
  fileName: string;
  verifiedAt: string; // ISO YYYY-MM-DD
}

export const VERIFIED_HASHES: Record<string, VerifiedHash> = {};

export function getVerifiedHash(app: AppEntry): VerifiedHash | undefined {
  const entry = VERIFIED_HASHES[app.slug];
  if (!entry || entry.version !== app.version) return undefined;
  if (!/^[a-f0-9]{64}$/.test(entry.sha256)) return undefined;
  return entry;
}
