from fastapi import FastAPI, HTTPException, status
from sqlalchemy import text

from app.core.database import engine
from app.api.auth import router as auth_router

app = FastAPI(title="IELTSMate API")

app.include_router(auth_router)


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
