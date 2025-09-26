import { render, screen } from '@testing-library/react';
import Dashboard from '../../../src/components/Dashboard';
import { mockUsers } from '../../utils/testUtils';

// Mock the dashboard components
jest.mock('../../../src/components/dashboards/PatientDashboard', () => {
  return function MockPatientDashboard() {
    return <div data-testid="patient-dashboard">Patient Dashboard</div>;
  };
});

jest.mock('../../../src/components/dashboards/ProviderDashboard', () => {
  return function MockProviderDashboard() {
    return <div data-testid="provider-dashboard">Provider Dashboard</div>;
  };
});

jest.mock('../../../src/components/dashboards/PayorDashboard', () => {
  return function MockPayorDashboard() {
    return <div data-testid="payor-dashboard">Payor Dashboard</div>;
  };
});

jest.mock('../../../src/components/Header', () => {
  return function MockHeader({ user, onLogout }) {
    return (
      <header data-testid="header">
        <span>{user.name}</span>
        <button onClick={onLogout}>Logout</button>
      </header>
    );
  };
});

describe('Dashboard Component', () => {
  const mockOnLogout = jest.fn();

  beforeEach(() => {
    mockOnLogout.mockClear();
  });

  it('should render patient dashboard for patient user', () => {
    render(<Dashboard user={mockUsers.patient} onLogout={mockOnLogout} />);
    
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('patient-dashboard')).toBeInTheDocument();
    expect(screen.queryByTestId('provider-dashboard')).not.toBeInTheDocument();
    expect(screen.queryByTestId('payor-dashboard')).not.toBeInTheDocument();
  });

  it('should render provider dashboard for provider user', () => {
    render(<Dashboard user={mockUsers.provider} onLogout={mockOnLogout} />);
    
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('provider-dashboard')).toBeInTheDocument();
    expect(screen.queryByTestId('patient-dashboard')).not.toBeInTheDocument();
    expect(screen.queryByTestId('payor-dashboard')).not.toBeInTheDocument();
  });

  it('should render payor dashboard for payor user', () => {
    render(<Dashboard user={mockUsers.payor} onLogout={mockOnLogout} />);
    
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('payor-dashboard')).toBeInTheDocument();
    expect(screen.queryByTestId('patient-dashboard')).not.toBeInTheDocument();
    expect(screen.queryByTestId('provider-dashboard')).not.toBeInTheDocument();
  });

  it('should display user information in header', () => {
    render(<Dashboard user={mockUsers.patient} onLogout={mockOnLogout} />);
    
    expect(screen.getByText(mockUsers.patient.name)).toBeInTheDocument();
  });

  it('should have proper CSS classes applied', () => {
    const { container } = render(<Dashboard user={mockUsers.patient} onLogout={mockOnLogout} />);
    
    const dashboardContainer = container.firstChild;
    expect(dashboardContainer).toHaveClass('min-h-screen', 'bg-gray-50');
    
    const mainContent = screen.getByRole('main');
    expect(mainContent).toHaveClass('pt-20');
  });
});