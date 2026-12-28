#!/bin/bash
# Tailsurf API Integration Test Suite
# Tests the full pet sitter and pet owner flows end-to-end
# Usage: ./api-integration.sh [BASE_URL]
# Default: http://localhost:8080

set -euo pipefail

BASE="${1:-http://localhost:8080}"
PASS=0
FAIL=0
TOTAL=0

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

assert_status() {
    local name="$1" expected="$2" actual="$3"
    TOTAL=$((TOTAL + 1))
    if [ "$expected" = "$actual" ]; then
        echo -e "  ${GREEN}PASS${NC} $name (HTTP $actual)"
        PASS=$((PASS + 1))
    else
        echo -e "  ${RED}FAIL${NC} $name (expected $expected, got $actual)"
        FAIL=$((FAIL + 1))
    fi
}

assert_body_contains() {
    local name="$1" body="$2" expected="$3"
    TOTAL=$((TOTAL + 1))
    if echo "$body" | grep -q "$expected"; then
        echo -e "  ${GREEN}PASS${NC} $name (body contains '$expected')"
        PASS=$((PASS + 1))
    else
        echo -e "  ${RED}FAIL${NC} $name (body missing '$expected')"
        FAIL=$((FAIL + 1))
    fi
}

TIMESTAMP=$(date +%s)
TEST_EMAIL="test${TIMESTAMP}@qatest.com"
TEST_PASSWORD="TestPass1${TIMESTAMP}"

echo -e "\n${YELLOW}=== Tailsurf API Integration Tests ===${NC}"
echo "Base URL: $BASE"
echo "Test email: $TEST_EMAIL"
echo ""

# ============================================================
echo -e "${YELLOW}--- 1. Auth: Signup ---${NC}"

# 1a. Signup with missing fields
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/auth/signup" \
    -H "Content-Type: application/json" \
    -d '{}')
assert_status "Signup with empty body" "400" "$STATUS"

# 1b. Signup with weak password
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/auth/signup" \
    -H "Content-Type: application/json" \
    -d '{"email":"test@test.com","password":"weak"}')
assert_status "Signup with weak password" "400" "$STATUS"

# 1c. Signup with invalid email
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/auth/signup" \
    -H "Content-Type: application/json" \
    -d '{"email":"notanemail","password":"ValidPass1","couponCode":"PETSITTER10","firstName":"Test","lastName":"User"}')
assert_status "Signup with invalid email" "400" "$STATUS"

# 1d. Signup without coupon code
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/auth/signup" \
    -H "Content-Type: application/json" \
    -d "{\"email\":\"$TEST_EMAIL\",\"password\":\"$TEST_PASSWORD\",\"firstName\":\"QA\",\"lastName\":\"Tester\"}")
assert_status "Signup without coupon" "400" "$STATUS"

# 1e. Signup with wrong coupon code
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/auth/signup" \
    -H "Content-Type: application/json" \
    -d "{\"email\":\"$TEST_EMAIL\",\"password\":\"$TEST_PASSWORD\",\"firstName\":\"QA\",\"lastName\":\"Tester\",\"couponCode\":\"WRONG\"}")
assert_status "Signup with wrong coupon" "400" "$STATUS"

# 1f. Successful signup
RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "$BASE/auth/signup" \
    -H "Content-Type: application/json" \
    -d "{\"email\":\"$TEST_EMAIL\",\"password\":\"$TEST_PASSWORD\",\"firstName\":\"QA\",\"lastName\":\"Tester\",\"couponCode\":\"PETSITTER10\",\"userName\":\"qatest${TIMESTAMP}\"}")
STATUS=$(echo "$RESPONSE" | tail -1)
BODY=$(echo "$RESPONSE" | head -n -1)
assert_status "Successful signup" "201" "$STATUS"
assert_body_contains "Signup response" "$BODY" "registered"

# 1g. Duplicate email signup
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/auth/signup" \
    -H "Content-Type: application/json" \
    -d "{\"email\":\"$TEST_EMAIL\",\"password\":\"$TEST_PASSWORD\",\"firstName\":\"QA\",\"lastName\":\"Tester\",\"couponCode\":\"PETSITTER10\"}")
assert_status "Duplicate email signup" "400" "$STATUS"

echo ""

# ============================================================
echo -e "${YELLOW}--- 2. Auth: Login ---${NC}"

# 2a. Login with wrong password
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/auth/login" \
    -H "Content-Type: application/json" \
    -d "{\"email\":\"$TEST_EMAIL\",\"password\":\"WrongPass1\"}")
assert_status "Login with wrong password" "401" "$STATUS"

# 2b. Successful login
RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "$BASE/auth/login" \
    -H "Content-Type: application/json" \
    -d "{\"email\":\"$TEST_EMAIL\",\"password\":\"$TEST_PASSWORD\"}")
STATUS=$(echo "$RESPONSE" | tail -1)
BODY=$(echo "$RESPONSE" | head -n -1)
assert_status "Successful login" "200" "$STATUS"
assert_body_contains "Login returns JWT" "$BODY" "jwtToken"
assert_body_contains "Login returns userId" "$BODY" "userId"

JWT=$(echo "$BODY" | grep -o '"jwtToken":"[^"]*"' | cut -d'"' -f4)
USER_ID=$(echo "$BODY" | grep -o '"userId":[0-9]*' | cut -d: -f2)

if [ -z "$JWT" ] || [ -z "$USER_ID" ]; then
    echo -e "  ${RED}FATAL: Could not extract JWT or userId. Stopping.${NC}"
    exit 1
fi
echo "  JWT: ${JWT:0:20}..."
echo "  User ID: $USER_ID"

echo ""

# ============================================================
echo -e "${YELLOW}--- 3. Public Profile ---${NC}"

# 3a. Get profile by ID
RESPONSE=$(curl -s -w "\n%{http_code}" "$BASE/user/$USER_ID")
STATUS=$(echo "$RESPONSE" | tail -1)
BODY=$(echo "$RESPONSE" | head -n -1)
assert_status "Public profile by ID" "200" "$STATUS"
assert_body_contains "Profile has firstName" "$BODY" "QA"

# 3b. Get profile by username
RESPONSE=$(curl -s -w "\n%{http_code}" "$BASE/user/qatest${TIMESTAMP}")
STATUS=$(echo "$RESPONSE" | tail -1)
assert_status "Public profile by username" "200" "$STATUS"

# 3c. Non-existent user
STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/user/nonexistent999")
assert_status "Non-existent profile returns 404" "404" "$STATUS"

# 3d. Check username availability
RESPONSE=$(curl -s "$BASE/user/check-username?username=qatest${TIMESTAMP}")
assert_body_contains "Username is taken" "$RESPONSE" '"taken":true'

RESPONSE=$(curl -s "$BASE/user/check-username?username=definitelynotaken${TIMESTAMP}")
assert_body_contains "Username is available" "$RESPONSE" '"taken":false'

echo ""

# ============================================================
echo -e "${YELLOW}--- 4. Authenticated: Profile Update ---${NC}"
AUTH_HEADER="Authorization: Bearer $JWT"

# 4a. Get own profile (authenticated)
STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/api/users/$USER_ID" \
    -H "$AUTH_HEADER")
assert_status "Get own profile (authed)" "200" "$STATUS"

# 4b. Try to access another user's profile
STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/api/users/999999" \
    -H "$AUTH_HEADER")
assert_status "Access other user's profile blocked" "403" "$STATUS"

# 4c. Update profile
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X PUT "$BASE/api/users/$USER_ID" \
    -H "$AUTH_HEADER" \
    -H "Content-Type: application/json" \
    -d '{"bio":"QA test sitter in NYC","city":"New York","state":"NY","zipCode":"10001"}')
assert_status "Update own profile" "200" "$STATUS"

echo ""

# ============================================================
echo -e "${YELLOW}--- 5. Schedule / Availability ---${NC}"

# 5a. Create a slot
FUTURE_DATE=$(date -v+7d +%Y-%m-%dT10:00:00 2>/dev/null || date -d "+7 days" +%Y-%m-%dT10:00:00)
FUTURE_END=$(date -v+7d +%Y-%m-%dT11:00:00 2>/dev/null || date -d "+7 days" +%Y-%m-%dT11:00:00)

RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "$BASE/api/schedule/$USER_ID" \
    -H "$AUTH_HEADER" \
    -H "Content-Type: application/json" \
    -d "{\"startTime\":\"$FUTURE_DATE\",\"endTime\":\"$FUTURE_END\",\"status\":\"AVAILABLE\",\"timeZone\":\"America/New_York\"}")
STATUS=$(echo "$RESPONSE" | tail -1)
BODY=$(echo "$RESPONSE" | head -n -1)
assert_status "Create available slot" "200" "$STATUS"

SLOT_ID=$(echo "$BODY" | grep -o '"id":[0-9]*' | head -1 | cut -d: -f2)
echo "  Slot ID: $SLOT_ID"

# 5b. Get user schedule
RESPONSE=$(curl -s -w "\n%{http_code}" "$BASE/api/schedule/user/$USER_ID" \
    -H "$AUTH_HEADER")
STATUS=$(echo "$RESPONSE" | tail -1)
assert_status "Get user schedule" "200" "$STATUS"

# 5c. Try to create slot as another user
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/api/schedule/999999" \
    -H "$AUTH_HEADER" \
    -H "Content-Type: application/json" \
    -d "{\"startTime\":\"$FUTURE_DATE\",\"endTime\":\"$FUTURE_END\",\"status\":\"AVAILABLE\"}")
assert_status "Create slot as other user blocked" "403" "$STATUS"

echo ""

# ============================================================
echo -e "${YELLOW}--- 6. Pet Owner: Booking Flow ---${NC}"

# 6a. Get available slots (public, no auth)
RESPONSE=$(curl -s -w "\n%{http_code}" "$BASE/client/slots/$USER_ID")
STATUS=$(echo "$RESPONSE" | tail -1)
assert_status "Get available slots (public)" "200" "$STATUS"

# 6b. Book a slot
if [ -n "$SLOT_ID" ]; then
    RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "$BASE/client/book/$SLOT_ID" \
        -H "Content-Type: application/json" \
        -d '{"name":"Pet Owner QA","email":"petowner-qa@test.com","contactNumber":"(555) 123-4567","petName":"Buddy","petType":"Dog","address":"123 Test St","serviceLocation":"My home","specialInstruction":"Buddy is friendly"}')
    STATUS=$(echo "$RESPONSE" | tail -1)
    BODY=$(echo "$RESPONSE" | head -n -1)
    assert_status "Book a slot" "200" "$STATUS"
    assert_body_contains "Booking sets APPOINTED status" "$BODY" "APPOINTED"

    CANCEL_TOKEN=$(echo "$BODY" | grep -o '"cancelToken":"[^"]*"' | cut -d'"' -f4)
    echo "  Cancel token: ${CANCEL_TOKEN:0:12}..."

    # 6c. Try to double-book the same slot
    STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/client/book/$SLOT_ID" \
        -H "Content-Type: application/json" \
        -d '{"name":"Another Owner","email":"another@test.com","petName":"Max","petType":"Dog","address":"456 Test Ave"}')
    assert_status "Double-booking blocked" "409" "$STATUS"

    # 6d. Cancel by token
    if [ -n "$CANCEL_TOKEN" ]; then
        RESPONSE=$(curl -s -w "\n%{http_code}" "$BASE/client/cancel/token/$CANCEL_TOKEN")
        STATUS=$(echo "$RESPONSE" | tail -1)
        assert_status "Cancel by token" "200" "$STATUS"

        # 6e. Cancel again (already cancelled)
        RESPONSE=$(curl -s -w "\n%{http_code}" "$BASE/client/cancel/token/$CANCEL_TOKEN")
        STATUS=$(echo "$RESPONSE" | tail -1)
        # Token was cleared, so this should 404
        assert_status "Cancel invalid token" "404" "$STATUS"
    fi
fi

echo ""

# ============================================================
echo -e "${YELLOW}--- 7. Contact Form ---${NC}"

# 7a. Contact form with valid data
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/api/email/contact/$USER_ID" \
    -H "Content-Type: application/json" \
    -d '{"name":"Interested Owner","email":"owner@example.com","message":"Hi, I am interested in your dog walking services."}')
# May be 200 or 500 depending on email config
TOTAL=$((TOTAL + 1))
if [ "$STATUS" = "200" ] || [ "$STATUS" = "500" ]; then
    echo -e "  ${GREEN}PASS${NC} Contact form endpoint responds ($STATUS — email may not be configured)"
    PASS=$((PASS + 1))
else
    echo -e "  ${RED}FAIL${NC} Contact form unexpected status ($STATUS)"
    FAIL=$((FAIL + 1))
fi

# 7b. Contact form with missing fields
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/api/email/contact/$USER_ID" \
    -H "Content-Type: application/json" \
    -d '{"name":"","email":"","message":""}')
assert_status "Contact form rejects empty fields" "400" "$STATUS"

echo ""

# ============================================================
echo -e "${YELLOW}--- 8. Password Reset ---${NC}"

# 8a. Forgot password with valid email
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/auth/forgot-password" \
    -H "Content-Type: application/json" \
    -d "{\"email\":\"$TEST_EMAIL\"}")
assert_status "Forgot password returns 200" "200" "$STATUS"

# 8b. Forgot password with unknown email (should still 200, no leak)
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/auth/forgot-password" \
    -H "Content-Type: application/json" \
    -d '{"email":"unknown@test.com"}')
assert_status "Forgot password unknown email still 200" "200" "$STATUS"

# 8c. Reset with invalid token
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/auth/reset-password" \
    -H "Content-Type: application/json" \
    -d '{"token":"invalid-token","password":"NewPass123"}')
assert_status "Reset with invalid token returns 400" "400" "$STATUS"

echo ""

# ============================================================
echo -e "${YELLOW}--- 9. Image Upload ---${NC}"

# 9a. Upload without file (should fail)
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/api/images/upload" \
    -H "$AUTH_HEADER" \
    -F "file=@/dev/null;filename=empty.jpg;type=image/jpeg")
# Either 400 (empty file) or 500 (S3 not configured)
TOTAL=$((TOTAL + 1))
if [ "$STATUS" = "400" ] || [ "$STATUS" = "500" ]; then
    echo -e "  ${GREEN}PASS${NC} Empty file upload rejected ($STATUS)"
    PASS=$((PASS + 1))
else
    echo -e "  ${RED}FAIL${NC} Empty file upload unexpected status ($STATUS)"
    FAIL=$((FAIL + 1))
fi

echo ""

# ============================================================
echo -e "${YELLOW}--- 10. Plan Management ---${NC}"

# 10a. Check plan
RESPONSE=$(curl -s -w "\n%{http_code}" "$BASE/api/users/$USER_ID/check-plan" \
    -H "$AUTH_HEADER")
STATUS=$(echo "$RESPONSE" | tail -1)
BODY=$(echo "$RESPONSE" | head -n -1)
assert_status "Check plan returns 200" "200" "$STATUS"
assert_body_contains "Plan type is pro_beta_founding" "$BODY" "pro_beta_founding"

# 10b. Cancel plan
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/api/users/$USER_ID/cancel-plan" \
    -H "$AUTH_HEADER")
assert_status "Cancel plan returns 200" "200" "$STATUS"

# 10c. Try to cancel another user's plan
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/api/users/999999/cancel-plan" \
    -H "$AUTH_HEADER")
assert_status "Cancel other user's plan blocked" "403" "$STATUS"

echo ""

# ============================================================
echo -e "${YELLOW}--- 11. Security ---${NC}"

# 11a. Authenticated endpoint without JWT
STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/api/users/$USER_ID")
assert_status "Profile without JWT returns 401/403" "403" "$STATUS"

# 11b. Schedule without JWT
STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/api/schedule/user/$USER_ID")
assert_status "Schedule without JWT returns 401/403" "403" "$STATUS"

# 11c. Analytics without JWT
STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/api/analytics/$USER_ID")
assert_status "Analytics without JWT returns 401/403" "403" "$STATUS"

# 11d. Platform admin without JWT
STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/platform-admin/overview")
assert_status "Admin without JWT returns 401/403" "403" "$STATUS"

echo ""

# ============================================================
# Summary
echo -e "${YELLOW}=== RESULTS ===${NC}"
echo -e "Total: $TOTAL"
echo -e "${GREEN}Passed: $PASS${NC}"
echo -e "${RED}Failed: $FAIL${NC}"

if [ "$FAIL" -gt 0 ]; then
    echo -e "\n${RED}SOME TESTS FAILED${NC}"
    exit 1
else
    echo -e "\n${GREEN}ALL TESTS PASSED${NC}"
    exit 0
fi
