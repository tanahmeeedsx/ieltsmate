# Local Development Guide

This guide describes the supported local development workflows for IELTSMate.

## Prerequisites

- Git
- Docker Engine and the Docker Compose plugin
- Python 3.14 for backend development outside Docker
- Node.js 22 and npm for frontend development outside Docker

## Get the source

```bash
git clone https://github.com/tanahmeeedsx/ieltsmate.git
cd ieltsmate
```

## Run the full stack with Docker Compose

Create the root-level `.env.docker` file using the variable names documented in the root README. Use local-only credentials and keep the file private.

Validate the Compose configuration and start the services:

```bash
docker compose --env-file .env.docker config --quiet
docker compose --env-file .env.docker up -d --build
docker compose --env-file .env.docker ps
```

Open the frontend at [http://localhost:8081](http://localhost:8081). The backend API is available at [http://localhost:8001](http://localhost:8001), with interactive documentation at [http://localhost:8001/docs](http://localhost:8001/docs).

## Work on the backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-dev.txt
python -m pytest -v
```

A standalone backend process needs a PostgreSQL database and the environment variables expected by the application. For a reproducible full-stack environment, use Docker Compose.

## Work on the frontend

```bash
cd frontend
npm ci
npm run dev
```

Useful frontend checks:

```bash
npm test
npm run build
npm run lint
```

## Stop and resume the stack

Stop containers without removing them or their named volumes:

```bash
docker compose --env-file .env.docker stop
```

Resume stopped containers:

```bash
docker compose --env-file .env.docker start
```

To remove the containers and network while preserving named volumes, use `docker compose --env-file .env.docker down`. Do not add `-v` unless you intentionally want to delete persisted database and monitoring data.

## Further reading

- [Operations runbook](OPERATIONS.md) — health checks, logs, backups, restores, and host diagnostics.
- [Testing guide](TESTING.md) — local test commands and CI behavior.
- [Contributing guide](../CONTRIBUTING.md) — branches, commits, and pull requests.
