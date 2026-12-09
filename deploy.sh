#!/usr/bin/env bash
# Build the site and publish it to GitHub Pages (https://jiecailiang.me).
#   bash deploy.sh "commit message"
# dist/ is its own git repo pushed to github.com/Ch0sen1/jiecailiang.me (branch main).
set -euo pipefail
cd "$(dirname "$0")"
python build.py

mkdir -p dist
# copy only the public files
rm -rf dist/media
cp index.html zh.html dist/
cp -r media dist/media
[ -f portrait.jpg ] && cp portrait.jpg dist/
echo "jiecailiang.me" > dist/CNAME
touch dist/.nojekyll

cd dist
if [ ! -d .git ]; then
  git init -q -b main
  git remote add origin https://github.com/Ch0sen1/jiecailiang.me.git
fi
git add -A
if git diff --cached --quiet; then
  echo "nothing changed"; exit 0
fi
git commit -q -m "${1:-Update site}"
# GitHub sometimes commits to the repo itself (e.g. CNAME when the domain is changed in settings)
export GIT_TERMINAL_PROMPT=0
git pull -q --rebase -X theirs origin main || true
git push -u origin main
echo "pushed. live in ~1 minute at https://jiecailiang.me"
