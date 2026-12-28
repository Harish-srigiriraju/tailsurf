#!/bin/bash
# Tailsurf Security Smoke Tests
# Run against localhost:8080 (backend) or api.tailsurf.com (production)

BASE_URL="${1:-http://localhost:8080}"
PASS=0
FAIL=0

check() {
  local desc="$1" expected="$2" actual="$3"
  if [ "$actual" = "$expected" ]; then
    echo "  PASS: $desc"
    PASS=$((PASS + 1))
  else
    echo "  FAIL: $desc (expected $expected, got $actual)"
    FAIL=$((FAIL + 1))
  fi
}

echo "=== Tailsurf Security Smoke Tests ==="
echo "Target: $BASE_URL"
echo ""

# --- 1. Auth-required endpoints return 401 without JWT ---
echo "[Auth] Protected endpoints reject unauthenticated requests"
for path in "/api/users/1" "/api/schedule/1" "/api/schedule/user/1" "/api/invoices" "/api/images/upload" "/platform-admin/overview"; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL$path")
  check "$path returns 401 or 403" "true" "$([ "$code" = "401" ] || [ "$code" = "403" ] && echo true || echo false)"
done
echo ""

# --- 2. Public endpoints work without auth ---
echo "[Auth] Public endpoints accessible without JWT"
code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/user/check-username?username=testuser")
check "/user/check-username is public" "200" "$code"
code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/user/1")
# 200 or 404 both acceptable (user may not exist)
check "/user/{id} is public" "true" "$([ "$code" = "200" ] || [ "$code" = "404" ] && echo true || echo false)"
echo ""

# --- 3. Public profile does NOT expose sensitive fields ---
echo "[Data] Public profile excludes sensitive data"
response=$(curl -s "$BASE_URL/user/1")
check "No password in response" "true" "$(echo "$response" | grep -c '"password"' | xargs test 0 -eq && echo true || echo false)"
check "No zipCode in response" "true" "$(echo "$response" | grep -c '"zipCode"' | xargs test 0 -eq && echo true || echo false)"
check "No phone in response" "true" "$(echo "$response" | grep -c '"phone"' | xargs test 0 -eq && echo true || echo false)"
check "No email in response" "true" "$(echo "$response" | grep -c '"email"' | xargs test 0 -eq && echo true || echo false)"
check "No stripeCustomerId in response" "true" "$(echo "$response" | grep -c '"stripeCustomerId"' | xargs test 0 -eq && echo true || echo false)"
check "No resetToken in response" "true" "$(echo "$response" | grep -c '"resetToken"' | xargs test 0 -eq && echo true || echo false)"
echo ""

# --- 4. Login lockout after failed attempts ---
echo "[Auth] Login lockout after 5 failures"
for i in $(seq 1 6); do
  curl -s -o /dev/null -X POST "$BASE_URL/auth/login" \
    -H "Content-Type: application/json" \
    -d '{"email":"lockout-test@example.com","password":"wrong"}'
done
code=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"lockout-test@example.com","password":"wrong"}')
check "Returns 429 after 5 failures" "429" "$code"
echo ""

# --- 5. Rate limiting ---
echo "[Rate] General rate limit enforced"
for i in $(seq 1 65); do
  curl -s -o /dev/null "$BASE_URL/user/check-username?username=ratetest$i"
done
code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/user/check-username?username=ratetest99")
check "Returns 429 after 60+ requests/min" "429" "$code"
echo ""

# --- 6. Signup validation ---
echo "[Input] Signup input validation"
code=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE_URL/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{"email":"bad","password":"x","firstName":"Test","lastName":"User"}')
check "Rejects weak password" "400" "$code"

code=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE_URL/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"StrongPass1","firstName":"Test","lastName":"User"}')
check "Rejects signup without coupon" "400" "$code"

code=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE_URL/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"StrongPass1","firstName":"Test","lastName":"User","couponCode":"WRONG"}')
check "Rejects invalid coupon" "400" "$code"
echo ""

# --- 7. CORS ---
echo "[CORS] Cross-origin requests from unauthorized origins blocked"
cors_header=$(curl -s -I -X OPTIONS "$BASE_URL/auth/login" \
  -H "Origin: https://evil.com" \
  -H "Access-Control-Request-Method: POST" | grep -i "access-control-allow-origin")
check "No CORS header for evil.com" "true" "$(echo "$cors_header" | grep -c "evil.com" | xargs test 0 -eq && echo true || echo false)"
echo ""

# --- 8. XSS in input ---
echo "[XSS] Sanitization strips dangerous characters"
response=$(curl -s -X POST "$BASE_URL/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{"email":"xss@test.com","password":"StrongPass1","firstName":"<script>alert(1)</script>","lastName":"User","couponCode":"PETSITTER10"}')
check "XSS in firstName stripped" "true" "$(echo "$response" | grep -c '<script>' | xargs test 0 -eq && echo true || echo false)"
echo ""

# --- 9. Ownership check ---
echo "[Auth] Cannot access other user's data with wrong JWT"
# To run ownership tests, set JWT env var: export TEST_JWT=your_token
if [ -n "$TEST_JWT" ]; then
  code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/api/users/999" \
    -H "Authorization: Bearer $TEST_JWT")
  check "Cannot GET other user's profile" "403" "$code"
  code=$(curl -s -o /dev/null -w "%{http_code}" -X DELETE "$BASE_URL/api/users/999" \
    -H "Authorization: Bearer $TEST_JWT")
  check "Cannot DELETE other user" "403" "$code"
else
  echo "  SKIP: Set TEST_JWT env var to run ownership tests"
fi
echo ""

echo "=== Results: $PASS passed, $FAIL failed ==="
[ $FAIL -eq 0 ] && exit 0 || exit 1
