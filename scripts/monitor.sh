#!/bin/bash
# Tailsurf monitoring script — checks all critical endpoints
# Run: ./scripts/monitor.sh
# Schedule with cron: */5 * * * * /path/to/monitor.sh >> /path/to/monitor.log 2>&1

FRONTEND="https://www.tailsurf.com"
API="https://api.tailsurf.com"
ALERT_EMAIL="info.tailsurf@gmail.com"
TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')
FAILURES=0

check() {
  local name=$1 url=$2 expected=$3
  STATUS=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "$url")
  TIME=$(curl -s -o /dev/null -w "%{time_total}" --max-time 10 "$url")
  if [ "$STATUS" = "$expected" ]; then
    echo "[$TIMESTAMP] OK   $name → $STATUS (${TIME}s)"
  else
    echo "[$TIMESTAMP] FAIL $name → $STATUS (expected $expected)"
    FAILURES=$((FAILURES + 1))
  fi
}

echo "=== Tailsurf Monitor — $TIMESTAMP ==="

# Frontend
check "Homepage" "$FRONTEND" "200"
check "Register" "$FRONTEND/register" "200"
check "Terms" "$FRONTEND/terms" "200"
check "Privacy" "$FRONTEND/privacy" "200"
check "Sample profile" "$FRONTEND/profile/sample-profile-3" "200"

# API
check "API health" "$API/health" "200"
check "Username check" "$API/user/check-username?username=test" "200"
check "Public profile" "$API/user/3" "200"

echo ""
if [ $FAILURES -gt 0 ]; then
  echo "[$TIMESTAMP] ⚠ $FAILURES endpoint(s) failing!"
else
  echo "[$TIMESTAMP] ✓ All endpoints healthy"
fi
