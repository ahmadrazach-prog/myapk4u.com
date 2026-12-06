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
  'newpipe-apk': {
    sha256: '0ab2b9b5103bd3173cb4540f9a2fe660d93a44ac17254e7d13b26d1d8f012192',
    sourceUrl: 'https://github.com/TeamNewPipe/NewPipe/releases/download/v0.29.3/NewPipe_v0.29.3.apk',
    version: '0.29.3',
    fileName: 'NewPipe_v0.29.3.apk',
    verifiedAt: '2026-12-06',
  },
  'jellyfin-android-tv-apk': {
    sha256: '5a9ec1d489b542eafc6fe628278f6aa2c077fd1b15f8f9b7da1924b52566111c',
    sourceUrl: 'https://github.com/jellyfin/jellyfin-androidtv/releases/download/v0.20.1/jellyfin-androidtv-v0.20.1-release.apk',
    version: '0.20.1',
    fileName: 'jellyfin-androidtv-v0.20.1-release.apk',
    verifiedAt: '2026-12-06',
  },
  'kodi-apk': {
    sha256: '34e7526705a038fa12f70161d0c1cc38f10deb0fee305b46fbd46ff015d05b44',
    sourceUrl: 'https://mirrors.kodi.tv/releases/android/arm64-v8a/kodi-21.3-Omega-arm64-v8a.apk',
    version: '21.3',
    fileName: 'kodi-21.3-Omega-arm64-v8a.apk',
    verifiedAt: '2026-12-06',
  },
  'vlc-for-android-apk': {
    sha256: 'bea9ea0cdecfd8f461ef305d2afe5d1ac1459cfb9156acce2f615788a486de74',
    sourceUrl: 'https://get.videolan.org/vlc-android/3.7.1/VLC-Android-3.7.1-arm64-v8a.apk',
    version: '3.7.1',
    fileName: 'VLC-Android-3.7.1-arm64-v8a.apk',
    verifiedAt: '2026-12-06',
  },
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
