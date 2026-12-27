from fastapi import FastAPI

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
