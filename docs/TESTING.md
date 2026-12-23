# Testing Guide

IELTSMate uses pytest for backend tests and Vitest with Testing Library for frontend tests.

## Backend tests

Run from the repository root:

```bash
cd backend
python -m pip install -r requirements-dev.txt
python -m pytest -v
```

The backend test suite covers authentication, evaluation endpoint behavior, and health endpoints. The test configuration is in `backend/tests/conftest.py`.

To run one test module:

```bash
python -m pytest tests/test_auth.py -v
```

## Frontend tests

Run from the repository root:

```bash
cd frontend
npm ci
npm test
```

Vitest is configured through `frontend/vite.config.js`. Shared test setup is in `frontend/src/test/setup.js`.

To run a specific test file:

```bash
npx vitest run src/components/ProtectedRoute.test.jsx
```

## Production build and lint

From the frontend directory:

```bash
npm run build
npm run lint
```

The production build verifies that Vite can compile the frontend. Oxlint is available as a separate local check.

## Continuous integration

The workflow at `.github/workflows/ci.yml` runs on pushes to `main` and pull requests targeting `main`. It currently has three jobs:

1. Backend tests on Python 3.14.
2. Frontend tests on Node.js 22.
3. Frontend production build on Node.js 22.

The lint command is available locally but is not currently a required CI job.

## Before opening a pull request

- Run the backend tests when backend code changes.
- Run frontend tests and the production build when frontend code changes.
- Add or update tests when behavior changes.
- Include migration tests or validation when changing database schema behavior.
- Report the commands you ran and their outcomes in the pull request.

A passing automated suite does not replace manual smoke testing of critical user flows in a safe non-production environment.
