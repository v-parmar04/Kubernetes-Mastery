import os
from dotenv import load_dotenv

# Load configuration values from backend/.env.
load_dotenv()

# Application configuration.
APP_NAME = os.getenv("APP_NAME", "Kubernetes Mastery API")

# PostgreSQL configuration.
POSTGRES_HOST = os.environ["POSTGRES_HOST"]
POSTGRES_PORT = int(os.environ["POSTGRES_PORT"])
POSTGRES_DB = os.environ["POSTGRES_DB"]
POSTGRES_USER = os.environ["POSTGRES_USER"]
POSTGRES_PASSWORD = os.environ["POSTGRES_PASSWORD"]
