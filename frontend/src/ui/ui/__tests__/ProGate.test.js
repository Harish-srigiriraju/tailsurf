import { screen } from '@testing-library/react';
import { renderWithProviders, mockSessionStorage, clearMockStorage } from '../../../test-utils';
import { ProGate } from '../ProGate';

describe('ProGate Component', () => {
  afterEach(() => clearMockStorage());

  test('shows children when user has pro plan', () => {
    sessionStorage.setItem('plan', 'pro');
    renderWithProviders(
      <ProGate feature="Bookings">
        <div data-testid="content">Pro Content</div>
      </ProGate>
    );
    expect(screen.getByTestId('content')).toBeInTheDocument();
  });

  test('shows children when user has pro_trial plan', () => {
    sessionStorage.setItem('plan', 'pro_trial');
    renderWithProviders(
      <ProGate feature="Bookings">
        <div data-testid="content">Pro Content</div>
      </ProGate>
    );
    expect(screen.getByTestId('content')).toBeInTheDocument();
  });

  test('shows upgrade prompt for free users (no plan)', () => {
    renderWithProviders(
      <ProGate feature="Manage Bookings">
        <div data-testid="content">Pro Content</div>
      </ProGate>
    );
    expect(screen.queryByTestId('content')).not.toBeInTheDocument();
    expect(screen.getByText('Manage Bookings is a Pro feature')).toBeInTheDocument();
    expect(screen.getByText('Upgrade to Pro — $29/mo')).toBeInTheDocument();
    expect(screen.getByText('30-day free trial included')).toBeInTheDocument();
  });

  test('upgrade button links to trial page', () => {
    renderWithProviders(
      <ProGate feature="Test">
        <div>Content</div>
      </ProGate>
    );
    const button = screen.getByText('Upgrade to Pro — $29/mo');
    expect(button.closest('a')).toHaveAttribute('href', '/register/trial');
  });
});
