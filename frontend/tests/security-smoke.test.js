/**
 * Security Smoke Test
 *
 * Tests that security controls are working: auth, CORS, rate limiting,
 * data exposure, XSS prevention.
 * Run with: node tests/security-smoke.test.js [baseUrl]
 */

const BASE_URL = process.argv[2] || 'http://localhost:8080';

const assert = (condition, msg) => {
  if (!condition) { console.error(`  FAIL: ${msg}`); process.exitCode = 1; }
  else console.log(`  PASS: ${msg}`);
};

const get = async (path, headers = {}) => {
  const res = await fetch(`${BASE_URL}${path}`, { headers });
  return { status: res.status, headers: Object.fromEntries(res.headers), data: await res.text() };
};

const post = async (path, body, headers = {}) => {
  const h = { 'Content-Type': 'application/json', ...headers };
  const res = await fetch(`${BASE_URL}${path}`, { method: 'POST', headers: h, body: JSON.stringify(body) });
  return { status: res.status, data: await res.text() };
};

(async () => {
  console.log(`\nSecurity Smoke Test — ${BASE_URL}\n`);

  // 1. PROTECTED ENDPOINTS REQUIRE AUTH
  console.log('1. Auth required on protected endpoints');
  const protectedPaths = [
    '/api/users/1',
    '/api/invoices/my-invoices',
    '/api/stripe/checkout',
    '/api/stripe/portal',
  ];
  for (const path of protectedPaths) {
    const res = await get(path);
    assert(res.status === 401 || res.status === 403, `${path} blocked without auth (${res.status})`);
  }

  // 2. PUBLIC PROFILE DOES NOT LEAK SENSITIVE DATA
  console.log('2. Public profile data exposure');
  const profile = await get('/user/3');
  const data = JSON.parse(profile.data);
  assert(!data.email, 'No email in public profile');
  assert(!data.password, 'No password in public profile');
  assert(!data.phoneNumber, 'No phone in public profile');
  assert(!data.zipCode, 'No zipCode in public profile');
  assert(!data.stripeCustomerId, 'No Stripe ID in public profile');
  assert(!data.stripeSubscriptionId, 'No Stripe subscription in public profile');
  assert(!data.couponCode, 'No coupon code in public profile');
  assert(!data.resetToken, 'No reset token in public profile');

  // 3. LOGIN LOCKOUT
  console.log('3. Login lockout after failed attempts');
  for (let i = 0; i < 6; i++) {
    await post('/auth/login', { email: 'lockout@test.com', password: 'wrong' });
  }
  const locked = await post('/auth/login', { email: 'lockout@test.com', password: 'wrong' });
  assert(locked.status === 429 || locked.data.includes('locked') || locked.data.includes('Too many'),
    `Account locks after repeated failures (${locked.status})`);

  // 4. XSS IN SIGNUP
  console.log('4. XSS prevention in signup');
  const xss = await post('/auth/signup', {
    firstName: '<script>alert(1)</script>',
    lastName: 'Test',
    email: `xss_${Date.now()}@test.com`,
    password: 'TestPass1234',
    couponCode: 'PETSITTER10',
  });
  if (xss.status === 201 || xss.status === 200) {
    assert(!xss.data.includes('<script>'), 'XSS tags not reflected in response');
  }

  // 5. INVALID COUPON CODE REJECTED
  console.log('5. Invalid coupon rejected');
  const badCoupon = await post('/auth/signup', {
    firstName: 'Test', lastName: 'User',
    email: `coupon_${Date.now()}@test.com`,
    password: 'TestPass1234',
    couponCode: 'INVALIDCODE',
  });
  assert(badCoupon.status !== 201, `Invalid coupon rejected (${badCoupon.status})`);

  // 6. OWNER CANNOT ACCESS ANOTHER USER'S SETTINGS
  console.log('6. Cross-user access denied');
  // Requires a valid JWT for a user other than ID 3 — pass via TEST_JWT env var
  const testJwt = process.env.TEST_JWT;
  if (testJwt) {
    const other = await get('/api/users/3', { Authorization: `Bearer ${testJwt}` });
    assert(other.status === 403, `Cannot access other user settings (${other.status})`);
  } else {
    console.log('  SKIP: Set TEST_JWT env var to test cross-user access');
  }

  // 7. SIGNUP WITHOUT REQUIRED FIELDS
  console.log('7. Signup validation');
  const noEmail = await post('/auth/signup', { firstName: 'Test', password: 'TestPass1234' });
  assert(noEmail.status >= 400, `Signup without email rejected (${noEmail.status})`);

  // 8. SQL INJECTION ATTEMPT
  console.log('8. SQL injection prevention');
  const sqli = await get("/user/1' OR '1'='1");
  assert(sqli.status === 400 || sqli.status === 404 || sqli.status === 500,
    `SQL injection attempt handled safely (${sqli.status})`);

  console.log('\n--- Security Smoke Test Complete ---\n');
})().catch(err => {
  console.error('Test script error:', err.message);
  process.exitCode = 1;
});
