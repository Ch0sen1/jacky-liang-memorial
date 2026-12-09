#!/usr/bin/env bash
# Tell Bing, Yandex and Seznam that the pages changed. Google ignores IndexNow, so this is the
# second engine, not a replacement for the sitemap. The key file is public/<key>.txt.
set -euo pipefail
cd "$(dirname "$0")/.."

KEY_FILE=$(ls public/*.txt | head -1)
KEY=$(basename "$KEY_FILE" .txt)
HOST=jiecailiang.me

BODY=$(printf '{"host":"%s","key":"%s","keyLocation":"https://%s/%s.txt","urlList":["https://%s/","https://%s/zh.html","https://%s/contribute.html","https://%s/zh-contribute.html"]}' \
  "$HOST" "$KEY" "$HOST" "$KEY" "$HOST" "$HOST" "$HOST" "$HOST")

CODE=$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 \
  -H 'Content-Type: application/json; charset=utf-8' \
  -d "$BODY" https://api.indexnow.org/indexnow || true)

case "$CODE" in
  200 | 202) echo "✓ IndexNow accepted the four pages ($CODE)" ;;
  403) echo "! IndexNow rejected the key (403): check https://$HOST/$KEY.txt is live" ;;
  *) echo "! IndexNow returned $CODE (not fatal)" ;;
esac
