from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from sqlalchemy.orm import declarative_base

from app.core.config import get_database_url

# Get async database URL
DATABASE_URL = get_database_url(async_mode=True)

# Create async database engine
engine_kwargs = {
    "echo": True,
    "pool_pre_ping": True,
    "pool_size": 10,
    "max_overflow": 20,
}
if DATABASE_URL.startswith("postgresql"):
    engine_kwargs["connect_args"] = {"ssl": "require"}

engine = create_async_engine(DATABASE_URL, **engine_kwargs)

# Create async database session factory
AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    autocommit=False,
    autoflush=False,
    expire_on_commit=False,
)

# Base class for SQLAlchemy models
Base = declarative_base()

# Dependency to get DB session
async def get_db() -> AsyncSession:
    async with AsyncSessionLocal() as session:
        try:
            yield session
        finally:
            await session.close()