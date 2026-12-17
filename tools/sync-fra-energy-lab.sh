#!/bin/sh
# Henter forsiden og felles kode fra den åpne ENERGY LAB-siden (repoet energidrikk-smaking),
# så panelsiden ser lik ut. Kjør fra roten av dette repoet:  sh tools/sync-fra-energy-lab.sh ../energidrikk-smaking
# Panelets egne filer (config.js, legg-inn.html, legacy-parse.js, manifest.json, apps-script/) røres ikke.
set -e
SRC=${1:-../energidrikk-smaking}
for f in index.html badges.js parse.js qr.js om.html logo.jpg icon-180.png icon-192.png icon-512.png; do cp "$SRC/$f" "$f"; done
sed -i 's#<title>ENERGY LAB</title>#<title>ENERGY LAB – Panelet</title>#; s#apple-mobile-web-app-title" content="ENERGY LAB"#apple-mobile-web-app-title" content="EL Panelet"#' index.html
