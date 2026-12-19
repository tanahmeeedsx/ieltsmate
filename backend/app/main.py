from fastapi import FastAPI, HTTPException, status, Request
from sqlalchemy import text
from prometheus_client import Counter, Histogram, generate_latest, CONTENT_TYPE_LATEST
from starlette.responses import Response
from time import perf_counter

from app.core.database import engine
from app.api.auth import router as auth_router
from app.api.evaluation import router as evaluation_router

app = FastAPI(title="IELTSMate API")

REQUEST_COUNT = Counter(
    "ieltsmate_http_requests_total",
    "Total HTTP requests",
    ["method", "endpoint", "status_code"],
)

REQUEST_LATENCY = Histogram(
    "ieltsmate_http_request_duration_seconds",
    "HTTP request duration in seconds",
    ["method", "endpoint"],
)


@app.middleware("http")
async def prometheus_metrics_middleware(request: Request, call_next):
    if request.url.path == "/metrics":
        return await call_next(request)

    start_time = perf_counter()

    try:
        response = await call_next(request)
    except Exception:
        REQUEST_COUNT.labels(
            request.method, request.url.path, "500"
        ).inc()
        raise

    duration = perf_counter() - start_time
    endpoint = request.scope.get("route")
    endpoint_name = getattr(endpoint, "path", request.url.path)

    REQUEST_COUNT.labels(
        request.method, endpoint_name, str(response.status_code)
    ).inc()

    REQUEST_LATENCY.labels(
        request.method, endpoint_name
    ).observe(duration)

    return response


app.include_router(auth_router)
app.include_router(evaluation_router)


@app.get("/")
def root():
    return {"message": "Welcome to IELTSMate!"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.get("/health/database")
def database_health():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {"database": "connected"}

    except Exception:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database unavailable",
        )


@app.get("/metrics", include_in_schema=False)
def metrics():
    return Response(
        content=generate_latest(),
        media_type=CONTENT_TYPE_LATEST,
    )
