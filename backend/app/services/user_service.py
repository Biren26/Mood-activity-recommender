# app/services/user_service.py - Async version (ONLY what you have)
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from uuid import UUID

from app.models import User

# Insert Data
async def create_user(db: AsyncSession, name: str, email: str, password: str):
    user = User(name=name, email=email, password_hash=password)
    db.add(user)
    await db.commit()
    await db.refresh(user)
    return user

# Retrieve Data    
async def get_user_by_email(db: AsyncSession, email: str):
    stmt = select(User).where(User.email == email)
    result = await db.execute(stmt)
    return result.scalar_one_or_none()
    
# Retrieve Data from id 
async def get_user_by_id(db: AsyncSession, user_id: str | UUID):
    # Handle both string and UUID
    if isinstance(user_id, str):
        try:
            user_id = UUID(user_id)
        except ValueError:
            return None
    
    stmt = select(User).where(User.id == user_id)
    result = await db.execute(stmt)
    return result.scalar_one_or_none()