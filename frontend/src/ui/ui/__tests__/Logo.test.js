import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils';
import { Logo } from '../Logo';

describe('Logo Component', () => {
  test('renders Petreach text', () => {
    renderWithProviders(<Logo />);
    expect(screen.getByText('Pet')).toBeInTheDocument();
    expect(screen.getByText('reach')).toBeInTheDocument();
  });

  test('renders dog icon image', () => {
    renderWithProviders(<Logo />);
    expect(screen.getByAltText('Petreach')).toBeInTheDocument();
  });

  test('links to home by default', () => {
    renderWithProviders(<Logo />);
    const link = screen.getByAltText('Petreach').closest('a');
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
