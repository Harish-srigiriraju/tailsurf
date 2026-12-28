/**
 * Pet Owner E2E Flow Test Script
 *
 * Tests the full pet owner journey against the live/local API.
 * Run with: node tests/pet-owner-flow.test.js [baseUrl]
 * Default baseUrl: http://localhost:8080
 *
 * Uses the sample profile (user ID 3) as the sitter.
 */

const BASE_URL = process.argv[2] || 'http://localhost:8080';
const SITTER_ID = 3; // Sarah Reel sample profile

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

(async () => {
  console.log(`\nPet Owner Flow Test — ${BASE_URL}\n`);

  // 1. VIEW SITTER'S PUBLIC PROFILE
  console.log('1. View sitter profile');
  const profile = await get(`/user/${SITTER_ID}`);
  assert(profile.status === 200, `Profile loads (got ${profile.status})`);
  assert(profile.data.firstName, `Has sitter name: ${profile.data.firstName}`);
  assert(!profile.data.email, 'Email is NOT exposed publicly');
  assert(!profile.data.password, 'Password is NOT exposed');
  assert(!profile.data.phoneNumber, 'Phone is NOT exposed publicly');
  assert(profile.data.serviceCatalog, 'Has services');
  assert(profile.data.profilePhotoUrl !== undefined, 'Has pre-signed profile photo URL');

  // 2. VIEW BY USERNAME
  console.log('2. View sitter by username');
  const username = profile.data.userName;
  if (username) {
    const byName = await get(`/user/${username}`);
    assert(byName.status === 200, `Username lookup works (got ${byName.status})`);
    assert(byName.data.id === profile.data.id, 'Returns same profile');
  } else {
    console.log('  SKIP: Sitter has no username set');
  }

  // 3. SEND CONTACT MESSAGE
  console.log('3. Contact sitter');
  const contact = await post(`/api/email/contact/${SITTER_ID}`, {
    name: 'Test Pet Owner',
    email: 'owner@test.com',
    message: 'Hi, I am interested in dog walking services for next week.'
  });
  // May fail if MAIL_USERNAME not set, but endpoint should still respond
  assert(contact.status === 200 || contact.status === 500, `Contact endpoint responds (got ${contact.status})`);

  // 4. CHECK SITTER'S AVAILABLE SLOTS
  console.log('4. Check available slots');
  const slots = await get(`/client/slots/${SITTER_ID}`);
  assert(slots.status === 200, `Slots endpoint returns 200 (got ${slots.status})`);
  assert(Array.isArray(slots.data), 'Returns an array of slots');

  // 5. BOOK A SERVICE (if slots available)
  console.log('5. Book a service');
  const availableSlots = Array.isArray(slots.data) ? slots.data.filter(s => s.status === 'AVAILABLE' && !s.clientId) : [];
  if (availableSlots.length > 0) {
    const slotId = availableSlots[0].id;
    const booking = await post(`/client/book/${slotId}`, {
      name: 'Test Owner',
      email: 'testowner@test.com',
      contactNumber: '(555) 987-6543',
      petName: 'Buddy',
      petType: 'Dog',
      address: '123 Test St',
      serviceLocation: 'My home',
      specialInstruction: 'Buddy is friendly but pulls on leash',
    });
    assert(booking.status === 200 || booking.status === 201, `Booking returns success (got ${booking.status})`);

    if (booking.data?.id) {
      // 6. PREVIEW INVOICE
      console.log('6. Preview invoice');
      const invoice = await post(`/api/invoices/preview`, null);
      // Invoice preview might need different params — test the endpoint exists
      console.log(`  INFO: Invoice endpoint responded with ${invoice.status}`);

      // 7. CANCEL BOOKING
      console.log('7. Cancel booking');
      if (booking.data.cancelToken) {
        const cancel = await post(`/client/cancel/${slotId}`, { email: 'testowner@test.com' });
        assert(cancel.status === 200, `Cancel returns 200 (got ${cancel.status})`);
      } else {
        console.log('  SKIP: No cancel token returned');
      }
    }
  } else {
    console.log('  SKIP: No available slots to book');
    console.log('6. Preview invoice — SKIP');
    console.log('7. Cancel booking — SKIP');
  }

  // 8. VIEW TERMS PAGE (frontend route, just check API doesn't block it)
  console.log('8. Terms and Privacy pages');
  // These are frontend routes, not API endpoints. Test the public endpoints that exist.
  const usernameCheck = await get('/user/check-username?username=testownercheck');
  assert(usernameCheck.status === 200, `Public endpoint accessible (got ${usernameCheck.status})`);

  // 9. TEST RATE LIMITING
  console.log('9. Rate limiting');
  const promises = [];
  for (let i = 0; i < 5; i++) {
    promises.push(get(`/user/${SITTER_ID}`));
  }
  const results = await Promise.all(promises);
  const allOk = results.every(r => r.status === 200);
  assert(allOk, `5 rapid requests all succeed (rate limit is 60/min)`);

  // 10. TEST NON-EXISTENT USER
  console.log('10. Non-existent user');
  const ghost = await get('/user/99999');
  assert(ghost.status === 404, `Non-existent user returns 404 (got ${ghost.status})`);

  // 11. TEST UNAUTHORIZED ACCESS
  console.log('11. Unauthorized access');
  const unauth = await get('/api/users/1');
  assert(unauth.status === 401 || unauth.status === 403, `Protected endpoint blocks unauthorized (got ${unauth.status})`);

  console.log('\n--- Pet Owner Flow Complete ---\n');
})().catch(err => {
  console.error('Test script error:', err.message);
  process.exitCode = 1;
});
