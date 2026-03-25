#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
echo "Rendering landscape..."
npx remotion render ProductDemoLandscape out/landscape.mp4
echo "Rendering vertical..."
npx remotion render ProductDemoVertical out/vertical.mp4
echo "Done! Output in out/"
