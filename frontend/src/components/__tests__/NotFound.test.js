import { screen } from '@testing-library/react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { createTestStore } from '../../test-utils';
import NotFound404 from '../NotFound';

const renderAtPath = (path) => {
  const store = createTestStore();
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <NotFound404 />
      </MemoryRouter>
    </Provider>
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
    expect(screen.getByText('Claim this name')).toBeInTheDocument();
  });

  test('shows generic message for multi-segment paths', () => {
    renderAtPath('/dashboard/billing');
    expect(screen.getByText("The page you're looking for doesn't exist.")).toBeInTheDocument();
    expect(screen.queryByText('Claim this name')).not.toBeInTheDocument();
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

  test('renders go home link', () => {
    renderAtPath('/anything');
    expect(screen.getByText('go home')).toBeInTheDocument();
  });

  test('renders logo', () => {
    renderAtPath('/test');
    expect(screen.getByAltText('Tailsurf')).toBeInTheDocument();
  });

  test('claim button links to register with username', () => {
    renderAtPath('/coolpetsitter');
    const link = screen.getByText('Claim this name').closest('a');
    expect(link).toHaveAttribute('href', '/register?username=coolpetsitter');
  });
});
