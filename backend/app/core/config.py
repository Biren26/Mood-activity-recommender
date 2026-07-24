# Configurations for the knova-backend

from functools import lru_cache
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlparse, urlunparse

from pydantic_settings import BaseSettings, SettingsConfigDict

settings = None

# Points to the backend/ directory (this file lives in backend/core/)
BASE_DIR = Path(__file__).resolve().parent.parent


def get_database_url(async_mode: bool = False) -> str:
    url = str(get_settings().DATABASE_URL).strip()
    if not url:
        return url

    parsed = urlparse(url)
    if parsed.scheme.startswith("postgresql"):
        query_items = dict(parse_qsl(parsed.query, keep_blank_values=True))
        if "sslmode" not in query_items:
            query_items["sslmode"] = "require"
            parsed = parsed._replace(query=urlencode(query_items))
            url = urlunparse(parsed)

    if async_mode:
        if url.startswith("postgresql://") and "+asyncpg" not in url:
            return url.replace("postgresql://", "postgresql+asyncpg://", 1)
        if url.startswith("postgresql+psycopg2://"):
            return url.replace("postgresql+psycopg2://", "postgresql+asyncpg://", 1)
        if url.startswith("postgresql+psycopg://"):
            return url.replace("postgresql+psycopg://", "postgresql+asyncpg://", 1)

    return url


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env",
        extra="ignore",
    )

    DEBUG: bool = True

    DATABASE_URL: str = ""
    REDIS_URL: str = ""

    SECRET_KEY: str = "6VRDxcKBzwFoV3LpBv2LF3GtUFjh8t_Mlos9I6X2AK4"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES:  int = 30
    REFRESH_TOKEN_EXPIRE_MINUTES: int = 24 * 60

    # Exact frontend origins allowed by CORS. Cannot be ["*"] because
    # allow_credentials=True forbids the wildcard. Override in prod via the
    # ALLOW_ORIGINS env var, e.g. '["https://your-app.vercel.app"]'.
    ALLOW_ORIGINS: list[str] = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ]



@lru_cache
def get_settings():
    global settings
    if settings is None:
        settings = Settings()
    return settings