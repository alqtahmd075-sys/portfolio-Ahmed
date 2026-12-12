#!/usr/bin/env bash
# Cache-busting stamp. Run before every push:
#   bash scripts/stamp-build.sh          # uses the current UTC time
#   bash scripts/stamp-build.sh 20261212-2300
# It rewrites ?v=... on the css/js/profile-image references in index.html
# and the build constant in js/config.js that every project/certificate/gallery image URL uses.
set -euo pipefail
STAMP="${1:-$(date -u +%Y%m%d-%H%M%S)}"
cd "$(dirname "$0")/.."
python3 - "$STAMP" <<'PY'
import re, sys
stamp = sys.argv[1]
html = open("index.html", encoding="utf-8").read()
html = re.sub(r"\?v=[0-9A-Za-z._-]+", "?v=" + stamp, html)
open("index.html", "w", encoding="utf-8").write(html)
cfg = open("js/config.js", encoding="utf-8").read()
cfg = re.sub(r'build: "[^"]*"', 'build: "' + stamp + '"', cfg, count=1)
open("js/config.js", "w", encoding="utf-8").write(cfg)
print("build stamp:", stamp)
PY
