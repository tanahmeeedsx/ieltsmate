# Contributing to IELTSMate

Thanks for your interest in improving IELTSMate. Contributions that make the platform more reliable, accessible, secure, and useful for IELTS learners are welcome.

## Before you start

1. Read the project overview and setup instructions in [README.md](README.md).
2. Check the existing issues and pull requests to avoid duplicating work.
3. For a significant feature or architectural change, open an issue first to discuss the approach.

## Development workflow

1. Fork the repository or create a feature branch from `main`.
2. Keep each change focused and small enough to review.
3. Follow the existing code style and project structure.
4. Add or update tests when changing application behavior.
5. Run the relevant checks before opening a pull request.
6. Update documentation when commands, configuration, endpoints, or user-facing behavior change.

Suggested branch names:

- `feat/<short-description>` for features
- `fix/<short-description>` for bug fixes
- `docs/<short-description>` for documentation
- `test/<short-description>` for test-only changes
- `chore/<short-description>` for maintenance

## Run the checks

### Backend

From the repository root:

```bash
cd backend
python -m pip install -r requirements-dev.txt
python -m pytest -v
```

### Frontend

```bash
cd frontend
npm ci
npm test
npm run build
```

The GitHub Actions workflow also runs backend tests, frontend tests, and the frontend production build for changes pushed to `main` and pull requests targeting `main`.

## Commit messages

Use a short, descriptive message. Conventional Commit-style prefixes are encouraged:

- `feat:` — new functionality
- `fix:` — bug fix
- `docs:` — documentation
- `test:` — tests
- `refactor:` — code restructuring without behavior changes
- `chore:` — maintenance and tooling
- `security:` — security improvements

Examples:

```text
feat: add reading practice history
fix: handle expired password reset tokens
test: cover profile update validation
docs: clarify local Docker setup
```

## Security and configuration

- Never commit passwords, API keys, access tokens, private keys, database dumps, or real environment files.
- Keep local secrets in ignored environment files and use placeholders in examples.
- Do not weaken authentication, authorization, password hashing, or token-expiration behavior to make a test pass.
- Avoid destructive database or Docker commands. Never remove persistent volumes as part of routine development.
- Report suspected vulnerabilities privately to the repository maintainer rather than publishing exploit details in an issue.

## Pull request checklist

Before requesting review, confirm that:

- [ ] The change has a clear purpose and focused scope.
- [ ] Relevant backend tests pass.
- [ ] Relevant frontend tests pass.
- [ ] The frontend production build succeeds when frontend files change.
- [ ] Documentation and example configuration are updated where needed.
- [ ] No secrets or personal data are included.
- [ ] Database migrations are included when the schema changes.

## Scope and project status

IELTSMate is actively evolving. Some learning modules and operational capabilities are still planned. Please avoid describing planned functionality as implemented, and keep pull requests aligned with the current project architecture documented in the README.

Thank you for helping make IELTSMate better.
