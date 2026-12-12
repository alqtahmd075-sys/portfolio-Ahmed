#!/usr/bin/env bash
# Re-capture every project card image from that project's live site.
#
#   bash scripts/capture-projects.sh            # 1280x800, headless, top of the page
#   WIDTH=1440 HEIGHT=900 bash scripts/capture-projects.sh
#
# Each shot replaces assets/images/projects/<slug>.png, which is the file the card
# points at, then the cache-busting stamp is bumped so the new image is served at once.
# Needs Google Chrome or Chromium on PATH (override with CHROME=/path/to/chrome).
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser)}"
WIDTH="${WIDTH:-1280}"
HEIGHT="${HEIGHT:-800}"
WAIT_MS="${WAIT_MS:-12000}"

# slug|live url  -- the slug matches the file name the card uses
PROJECTS=(
  "moqarrarati|https://moqarrarati-five.vercel.app/about"
  "stars-restaurant|https://stars-restaurant-new.vercel.app"
  "alhady-pharmacy|https://alhady-pharmacy.vercel.app"
  "waziftak|https://waziftak.vercel.app"
  "insightiq|https://insightiq-seven.vercel.app"
  "elkot|https://elkot-automotive-palace.vercel.app"
  "timebank|https://timebank-phi-sepia.vercel.app"
  "vetcare|https://vetcare-lake.vercel.app"
)

# These two show only a login screen to a visitor. Their card images are real
# signed-in captures taken by hand from the cloud browser, so the script leaves
# them alone unless FORCE=1 is set (which would put the login screen back).
LOGIN_GATED=(moqarrarati elkot)

mkdir -p assets/images/projects
fail=0
for entry in "${PROJECTS[@]}"; do
  slug="${entry%%|*}"
  url="${entry#*|}"
  if [ "${FORCE:-0}" != "1" ] && printf '%s\n' "${LOGIN_GATED[@]}" | grep -qx "$slug"; then
    printf 'skip %-18s login-gated, keeping the signed-in capture\n' "$slug"
    continue
  fi
  out="assets/images/projects/${slug}.png"
  if "$CHROME" --headless --disable-gpu --hide-scrollbars \
       --window-size="${WIDTH},${HEIGHT}" --virtual-time-budget="${WAIT_MS}" \
       --screenshot="$out" "$url" >/dev/null 2>&1 && [ -s "$out" ]; then
    printf 'ok   %-18s %8s bytes  %s\n' "$slug" "$(stat -c%s "$out")" "$url"
  else
    printf 'FAIL %-18s %s\n' "$slug" "$url"
    fail=1
  fi
done

bash scripts/stamp-build.sh
exit "$fail"
