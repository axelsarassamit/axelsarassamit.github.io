#!/usr/bin/env bash
# Batch-convert heavy PNG assets in assets/ to WebP (preserves og-banner.png for social cards).
set -euo pipefail

QUALITY="${1:-82}"

if ! command -v convert >/dev/null 2>&1; then
  echo "ImageMagick 'convert' is required (or use cwebp)." >&2
  exit 1
fi

for f in assets/*.png; do
  [ -e "$f" ] || continue
  base="$(basename "$f")"
  if [ "$base" = "og-banner.png" ]; then
    continue
  fi
  out="${f%.png}.webp"
  convert "$f" -strip -quality "$QUALITY" "$out"
  echo "Converted: $f -> $out"
done
