import re

from sqlmodel import SQLModel
from sqlalchemy import text
from sqlalchemy.ext.asyncio import create_async_engine
from src.core.config import get_settings

settings = get_settings()

_schema = settings.database_schema.strip()
if _schema and not re.fullmatch(r"[a-z_][a-z0-9_]*", _schema):
    raise ValueError(f"Invalid database schema name: {_schema!r}")

_connect_args = {"server_settings": {"search_path": _schema}} if _schema else {}

engine = create_async_engine(
    settings.database_url,
    echo=False,
    pool_size=settings.db_pool_size,
    max_overflow=settings.db_max_overflow,
    pool_pre_ping=True,
    connect_args=_connect_args,
)


async def init_db():
    async with engine.begin() as conn:
        if _schema:
            await conn.execute(text(f'CREATE SCHEMA IF NOT EXISTS "{_schema}"'))
        await conn.run_sync(SQLModel.metadata.create_all)
