# IELTSMate Operations Runbook

This guide covers the current single-host Docker Compose deployment. It does not describe an AWS deployment.

## Prerequisites

- Docker Engine and the Docker Compose plugin
- A root-level `.env.docker` file populated with the required database and application settings
- The repository checked out locally

Never commit `.env.docker` or paste its secrets into issues, logs, or chat.

## Start or update the stack

Run these commands from the repository root:

```bash
docker compose --env-file .env.docker config --quiet
docker compose --env-file .env.docker up -d --build
docker compose --env-file .env.docker ps
```

The Compose file binds the frontend to `127.0.0.1:8081` and the backend to `127.0.0.1:8001`. PostgreSQL is not published on a host port.

## Health checks and logs

```bash
curl -fsS http://localhost:8081/api/health
curl -fsS http://localhost:8081/api/health/database
docker compose --env-file .env.docker ps
docker compose --env-file .env.docker logs --tail=100 backend
docker compose --env-file .env.docker logs --tail=100 frontend
docker compose --env-file .env.docker logs --tail=100 postgres
```

The backend health endpoint checks application liveness. The database health endpoint verifies a database connection. A healthy container alone does not prove that every user flow works; also smoke-test registration, login, and password reset in a non-production environment.

## Diagnose a slow Docker host

Run these read-only checks before stopping or removing anything:

```bash
# List every running container, including containers outside this project
docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}'

# Show live CPU, memory, network and block-I/O usage per running container
docker stats --no-stream

# Show Docker disk usage
docker system df

# Check host memory, swap, disk space and load
free -h
swapon --show
df -h
uptime

# Show the most CPU- and memory-intensive host processes
ps aux --sort=-%cpu | head -15
ps aux --sort=-%mem | head -15
```

Look for a container with sustained high CPU, unusually high memory use, or rapidly growing block I/O. Compare `docker stats` with host-level process and memory data; do not assume Docker is responsible until the measurements point to it.

For this project only, inspect its containers with:

```bash
docker compose --env-file .env.docker ps
docker compose --env-file .env.docker top
```

If you need to pause IELTSMate after confirming it is the source of the load, stop only this Compose project:

```bash
docker compose --env-file .env.docker stop
```

This preserves the PostgreSQL volume. Avoid `docker system prune`, deleting containers or images indiscriminately, and especially `docker compose down -v` while diagnosing a performance issue. Do not kill unrelated host processes without identifying them first.

## Create a PostgreSQL backup

Create the backup directory, then write a timestamped custom-format dump:

```bash
mkdir -p backups
docker compose --env-file .env.docker exec -T postgres sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc' > "backups/ieltsmate-$(date +%Y%m%d-%H%M%S).dump"
```

Check that the dump is non-empty:

```bash
test -s backups/ieltsmate-*.dump
```

Store backups securely outside the application host as well. Restrict access because database backups contain user data. Do not commit backups to Git.

## Restore a backup

A restore can overwrite existing database objects and data. Confirm the target environment and take a fresh backup before proceeding.

For a disposable or intentionally replaced database, restore a custom-format dump with:

```bash
cat backups/your-backup.dump | docker compose --env-file .env.docker exec -T postgres sh -c 'pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists'
```

Replace the example filename with the exact backup you intend to restore. Do not run this against production without a reviewed recovery plan.

## Database migrations

The backend container runs `alembic upgrade head` on startup before launching Uvicorn. Review migration files before deployment and always back up the database before applying schema changes to a production database.

## Stop and restart safely

```bash
docker compose --env-file .env.docker restart
docker compose --env-file .env.docker stop
docker compose --env-file .env.docker start
```

**Data safety:** Do not use `docker compose down -v`. The `postgres_data` named volume contains the database and removing it deletes persistent data.

## Incident checklist

1. Check container status and recent logs.
2. Check `/api/health` and `/api/health/database`.
3. Confirm the environment file exists without printing its contents.
4. Check available disk space on the host.
5. Preserve the PostgreSQL volume and create a backup before recovery actions.
6. Record the symptoms, relevant timestamps, and the deployment commit.
