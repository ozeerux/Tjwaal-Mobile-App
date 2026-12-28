#!/bin/sh
# Puts web/ on the gh-pages branch, which GitHub Pages serves. Commit first, then: sh tools/publish_web.sh
set -e
cd "$(dirname "$0")/.."
C=$(git commit-tree "HEAD:web" $(git ls-remote origin refs/heads/gh-pages | grep -q . && git fetch -q origin gh-pages && echo "-p $(git rev-parse FETCH_HEAD)") -m "Website from $(git rev-parse --short HEAD)")
git push origin "$C:refs/heads/gh-pages"
