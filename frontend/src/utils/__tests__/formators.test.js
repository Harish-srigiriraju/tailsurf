import { formatPhoneNumber, formatHeader, formatTimer } from '../formators';

describe('formatPhoneNumber', () => {
  test('formats 10 digits into (xxx) xxx-xxxx', () => {
    expect(formatPhoneNumber('1234567890')).toBe('(123) 456-7890');
  });

  test('formats partial input — 3 digits', () => {
    expect(formatPhoneNumber('123')).toBe('(123) ');
  });

  test('formats partial input — 6 digits', () => {
    expect(formatPhoneNumber('123456')).toBe('(123) 456-');
  });

  test('strips non-digit characters before formatting', () => {
    expect(formatPhoneNumber('(123) 456-7890')).toBe('(123) 456-7890');
  });

  test('handles empty string', () => {
    expect(formatPhoneNumber('')).toBe('');
  });

  test('handles string with only non-digit chars', () => {
    expect(formatPhoneNumber('abc')).toBe('');
  });

  test('formats single digit', () => {
    expect(formatPhoneNumber('1')).toBe('(1');
  });

  test('formats 5 digits', () => {
    expect(formatPhoneNumber('12345')).toBe('(123) 45');
  });
});

describe('formatHeader', () => {
  test('formats ISO date string', () => {
    const result = formatHeader('2026-06-15T10:00:00Z');
    // toLocaleDateString output varies by locale/TZ, but should contain month and year
    expect(result).toContain('2026');
    expect(result.length).toBeGreaterThan(0);
  });

  test('formats YYYY-MM-DD date string', () => {
    const result = formatHeader('2026-01-15');
    expect(result).toContain('January');
    expect(result).toContain('15');
    expect(result).toContain('2026');
  });

  test('returns empty string for null input', () => {
    expect(formatHeader(null)).toBe('');
  });

  test('returns empty string for undefined input', () => {
    expect(formatHeader(undefined)).toBe('');
  });

  test('returns empty string for empty string input', () => {
    expect(formatHeader('')).toBe('');
  });

  test('returns empty string for invalid date string', () => {
    expect(formatHeader('not-a-date')).toBe('');
  });

  test('formats a date in December correctly', () => {
    const result = formatHeader('2026-12-25');
    expect(result).toContain('December');
    expect(result).toContain('25');
  });
});

describe('formatTimer', () => {
  test('formats ISO time string to readable time', () => {
    const result = formatTimer('2026-06-15T14:30:00');
    // Should produce something like "2:30 PM" in en-US locale
    expect(result).toMatch(/\d{1,2}:\d{2}\s?(AM|PM)/i);
  });

  test('formats midnight correctly', () => {
    const result = formatTimer('2026-06-15T00:00:00');
    expect(result).toMatch(/12:00\s?AM/i);
  });

  test('formats noon correctly', () => {
    const result = formatTimer('2026-06-15T12:00:00');
    expect(result).toMatch(/12:00\s?PM/i);
  });

  test('returns a non-empty string for valid input', () => {
    const result = formatTimer('2026-06-15T09:15:00');
    expect(result.length).toBeGreaterThan(0);
  });
});
