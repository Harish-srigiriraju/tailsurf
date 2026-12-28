/**
 * Pet Sitter E2E Flow Test Script
 *
 * Tests the full sitter journey against the live/local API.
 * Run with: node tests/pet-sitter-flow.test.js [baseUrl]
 * Default baseUrl: http://localhost:8080
 *
 * This is a smoke test that exercises every critical API endpoint
 * a pet sitter would hit during onboarding.
 */

const BASE_URL = process.argv[2] || 'http://localhost:8080';

const assert = (condition, msg) => {
  if (!condition) { console.error(`  FAIL: ${msg}`); process.exitCode = 1; }
  else console.log(`  PASS: ${msg}`);
};

const post = async (path, body, token) => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${BASE_URL}${path}`, { method: 'POST', headers, body: JSON.stringify(body) });
  return { status: res.status, data: await res.text().then(t => { try { return JSON.parse(t); } catch { return t; } }) };
};

const get = async (path, token) => {
  const headers = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${BASE_URL}${path}`, { headers });
  return { status: res.status, data: await res.text().then(t => { try { return JSON.parse(t); } catch { return t; } }) };
};

const put = async (path, body, token) => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${BASE_URL}${path}`, { method: 'PUT', headers, body: JSON.stringify(body) });
  return { status: res.status, data: await res.text().then(t => { try { return JSON.parse(t); } catch { return t; } }) };
};

const uniqueEmail = () => `testsitter_${Date.now()}@test.tailsurf.com`;

(async () => {
  console.log(`\nPet Sitter Flow Test — ${BASE_URL}\n`);

  const email = uniqueEmail();
  const password = 'TestPass1234';
  let token, userId;

  // 1. SIGNUP
  console.log('1. Signup');
  const signup = await post('/auth/signup', {
    firstName: 'Test', lastName: 'Sitter', email, password, couponCode: 'PETSITTER10'
  });
  assert(signup.status === 201 || signup.status === 200, `Signup returns success (got ${signup.status})`);

  // 2. LOGIN
  console.log('2. Login');
  const login = await post('/auth/login', { email, password });
  assert(login.status === 200, `Login returns 200 (got ${login.status})`);
  assert(login.data.token || login.data.jwt, 'Login returns a token');
  token = login.data.token || login.data.jwt;
  userId = login.data.userId;
  assert(userId, `Got userId: ${userId}`);

  // 3. CHECK PLAN
  console.log('3. Check plan');
  const plan = await get(`/api/users/${userId}/check-plan`, token);
  assert(plan.status === 200, `Check plan returns 200 (got ${plan.status})`);
  assert(plan.data.planType === 'pro_beta_founding', `Plan is pro_beta_founding (got ${plan.data.planType})`);

  // 4. UPDATE PROFILE
  console.log('4. Update profile');
  const profile = await put(`/api/users/${userId}`, {
    firstName: 'Test', lastName: 'Sitter',
    bio: 'Professional pet sitter with 5 years of experience.',
    city: 'New York', state: 'NY', zipCode: '10001',
    phoneNumber: '(555) 123-4567',
    userName: `testsitter${Date.now()}`,
    serviceCatalog: [
      { serviceName: 'Dog Walking', price: 25, priceType: 'THIRTY_MIN' },
      { serviceName: 'Overnight Stay', price: 55, priceType: 'Night' },
    ],
    testimonials: [{ customerName: 'Jane D.', testimonial: 'Great with our dog!' }],
    socialMediaUrls: { instagram: 'https://instagram.com/testsitter', facebook: '', tiktok: '' },
  }, token);
  assert(profile.status === 200, `Profile update returns 200 (got ${profile.status})`);

  // 5. GET PUBLIC PROFILE
  console.log('5. Public profile');
  const pub = await get(`/user/${userId}`);
  assert(pub.status === 200, `Public profile returns 200 (got ${pub.status})`);
  assert(pub.data.firstName === 'Test', 'Public profile has correct name');
  assert(pub.data.bio, 'Public profile has bio');
  assert(!pub.data.email, 'Public profile does NOT expose email');
  assert(!pub.data.phoneNumber, 'Public profile does NOT expose phone');
  assert(!pub.data.zipCode, 'Public profile does NOT expose zip code');
  assert(pub.data.serviceCatalog?.length === 2, `Has 2 services (got ${pub.data.serviceCatalog?.length})`);
  assert(pub.data.profilePhotoUrl !== undefined, 'Response includes profilePhotoUrl field');
  assert(pub.data.photoGalleryUrls !== undefined, 'Response includes photoGalleryUrls field');

  // 6. CREATE AVAILABILITY SLOT
  console.log('6. Create availability slot');
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dateStr = tomorrow.toISOString().split('T')[0];
  const slot = await post(`/client/slots/${userId}`, {
    startTime: `${dateStr}T00:00:00`,
    endTime: `${dateStr}T23:00:00`,
    status: 'AVAILABLE',
    additionalStatus: 'AVAILABLE',
    timeZone: 'America/New_York',
    bookingSource: 'OWNER',
    userProfileId: userId,
  }, token);
  assert(slot.status === 200 || slot.status === 201, `Slot creation returns success (got ${slot.status})`);

  // 7. FETCH SLOTS
  console.log('7. Fetch slots');
  const slots = await get(`/client/slots/${userId}`, token);
  assert(slots.status === 200, `Fetch slots returns 200 (got ${slots.status})`);

  // 8. CHECK USERNAME AVAILABILITY
  console.log('8. Username check');
  const usernameCheck = await get('/user/check-username?username=testsitter_available_12345');
  assert(usernameCheck.status === 200, `Username check returns 200 (got ${usernameCheck.status})`);
  assert(usernameCheck.data.taken === false, 'Available username shows as not taken');

  // 9. SETTINGS — GET USER (authenticated)
  console.log('9. Authenticated user fetch');
  const authUser = await get(`/api/users/${userId}`, token);
  assert(authUser.status === 200, `Auth user fetch returns 200 (got ${authUser.status})`);
  assert(authUser.data.email === email, 'Auth fetch returns email');

  // 10. ANALYTICS — TRACK VIEW
  console.log('10. Analytics tracking');
  const analytics = await post(`/api/analytics/view/${userId}`, {});
  assert(analytics.status === 200 || analytics.status === 201 || analytics.status === 204, `Analytics returns success (got ${analytics.status})`);

  console.log('\n--- Pet Sitter Flow Complete ---\n');
})().catch(err => {
  console.error('Test script error:', err.message);
  process.exitCode = 1;
});
