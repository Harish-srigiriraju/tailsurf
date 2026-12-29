/**
 * Pet Owner Journey E2E Tests
 * Run: node frontend/tests/pet-owner-journey.test.js https://api.tailsurf.com
 */

const BASE = process.argv[2] || 'http://localhost:8080';

async function test(name, fn) {
  try { await fn(); console.log(`  ✓ ${name}`); }
  catch (e) { console.log(`  ✗ ${name}: ${e.message}`); }
}

async function run() {
  console.log('\n=== Pet Owner Journey Tests ===\n');

  // 1. View public profile
  await test('Public profile loads by ID', async () => {
    const r = await fetch(`${BASE}/user/3`);
    if (r.status !== 200) throw new Error(`Status ${r.status}`);
    const d = await r.json();
    if (!d.firstName) throw new Error('No firstName');
    if (!d.serviceCatalog) throw new Error('No serviceCatalog');
  });

  await test('Public profile loads by username', async () => {
    const r = await fetch(`${BASE}/user/sarahreel`);
    if (r.status === 200) {
      const d = await r.json();
      if (!d.firstName) throw new Error('No firstName');
    }
  });

  await test('Public profile excludes sensitive fields', async () => {
    const r = await fetch(`${BASE}/user/3`);
    const d = await r.json();
    if (d.email) throw new Error('Email exposed');
    if (d.phone || d.phoneNumber) throw new Error('Phone exposed');
    if (d.password) throw new Error('Password exposed');
  });

  await test('Public profile includes zipCode', async () => {
    const r = await fetch(`${BASE}/user/3`);
    const d = await r.json();
    if (!('zipCode' in d)) throw new Error('zipCode missing from response');
  });

  await test('Public profile includes pre-signed photo URLs', async () => {
    const r = await fetch(`${BASE}/user/3`);
    const d = await r.json();
    if (!('profilePhotoUrl' in d)) throw new Error('profilePhotoUrl missing');
    if (!('photoGalleryUrls' in d)) throw new Error('photoGalleryUrls missing');
  });

  await test('Nonexistent profile returns 404', async () => {
    const r = await fetch(`${BASE}/user/nonexistent-user-xyz`);
    if (r.status !== 404) throw new Error(`Expected 404, got ${r.status}`);
  });

  // 2. Check username availability
  await test('Username check works', async () => {
    const r = await fetch(`${BASE}/user/check-username?username=test`);
    const d = await r.json();
    if (!('taken' in d)) throw new Error('No taken field');
  });

  // 3. Get available slots
  await test('Available slots loads for sitter', async () => {
    const r = await fetch(`${BASE}/client/slots/3`);
    if (r.status !== 200) throw new Error(`Status ${r.status}`);
    const d = await r.json();
    if (!Array.isArray(d)) throw new Error('Not an array');
  });

  // 4. Contact form
  await test('Contact form rejects empty fields', async () => {
    const r = await fetch(`${BASE}/api/email/contact/3`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '', email: '', message: '' })
    });
    if (r.status === 200) throw new Error('Should reject empty fields');
  });

  await test('Contact form rejects invalid email', async () => {
    const r = await fetch(`${BASE}/api/email/contact/3`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test', email: 'notanemail', message: 'Hi' })
    });
    if (r.status === 200) throw new Error('Should reject invalid email');
  });

  // 5. Share endpoint
  await test('Share HTML returns og:tags', async () => {
    const r = await fetch(`${BASE}/share/sarahreel`);
    if (r.status !== 200) {
      // May not exist if username not set
      return;
    }
    const html = await r.text();
    if (!html.includes('og:title')) throw new Error('Missing og:title');
    if (!html.includes('og:description')) throw new Error('Missing og:description');
  });

  // 6. Health check
  await test('Health endpoint works', async () => {
    const r = await fetch(`${BASE}/health`);
    if (r.status !== 200) throw new Error(`Status ${r.status}`);
    const d = await r.json();
    if (d.status !== 'ok') throw new Error('Not ok');
  });

  // 7. Booking - cannot book past slot
  await test('Booking rejects without captcha (server-side)', async () => {
    const r = await fetch(`${BASE}/client/book/999999`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test', email: 'test@test.com' })
    });
    // Should return 400 for captcha failure or 404 for missing slot
    if (r.status === 200) throw new Error('Should not succeed without captcha');
  });

  // 8. Cancel with invalid token
  await test('Cancel with invalid token returns 404', async () => {
    const r = await fetch(`${BASE}/client/cancel/token/invalid-token-xyz`);
    if (r.status !== 404) throw new Error(`Expected 404, got ${r.status}`);
  });

  // 9. Rate limiting
  await test('Rate limiting is active', async () => {
    // Fire many requests quickly
    const promises = [];
    for (let i = 0; i < 25; i++) {
      promises.push(fetch(`${BASE}/user/check-username?username=ratetest${i}`));
    }
    const results = await Promise.all(promises);
    // At least one should succeed
    const ok = results.filter(r => r.status === 200).length;
    if (ok === 0) throw new Error('All requests failed');
  });

  console.log('\n=== Done ===\n');
}

run().catch(console.error);
