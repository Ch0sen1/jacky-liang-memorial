#!/usr/bin/env bash
# Build, verify and publish to GitHub Pages (https://jiecailiang.me).
#   npm run deploy -- "what changed"
# .deploy/ is a separate git clone of github.com/Ch0sen1/jiecailiang.me (branch main) that only
# ever contains the built site. Source code stays in this repo.
set -euo pipefail
cd "$(dirname "$0")/.."

MSG="${1:-Update site}"
REMOTE="https://github.com/Ch0sen1/jiecailiang.me.git"

echo "▸ verifying (format, lint, types, tests, build)"
npm run --silent verify

if grep -q "devtest" dist/index.html; then
  echo "✗ dist/ was built against test counters; aborting" >&2
  exit 1
fi

if [ ! -d .deploy/.git ]; then
  echo "▸ cloning deploy repo"
  git clone -q "$REMOTE" .deploy
fi

echo "▸ syncing dist/ → .deploy/"
export GIT_TERMINAL_PROMPT=0
git -C .deploy pull -q --rebase origin main || true
find .deploy -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r dist/. .deploy/

cd .deploy
git add -A
if git diff --cached --quiet; then
  echo "✓ nothing changed"
  exit 0
fi
git commit -q -m "$MSG"
git push -q origin main
echo "✓ pushed $(git rev-parse --short HEAD). Live in about a minute at https://jiecailiang.me"
