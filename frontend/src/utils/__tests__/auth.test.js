import { isAuthenticated } from '../auth';

describe('isAuthenticated', () => {
  afterEach(() => sessionStorage.clear());

  test('returns false when no token', () => {
    expect(isAuthenticated()).toBe(false);
  });

  test('returns true when token exists', () => {
    sessionStorage.setItem('jwt_token', 'some-token');
    expect(isAuthenticated()).toBe(true);
  });

  test('returns false after clearing session', () => {
    sessionStorage.setItem('jwt_token', 'some-token');
    sessionStorage.clear();
    expect(isAuthenticated()).toBe(false);
  });

  test('returns false when token is empty string', () => {
    sessionStorage.setItem('jwt_token', '');
    expect(isAuthenticated()).toBe(false);
  });

  test('returns true for any non-empty token value', () => {
    sessionStorage.setItem('jwt_token', 'abc123');
    expect(isAuthenticated()).toBe(true);
  });

  test('returns false after removing only the jwt_token key', () => {
    sessionStorage.setItem('jwt_token', 'valid-token');
    sessionStorage.setItem('userId', '1');
    sessionStorage.removeItem('jwt_token');
    expect(isAuthenticated()).toBe(false);
  });

  test('is not affected by other session keys', () => {
    sessionStorage.setItem('userId', '1');
    sessionStorage.setItem('userName', 'Test');
    expect(isAuthenticated()).toBe(false);
  });
});
