// Mock API responses
export const mockApiResponses = {
  login: {
    success: {
      token: 'mock-jwt-token',
      user: {
        id: '123',
        email: 'test@example.com',
        type: 'patient'
      }
    },
    error: {
      message: 'Invalid credentials'
    }
  },
  
  claims: {
    list: [
      {
        id: 'CLM001',
        patientName: 'John Doe',
        amount: 150.00,
        status: 'approved',
        date: '2024-01-15',
        description: 'Annual Check-up'
      },
      {
        id: 'CLM002',
        patientName: 'Jane Smith',
        amount: 75.50,
        status: 'pending',
        date: '2024-01-20',
        description: 'Lab Tests'
      }
    ]
  }
};

// Mock localStorage
export const mockLocalStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn()
};

// Mock fetch API
export const mockFetch = (response) => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve(response),
    })
  );
};

// Mock console methods to suppress logs during testing
export const mockConsole = () => {
  global.console = {
    ...console,
    log: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  };
};