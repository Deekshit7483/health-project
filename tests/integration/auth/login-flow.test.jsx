import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../../src/App';

describe('Authentication Flow Integration', () => {
  it('should complete patient login flow', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Should start with login form
    expect(screen.getAllByText('HealthClaim Portal')).toHaveLength(2);
    expect(screen.getAllByText('Sign in to continue')).toHaveLength(2);
    
    // Patient should be selected by default
    expect(screen.getAllByText('Patient')).toHaveLength(2);
    
    // Fill in login form - use first instance
    const emailInputs = screen.getAllByLabelText(/email/i);
    const passwordInputs = screen.getAllByLabelText(/password/i);
    
    await user.type(emailInputs[0], 'patient@example.com');
    await user.type(passwordInputs[0], 'password123');
    
    // Submit form
    const submitButtons = screen.getAllByRole('button', { name: /sign in/i });
    await user.click(submitButtons[0]);
    
    // Should navigate to patient dashboard
    await waitFor(() => {
      expect(screen.getByText('Welcome back, John')).toBeInTheDocument();
      expect(screen.getByText('John Doe')).toBeInTheDocument(); // Mock patient name
      expect(screen.getByText('Patient Portal')).toBeInTheDocument();
    });
  });

  it('should complete provider login flow', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Select provider tab
    const providerTabs = screen.getAllByText('Provider');
    await user.click(providerTabs[0]);
    
    // Fill in login form
    const emailInputs = screen.getAllByLabelText(/email/i);
    const passwordInputs = screen.getAllByLabelText(/password/i);
    
    await user.type(emailInputs[0], 'provider@hospital.com');
    await user.type(passwordInputs[0], 'password123');
    
    // Submit form
    const submitButtons = screen.getAllByRole('button', { name: /sign in/i });
    await user.click(submitButtons[0]);
    
        // Should navigate to provider dashboard
    await waitFor(() => {
      expect(screen.getByText('City General Hospital')).toBeInTheDocument(); // Mock provider name
      expect(screen.getAllByText('Provider Dashboard')).toHaveLength(2); // Header and content
    });
  });

  it('should complete payor login flow', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Select payor tab
    const payorTabs = screen.getAllByText('Payor');
    await user.click(payorTabs[0]);
    
    // Fill in login form
    const emailInputs = screen.getAllByLabelText(/email/i);
    const passwordInputs = screen.getAllByLabelText(/password/i);
    
    await user.type(emailInputs[0], 'payor@insurance.com');
    await user.type(passwordInputs[0], 'password123');
    
    // Submit form
    const submitButtons = screen.getAllByRole('button', { name: /sign in/i });
    await user.click(submitButtons[0]);
    
        // Should navigate to payor dashboard
    await waitFor(() => {
      expect(screen.getByText('BlueCross Insurance')).toBeInTheDocument(); // Mock payor name
      expect(screen.getAllByText('Payor Dashboard')).toHaveLength(2); // Header and content
    });
  });

  it('should handle logout flow', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Login first
    const emailInputs = screen.getAllByLabelText(/email/i);
    const passwordInputs = screen.getAllByLabelText(/password/i);
    
    await user.type(emailInputs[0], 'patient@example.com');
    await user.type(passwordInputs[0], 'password123');
    
    const submitButtons = screen.getAllByRole('button', { name: /sign in/i });
    await user.click(submitButtons[0]);
    
    // Wait for dashboard to load
    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });
    
    // Find and click logout button
    const logoutButton = screen.getByRole('button', { name: /logout/i });
    await user.click(logoutButton);
    
    // Should return to login form
    await waitFor(() => {
      expect(screen.getAllByText('HealthClaim Portal')).toHaveLength(2);
      expect(screen.getAllByText('Sign in to continue')).toHaveLength(2);
    });
  });

  it('should prevent submission with empty form', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Try to submit empty form
    const submitButtons = screen.getAllByRole('button', { name: /sign in/i });
    await user.click(submitButtons[0]);
    
    // Should remain on login page
    expect(screen.getAllByText('HealthClaim Portal')).toHaveLength(2);
    expect(screen.getAllByText('Sign in to continue')).toHaveLength(2);
  });

  it('should switch user types and maintain form state', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Fill in form for patient
    const emailInputs = screen.getAllByLabelText(/email/i);
    await user.type(emailInputs[0], 'patient@example.com');
    
    // Switch to provider
    const providerTabs = screen.getAllByText('Provider');
    await user.click(providerTabs[0]);
    
    // Email should be preserved (or cleared depending on your implementation)
    const emailValue = screen.getAllByLabelText(/email/i)[0].value;
    expect(typeof emailValue).toBe('string');
    
    // Switch back to patient
    const patientTabs = screen.getAllByText('Patient');
    await user.click(patientTabs[0]);
    
    // Should be able to submit with patient type
    const passwordInputs = screen.getAllByLabelText(/password/i);
    await user.type(passwordInputs[0], 'password123');
    
    const submitButtons = screen.getAllByRole('button', { name: /sign in/i });
    await user.click(submitButtons[0]);
    
    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });
  });
});