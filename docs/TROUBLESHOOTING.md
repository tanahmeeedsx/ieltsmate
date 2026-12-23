# Local Troubleshooting

This guide covers common problems when running IELTSMate locally with Docker Compose.

Run commands from the repository root unless a section says otherwise.

## Compose reports a missing environment variable

Confirm that the local environment file exists:

```bash
test -f .env.docker && echo "Environment file found"
```

Check variable names against the root README and Compose configuration. Do not print the file contents into shared logs or support requests.

Validate the rendered configuration:

```bash
docker compose --env-file .env.docker config --quiet
```

## A service is not starting

Inspect service status and recent logs:

```bash
docker compose --env-file .env.docker ps
docker compose --env-file .env.docker logs --tail=100 backend
docker compose --env-file .env.docker logs --tail=100 frontend
docker compose --env-file .env.docker logs --tail=100 postgres
```

Use the relevant service name when checking other logs, such as `grafana` or `prometheus`.

## The frontend cannot reach the API

The local frontend is exposed at port 8081 and the backend is exposed at port 8001. Check that both containers are running and healthy:

```bash
docker compose --env-file .env.docker ps
curl -i http://localhost:8081/api/health
curl -i http://localhost:8001/health
```

If a port is already in use, identify the process before stopping it. Do not kill unrelated processes blindly.

## Database health check fails

Check the PostgreSQL container and its logs:

```bash
docker compose --env-file .env.docker ps postgres
docker compose --env-file .env.docker logs --tail=100 postgres
```

The database health check uses the configured PostgreSQL user and database. Verify that the local environment values are consistent. The backend applies Alembic migrations during container startup, so inspect backend logs for migration errors too.

## Monitoring pages are unavailable

The local Grafana and Prometheus interfaces are exposed on ports 3000 and 9090 respectively:

- [Grafana](http://localhost:3000)
- [Prometheus](http://localhost:9090)

Check the relevant container status and logs before changing configuration.

## Docker is using too many resources

Inspect running containers and their resource use:

```bash
docker ps
docker stats --no-stream
docker system df
free -h
df -h
```

To pause this project's containers while preserving its named volumes:

```bash
docker compose --env-file .env.docker stop
```

Resume them with:

```bash
docker compose --env-file .env.docker start
```

Avoid `docker compose down -v` and broad prune commands while diagnosing resource usage. See [OPERATIONS.md](OPERATIONS.md) for more detailed host diagnostics and database backup guidance.
