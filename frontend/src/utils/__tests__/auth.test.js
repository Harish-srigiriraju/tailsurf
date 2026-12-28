import { isAuthenticated } from '../auth';

const makeJwt = (payload) => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = btoa(JSON.stringify(payload));
  return `${header}.${body}.fake-signature`;
};

describe('isAuthenticated', () => {
  afterEach(() => sessionStorage.clear());

  test('returns false when no token', () => {
    expect(isAuthenticated()).toBe(false);
  });

  test('returns true for valid non-expired JWT', () => {
    const token = makeJwt({ sub: 'user@test.com', exp: Math.floor(Date.now() / 1000) + 3600 });
    sessionStorage.setItem('jwt_token', token);
    expect(isAuthenticated()).toBe(true);
  });

  test('returns false for expired JWT', () => {
    const token = makeJwt({ sub: 'user@test.com', exp: Math.floor(Date.now() / 1000) - 3600 });
    sessionStorage.setItem('jwt_token', token);
    expect(isAuthenticated()).toBe(false);
  });

  test('returns true for JWT without exp claim', () => {
    const token = makeJwt({ sub: 'user@test.com' });
    sessionStorage.setItem('jwt_token', token);
    expect(isAuthenticated()).toBe(true);
  });

  test('returns false after clearing session', () => {
    const token = makeJwt({ sub: 'user@test.com', exp: Math.floor(Date.now() / 1000) + 3600 });
    sessionStorage.setItem('jwt_token', token);
    sessionStorage.clear();
    expect(isAuthenticated()).toBe(false);
  });

  test('returns false when token is empty string', () => {
    sessionStorage.setItem('jwt_token', '');
    expect(isAuthenticated()).toBe(false);
  });

  test('returns false for malformed token (not a JWT)', () => {
    sessionStorage.setItem('jwt_token', 'not-a-jwt');
    expect(isAuthenticated()).toBe(false);
  });

  test('returns false for token with invalid base64', () => {
    sessionStorage.setItem('jwt_token', 'header.!!!invalid!!!.sig');
    expect(isAuthenticated()).toBe(false);
  });

  test('clears sessionStorage when token is expired', () => {
    const token = makeJwt({ sub: 'user@test.com', exp: Math.floor(Date.now() / 1000) - 100 });
    sessionStorage.setItem('jwt_token', token);
    sessionStorage.setItem('userId', '5');
    isAuthenticated();
    expect(sessionStorage.getItem('jwt_token')).toBeNull();
    expect(sessionStorage.getItem('userId')).toBeNull();
  });

  test('is not affected by other session keys', () => {
    sessionStorage.setItem('userId', '1');
    sessionStorage.setItem('userName', 'Test');
    expect(isAuthenticated()).toBe(false);
  });
});
