import { isValidEmail, isStrongPassword, sanitize } from '../validators';

describe('Validators', () => {
  describe('isValidEmail', () => {
    test('accepts valid emails', () => {
      expect(isValidEmail('test@example.com')).toBe(true);
      expect(isValidEmail('user.name@domain.co')).toBe(true);
      expect(isValidEmail('a@b.io')).toBe(true);
    });

    test('rejects invalid emails', () => {
      expect(isValidEmail('')).toBe(false);
      expect(isValidEmail('notanemail')).toBe(false);
      expect(isValidEmail('@domain.com')).toBe(false);
    });
  });

  describe('isStrongPassword', () => {
    test('accepts passwords with 5+ characters', () => {
      expect(isStrongPassword('12345')).toBe(true);
      expect(isStrongPassword('abcdef')).toBe(true);
    });

    test('rejects short passwords', () => {
      expect(isStrongPassword('1234')).toBe(false);
      expect(isStrongPassword('abc')).toBe(false);
      expect(isStrongPassword('')).toBe(false);
    });
  });

  describe('sanitize', () => {
    test('removes HTML tags', () => {
      const result = sanitize('<script>alert("xss")</script>Hello');
      expect(result).not.toContain('<script>');
      expect(result).toContain('Hello');
    });
  });
});
