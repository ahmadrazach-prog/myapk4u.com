#!/usr/bin/env bash
# One-command deploy of the MyAPK4U SEO rebuild on the VPS (Caddy serves /var/www/myapk4u/dist).
# Run as root:  bash deploy/deploy.sh
# It backs up first, stops on any error, and restores the Caddyfile if the new one is invalid.
set -euo pipefail

SITE=/var/www/myapk4u/dist
CF=/etc/caddy/Caddyfile
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BK=/root/backup-myapk4u-$(date +%Y%m%d-%H%M%S)

say() { printf '\n==> %s\n' "$*"; }
die() { printf '\nERROR: %s\n' "$*" >&2; exit 1; }

[ "$(id -u)" -eq 0 ] || die "run as root"
[ -d "$SITE" ] || die "site folder $SITE not found"
[ -f "$CF" ] || die "$CF not found"

say "1/7 Backing up to $BK"
mkdir -p "$BK"
cp "$CF" "$BK/Caddyfile"
cp -a "$SITE" "$BK/dist"
echo "Backup done. To undo later:  cp $BK/Caddyfile $CF && systemctl reload caddy && rsync -a --delete $BK/dist/ $SITE/"

say "2/7 Checking Node.js (need v22+)"
if ! command -v node >/dev/null 2>&1 || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 22 ]; then
  echo "Installing Node.js 22 ..."
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi
node -v

say "3/7 Building the site (takes a minute or two)"
cd "$REPO"
npm install --no-audit --no-fund
npm run build

say "4/7 Running SEO checks (must say 'No errors')"
npm run check

say "5/7 Copying new site files (your downloads/ folder is kept)"
rsync -a --delete --exclude 'downloads/' "$REPO/dist/" "$SITE/"

say "6/7 Adding redirect / 410 rules to Caddy (myapk4u.com block only)"
python3 "$REPO/deploy/insert_caddy_rules.py" "$CF" "$REPO/deploy/Caddyfile.rules"
if ! caddy validate --config "$CF" --adapter caddyfile; then
  cp "$BK/Caddyfile" "$CF"
  die "Caddy rejected the new config. Your original Caddyfile was restored and Caddy was NOT reloaded. Send me the error above."
fi
systemctl reload caddy
echo "Caddy reloaded."

say "7/7 Testing the live site"
t() { printf '%-34s expected %s, got ' "$1" "$2"; curl -s -o /dev/null -w '%{http_code}\n' "https://myapk4u.com$1"; }
t /app/spotify-premium-apk 410
t /es/ 200
t /app/kodi-apk 200
t /es/app/kodi-apk 200
t "/?categoria=musica-audio" 301
t /categoria/codigo-aberto 301
printf 'sitemap URLs: '; curl -s https://myapk4u.com/sitemap.xml | grep -c '<loc>' || true
echo "(expected 54)"
echo
echo "Done. Backup is in $BK"
