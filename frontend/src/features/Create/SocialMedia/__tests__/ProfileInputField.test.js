import { screen } from '@testing-library/react';
import { renderWithProviders, createTestStore } from '../../../../test-utils';
import ProfileInputField from '../ProfileInputField';

describe('ProfileInputField', () => {
  test('renders without crashing when socialMediaUrls is null', () => {
    // This was the bug — socialMediaUrls null caused "Cannot read properties of null"
    const store = createTestStore({
      form: {
        socialMediaUrls: null,
        testimonials: [{ customerName: '', testimonial: '' }],
        services: [],
        photoGallery: [],
      },
    });

    renderWithProviders(
      <ProfileInputField name="instagram" label="Instagram" placeholder="URL" helperText="Help" />,
      { store }
    );

    expect(screen.getByText('Instagram')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('URL')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('URL')).toHaveValue('');
  });

  test('renders with populated socialMediaUrls', () => {
    const store = createTestStore({
      form: {
        socialMediaUrls: { instagram: 'https://instagram.com/test', facebook: '', rover: '' },
        testimonials: [{ customerName: '', testimonial: '' }],
        services: [],
        photoGallery: [],
      },
    });

    renderWithProviders(
      <ProfileInputField name="instagram" label="Instagram" placeholder="URL" helperText="Help" />,
      { store }
    );

    expect(screen.getByPlaceholderText('URL')).toHaveValue('https://instagram.com/test');
  });

  test('renders with empty socialMediaUrls object', () => {
    const store = createTestStore({
      form: {
        socialMediaUrls: { instagram: '', facebook: '', rover: '' },
        testimonials: [{ customerName: '', testimonial: '' }],
        services: [],
        photoGallery: [],
      },
    });

    renderWithProviders(
      <ProfileInputField name="facebook" label="Facebook" placeholder="URL" helperText="Help" />,
      { store }
    );

    expect(screen.getByPlaceholderText('URL')).toHaveValue('');
  });
});
