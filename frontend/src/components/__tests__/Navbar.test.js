import { screen } from '@testing-library/react';
import { renderWithProviders, clearMockStorage } from '../../test-utils';
import Navbar from '../Navbar';

// Mock useLocation
const mockUseLocation = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useLocation: () => mockUseLocation(),
  useNavigate: () => jest.fn(),
}));

describe('Navbar Component', () => {
  afterEach(() => clearMockStorage());

  test('hides on home page', () => {
    mockUseLocation.mockReturnValue({ pathname: '/' });
    const { container } = renderWithProviders(<Navbar />);
    expect(container.firstChild).toBeNull();
  });

  test('hides on register pages', () => {
    mockUseLocation.mockReturnValue({ pathname: '/register' });
    const { container } = renderWithProviders(<Navbar />);
    expect(container.firstChild).toBeNull();
  });

  test('hides on admin pages', () => {
    mockUseLocation.mockReturnValue({ pathname: '/admin' });
    const { container } = renderWithProviders(<Navbar />);
    expect(container.firstChild).toBeNull();
  });

  test('hides on profile create/edit', () => {
    mockUseLocation.mockReturnValue({ pathname: '/profile/create' });
    const { container } = renderWithProviders(<Navbar />);
    expect(container.firstChild).toBeNull();
  });

  test('shows on profile view page', () => {
    mockUseLocation.mockReturnValue({ pathname: '/profile' });
    const { container } = renderWithProviders(<Navbar />);
    expect(container.firstChild).not.toBeNull();
  });

  test('shows login/signup for logged out users', () => {
    mockUseLocation.mockReturnValue({ pathname: '/profile/test-1' });
    renderWithProviders(<Navbar />);
    expect(screen.getByText('Log in')).toBeInTheDocument();
    expect(screen.getByText('Sign up')).toBeInTheDocument();
  });

  test('shows dashboard/logout for logged in sitter who owns the profile', () => {
    sessionStorage.setItem('jwt_token', 'test');
    sessionStorage.setItem('userName', 'TestUser');
    sessionStorage.setItem('userId', '1');
    mockUseLocation.mockReturnValue({ pathname: '/profile/test-1' });
    renderWithProviders(<Navbar />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Log out')).toBeInTheDocument();
  });
});
