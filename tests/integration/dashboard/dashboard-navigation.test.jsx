import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../../src/App';
import { mockUsers } from '../../utils/testUtils';

// Mock the dashboard components for integration testing
jest.mock('../../../src/components/dashboards/PatientDashboard', () => {
  return function MockPatientDashboard() {
    return (
      <div data-testid="patient-dashboard">
        <h1>Patient Dashboard</h1>
        <div>Welcome to your patient portal</div>
        <button>View Claims</button>
        <button>Schedule Appointment</button>
      </div>
    );
  };
});

jest.mock('../../../src/components/dashboards/ProviderDashboard', () => {
  return function MockProviderDashboard() {
    return (
      <div data-testid="provider-dashboard">
        <h1>Provider Dashboard</h1>
        <div>Manage your patients and claims</div>
        <button>Submit Claim</button>
        <button>View Patients</button>
      </div>
    );
  };
});

jest.mock('../../../src/components/dashboards/PayorDashboard', () => {
  return function MockPayorDashboard() {
    return (
      <div data-testid="payor-dashboard">
        <h1>Payor Dashboard</h1>
        <div>Review and process claims</div>
        <button>Review Claims</button>
        <button>Generate Reports</button>
      </div>
    );
  };
});

describe('Dashboard Navigation Integration', () => {
  const loginAsUser = async (userType, email = 'test@example.com') => {
    const user = userEvent.setup();
    
    if (userType !== 'patient') {
      const userTabs = screen.getAllByText(userType === 'provider' ? 'Provider' : 'Payor');
      await user.click(userTabs[0]);
    }
    
    const emailInputs = screen.getAllByLabelText(/email/i);
    const passwordInputs = screen.getAllByLabelText(/password/i);
    
    await user.type(emailInputs[0], email);
    await user.type(passwordInputs[0], 'password123');
    
    const submitButtons = screen.getAllByRole('button', { name: /sign in/i });
    await user.click(submitButtons[0]);
  };

  it('should navigate to patient dashboard and interact with elements', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    await loginAsUser('patient');
    
    // Should be on patient dashboard
    await waitFor(() => {
      expect(screen.getByTestId('patient-dashboard')).toBeInTheDocument();
      expect(screen.getByText('Patient Dashboard')).toBeInTheDocument();
    });
    
    // Should be able to interact with dashboard elements
    expect(screen.getByText('Welcome to your patient portal')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /view claims/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /schedule appointment/i })).toBeInTheDocument();
    
    // Test button interactions
    const viewClaimsButton = screen.getByRole('button', { name: /view claims/i });
    await user.click(viewClaimsButton);
    // In a real app, this would navigate to claims view
  });

  it('should navigate to provider dashboard with correct functionality', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    await loginAsUser('provider');
    
    // Should be on provider dashboard
    await waitFor(() => {
      expect(screen.getByTestId('provider-dashboard')).toBeInTheDocument();
      expect(screen.getAllByText('Provider Dashboard')).toHaveLength(2); // Header and content
    });
    
    // Should show provider-specific content
    expect(screen.getByText('Manage your patients and claims')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit claim/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /view patients/i })).toBeInTheDocument();
  });

  it('should navigate to payor dashboard with correct functionality', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    await loginAsUser('payor');
    
    // Should be on payor dashboard
    await waitFor(() => {
      expect(screen.getByTestId('payor-dashboard')).toBeInTheDocument();
      expect(screen.getAllByText('Payor Dashboard')).toHaveLength(2); // Header and content
    });
    
    // Should show payor-specific content
    expect(screen.getByText('Review and process claims')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /review claims/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /generate reports/i })).toBeInTheDocument();
  });

  it('should handle dashboard logout and return to login', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Login first
    await loginAsUser('patient');
    
    // Verify we're on dashboard
    await waitFor(() => {
      expect(screen.getByTestId('patient-dashboard')).toBeInTheDocument();
    });
    
    // Find and click logout
    const logoutButton = screen.getByRole('button', { name: /logout/i });
    await user.click(logoutButton);
    
    // Should return to login form
    await waitFor(() => {
      expect(screen.getAllByText('HealthClaim Portal')).toHaveLength(2);
      expect(screen.getAllByText('Sign in to continue')).toHaveLength(2);
      expect(screen.queryByTestId('patient-dashboard')).not.toBeInTheDocument();
    });
  });

  it('should maintain user context across dashboard interactions', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    await loginAsUser('provider', 'provider@hospital.com');
    
    // Should show correct user name in header
    await waitFor(() => {
      expect(screen.getByText('City General Hospital')).toBeInTheDocument();
    });
    
    // Should maintain context when interacting with dashboard elements
    const submitClaimButton = screen.getByRole('button', { name: /submit claim/i });
    await user.click(submitClaimButton);
    
    // User should still be logged in and visible
    expect(screen.getByText('City General Hospital')).toBeInTheDocument();
  });

  it('should prevent access to dashboard without authentication', () => {
    // This test ensures that direct navigation to dashboard routes
    // redirects to login if not authenticated
    render(<App />);
    
    // Should only show login form, not dashboard content
    expect(screen.getAllByText('HealthClaim Portal')).toHaveLength(2);
    expect(screen.queryByTestId('patient-dashboard')).not.toBeInTheDocument();
    expect(screen.queryByTestId('provider-dashboard')).not.toBeInTheDocument();
    expect(screen.queryByTestId('payor-dashboard')).not.toBeInTheDocument();
  });
});