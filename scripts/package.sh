#!/bin/sh
# Builds the store upload ZIP (manifest.json at the archive root) into dist/.
set -eu
cd "$(dirname "$0")/.."
version=$(node -p "require('./extension/manifest.json').version")
out="dist/no-shorts-for-youtube-$version.zip"
mkdir -p dist
rm -f "$out"
(cd extension && zip -qrX "../$out" . -x '.*' -x '*/.*')
echo "$out"
