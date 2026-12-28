import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils';
import { Logo } from '../Logo';

describe('Logo Component', () => {
  test('renders tail and surf text', () => {
    renderWithProviders(<Logo />);
    expect(screen.getByText('tail')).toBeInTheDocument();
    expect(screen.getByText('surf')).toBeInTheDocument();
  });

  test('renders icon image', () => {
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
    expect(text.className).toContain('text-lg');
  });

  test('applies correct size classes for md', () => {
    const { container } = renderWithProviders(<Logo size="md" />);
    const text = container.querySelector('span');
    expect(text.className).toContain('text-2xl');
  });

  test('applies correct size classes for lg', () => {
    const { container } = renderWithProviders(<Logo size="lg" />);
    const text = container.querySelector('span');
    expect(text.className).toContain('text-3xl');
  });
});
