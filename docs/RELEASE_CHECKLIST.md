# Release Verification Checklist

Use this checklist when preparing a reviewable change or a deployment candidate. It is a practical checklist, not an automated release pipeline.

## Before merging

- [ ] Confirm the change has a focused scope and a clear description.
- [ ] Review the diff for accidental files, generated artifacts, and secrets.
- [ ] Run backend tests when backend code changes.
- [ ] Run frontend tests and `npm run build` when frontend code changes.
- [ ] Run `npm run lint` for frontend changes where practical.
- [ ] Review database migrations and their upgrade behavior when the schema changes.
- [ ] Update README or operational documentation when commands or configuration change.
- [ ] Confirm GitHub Actions checks pass for the pull request.

## Before deploying

- [ ] Confirm the exact commit and image tags being deployed.
- [ ] Verify required environment variables are present without printing secret values.
- [ ] Validate the Compose configuration with `docker compose --env-file .env.production config --quiet`.
- [ ] Confirm a recent database backup exists and its restore procedure is understood.
- [ ] Review network exposure, TLS, access controls, and secret handling.
- [ ] Confirm the target host has sufficient disk space and memory.

## After deploying

- [ ] Check service status with `docker compose --env-file .env.production ps`.
- [ ] Review backend, frontend, and database logs for startup errors.
- [ ] Check the API liveness endpoint.
- [ ] Check the database connectivity endpoint.
- [ ] Smoke-test registration and login in a safe test account.
- [ ] Verify password-reset behavior if mail configuration changed.
- [ ] Verify AI evaluation if the provider configuration changed.
- [ ] Confirm monitoring targets and dashboards are receiving data.
- [ ] Record the deployed commit, image tags, validation results, and any follow-up work.

## Rollback planning

Before a production change, identify the last known-good application image tags and the database recovery plan. Rolling back application images does not automatically reverse database migrations. Review schema compatibility before deciding to roll back.
