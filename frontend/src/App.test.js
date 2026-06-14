import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

// Mock heavy child components to isolate the App shell
jest.mock('./components/Navbar', () => () => <nav data-testid="navbar" />);
jest.mock('./components/ScrollToTop', () => () => null);
jest.mock('./routes/MainRoutes', () => ({
  MainRoutes: () => <div data-testid="main-routes" />,
}));

describe('App', () => {
  test('renders without crashing', () => {
    const { getByTestId } = render(<App />);
    expect(getByTestId('navbar')).toBeInTheDocument();
    expect(getByTestId('main-routes')).toBeInTheDocument();
  });
});
