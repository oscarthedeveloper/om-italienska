#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
dest=$(mktemp -d "${TMPDIR:-/tmp}/oi3-clean.XXXXXXXX")
trap 'rm -rf "$dest"' EXIT
log="$PWD/planning/redesign/G3"
mkdir -p "$log"
# The schema is a hand-written input. Regenerate all canonical book files, manifests and the site.
tar --exclude=.git --exclude=site --exclude=content/canonical --exclude=content/pagination --exclude=planning/redesign/G3 -cf - . | tar -xf - -C "$dest"
mkdir -p "$dest/content/canonical"
cp content/canonical/schema-spec.json "$dest/content/canonical/"
(cd "$dest"
 npm run build > "$log/build.log" 2>&1
 npm test > "$log/test.log" 2>&1
 node scripts/g1-baseline.cjs --check > "$log/data.log" 2>&1
)
cmp "$dest/site/index.html" site/index.html
cmp "$dest/site/data/formler.js" site/data/formler.js
diff -qr "$dest/site/data/books" site/data/books
diff -qr "$dest/site/assets" site/assets
echo 'Rent bygge, validering och baslinje godkända. Identisk HTML, formelresurs, böcker och bild- och typsnittsfiler.'
