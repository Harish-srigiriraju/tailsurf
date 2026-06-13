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
});
