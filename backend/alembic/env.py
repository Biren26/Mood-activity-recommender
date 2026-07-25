# alembic/env.py
import asyncio
from logging.config import fileConfig
import os
from pathlib import Path

from sqlalchemy import pool
from sqlalchemy.engine import Connection
from sqlalchemy.ext.asyncio import async_engine_from_config

from alembic import context
from app.database import Base
from app import models

# Load environment variables
from dotenv import load_dotenv
env_path = Path(__file__).parent.parent / ".env"
load_dotenv(env_path)

# this is the Alembic Config object, which provides
# access to the values within the .ini file in use.
config = context.config

# Interpret the config file for Python logging.
# This line sets up loggers basically.
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# add your model's MetaData object here
# for 'autogenerate' support
target_metadata = Base.metadata

def run_migrations_offline() -> None:
    """Run migrations in 'offline' mode."""
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()

def do_run_migrations(connection: Connection) -> None:
    context.configure(connection=connection, target_metadata=target_metadata)

    with context.begin_transaction():
        context.run_migrations()

async def run_async_migrations() -> None:
    """Run migrations in 'online' mode with async engine."""
    
    # Get the database URL from environment
    from app.core.config import get_database_url
    database_url = get_database_url(async_mode=True)
    
    # IMPORTANT: Escape the URL to prevent interpolation issues
    # Replace % with %% to escape it in config parser
    escaped_url = database_url.replace('%', '%%')
    
    # Create a new config section without interpolation
    from configparser import ConfigParser
    import tempfile
    
    # Create a temporary config with the URL
    temp_config = ConfigParser()
    temp_config.read_dict({
        'alembic': {
            'sqlalchemy.url': escaped_url
        }
    })
    
    # Update the config
    config.set_main_option("sqlalchemy.url", escaped_url)
    
    # Create engine directly with the URL, bypassing config interpolation
    connectable = async_engine_from_config(
        {'sqlalchemy.url': database_url},  # Use unescaped URL for engine
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    async with connectable.connect() as connection:
        await connection.run_sync(do_run_migrations)

    await connectable.dispose()

def run_migrations_online() -> None:
    """Run migrations in 'online' mode."""
    asyncio.run(run_async_migrations())

if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()