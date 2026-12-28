import { screen, fireEvent } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils';
import { AuthToggle } from '../AuthToggleUi';

describe('AuthToggle Component', () => {
  test('renders Sign In and Sign Up buttons', () => {
    renderWithProviders(<AuthToggle activeBtn={0} setActiveBtn={() => {}} />);
    expect(screen.getByText('Sign In')).toBeInTheDocument();
    expect(screen.getByText('Sign Up')).toBeInTheDocument();
  });

  test('highlights active button (Sign In)', () => {
    const { container } = renderWithProviders(<AuthToggle activeBtn={0} setActiveBtn={() => {}} />);
    const buttons = container.querySelectorAll('button');
    expect(buttons[0].className).toContain('text-[#655CBC]');
    expect(buttons[1].className).not.toContain('text-[#655CBC]');
  });

  test('highlights active button (Sign Up)', () => {
    const { container } = renderWithProviders(<AuthToggle activeBtn={1} setActiveBtn={() => {}} />);
    const buttons = container.querySelectorAll('button');
    expect(buttons[0].className).not.toContain('text-[#655CBC]');
    expect(buttons[1].className).toContain('text-[#655CBC]');
  });

  test('calls setActiveBtn when clicked', () => {
    const setActiveBtn = jest.fn();
    renderWithProviders(<AuthToggle activeBtn={0} setActiveBtn={setActiveBtn} />);
    fireEvent.click(screen.getByText('Sign Up'));
    expect(setActiveBtn).toHaveBeenCalledWith(1);
  });
});
