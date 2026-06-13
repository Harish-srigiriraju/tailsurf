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
      const valid = { ...emptyProfile, socialMediaUrls: { instagram: 'https://instagram.com/test', facebook: '', rover: '' } };
      const errors = validateTabFields(4, valid);
      expect(errors).toHaveLength(0);
    });
  });
});
