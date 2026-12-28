import { isValidEmail, isStrongPassword, sanitize, phoneRegex } from '../validators';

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

    test('rejects email with spaces', () => {
      expect(isValidEmail('user @example.com')).toBe(false);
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

    test('rejects single-char TLD', () => {
      expect(isValidEmail('user@domain.c')).toBe(false);
    });
  });

  describe('isStrongPassword', () => {
    test('accepts strong password with uppercase, lowercase, and number', () => {
      expect(isStrongPassword('TailSurf2026')).toBe(true);
      expect(isStrongPassword('Password1')).toBe(true);
      expect(isStrongPassword('aB345678')).toBe(true);
    });

    test('rejects password shorter than 8 characters', () => {
      expect(isStrongPassword('Ab1cde')).toBe(false);
      expect(isStrongPassword('aB1')).toBe(false);
      expect(isStrongPassword('')).toBe(false);
    });

    test('rejects password without uppercase', () => {
      expect(isStrongPassword('password123')).toBe(false);
    });

    test('rejects password without lowercase', () => {
      expect(isStrongPassword('PASSWORD123')).toBe(false);
    });

    test('rejects password without numbers', () => {
      expect(isStrongPassword('PasswordOnly')).toBe(false);
    });

    test('accepts long password with special characters', () => {
      expect(isStrongPassword('P@ssw0rd!2026')).toBe(true);
    });

    test('accepts exactly 8 characters', () => {
      expect(isStrongPassword('Abcde1fg')).toBe(true);
    });
  });

  describe('phoneRegex', () => {
    test('accepts valid phone format', () => {
      expect(phoneRegex.test('(123) 456-7890')).toBe(true);
      expect(phoneRegex.test('(123)456-7890')).toBe(true);
    });

    test('rejects invalid phone formats', () => {
      expect(phoneRegex.test('123-456-7890')).toBe(false);
      expect(phoneRegex.test('1234567890')).toBe(false);
      expect(phoneRegex.test('(12) 345-6789')).toBe(false);
      expect(phoneRegex.test('')).toBe(false);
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
});
