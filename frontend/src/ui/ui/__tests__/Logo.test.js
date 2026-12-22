import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils';
import { Logo } from '../Logo';

describe('Logo Component', () => {
  test('renders Tailsurf text', () => {
    renderWithProviders(<Logo />);
    expect(screen.getByText('Tailsurf')).toBeInTheDocument();
  });

  test('renders tail icon image', () => {
    renderWithProviders(<Logo />);
    expect(screen.getByAltText('Tailsurf')).toBeInTheDocument();
  });

  test('links to home by default', () => {
    renderWithProviders(<Logo />);
    const link = screen.getByAltText('Tailsurf').closest('a');
    expect(link).toHaveAttribute('href', '/');
  });

  test('renders without link when linkTo is null', () => {
    renderWithProviders(<Logo linkTo={null} />);
    const link = screen.queryByRole('link');
    expect(link).not.toBeInTheDocument();
  });

  test('applies correct size classes for sm', () => {
    const { container } = renderWithProviders(<Logo size="sm" />);
    const text = container.querySelector('span');
    expect(text.className).toContain('text-sm');
  });

  test('applies correct size classes for md', () => {
    const { container } = renderWithProviders(<Logo size="md" />);
    const text = container.querySelector('span');
    expect(text.className).toContain('text-lg');
  });

  test('applies correct size classes for lg', () => {
    const { container } = renderWithProviders(<Logo size="lg" />);
    const text = container.querySelector('span');
    expect(text.className).toContain('text-xl');
  });
});
