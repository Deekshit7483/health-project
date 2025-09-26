# Testing Structure

This directory contains all test files organized by testing type and purpose.

## Directory Structure

```
tests/
├── unit/                   # Unit tests for individual components
│   ├── components/         # Component unit tests
│   └── utils/             # Utility function tests
├── integration/           # Integration tests for user flows
│   ├── auth/              # Authentication flow tests
│   ├── dashboard/         # Dashboard interaction tests
│   └── claims/            # Claims processing tests
├── utils/                 # Test utilities and helpers
├── mocks/                 # Mock data and mock functions
└── README.md

__tests__/                 # Alternative location for co-located tests
```

## Test Types

### Unit Tests (`tests/unit/`)

- Test individual components in isolation
- Test utility functions and helper methods
- Mock external dependencies
- Fast execution, focused scope

### Integration Tests (`tests/integration/`)

- Test component interactions
- Test user workflows and scenarios
- Test data flow between components
- May use real or near-real dependencies

## Running Tests

```bash
# Run all tests
npm test

# Run unit tests only
npm run test:unit

# Run integration tests only
npm run test:integration

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Writing Tests

### Unit Test Example

```javascript
// tests/unit/components/LoginForm.test.jsx
import { render, screen, fireEvent } from "@testing-library/react";
import LoginForm from "../../../src/components/LoginForm";

describe("LoginForm", () => {
  it("should render login form correctly", () => {
    render(<LoginForm onLogin={jest.fn()} />);
    expect(screen.getByText("HealthClaim Portal")).toBeInTheDocument();
  });
});
```

### Integration Test Example

```javascript
// tests/integration/auth/login-flow.test.jsx
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "../../../src/App";

describe("Login Flow Integration", () => {
  it("should complete patient login flow", async () => {
    render(<App />);
    // Test complete user journey
  });
});
```
