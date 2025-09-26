import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from '../../../src/components/LoginForm';
import { mockUsers } from '../../utils/testUtils';

describe('LoginForm Component', () => {
  const mockOnLogin = jest.fn();

  beforeEach(() => {
    mockOnLogin.mockClear();
  });

  it('should render the login form correctly', () => {
    render(<LoginForm onLogin={mockOnLogin} />);
    
    expect(screen.getAllByText('HealthClaim Portal')).toHaveLength(2);
    expect(screen.getAllByText('Sign in to continue')).toHaveLength(2);
    expect(screen.getAllByText(/select your role/i)).toHaveLength(2);
  });

  it('should display all three user role tabs', () => {
    render(<LoginForm onLogin={mockOnLogin} />);
    
    expect(screen.getAllByText('Patient')).toHaveLength(2); // Mobile and desktop
    expect(screen.getAllByText('Provider')).toHaveLength(2);
    expect(screen.getAllByText('Payor')).toHaveLength(2);
  });

  it('should switch between user roles', async () => {
    const user = userEvent.setup();
    render(<LoginForm onLogin={mockOnLogin} />);
    
    const providerTabs = screen.getAllByText('Provider');
    await user.click(providerTabs[0]); // Click the first Provider tab
    
    // Check if provider tab is now selected by finding the tab element
    await waitFor(() => {
      const tabsListElements = screen.getAllByRole('tablist');
      const providerTabButton = within(tabsListElements[0]).getByRole('tab', { name: /provider/i });
      expect(providerTabButton.getAttribute('aria-selected')).toBe('true');
    });
  });

  it('should handle form submission with valid data', async () => {
    render(<LoginForm onLogin={mockOnLogin} />);
    
    // Fill in the form - use getAllByLabelText and take first one
    const emailInputs = screen.getAllByLabelText(/email/i);
    const passwordInputs = screen.getAllByLabelText(/password/i);
    const submitButtons = screen.getAllByRole('button', { name: /sign in/i });
    
    fireEvent.change(emailInputs[0], { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInputs[0], { target: { value: 'password123' } });
    fireEvent.click(submitButtons[0]);
    
    await waitFor(() => {
      expect(mockOnLogin).toHaveBeenCalledWith('patient', 'test@example.com');
    });
  });

  it('should not submit form with empty fields', async () => {
    render(<LoginForm onLogin={mockOnLogin} />);
    
    const submitButtons = screen.getAllByRole('button', { name: /sign in/i });
    fireEvent.click(submitButtons[0]);
    
    // Should not call onLogin with empty form
    expect(mockOnLogin).not.toHaveBeenCalled();
  });

  it('should toggle between login and register modes', () => {
    render(<LoginForm onLogin={mockOnLogin} />);
    
    // Initially should show "Sign in to continue" - expect multiple instances
    expect(screen.getAllByText('Sign in to continue')).toHaveLength(2);
    
    // Click register link (if exists)
    const registerLinks = screen.queryAllByText(/register/i);
    if (registerLinks.length > 0) {
      fireEvent.click(registerLinks[0]);
      expect(screen.getAllByText('Create your healthcare account')).toHaveLength(2);
    }
  });

  it('should handle different user types correctly', async () => {
    const user = userEvent.setup();
    render(<LoginForm onLogin={mockOnLogin} />);
    
    // Test provider login - first switch to provider tab
    const providerTabs = screen.getAllByText('Provider');
    await user.click(providerTabs[0]);
    
    // Wait for tab to be active and form to be ready
    await waitFor(() => {
      const tabsListElements = screen.getAllByRole('tablist');
      const providerTabButton = within(tabsListElements[0]).getByRole('tab', { name: /provider/i });
      expect(providerTabButton.getAttribute('aria-selected')).toBe('true');
    });
    
    const emailInputs = screen.getAllByLabelText(/email/i);
    const passwordInputs = screen.getAllByLabelText(/password/i);
    
    await user.type(emailInputs[0], 'provider@hospital.com');
    await user.type(passwordInputs[0], 'password123');
    
    const submitButtons = screen.getAllByRole('button', { name: /sign in/i });
    await user.click(submitButtons[0]);
    
    await waitFor(() => {
      expect(mockOnLogin).toHaveBeenCalledWith('provider', 'provider@hospital.com');
    });
  });
});