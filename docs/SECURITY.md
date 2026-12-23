# Security Guidance

This document records practical security expectations for local development and deployment of IELTSMate. It is not a formal security audit or a guarantee that the application is free of vulnerabilities.

## Secrets and configuration

- Keep `.env.docker` and `.env.production` out of version control.
- Never place API keys, database passwords, JWT secrets, reset tokens, or private keys in source files, screenshots, issues, or logs.
- Use separate credentials for local development and production.
- Use a long, randomly generated JWT signing secret in deployed environments.
- Rotate credentials if they are exposed.

## Authentication and account data

- Preserve the existing password hashing and token-expiration behavior.
- Do not weaken authentication or authorization checks to make a test pass.
- Treat password-reset links and tokens as credentials.
- Avoid logging passwords, authorization headers, reset tokens, or other sensitive request data.
- Use HTTPS for any deployment that handles real user accounts.

## Network exposure

The local Compose configuration binds the frontend, backend, Grafana, and Prometheus ports to loopback. Keep administrative and monitoring interfaces private unless there is a reviewed access-control and network design.

PostgreSQL is not published on a host port in the local Compose configuration. Do not expose it publicly for convenience.

For production, restrict inbound traffic to the minimum required, terminate TLS, and avoid exposing Grafana or Prometheus directly to the public internet.

## Dependencies and images

- Review dependency updates before merging them.
- Prefer pinned or deliberately versioned container images for deployments.
- Rebuild images after security-relevant dependency updates.
- Review automated dependency alerts and resolve them deliberately rather than blindly accepting upgrades.

## Backups and personal data

Database backups may contain account information. Restrict their permissions, encrypt them when stored or transferred, and keep them out of Git. Test restore procedures in a non-production environment.

## Reporting a vulnerability

Do not publish credentials or a working exploit in a public issue. Contact the repository maintainer privately with a concise description, affected component, impact, and safe reproduction details.
