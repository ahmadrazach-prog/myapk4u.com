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
  'smarttube-apk': {
    sha256: 'a91a1412dc43a2ae4fd2a1ab836fcbb9a0196cf45df17d3ee5d69ef491a4f28a',
    sourceUrl: 'https://github.com/yuliskov/SmartTube/releases/download/32.80s/SmartTube_stable_32.80_universal.apk',
    version: '32.80',
    fileName: 'SmartTube_stable_32.80_universal.apk',
    verifiedAt: '2026-12-10',
  },
  'nova-video-player-apk': {
    sha256: '75a6d3993e01a3364787719323c95a37a9dcdca00126c1d461c6b68f5f819a43',
    sourceUrl: 'https://github.com/nova-video-player/aos-AVP/releases/download/v6.6.12/org.courville.nova-2677366-6.6.12-20261209.1911-universal-release.apk',
    version: '6.6.12',
    fileName: 'org.courville.nova-2677366-6.6.12-20261209.1911-universal-release.apk',
    verifiedAt: '2026-12-10',
  },
  'tv-bro-apk': {
    sha256: 'da9e0b34d67251604b6430b51647601141905450396a0acb75a986550cf31f12',
    sourceUrl: 'https://github.com/truefedex/tv-bro/releases/download/v3.1.1/tvbro-3.1.1-generic-geckoExcluded.apk',
    version: '3.1.1',
    fileName: 'tvbro-3.1.1-generic-geckoExcluded.apk',
    verifiedAt: '2026-12-10',
  },
  'localsend-apk': {
    sha256: 'bdc69f794ef493dbcf437f2ba8d959ece1712eff50f3f6274970f11c5bdb1bce',
    sourceUrl: 'https://github.com/localsend/localsend/releases/download/v1.19.0/LocalSend-1.19.0-android-arm64v8.apk',
    version: '1.19.0',
    fileName: 'LocalSend-1.19.0-android-arm64v8.apk',
    verifiedAt: '2026-12-10',
  },
  'obtainium-apk': {
    sha256: '36a7e1020c27157df61606e8459fbdc6cafba147c045a1110f58d3c8b78678ef',
    sourceUrl: 'https://github.com/ImranR98/Obtainium/releases/download/v1.7.5/app-release.apk',
    version: '1.7.5',
    fileName: 'app-release.apk',
    verifiedAt: '2026-12-10',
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
