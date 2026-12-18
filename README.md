# IELTSMate

**IELTSMate** is an IELTS preparation platform in active development. The goal is to bring Listening, Reading, Writing, and Speaking practice into one structured workspace, with progress tracking and useful feedback.

This repository is also the hands-on engineering project behind the platform: it is being built with containerization, automated testing, CI, security hardening, and a gradual path toward cloud deployment.

[![IELTSMate CI](https://github.com/tanahmeeedsx/ieltsmate/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/tanahmeeedsx/ieltsmate/actions/workflows/ci.yml)

---

## Current status

The application foundation is implemented and running locally with Docker Compose.

### Implemented

- User registration and login with bearer-token authentication.
- Authenticated profile retrieval and profile updates.
- Password change for authenticated users.
- Forgot-password and reset-password flow using email delivery.
- Password reset tokens are stored as hashes, expire, and are invalidated after use or a new reset request.
- API and database health-check endpoints.
- React frontend and Nginx reverse proxy.
- PostgreSQL persistence with Alembic database migrations.
- Backend and frontend automated tests, plus a production frontend build in GitHub Actions.

### In progress / planned

- IELTS Listening and Reading practice workflows.
- Writing submission and feedback.
- Speaking practice and feedback.
- Practice history, performance analytics, and study goals.
- Cloud deployment and production operations.

> IELTSMate is a work in progress. Planned learning modules should not be considered available until they are implemented and documented here.

---

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite 8, Tailwind CSS 4, React Router |
| API | Python 3.14, FastAPI, Pydantic |
| Data layer | SQLAlchemy, Alembic |
| Database | PostgreSQL 18 |
| Authentication | JWT bearer tokens, Argon2 password hashing |
| Email | SMTP-based password reset |
| Web server | Nginx |
| Containers | Docker, Docker Compose |
| CI | GitHub Actions, pytest, Vitest |

---

## Architecture

The current deployment is a three-service Docker Compose application:

```text
                  Browser
                     |
                     v
             Nginx / React UI
                     |
              /api reverse proxy
                     |
                     v
                FastAPI API
                     |
                     v
                PostgreSQL
              (persistent volume)
```

- The frontend is served by Nginx.
- Nginx forwards `/api/` requests to the FastAPI backend.
- FastAPI connects to PostgreSQL over a private Docker network.
- PostgreSQL data is stored in the named `postgres_data` volume.
- Backend and frontend host ports are bound to loopback in the current local Compose configuration.

---

## Run locally with Docker Compose

### Prerequisites

- Docker Engine
- Docker Compose v2
- Git

### 1. Clone the repository

```bash
git clone https://github.com/tanahmeeedsx/ieltsmate.git
cd ieltsmate
```

### 2. Configure environment variables

Create a root-level `.env.docker` file. Do not commit this file.

At minimum, configure the database and application settings used by the backend and Compose:

```dotenv
DB_USER=ieltsmate
DB_PASSWORD=replace-with-a-strong-password
DB_HOST=postgres
DB_PORT=5432
DB_NAME=ieltsmate

JWT_SECRET_KEY=replace-with-a-long-random-secret
JWT_ALGORITHM=HS256

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-sender@gmail.com
SMTP_PASSWORD=your-email-app-password
SMTP_FROM_EMAIL=your-sender@gmail.com

FRONTEND_URL=http://localhost:8081
```

Use a unique, strong database password and JWT secret. For Gmail SMTP, use an App Password where applicable. Never put real credentials in source control, screenshots, issues, or logs.

### 3. Build and start the services

```bash
docker compose --env-file .env.docker up -d --build
```

### 4. Check service health

```bash
docker compose --env-file .env.docker ps
curl -i http://localhost:8081/api/health
curl -i http://localhost:8081/api/health/database
```

Open the application at:

- Frontend: [http://localhost:8081](http://localhost:8081)
- API health: [http://localhost:8081/api/health](http://localhost:8081/api/health)
- Database health: [http://localhost:8081/api/health/database](http://localhost:8081/api/health/database)

The API is also documented by FastAPI when accessed through the backend service at `/docs`.

### Useful Docker commands

```bash
# View service status
docker compose --env-file .env.docker ps

# Follow logs
docker compose --env-file .env.docker logs -f

# Rebuild and restart after code changes
docker compose --env-file .env.docker up -d --build

# Stop services without deleting persistent database data
docker compose --env-file .env.docker down
```

**Data safety:** `docker compose down -v` removes named volumes and can permanently delete the local PostgreSQL data. Do not use it unless you intentionally want to destroy the database volume and have a verified backup.

---

## API overview

The current API includes:

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/auth/register` | Register a user |
| `POST` | `/auth/login` | Authenticate and receive a bearer token |
| `GET` | `/auth/me` | Retrieve the authenticated user's profile |
| `PATCH` | `/auth/me` | Update the user's profile |
| `PATCH` | `/auth/change-password` | Change the authenticated user's password |
| `POST` | `/auth/forgot-password` | Request a password reset email |
| `POST` | `/auth/reset-password` | Reset a password with a valid reset token |
| `GET` | `/health` | Check API health |
| `GET` | `/health/database` | Check database connectivity |

Authenticated endpoints require an `Authorization: Bearer <token>` header.

---

## Tests and CI

GitHub Actions runs on pushes and pull requests targeting `main`.

The workflow currently has three jobs:

1. **Backend tests** — installs the backend development dependencies and runs `pytest`.
2. **Frontend tests** — installs locked npm dependencies and runs `npm test`.
3. **Frontend production build** — runs `npm run build`.

Run the checks locally:

```bash
# Backend tests
cd backend
python -m pip install -r requirements-dev.txt
python -m pytest -v

# Frontend tests and production build
cd ../frontend
npm ci
npm test
npm run build
```

---

## Security and operational practices

The project currently includes several baseline safeguards:

- Passwords are hashed with Argon2.
- JWTs are used for authenticated API requests.
- Password-reset tokens are hashed before storage and have an expiry.
- The backend container runs as a non-root user.
- Environment files are excluded from Docker build contexts and Git.
- The local Compose configuration does not publish PostgreSQL to the host.
- Backend and frontend host ports are bound to `127.0.0.1` in the local setup.
- Nginx adds security response headers.
- Container health checks gate service startup.

These controls are a foundation, not a claim that the application is fully production-hardened. A public deployment still needs environment-specific secrets, HTTPS, backups, monitoring, access controls, and a reviewed network/security configuration.

---

## IELTS practice MVP

The current frontend MVP provides one sample activity for each IELTS skill:

- **Listening:** browser text-to-speech narration, transcript reveal, and five auto-marked questions.
- **Reading:** a short academic-style passage and five auto-marked comprehension questions.
- **Writing:** a Task 2 essay editor, word count, and self-review checklist.
- **Speaking:** a Part 2 cue card, planning notes, and self-review checklist.

Completed practice summaries are stored in the current browser's local storage. They are not synchronized between devices or accounts. The Listening narration is generated by the browser and is not an official IELTS recording. Writing and Speaking are self-assessed; the application does not generate AI feedback or official band scores.

This is a functional starter MVP, not a complete IELTS question bank or a full-length timed mock-test engine.

---

## Monitoring

IELTSMate includes a local monitoring stack built with Prometheus, Grafana, and Node Exporter.

### Monitoring services

| Service | Local URL | Purpose |
|---|---|---|
| Grafana | http://localhost:3000 | Monitoring dashboards |
| Prometheus | http://localhost:9090 | Metrics collection and querying |
| Backend metrics | http://localhost:8001/metrics | Application metrics |
| Node Exporter | Internal port `9100` | Host system metrics |

### Grafana dashboard

The provisioned **IELTSMate Monitoring** dashboard includes:

- Total API requests
- API request rate
- API 5xx error rate
- API response time (p95)
- Server CPU usage
- Server memory usage

Prometheus scrapes the backend, Node Exporter, and itself at 15-second intervals. Local Prometheus data retention is configured for 7 days or 1 GB.

### Scope and limitations

The monitoring stack has been started and its targets and dashboard queries have been verified locally. This is a development monitoring setup, not a production observability deployment.

Centralized logging, production alerting, and production monitoring infrastructure remain future work.

---

## Roadmap

- [x] Containerize frontend, backend, and PostgreSQL.
- [x] Add database migrations and health checks.
- [x] Implement authentication and password recovery.
- [x] Add backend tests, frontend tests, and CI.
- [x] Apply initial container and Nginx security hardening.
- [x] Build an initial four-skill IELTS practice MVP.\n- [ ] Expand the IELTS question bank and full-length timed mock tests.
- [x] Add application metrics and monitoring dashboards with Prometheus and Grafana.
- [ ] Add centralized logging.
- [ ] Prepare production infrastructure and deployment automation.
- [ ] Deploy to AWS after validating cost, security, and backup requirements.

---

## Project note

IELTSMate is an independent learning project. Any AI-generated feedback or estimated scores will be for practice and learning purposes only; they are not official IELTS scores or results.

---

Built to make IELTS preparation more structured while learning to engineer, secure, and operate a real application.
