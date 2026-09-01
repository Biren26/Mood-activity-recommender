from functools import lru_cache
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlparse, urlunparse

from pydantic_settings import BaseSettings, SettingsConfigDict

settings = None

# Points to the backend/ directory (this file lives in backend/app/core/)
BASE_DIR = Path(__file__).resolve().parent.parent.parent

def get_database_url(async_mode: bool = False) -> str:
    url = str(get_settings().DATABASE_URL).strip()
    if not url:
        return url

    parsed = urlparse(url)
    
    # Ensure SSL mode for Supabase
    if parsed.scheme.startswith("postgresql"):
        query_items = dict(parse_qsl(parsed.query, keep_blank_values=True))
        if "sslmode" not in query_items:
            query_items["sslmode"] = "require"
            parsed = parsed._replace(query=urlencode(query_items))
            url = urlunparse(parsed)

    # Convert to asyncpg for async mode
    if async_mode:
        if url.startswith("postgresql://"):
            url = url.replace("postgresql://", "postgresql+asyncpg://", 1)
        elif url.startswith("postgresql+psycopg2://"):
            url = url.replace("postgresql+psycopg2://", "postgresql+asyncpg://", 1)
        elif url.startswith("postgresql+psycopg://"):
            url = url.replace("postgresql+psycopg://", "postgresql+asyncpg://", 1)

        # For asyncpg, we must strip `sslmode` query parameter to avoid driver errors.
        parsed = urlparse(url)
        query_items = dict(parse_qsl(parsed.query, keep_blank_values=True))
        if "sslmode" in query_items:
            del query_items["sslmode"]
            parsed = parsed._replace(query=urlencode(query_items))
            url = urlunparse(parsed)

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
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    REFRESH_TOKEN_EXPIRE_MINUTES: int = 24 * 60

    GOOGLE_CLIENT_ID: str = ""
    YOUTUBE_API_KEY: str = ""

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