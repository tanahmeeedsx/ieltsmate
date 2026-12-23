# IELTSMate

**IELTSMate** is a full-stack IELTS Academic preparation workspace built to bring practice, account management, AI-assisted feedback, and infrastructure monitoring into one application.

The project combines a React learning interface with a FastAPI backend, PostgreSQL persistence, an LLM-powered evaluation service, Docker-based deployment, automated tests, and an AWS deployment workflow.

[![IELTSMate CI](https://github.com/tanahmeeedsx/ieltsmate/actions/workflows/ci.yml/badge.svg?branch=feat/ielts-academic-platform)](https://github.com/tanahmeeedsx/ieltsmate/actions/workflows/ci.yml?query=branch%3Afeat%2Fielts-academic-platform)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-API-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)

## Technology at a glance

<p align="left">
  <img src="https://skillicons.dev/icons?i=react,vite,tailwind,python,fastapi,postgres,docker,aws,githubactions,prometheus,grafana,nginx&perline=6" alt="React, Vite, Tailwind CSS, Python, FastAPI, PostgreSQL, Docker, AWS, GitHub Actions, Prometheus, Grafana and Nginx" />
</p>

## Application preview

![IELTSMate authenticated learner dashboard](docs/images/dashboard.webp)

*The dashboard screenshot shows the current UI. Progress figures and streak values shown in the visual are presentation/demo data; they should not be interpreted as verified server-side learner analytics.*

---

## Table of contents

- [Project overview](#project-overview)
- [Implemented features](#implemented-features)
- [System architecture](#system-architecture)
- [Technology stack](#technology-stack)
- [Repository structure](#repository-structure)
- [Backend and API](#backend-and-api)
- [Data and persistence](#data-and-persistence)
- [Testing and CI](#testing-and-ci)
- [Containerization and deployment](#containerization-and-deployment)
- [Monitoring and observability](#monitoring-and-observability)
- [Engineering challenges and solutions](#engineering-challenges-and-solutions)
- [What I learned](#what-i-learned)
- [Known limitations](#known-limitations)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Roadmap](#roadmap)

## Project overview

IELTSMate is designed as a focused learning workspace for IELTS Academic candidates. The application currently combines:

- An authenticated learner area and dashboard.
- Starter practice activities for Listening, Reading, Writing, and Speaking.
- AI-assisted Writing and transcript-based Speaking feedback through Groq.
- Saved practice history in browser local storage.
- Account profile management and password recovery.
- Containerized application services and a monitoring stack.

The project was also used as an end-to-end engineering exercise: implementing the application, writing tests, building Docker images, publishing images to Amazon ECR, deploying to an EC2 instance through Systems Manager, and validating the public application and database health.

## Implemented features

| Area | Current implementation |
|---|---|
| Authentication | Registration, login, JWT bearer authentication, protected routes |
| Account | Retrieve and update profile, change password |
| Password recovery | Email-based reset flow with hashed, expiring, single-use reset tokens |
| Listening | Sample activity with browser speech synthesis and auto-marked questions |
| Reading | Sample academic-style passage with auto-marked comprehension questions |
| Writing | Task 2 essay editor, word guidance, self-review and AI feedback |
| Speaking | Part 2 cue card, planning notes, transcript input and AI feedback |
| AI evaluation | Groq API integration with criterion-level feedback and estimated practice bands |
| Practice history | Save and review recent sessions using browser local storage |
| Health checks | Application liveness and database connectivity endpoints |
| Monitoring | Prometheus metrics, Grafana dashboard and Node Exporter |
| Delivery | Docker Compose, GitHub Actions CI, Amazon ECR and EC2 deployment |

AI feedback is intended for practice. It is not an official IELTS result. Speaking feedback evaluates a user-provided transcript; pronunciation is not assessed from text.

## System architecture

### Application architecture

```mermaid
flowchart TD
    U[ Learner browser ] --> N[Nginx serving React application]
    N -->|/api reverse proxy| API[FastAPI application]
    API --> AUTH[Authentication and account routes]
    API --> EVAL[AI evaluation route]
    AUTH --> DB[(PostgreSQL)]
    EVAL --> GROQ[Groq API]
    API --> METRICS[/Prometheus metrics endpoint/]
    METRICS --> PROM[Prometheus]
    NODE[Node Exporter] --> PROM
    PROM --> GRAF[Grafana dashboards]
```

### AWS deployment topology used for the deployment test

```mermaid
flowchart TD
    DEV[Developer workstation] -->|Build and push images| ECR[Amazon ECR]
    DEV -->|Deploy and administer| SSM[AWS Systems Manager]
    ECR -->|Pull images using instance role| EC2[Ubuntu EC2 instance]
    SSM --> EC2
    subgraph EC2[Single EC2 host]
      NG[Nginx and React frontend]
      BE[FastAPI backend]
      PG[(PostgreSQL container and named volume)]
      PR[Prometheus]
      GF[Grafana]
      NE[Node Exporter]
      NG --> BE
      BE --> PG
      BE --> PR
      NE --> PR
      PR --> GF
    end
    WEB[Public browser] -->|HTTP during validation| NG
```

The deployment used a single EC2 host and Docker Compose rather than a managed database service. The database and monitoring services communicated over a private Docker bridge network. The frontend was the public HTTP entry point; PostgreSQL and monitoring services were not published as public host ports. The tested deployment did not configure HTTPS.

## Technology stack

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React 19 | Component-based user interface |
| Build tooling | Vite 8 | Development server and production bundle |
| Styling | Tailwind CSS 4 | Responsive interface styling |
| Routing | React Router 7 | Client-side routes and protected pages |
| Icons | Lucide React | Interface iconography |
| Backend | Python 3.14, FastAPI | REST API and request validation |
| Validation | Pydantic 2 | Request and response schemas |
| ORM | SQLAlchemy 2 | Database access |
| Migrations | Alembic | Versioned schema changes |
| Database | PostgreSQL 18 | Persistent account and reset-token data |
| Authentication | JWT, Argon2 | Bearer tokens and password hashing |
| AI provider | Groq API | Writing and Speaking transcript evaluation |
| Email | SMTP | Password reset messages |
| Web server | Nginx | Static frontend hosting and API reverse proxy |
| Containers | Docker, Docker Compose | Reproducible services and deployment |
| CI | GitHub Actions | Automated backend/frontend checks |
| Registry | Amazon ECR | Backend and frontend image storage |
| Compute | Amazon EC2 (Ubuntu) | Single-host application deployment |
| Remote administration | AWS Systems Manager | Instance access without public SSH |
| Metrics | Prometheus, Node Exporter | Application and host metrics |
| Dashboards | Grafana | Monitoring visualization |

## Repository structure

```text
ieltsmate/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── dependabot.yml
│   └── workflows/
│       └── ci.yml
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth.py
│   │   │   └── evaluation.py
│   │   ├── core/
│   │   │   ├── database.py
│   │   │   └── security.py
│   │   ├── models/
│   │   │   ├── password_reset.py
│   │   │   └── user.py
│   │   ├── schemas/
│   │   │   ├── evaluation.py
│   │   │   └── user.py
│   │   ├── services/
│   │   │   ├── groq.py
│   │   │   └── bedrock.py
│   │   └── main.py
│   ├── migrations/
│   ├── tests/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── requirements-dev.txt
├── docs/
│   ├── images/
│   │   └── dashboard.webp
│   ├── IELTS_ACADEMIC_PLATFORM_PLAN.md
│   └── OPERATIONS.md
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── monitoring/
│   ├── grafana/
│   │   ├── dashboards/
│   │   └── provisioning/
│   └── prometheus/
│       └── prometheus.yml
├── docker-compose.yml
├── docker-compose.prod.yml
└── README.md
```

## Backend and API

The FastAPI application is organized into route, schema, model, core, and service layers.

- **API routes** handle authentication and AI evaluation.
- **Pydantic schemas** validate incoming requests and structure outgoing responses.
- **SQLAlchemy models** represent users and password-reset tokens.
- **Core modules** provide database configuration and authentication/security helpers.
- **Service modules** isolate external AI provider calls.

### API endpoint overview

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/auth/register` | Create an account |
| `POST` | `/auth/login` | Authenticate and receive a JWT |
| `GET` | `/auth/me` | Get the current user's profile |
| `PATCH` | `/auth/me` | Update the current user's profile |
| `PATCH` | `/auth/change-password` | Change account password |
| `POST` | `/auth/forgot-password` | Request a reset email |
| `POST` | `/auth/reset-password` | Reset password using a valid token |
| `POST` | `/ai/evaluate` | Evaluate a Writing response or Speaking transcript |
| `GET` | `/health` | Check API liveness |
| `GET` | `/health/database` | Check database connectivity |
| `GET` | `/metrics` | Expose Prometheus metrics |

The AI evaluation endpoint requires authentication. Supported evaluation types are `writing_task1`, `writing_task2`, and `speaking`. The response contains an estimated overall band, criterion feedback, strengths, improvement suggestions, grammar and vocabulary feedback, and an improved example.

## Data and persistence

PostgreSQL is used for backend account data. Alembic migrations version the database schema.

Current persistence boundaries are important:

- User accounts and password-reset token records are stored in PostgreSQL.
- Practice attempts and recent practice history are currently stored in browser local storage.
- Dashboard progress figures are currently presentation/demo values and are not calculated from a server-side attempt history.
- The project does not yet have a complete exam-content, attempt, answer, or progress data model.

This separation is documented to avoid presenting prototype dashboard values as real account analytics.

## Testing and CI

The GitHub Actions workflow in `.github/workflows/ci.yml` runs three independent jobs on pushes and pull requests targeting `main`:

1. Backend tests using pytest.
2. Frontend tests using Vitest.
3. Frontend production build using Vite.

Run the checks locally:

```bash
# Backend
cd backend
python -m pip install -r requirements-dev.txt
python -m pytest -v

# Frontend
cd ../frontend
npm ci
npm test
npm run build
```

## Containerization and deployment

### Local Docker Compose

The root `docker-compose.yml` defines:

- PostgreSQL
- FastAPI backend
- Nginx/React frontend
- Prometheus
- Grafana
- Node Exporter

The frontend is exposed on `127.0.0.1:8081`, the backend on `127.0.0.1:8001`, Grafana on `127.0.0.1:3000`, and Prometheus on `127.0.0.1:9090`. PostgreSQL is not published to the host.

### AWS deployment workflow

The production deployment was validated using:

1. Docker image builds for the backend and frontend.
2. Amazon ECR repositories with versioned image tags.
3. An Ubuntu EC2 instance in the Mumbai region.
4. An EC2 instance role for ECR image pulls.
5. AWS Systems Manager for remote administration, without opening inbound SSH.
6. A production Docker Compose file for the application and monitoring services.
7. Health checks for PostgreSQL, backend, and frontend.
8. Public HTTP smoke tests for the frontend and API.

The deployed stack returned HTTP 200 from the API health endpoint and the database health endpoint, and the website, registration, login, and AI evaluation flows were manually checked. The temporary S3 transfer bucket and its temporary IAM download policy were removed after deployment setup.

The EC2 deployment was a validation/demo environment, not a continuously hosted production service. Infrastructure cleanup is handled separately to avoid ongoing cloud costs. No live endpoint is promised by this repository.

### Production environment

Create a private production environment file on the host. Never commit real values or publish secrets in logs.

At minimum, configure the variables listed in [Environment variables](#environment-variables). For production, use a strong database password, a long random JWT secret, restricted network access, HTTPS, backups, and a reviewed secret-management process.

For local setup, see [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md). The [testing guide](docs/TESTING.md), [security guidance](docs/SECURITY.md), [release checklist](docs/RELEASE_CHECKLIST.md), [troubleshooting guide](docs/TROUBLESHOOTING.md), and [operations runbook](docs/OPERATIONS.md) cover the main development and operational workflows.

## Monitoring and observability

The project includes a monitoring configuration using:

- **Prometheus** to scrape application and host metrics.
- **Node Exporter** to expose host-level metrics.
- **Grafana** to visualize the collected metrics through a provisioned IELTSMate dashboard.

The FastAPI application exposes `/metrics`. Prometheus is configured to scrape itself, the backend, and Node Exporter every 15 seconds. The local Prometheus retention policy is configured for seven days or 1 GB.

This is a starter observability stack. Centralized log aggregation, alert routing, and production-grade alerting are not implemented.

## Engineering challenges and solutions

| Challenge | Engineering approach |
|---|---|
| Keeping frontend and API deployment independent | Built separate frontend and backend Docker images and connected them through Docker Compose |
| Routing browser API calls to FastAPI | Configured Nginx to reverse-proxy `/api/` requests to the backend service |
| Managing database schema changes | Added SQLAlchemy models and version-controlled Alembic migrations |
| Protecting account credentials | Used Argon2 password hashing and JWT bearer authentication |
| Making password recovery safer | Stored reset-token hashes, applied expiry, and invalidated tokens after use or a new request |
| Handling external AI evaluation | Isolated Groq calls in a service module, validated request/response schemas, and returned controlled API errors |
| Diagnosing container startup order | Added PostgreSQL, backend, and frontend health checks with dependency conditions |
| Avoiding public SSH exposure | Used an EC2 instance role and Systems Manager for remote administration |
| Validating the cloud deployment | Published images to ECR and tested public frontend, API health, and database connectivity |

## What I learned

- Designing a full-stack application with a clear frontend/backend boundary.
- Building REST APIs with FastAPI and validating contracts with Pydantic.
- Managing relational data and schema evolution with SQLAlchemy, PostgreSQL, and Alembic.
- Implementing JWT authentication, password hashing, and safer password-reset flows.
- Integrating an external LLM API behind a backend service abstraction.
- Writing backend and frontend tests and automating checks with GitHub Actions.
- Building multi-stage Docker images and orchestrating services with Docker Compose.
- Using Nginx as a static web server and reverse proxy.
- Publishing container images to Amazon ECR and deploying them to EC2.
- Administering an EC2 instance through Systems Manager rather than exposing SSH.
- Adding application and host metrics with Prometheus, Node Exporter, and Grafana.
- Verifying a deployment with health checks and end-to-end smoke tests.
- Considering cloud cost, secrets handling, and cleanup as part of deployment work.

## Known limitations

- Listening and Reading currently use short sample activities, not a complete official-length question bank.
- Listening narration uses browser speech synthesis, not professionally recorded IELTS audio.
- Writing practice currently focuses on a Task 2 sample prompt in the UI.
- Speaking practice currently focuses on a Part 2 cue card and evaluates a user-provided transcript; there is no direct audio recording or pronunciation analysis.
- Practice history is stored in local storage and is not synchronized across devices or accounts.
- The dashboard contains demo progress figures; server-side learner analytics are not yet implemented.
- Several workspace areas, including the learning hub, achievements, and planner, are still UI placeholders.
- HTTPS, centralized logs, alerting, automated backups, and a continuously running production environment are not part of the validated demo deployment.

## Getting started

### Prerequisites

- Git
- Docker Engine
- Docker Compose v2

### 1. Clone the repository

```bash
git clone https://github.com/tanahmeeedsx/ieltsmate.git
cd ieltsmate
```

### 2. Create the environment file

Create a root-level `.env.docker` file. Do not commit it.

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

GROQ_API_KEY=your-groq-api-key
GROQ_MODEL_ID=openai/gpt-oss-120b
```

### 3. Validate and start the application

```bash
docker compose --env-file .env.docker config --quiet
docker compose --env-file .env.docker up -d --build
docker compose --env-file .env.docker ps
```

### 4. Verify the services

```bash
curl -i http://localhost:8081/api/health
curl -i http://localhost:8081/api/health/database
```

Open [http://localhost:8081](http://localhost:8081).

FastAPI's interactive API documentation is available at [http://localhost:8001/docs](http://localhost:8001/docs).

### Useful commands

```bash
# View service status
docker compose --env-file .env.docker ps

# Follow logs
docker compose --env-file .env.docker logs -f

# Stop running containers without removing them
docker compose --env-file .env.docker stop

# Start previously stopped containers
docker compose --env-file .env.docker start

# Stop services and preserve named volumes
docker compose --env-file .env.docker down

# Restart after code changes
docker compose --env-file .env.docker up -d --build
```

Do not use `docker compose down -v` unless you intentionally want to delete the PostgreSQL and monitoring volumes.

## Environment variables

| Variable | Purpose |
|---|---|
| `DB_USER` | PostgreSQL username |
| `DB_PASSWORD` | PostgreSQL password |
| `DB_HOST` | Database hostname; use `postgres` inside Compose |
| `DB_PORT` | PostgreSQL port, normally `5432` |
| `DB_NAME` | Database name |
| `JWT_SECRET_KEY` | Secret used to sign JWTs |
| `JWT_ALGORITHM` | JWT signing algorithm, normally `HS256` |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP server port |
| `SMTP_USERNAME` | SMTP account username |
| `SMTP_PASSWORD` | SMTP account/app password |
| `SMTP_FROM_EMAIL` | Sender email address |
| `FRONTEND_URL` | Frontend base URL used in reset links |
| `GROQ_API_KEY` | Groq API key for AI evaluation |
| `GROQ_MODEL_ID` | Groq model identifier |

Never commit `.env.docker`, `.env.production`, API keys, app passwords, database credentials, JWT secrets, or database backups.

## Roadmap

- [x] React frontend and FastAPI backend foundation.
- [x] Account registration, login, profile management, and password recovery.
- [x] PostgreSQL persistence and Alembic migrations.
- [x] Listening, Reading, Writing, and Speaking starter practice activities.
- [x] Groq-powered Writing and transcript-based Speaking evaluation.
- [x] Backend and frontend automated tests.
- [x] GitHub Actions CI workflow.
- [x] Dockerfiles and local/production Docker Compose configurations.
- [x] Prometheus, Grafana, and Node Exporter monitoring setup.
- [x] AWS ECR and EC2 deployment validation.
- [ ] Full-length IELTS Academic practice tests and richer question types.
- [ ] Account-synchronized attempts, answers, and progress analytics.
- [ ] Speaking audio capture, transcription, and consent-aware processing.
- [ ] HTTPS, centralized logging, alerting, and automated backups.
- [ ] Cost-aware, repeatable cloud deployment automation.

---

## Project notes

IELTSMate is an independent learning and engineering project. AI feedback and estimated bands are for practice only and must not be represented as official IELTS scores. Practice content is original illustrative material and is not copied from official IELTS test papers.

**Repository:** [github.com/tanahmeeedsx/ieltsmate](https://github.com/tanahmeeedsx/ieltsmate)

## Project Completion

IELTSMate's development and deployment validation are complete.

- Built and tested the full-stack IELTS Academic practice platform.
- Containerized the frontend and backend with Docker and Docker Compose.
- Configured Nginx, PostgreSQL, Prometheus, and Grafana.
- Validated the application on AWS EC2, including API and database health checks.
- Published the project source and documentation to GitHub.

### Infrastructure Cleanup

The temporary AWS deployment was intentionally decommissioned after validation. The EC2 instance, ECR repositories, and temporary S3 buckets were deleted, along with the temporary deployment resources. The application is therefore not currently hosted on that AWS instance.

The source code remains available in this repository for local setup and future deployment.
