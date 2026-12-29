import { screen } from '@testing-library/react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NotFound404 from '../NotFound';

const renderAtPath = (path) => {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <NotFound404 />
    </MemoryRouter>
  );
};

describe('NotFound404 Component', () => {
  test('renders page not found heading', () => {
    renderAtPath('/nonexistent');
    expect(screen.getByText('Page not found')).toBeInTheDocument();
  });

  test('shows claim CTA for valid username paths', () => {
    renderAtPath('/sarahreel');
    expect(screen.getByText(/is available/)).toBeInTheDocument();
    expect(screen.getByText('Claim this page')).toBeInTheDocument();
  });

  test('shows generic message for multi-segment paths', () => {
    renderAtPath('/dashboard/billing');
    expect(screen.getByText("The page you're looking for doesn't exist.")).toBeInTheDocument();
    expect(screen.queryByText('Claim this page')).not.toBeInTheDocument();
  });

  test('shows generic message for deep paths', () => {
    renderAtPath('/some/deep/path');
    expect(screen.queryByText(/is available/)).not.toBeInTheDocument();
  });

  test('shows generic message for very short paths', () => {
    renderAtPath('/ab');
    expect(screen.queryByText(/is available/)).not.toBeInTheDocument();
  });

  test('shows generic message for paths with uppercase', () => {
    renderAtPath('/Dashboard');
    expect(screen.queryByText(/is available/)).not.toBeInTheDocument();
  });

  test('renders Home button', () => {
    renderAtPath('/anything');
    expect(screen.getByText('Home')).toBeInTheDocument();
  });

  test('claim button links to register with username', () => {
    renderAtPath('/coolpetsitter');
    const link = screen.getByText('Claim this page').closest('a');
    expect(link).toHaveAttribute('href', '/register?username=coolpetsitter');
  });
});
