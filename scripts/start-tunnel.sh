#!/usr/bin/env bash
# Start Expo with tunnel via Expo ws-tunnel (boltexpo.dev).
# ws-tunnel requires Metro on port 8081 — do not change the port.
# Run only ONE instance (lock file); a second start used to kill the first and cause EADDRINUSE.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "${ROOT}"

LOCK="${TMPDIR:-/tmp}/touches-expo-tunnel.lock"
METRO_PORT=8081

if [ -f "${LOCK}" ]; then
  old_pid="$(cat "${LOCK}" 2>/dev/null || true)"
  if [ -n "${old_pid}" ] && kill -0 "${old_pid}" 2>/dev/null; then
    echo "Tunnel already running (pid ${old_pid})."
    echo "  URL:  npm run tunnel:url"
    echo "  Stop: npm run stop"
    exit 0
  fi
  rm -f "${LOCK}"
fi

bash "${ROOT}/scripts/stop-metro.sh" || true

echo $$ > "${LOCK}"
trap 'rm -f "${LOCK}"' EXIT INT TERM

echo ""
echo "── Expo tunnel on port ${METRO_PORT} (ws-tunnel) ──"
echo "Scan the QR below, or run: npm run tunnel:url"
echo ""

EXPO_FORCE_WEBCONTAINER_ENV=1 npx expo start --tunnel --clear --port "${METRO_PORT}"
