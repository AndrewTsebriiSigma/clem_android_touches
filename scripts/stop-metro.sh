#!/usr/bin/env bash
# Stop stale Expo Metro / tunnel processes and release the tunnel lock.
set -euo pipefail

LOCK="${TMPDIR:-/tmp}/touches-expo-tunnel.lock"
rm -f "${LOCK}"

for port in 8081 8082; do
  pids="$(lsof -ti "tcp:${port}" 2>/dev/null || true)"
  if [ -n "${pids}" ]; then
    echo "Stopping process(es) on port ${port}: ${pids}"
    kill -9 ${pids} 2>/dev/null || true
  fi
done

pkill -f "expo start" 2>/dev/null || true
sleep 1

echo "Metro ports cleared."
