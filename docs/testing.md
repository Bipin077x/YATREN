# Testing Documentation

The YATREN platform utilizes **Vitest** for backend testing. The frontend is currently a UI prototype and does not have a dedicated automated test suite configured.

## Backend Test Architecture

The backend test suite is located in `server/tests/` and includes:
- **Unit Tests**: Validating isolated logic (e.g., price calculations, JWT signing).
- **Integration Tests**: Validating controller and service layers against a test database.
- **Security Tests**: Ensuring authorization and role-based checks function correctly.

## Prerequisites for Testing

Before running tests, ensure you have a dedicated test database to prevent polluting development data.

1. Ensure PostgreSQL is running.
2. In the `server/.env` file (or your CI environment), ensure `DATABASE_URL` is set to your test database.

## Running Tests

Navigate to the backend directory:
```bash
cd server
```

### 1. Run All Tests
```bash
npm run test
```

### 2. Run Tests with Coverage
To generate a test coverage report:
```bash
npm run test -- --coverage
```
> [!NOTE]
> Ensure you have installed `@vitest/coverage-v8` before running the coverage tool.

### 3. CI/CD Testing
In the CI/CD pipeline, tests are executed automatically upon pushing to the `main` or `staging` branches. The pipeline is configured to fail and block deployment if any tests fail or if test coverage drops below required thresholds.

## Adding New Tests

When adding new features or fixing bugs in the backend:
1. Create a new file in `server/tests/` named `[feature].test.ts`.
2. Mock external dependencies (e.g., Payment Gateway, AI provider) using Vitest's mocking capabilities.
3. Use the global test Prisma client for database interactions.
