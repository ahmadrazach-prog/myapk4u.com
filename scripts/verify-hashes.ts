/**
 * Computes REAL SHA-256 hashes from official download URLs and writes src/data/verifiedHashes.ts.
 *
 * 1. Fill OFFICIAL_FILES below with the direct APK URL for each app (the developer's own release page).
 * 2. Run: npm run verify-hashes
 * Only apps listed here get a hash on the site; everything else shows the generic "check the
 * developer's page" text. Never paste a hash by hand.
 */
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { APPS } from '../src/data/apps.ts';

// slug -> direct URL of the exact APK matching app.version in src/data/apps.ts
const OFFICIAL_FILES: Record<string, string> = {
  'f-droid-apk': 'https://f-droid.org/F-Droid.apk',
  'smarttube-apk': 'https://github.com/yuliskov/SmartTube/releases/download/32.80s/SmartTube_stable_32.80_universal.apk',
  'nova-video-player-apk': 'https://github.com/nova-video-player/aos-AVP/releases/download/v6.6.12/org.courville.nova-2677366-6.6.12-20261209.1911-universal-release.apk',
  'tv-bro-apk': 'https://github.com/truefedex/tv-bro/releases/download/v3.1.1/tvbro-3.1.1-generic-geckoExcluded.apk',
  'localsend-apk': 'https://github.com/localsend/localsend/releases/download/v1.19.0/LocalSend-1.19.0-android-arm64v8.apk',
  'obtainium-apk': 'https://github.com/ImranR98/Obtainium/releases/download/v1.7.5/app-release.apk',
  'newpipe-apk': 'https://github.com/TeamNewPipe/NewPipe/releases/download/v0.29.3/NewPipe_v0.29.3.apk',
  'jellyfin-android-tv-apk': 'https://github.com/jellyfin/jellyfin-androidtv/releases/download/v0.20.1/jellyfin-androidtv-v0.20.1-release.apk',
  'kodi-apk': 'https://mirrors.kodi.tv/releases/android/arm64-v8a/kodi-21.3-Omega-arm64-v8a.apk',
  'vlc-for-android-apk': 'https://get.videolan.org/vlc-android/3.7.1/VLC-Android-3.7.1-arm64-v8a.apk',
};

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'src/data/verifiedHashes.ts');

async function main() {
  const entries: Record<string, unknown> = {};
  for (const [slug, url] of Object.entries(OFFICIAL_FILES)) {
    const app = APPS.find((a) => a.slug === slug);
    if (!app) { console.warn(`skip ${slug}: not in catalog`); continue; }
    const res = await fetch(url, { redirect: 'follow' });
    if (!res.ok) { console.warn(`skip ${slug}: HTTP ${res.status}`); continue; }
    const sha256 = crypto.createHash('sha256').update(Buffer.from(await res.arrayBuffer())).digest('hex');
    entries[slug] = { sha256, sourceUrl: url, version: app.version, fileName: path.basename(new URL(url).pathname), verifiedAt: new Date().toISOString().slice(0, 10) };
    console.log(`${slug}: ${sha256}`);
  }
  const src = fs.readFileSync(OUT, 'utf-8').replace(/export const VERIFIED_HASHES[^=]*= [\s\S]*?\n};\n/, `export const VERIFIED_HASHES: Record<string, VerifiedHash> = ${JSON.stringify(entries, null, 2)};\n`);
  fs.writeFileSync(OUT, src);
  console.log(`Wrote ${Object.keys(entries).length} verified hash(es).`);
}
main();
