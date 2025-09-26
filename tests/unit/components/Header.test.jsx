import { render, screen, fireEvent } from '@testing-library/react';
import Header from '../../../src/components/Header';
import { mockUsers } from '../../utils/testUtils';

describe('Header Component', () => {
  const mockOnLogout = jest.fn();

  beforeEach(() => {
    mockOnLogout.mockClear();
  });

  it('should render user information', () => {
    render(<Header user={mockUsers.patient} onLogout={mockOnLogout} />);
    
    expect(screen.getByText(mockUsers.patient.name)).toBeInTheDocument();
  });

  it('should call onLogout when logout button is clicked', () => {
    render(<Header user={mockUsers.patient} onLogout={mockOnLogout} />);
    
    const logoutButton = screen.getByRole('button', { name: /logout/i });
    fireEvent.click(logoutButton);
    
    expect(mockOnLogout).toHaveBeenCalledTimes(1);
  });

  it('should display different user types correctly', () => {
    const { rerender } = render(<Header user={mockUsers.patient} onLogout={mockOnLogout} />);
    expect(screen.getByText(mockUsers.patient.name)).toBeInTheDocument();
    
    rerender(<Header user={mockUsers.provider} onLogout={mockOnLogout} />);
    expect(screen.getByText(mockUsers.provider.name)).toBeInTheDocument();
    
    rerender(<Header user={mockUsers.payor} onLogout={mockOnLogout} />);
    expect(screen.getByText(mockUsers.payor.name)).toBeInTheDocument();
  });
});