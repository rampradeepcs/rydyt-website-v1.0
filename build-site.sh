#!/usr/bin/env bash
# Builds every version into ./site: V0 at the root and /v0, V1 at /v1, V2 at /v2.
# SITE_BASE is the address prefix, e.g. /rydyt-website-v1.0/ on GitHub Pages.
set -euo pipefail
cd "$(dirname "$0")"
BASE="${SITE_BASE:-/}"
rm -rf site

npm ci & a=$!
(cd versions/v1 && npm ci) & b=$!
(cd versions/v2 && npm ci) & c=$!
wait $a; wait $b; wait $c

npx tsc -b
DEPLOY_BASE="$BASE" npx vite build --outDir site
DEPLOY_BASE="${BASE}v0/" npx vite build --outDir site/v0
(cd versions/v1 && DEPLOY_BASE="${BASE}v1/" npm run build)
(cd versions/v2 && DEPLOY_BASE="${BASE}v2/" npm run build)
cp -R versions/v1/dist/v1 site/v1
cp -R versions/v2/dist/v2 site/v2
