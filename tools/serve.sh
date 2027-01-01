#!/usr/bin/env bash
# يشغّل اللعبة على سيرفر صغير عشان تجربها من الموبايل على نفس الواي فاي.
# Serves the game on a small local server so you can try it from a phone
# on the same Wi-Fi.
#
# Usage:  ./tools/serve.sh          (port 8000)
#         ./tools/serve.sh 3000     (another port)
set -euo pipefail

PORT="${1:-8000}"
cd "$(dirname "$0")/.."

# العنوان اللي الموبايل يقدر يوصله
IP="$(hostname -I 2>/dev/null | awk '{print $1}')"
if [ -z "$IP" ]; then
  IP="$(ipconfig getifaddr en0 2>/dev/null || true)"
fi

echo "الأرض بتكدب — The Ground Lies"
echo "  On this computer: http://localhost:$PORT"
[ -n "$IP" ] && echo "  On your phone:    http://$IP:$PORT"
echo "  Press Ctrl+C to stop."
exec python3 -m http.server "$PORT"
