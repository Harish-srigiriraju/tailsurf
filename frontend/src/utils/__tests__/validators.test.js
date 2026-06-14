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

    test('removes angle brackets', () => {
      expect(sanitize('<div>text</div>')).not.toContain('<');
      expect(sanitize('<div>text</div>')).not.toContain('>');
    });

    test('removes double quotes', () => {
      expect(sanitize('say "hello"')).not.toContain('"');
    });

    test('removes single quotes', () => {
      expect(sanitize("it's fine")).not.toContain("'");
    });

    test('removes forward slashes', () => {
      expect(sanitize('path/to/file')).not.toContain('/');
    });

    test('preserves alphanumeric text', () => {
      expect(sanitize('Hello World 123')).toBe('Hello World 123');
    });

    test('handles empty string', () => {
      expect(sanitize('')).toBe('');
    });
  });

  describe('isValidEmail — additional cases', () => {
    test('rejects email with spaces', () => {
      expect(isValidEmail('user @example.com')).toBe(false);
    });

    test('rejects plain text', () => {
      expect(isValidEmail('justtext')).toBe(false);
    });

    test('accepts email with plus sign', () => {
      expect(isValidEmail('user+tag@example.com')).toBe(true);
    });

    test('accepts email with dots in local part', () => {
      expect(isValidEmail('first.last@example.com')).toBe(true);
    });

    test('rejects missing local part', () => {
      expect(isValidEmail('@example.com')).toBe(false);
    });

    test('rejects missing domain', () => {
      expect(isValidEmail('user@')).toBe(false);
    });
  });

  describe('isStrongPassword — additional cases', () => {
    test('accepts exactly 5 characters', () => {
      expect(isStrongPassword('abcde')).toBe(true);
    });

    test('accepts long password', () => {
      expect(isStrongPassword('aVeryLongPasswordWithNumbers123!')).toBe(true);
    });

    test('rejects 4 characters', () => {
      expect(isStrongPassword('abcd')).toBe(false);
    });

    test('rejects single character', () => {
      expect(isStrongPassword('a')).toBe(false);
    });

    test('accepts password with special characters', () => {
      expect(isStrongPassword('p@ss!')).toBe(true);
    });
  });
});
