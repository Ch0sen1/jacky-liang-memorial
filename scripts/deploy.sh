#!/usr/bin/env bash
# Build, verify and publish to GitHub Pages (https://jiecailiang.me).
#   npm run deploy -- "what changed"
#
# The built site is committed to the `gh-pages` branch of this same repository, and GitHub Pages
# serves that branch. Source lives on `main`; the two never mix, and there is no second repo.
set -euo pipefail
cd "$(dirname "$0")/.."

MSG="${1:-Update site}"
PAGES_BRANCH=gh-pages
WORKTREE=".pages-work"

echo "▸ verifying (format, lint, types, tests, build)"
npm run --silent verify

if grep -q "devtest" dist/index.html; then
  echo "✗ dist/ was built against test counters; aborting" >&2
  exit 1
fi

echo "▸ staging dist/ on $PAGES_BRANCH"
git fetch -q origin "$PAGES_BRANCH"
rm -rf "$WORKTREE"
git worktree add -q --detach "$WORKTREE" "origin/$PAGES_BRANCH"
trap 'git worktree remove --force "$WORKTREE" 2>/dev/null || true' EXIT
find "$WORKTREE" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r dist/. "$WORKTREE"/

cd "$WORKTREE"
git add -A
if git diff --cached --quiet; then
  echo "✓ nothing changed"
  exit 0
fi
git commit -q -m "$MSG"
git push -q origin "HEAD:$PAGES_BRANCH"
echo "✓ pushed $(git rev-parse --short HEAD). Live in about a minute at https://jiecailiang.me"

cd ..
bash scripts/indexnow.sh || true
