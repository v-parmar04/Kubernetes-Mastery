from dotenv import load_dotenv
from fastapi import FastAPI
from app.database import get_database_connection

load_dotenv()

app = FastAPI(
    title="Kubernetes Mastery API",
    description="Backend API for the Kubernetes Mastery application.",
    version="0.1.0",
)


@app.get("/")
def read_root() -> dict[str, str]:
    return {
        "application": "Kubernetes Mastery",
        "service": "backend",
        "status": "running",
    }


@app.get("/health")
def health_check() -> dict[str, str]:
    return {
        "status": "healthy",
    }


@app.get("/health/database")
def database_health_check() -> dict[str, str]:
    with get_database_connection() as connection:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
            cursor.fetchone()
    return {
        "status": "healthy",
        "database": "connected",
    }
