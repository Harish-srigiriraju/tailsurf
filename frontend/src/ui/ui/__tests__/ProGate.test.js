import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils';
import { ProGate } from '../ProGate';

describe('ProGate Component', () => {
  afterEach(() => sessionStorage.clear());

  test('shows children when user is on pro plan', () => {
    sessionStorage.setItem('plan', 'pro');
    renderWithProviders(
      <ProGate feature="Calendar">
        <div>Calendar Content</div>
      </ProGate>
    );
    expect(screen.getByText('Calendar Content')).toBeInTheDocument();
  });

  test('shows children for pro_trial plan', () => {
    sessionStorage.setItem('plan', 'pro_trial');
    renderWithProviders(
      <ProGate feature="Analytics">
        <div>Analytics Content</div>
      </ProGate>
    );
    expect(screen.getByText('Analytics Content')).toBeInTheDocument();
  });

  test('shows children for pro_beta_founding plan', () => {
    sessionStorage.setItem('plan', 'pro_beta_founding');
    renderWithProviders(
      <ProGate feature="Invoicing">
        <div>Invoice Content</div>
      </ProGate>
    );
    expect(screen.getByText('Invoice Content')).toBeInTheDocument();
  });

  test('shows upgrade prompt for free users', () => {
    sessionStorage.setItem('plan', 'free');
    renderWithProviders(
      <ProGate feature="Calendar Requests">
        <div>Should Not Show</div>
      </ProGate>
    );
    expect(screen.queryByText('Should Not Show')).not.toBeInTheDocument();
    expect(screen.getByText('Calendar Requests is a Pro feature')).toBeInTheDocument();
    expect(screen.getByText(/Upgrade to Pro/)).toBeInTheDocument();
  });

  test('shows upgrade prompt when no plan is set', () => {
    renderWithProviders(
      <ProGate feature="Analytics">
        <div>Should Not Show</div>
      </ProGate>
    );
    expect(screen.queryByText('Should Not Show')).not.toBeInTheDocument();
    expect(screen.getByText('Analytics is a Pro feature')).toBeInTheDocument();
  });

  test('uses custom feature name in upgrade message', () => {
    renderWithProviders(
      <ProGate feature="Request Calendar">
        <div>Content</div>
      </ProGate>
    );
    expect(screen.getByText('Request Calendar is a Pro feature')).toBeInTheDocument();
  });

  test('upgrade button links to trial page', () => {
    renderWithProviders(
      <ProGate feature="Test">
        <div>Content</div>
      </ProGate>
    );
    const button = screen.getByText(/Upgrade to Pro/);
    const link = button.closest('a');
    expect(link).toHaveAttribute('href', '/register/trial');
  });
});
