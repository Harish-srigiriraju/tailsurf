import formReducer, {
  updateForm,
  setProfilePic,
  resetForm,
  addService,
  deleteService,
  addPhotos,
  clearPhotos,
  setTestimonial,
  setSocialMediaValues,
} from '../slice/formSlice';

describe('formSlice', () => {
  const initialState = {
    profilePic: '',
    previewUrl: '',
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
      { customerName: '', testimonial: '' },
      { customerName: '', testimonial: '' },
      { customerName: '', testimonial: '' },
    ],
    socialMediaUrls: {
      instagram: '',
      facebook: '',
      tiktok: '',
    },
  };

  test('has correct initial state', () => {
    const state = formReducer(undefined, { type: '@@INIT' });
    expect(state).toEqual(initialState);
  });

  describe('updateForm', () => {
    test('merges payload into state', () => {
      const state = formReducer(initialState, updateForm({ firstName: 'Alice', lastName: 'Smith' }));
      expect(state.firstName).toBe('Alice');
      expect(state.lastName).toBe('Smith');
      // unchanged fields remain
      expect(state.email).toBe('');
    });

    test('does not overwrite socialMediaUrls with null', () => {
      const existing = { ...initialState, socialMediaUrls: { instagram: 'https://instagram.com/test', facebook: '', tiktok: '' } };
      const state = formReducer(existing, updateForm({ socialMediaUrls: null }));
      expect(state.socialMediaUrls.instagram).toBe('https://instagram.com/test');
    });

    test('does not overwrite socialMediaUrls with undefined', () => {
      const existing = { ...initialState, socialMediaUrls: { instagram: 'link', facebook: '', tiktok: '' } };
      const state = formReducer(existing, updateForm({ socialMediaUrls: undefined }));
      expect(state.socialMediaUrls.instagram).toBe('link');
    });

    test('does not overwrite testimonials with null', () => {
      const existing = {
        ...initialState,
        testimonials: [{ customerName: 'John', testimonial: 'Great!' }],
      };
      const state = formReducer(existing, updateForm({ testimonials: null }));
      expect(state.testimonials[0].customerName).toBe('John');
    });
  });

  describe('setProfilePic', () => {
    test('sets the profile picture URL', () => {
      const state = formReducer(initialState, setProfilePic('photo.jpg'));
      expect(state.profilePic).toBe('photo.jpg');
    });

    test('can set to empty string', () => {
      const existing = { ...initialState, profilePic: 'old.jpg' };
      const state = formReducer(existing, setProfilePic(''));
      expect(state.profilePic).toBe('');
    });
  });

  describe('addService', () => {
    test('replaces services array with payload', () => {
      const services = [
        { serviceName: 'Walk', price: 25, priceType: 'THIRTY_MIN' },
        { serviceName: 'Sit', price: 40, priceType: 'PER_HOUR' },
      ];
      const state = formReducer(initialState, addService(services));
      expect(state.services).toEqual(services);
      expect(state.services).toHaveLength(2);
    });

    test('can set empty services', () => {
      const existing = { ...initialState, services: [{ serviceName: 'Walk', price: 25 }] };
      const state = formReducer(existing, addService([]));
      expect(state.services).toHaveLength(0);
    });
  });

  describe('deleteService', () => {
    test('removes service at given index', () => {
      const existing = {
        ...initialState,
        services: [
          { serviceName: 'Walk', price: 25 },
          { serviceName: 'Sit', price: 40 },
          { serviceName: 'Board', price: 60 },
        ],
      };
      const state = formReducer(existing, deleteService(1));
      expect(state.services).toHaveLength(2);
      expect(state.services[0].serviceName).toBe('Walk');
      expect(state.services[1].serviceName).toBe('Board');
    });

    test('does nothing for out-of-range index', () => {
      const existing = { ...initialState, services: [{ serviceName: 'Walk', price: 25 }] };
      const state = formReducer(existing, deleteService(5));
      expect(state.services).toHaveLength(1);
    });
  });

  describe('addPhotos', () => {
    test('adds photo at given index', () => {
      const state = formReducer(initialState, addPhotos({ index: 0, url: 'img1.jpg' }));
      expect(state.photoGallery[0]).toBe('img1.jpg');
    });

    test('replaces photo at existing index', () => {
      const existing = { ...initialState, photoGallery: ['a.jpg', 'b.jpg'] };
      const state = formReducer(existing, addPhotos({ index: 1, url: 'new.jpg' }));
      expect(state.photoGallery[1]).toBe('new.jpg');
      expect(state.photoGallery[0]).toBe('a.jpg');
    });

    test('allows adding beyond 4 photos (Pro users get unlimited)', () => {
      const existing = { ...initialState, photoGallery: ['a', 'b', 'c', 'd'] };
      const state = formReducer(existing, addPhotos({ index: 4, url: 'e.jpg' }));
      expect(state.photoGallery).toHaveLength(5);
      expect(state.photoGallery[4]).toBe('e.jpg');
    });
  });

  describe('clearPhotos', () => {
    test('clears uploadedPhotos array', () => {
      const existing = { ...initialState, uploadedPhotos: ['a.jpg', 'b.jpg'] };
      const state = formReducer(existing, clearPhotos());
      expect(state.uploadedPhotos).toEqual([]);
    });
  });

  describe('setTestimonial', () => {
    test('sets testimonial text at index', () => {
      const state = formReducer(initialState, setTestimonial({ index: 0, key: 'testimonial', value: 'Great service!' }));
      expect(state.testimonials[0].testimonial).toBe('Great service!');
    });

    test('sets customer name at index', () => {
      const state = formReducer(initialState, setTestimonial({ index: 1, key: 'customerName', value: 'Jane Doe' }));
      expect(state.testimonials[1].customerName).toBe('Jane Doe');
    });

    test('expands testimonials array if index is beyond current length', () => {
      const state = formReducer(initialState, setTestimonial({ index: 5, key: 'testimonial', value: 'Extra review' }));
      expect(state.testimonials.length).toBeGreaterThanOrEqual(6);
      expect(state.testimonials[5].testimonial).toBe('Extra review');
    });
  });

  describe('setSocialMediaValues', () => {
    test('sets instagram URL', () => {
      const state = formReducer(initialState, setSocialMediaValues({ key: 'instagram', value: 'https://instagram.com/pet' }));
      expect(state.socialMediaUrls.instagram).toBe('https://instagram.com/pet');
    });

    test('sets facebook URL', () => {
      const state = formReducer(initialState, setSocialMediaValues({ key: 'facebook', value: 'https://facebook.com/pet' }));
      expect(state.socialMediaUrls.facebook).toBe('https://facebook.com/pet');
    });

    test('sets tiktok URL', () => {
      const state = formReducer(initialState, setSocialMediaValues({ key: 'tiktok', value: 'https://tiktok.com/@pet' }));
      expect(state.socialMediaUrls.tiktok).toBe('https://tiktok.com/@pet');
    });

    test('initializes socialMediaUrls if missing', () => {
      const broken = { ...initialState, socialMediaUrls: null };
      const state = formReducer(broken, setSocialMediaValues({ key: 'instagram', value: 'link' }));
      expect(state.socialMediaUrls.instagram).toBe('link');
    });
  });

  describe('resetForm', () => {
    test('resets to initial state', () => {
      const modified = {
        ...initialState,
        firstName: 'Alice',
        services: [{ serviceName: 'Walk' }],
        socialMediaUrls: { instagram: 'link', facebook: '', tiktok: '' },
      };
      const state = formReducer(modified, resetForm());
      expect(state).toEqual(initialState);
    });
  });
});
