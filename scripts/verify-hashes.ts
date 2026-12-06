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
