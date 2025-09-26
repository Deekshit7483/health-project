// Test utilities and helper functions
import { render } from '@testing-library/react';

// Custom render function with common providers
export const renderWithProviders = (ui, options = {}) => {
  const AllTheProviders = ({ children }) => {
    // Add any providers your app needs here (Router, Context providers, etc.)
    return children;
  };

  return render(ui, { wrapper: AllTheProviders, ...options });
};

// Mock user data for testing
export const mockUsers = {
  patient: {
    type: 'patient',
    name: 'John Doe',
    email: 'john.doe@email.com'
  },
  provider: {
    type: 'provider',
    name: 'City General Hospital',
    email: 'admin@cityhospital.com'
  },
  payor: {
    type: 'payor',
    name: 'BlueCross Insurance',
    email: 'claims@bluecross.com'
  }
};

// Mock claim data
export const mockClaims = [
  {
    id: 'CLM001',
    status: 'approved',
    amount: 150.00,
    date: '2024-01-15',
    description: 'Annual Check-up'
  },
  {
    id: 'CLM002',
    status: 'pending',
    amount: 75.50,
    date: '2024-01-20',
    description: 'Lab Tests'
  }
];

// Helper to simulate user interactions
export const createMockHandler = () => jest.fn();

// Helper to wait for async operations
export const waitForAsync = () => new Promise(resolve => setTimeout(resolve, 0));

export * from '@testing-library/react';