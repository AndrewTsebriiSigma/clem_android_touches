#!/usr/bin/env bash
# Print the exp:// URL for the currently running Metro tunnel (copy/paste to testers).
set -euo pipefail

METRO_PORT=8081

if ! curl -sf "http://localhost:${METRO_PORT}/status" >/dev/null 2>&1; then
  echo "Metro is not running. Start it first: npm run start:tunnel" >&2
  exit 1
fi

node -e "
const http = require('http');
http.get('http://localhost:8081', (res) => {
  let data = '';
  res.on('data', (c) => (data += c));
  res.on('end', () => {
    try {
      const j = JSON.parse(data);
      const host =
        j?.extra?.expoGo?.debuggerHost ||
        j?.extra?.expoClient?.hostUri;
      if (!host) throw new Error('no host');
      console.log('exp://' + host);
    } catch {
      process.exit(1);
    }
  });
}).on('error', () => process.exit(1));
"
