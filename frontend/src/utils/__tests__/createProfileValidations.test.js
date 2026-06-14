import { validateTabFields } from '../formValidations/createProfileValidations';

describe('Profile Validation', () => {
  const emptyProfile = {
    profilePic: null,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    state: '',
    zipCode: '',
    bio: '',
    services: [],
    photoGallery: [],
    testimonials: [
      { testimonial: '', customerName: '' },
      { testimonial: '', customerName: '' },
      { testimonial: '', customerName: '' },
    ],
    socialMediaUrls: { instagram: '', facebook: '', rover: '' },
  };

  describe('Tab 0 - Personal Info', () => {
    test('requires profile photo', () => {
      const errors = validateTabFields(0, emptyProfile);
      expect(errors).toContain('Profile photo is required.');
    });

    test('requires first name', () => {
      const errors = validateTabFields(0, emptyProfile);
      expect(errors).toContain('First name is required.');
    });

    test('requires email', () => {
      const errors = validateTabFields(0, emptyProfile);
      expect(errors).toContain('Email is required.');
    });

    test('passes with all fields filled', () => {
      const valid = {
        ...emptyProfile,
        profilePic: 'photo.jpg',
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        phone: '(123) 456-7890',
        city: 'Austin',
        state: 'TX',
        zipCode: '78701',
      };
      const errors = validateTabFields(0, valid);
      expect(errors).toHaveLength(0);
    });
  });

  describe('Tab 1 - Services', () => {
    test('requires at least one service', () => {
      const errors = validateTabFields(1, emptyProfile);
      expect(errors).toContain('At least one service must be selected.');
    });

    test('passes with one service', () => {
      const valid = { ...emptyProfile, services: [{ serviceName: 'Walk', price: 25, priceType: 'THIRTY_MIN' }] };
      const errors = validateTabFields(1, valid);
      expect(errors).toHaveLength(0);
    });
  });

  describe('Tab 2 - Photos', () => {
    test('requires at least 4 photos', () => {
      const errors = validateTabFields(2, emptyProfile);
      expect(errors).toContain('Upload at least 4 photos.');
    });

    test('passes with 4 photos', () => {
      const valid = { ...emptyProfile, photoGallery: ['a', 'b', 'c', 'd'] };
      const errors = validateTabFields(2, valid);
      expect(errors).toHaveLength(0);
    });
  });

  describe('Tab 3 - Testimonials', () => {
    test('testimonials are optional', () => {
      const errors = validateTabFields(3, emptyProfile);
      expect(errors).toHaveLength(0);
    });
  });

  describe('Tab 4 - Social Media', () => {
    test('requires at least one social profile', () => {
      const errors = validateTabFields(4, emptyProfile);
      expect(errors).toContain('Provide at least one social media profile.');
    });

    test('passes with one social link', () => {
      const valid = { ...emptyProfile, socialMediaUrls: { instagram: 'https://instagram.com/test', facebook: '', tiktok: '' } };
      const errors = validateTabFields(4, valid);
      expect(errors).toHaveLength(0);
    });
  });

  /* ────────────────────────── Additional coverage ────────────────────────── */

  describe('Tab 0 - Email format validation', () => {
    const base = {
      ...emptyProfile,
      profilePic: 'photo.jpg',
      firstName: 'Test',
      lastName: 'User',
      phone: '(123) 456-7890',
      city: 'Austin',
      state: 'TX',
      zipCode: '78701',
    };

    test('rejects email without @', () => {
      const errors = validateTabFields(0, { ...base, email: 'invalidemail' });
      expect(errors).toContain('Enter a valid email address.');
    });

    test('rejects email without domain', () => {
      const errors = validateTabFields(0, { ...base, email: 'user@' });
      expect(errors).toContain('Enter a valid email address.');
    });

    test('rejects email without TLD', () => {
      const errors = validateTabFields(0, { ...base, email: 'user@domain' });
      expect(errors).toContain('Enter a valid email address.');
    });

    test('accepts valid standard email', () => {
      const errors = validateTabFields(0, { ...base, email: 'user@example.com' });
      expect(errors).not.toContain('Enter a valid email address.');
    });

    test('accepts valid email with subdomain', () => {
      const errors = validateTabFields(0, { ...base, email: 'user@mail.example.co.uk' });
      expect(errors).not.toContain('Enter a valid email address.');
    });
  });

  describe('Tab 0 - Phone number format validation', () => {
    const base = {
      ...emptyProfile,
      profilePic: 'photo.jpg',
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      city: 'Austin',
      state: 'TX',
      zipCode: '78701',
    };

    test('rejects phone without parentheses', () => {
      const errors = validateTabFields(0, { ...base, phone: '1234567890' });
      expect(errors).toContain('Enter a valid number in format (123) 298-3434');
    });

    test('rejects phone with wrong format', () => {
      const errors = validateTabFields(0, { ...base, phone: '123-456-7890' });
      expect(errors).toContain('Enter a valid number in format (123) 298-3434');
    });

    test('rejects empty phone', () => {
      const errors = validateTabFields(0, { ...base, phone: '' });
      expect(errors).toContain('Contact number is required');
    });

    test('accepts valid phone (xxx) xxx-xxxx', () => {
      const errors = validateTabFields(0, { ...base, phone: '(123) 456-7890' });
      expect(errors).not.toContain('Enter a valid number in format (123) 298-3434');
    });
  });

  describe('Tab 0 - ZIP code validation', () => {
    const base = {
      ...emptyProfile,
      profilePic: 'photo.jpg',
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      phone: '(123) 456-7890',
      city: 'Austin',
      state: 'TX',
    };

    test('rejects empty zip code', () => {
      const errors = validateTabFields(0, { ...base, zipCode: '' });
      expect(errors).toContain('Zip Code is required.');
    });

    test('rejects too-short zip code', () => {
      const errors = validateTabFields(0, { ...base, zipCode: '123' });
      expect(errors).toContain('Enter a valid ZIP code (e.g., 12345 or 12345-6789).');
    });

    test('rejects letters in zip code', () => {
      const errors = validateTabFields(0, { ...base, zipCode: 'ABCDE' });
      expect(errors).toContain('Enter a valid ZIP code (e.g., 12345 or 12345-6789).');
    });

    test('accepts 5-digit zip code', () => {
      const errors = validateTabFields(0, { ...base, zipCode: '78701' });
      expect(errors).toHaveLength(0);
    });

    test('accepts ZIP+4 format', () => {
      const errors = validateTabFields(0, { ...base, zipCode: '78701-1234' });
      expect(errors).toHaveLength(0);
    });
  });

  describe('Tab 0 - All required fields', () => {
    test('returns all errors for completely empty profile', () => {
      const errors = validateTabFields(0, emptyProfile);
      expect(errors).toContain('Profile photo is required.');
      expect(errors).toContain('First name is required.');
      expect(errors).toContain('Last name is required.');
      expect(errors).toContain('Email is required.');
      expect(errors).toContain('City is required.');
      expect(errors).toContain('State is required.');
      expect(errors).toContain('Zip Code is required.');
    });
  });

  describe('Tab 1 - Service required', () => {
    test('rejects empty services array', () => {
      const errors = validateTabFields(1, { ...emptyProfile, services: [] });
      expect(errors).toContain('At least one service must be selected.');
    });

    test('rejects null services', () => {
      const errors = validateTabFields(1, { ...emptyProfile, services: null });
      expect(errors).toContain('At least one service must be selected.');
    });
  });

  describe('Tab 2 - Photos required', () => {
    test('rejects 3 photos', () => {
      const errors = validateTabFields(2, { ...emptyProfile, photoGallery: ['a', 'b', 'c'] });
      expect(errors).toContain('Upload at least 4 photos.');
    });

    test('rejects 0 photos', () => {
      const errors = validateTabFields(2, { ...emptyProfile, photoGallery: [] });
      expect(errors).toContain('Upload at least 4 photos.');
    });

    test('accepts exactly 4 photos', () => {
      const errors = validateTabFields(2, { ...emptyProfile, photoGallery: ['a', 'b', 'c', 'd'] });
      expect(errors).toHaveLength(0);
    });

    test('accepts more than 4 photos', () => {
      const errors = validateTabFields(2, { ...emptyProfile, photoGallery: ['a', 'b', 'c', 'd', 'e'] });
      expect(errors).toHaveLength(0);
    });
  });

  describe('Tab 4 - Social media URL validation', () => {
    const baseSocial = (overrides) => ({
      ...emptyProfile,
      socialMediaUrls: { instagram: '', facebook: '', tiktok: '', ...overrides },
    });

    test('accepts valid instagram URL', () => {
      const errors = validateTabFields(4, baseSocial({ instagram: 'https://instagram.com/petreach' }));
      expect(errors).toHaveLength(0);
    });

    test('accepts valid instagram URL with www', () => {
      const errors = validateTabFields(4, baseSocial({ instagram: 'https://www.instagram.com/petreach' }));
      expect(errors).toHaveLength(0);
    });

    test('rejects invalid instagram URL', () => {
      const errors = validateTabFields(4, baseSocial({ instagram: 'https://notinstagram.com/test' }));
      expect(errors).toContain('Instagram link must be a valid instagram.com URL');
    });

    test('accepts valid facebook URL', () => {
      const errors = validateTabFields(4, baseSocial({ facebook: 'https://facebook.com/petreach' }));
      expect(errors).toHaveLength(0);
    });

    test('rejects invalid facebook URL', () => {
      const errors = validateTabFields(4, baseSocial({ facebook: 'https://fakebook.com/test' }));
      expect(errors).toContain('Facebook link must be a valid facebook.com URL');
    });

    test('accepts valid tiktok URL', () => {
      const errors = validateTabFields(4, baseSocial({ tiktok: 'https://tiktok.com/@petreach' }));
      expect(errors).toHaveLength(0);
    });

    test('rejects invalid tiktok URL', () => {
      const errors = validateTabFields(4, baseSocial({ tiktok: 'https://youtube.com/petreach' }));
      expect(errors).toContain('TikTok link must be a valid tiktok.com URL');
    });

    test('empty social URLs are not validated for format', () => {
      // only the "at least one" error should appear, not format errors
      const errors = validateTabFields(4, baseSocial({}));
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe('Provide at least one social media profile.');
    });
  });
});
