from uuid import uuid4, UUID
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import  Mapped, mapped_column, relationship
from sqlalchemy import String, Integer, Text,  DateTime, ForeignKey, Boolean
from datetime import datetime
from app.database import Base,engine

# class Base(DeclarativeBase):
#     pass


def create_table():
    Base.metadata.create_all(bind=engine)


class User(Base):
    __tablename__="users"

    id:Mapped[UUID] = mapped_column(UUID(as_uuid=True),primary_key=True, default=uuid4)
    name:Mapped[str] = mapped_column(String(50), nullable=False)
    email:Mapped[str] = mapped_column(String, nullable= False, unique=True)
    password_hash:Mapped[str] = mapped_column(String, nullable= False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    sessions = relationship("MoodSession", back_populates="user")

class Activity(Base):
    __tablename__ = "activities"

    id:Mapped[UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    name: Mapped[str] = mapped_column(String, nullable=False)
    category: Mapped[str] = mapped_column(String, nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    duration_minutes: Mapped[int | None] = mapped_column(Integer, nullable=True)
    intensity_level: Mapped[str | None] = mapped_column(String, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    session_activities = relationship("SessionActivity", back_populates="activity")

class MoodSession(Base):
    __tablename__ = "mood_sessions"

    id:Mapped[UUID] = mapped_column(UUID(as_uuid=True),primary_key=True, default=uuid4)
    user_id: Mapped[UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False,)
    mood: Mapped[str] = mapped_column(String, nullable=False)
    intensity: Mapped[int] = mapped_column(Integer, nullable=False)
    post_mood_rating: Mapped[int | None] = mapped_column(Integer, nullable=True,)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    user = relationship("User", back_populates="sessions",)
    activities = relationship("SessionActivity", back_populates="session",)

class SessionActivity(Base):
    __tablename__ = "session_activities"

    id: Mapped[UUID] = mapped_column(UUID(as_uuid=True),primary_key=True,default=uuid4,)
    session_id: Mapped[UUID] = mapped_column(UUID(as_uuid=True),ForeignKey("mood_sessions.id"),nullable=False,)
    activity_id: Mapped[UUID] = mapped_column(UUID(as_uuid=True),ForeignKey("activities.id"),nullable=False)
    was_recommended: Mapped[bool] = mapped_column(Boolean,default=True,)
    was_opened: Mapped[bool] = mapped_column(Boolean,default=False,)
    was_completed: Mapped[bool] = mapped_column(Boolean,default=False,)
    rank_shown: Mapped[int | None] = mapped_column(Integer,nullable=True,)
    interacted_at: Mapped[datetime | None] = mapped_column(DateTime,nullable=True,)
    session = relationship("MoodSession",back_populates="activities",)
    activity = relationship("Activity",back_populates="session_activities",)

class MoodRule(Base):
    __tablename__ = "mood_rules"

    id: Mapped[UUID] = mapped_column(UUID(as_uuid=True),primary_key=True,default=uuid4,)
    mood: Mapped[str] = mapped_column(String, nullable=False)
    intensity_min: Mapped[int] = mapped_column(Integer,nullable=False,)
    intensity_max: Mapped[int] = mapped_column(Integer,nullable=False,)
    activity_category: Mapped[str] = mapped_column(String,nullable=False,)
    priority: Mapped[int] = mapped_column(Integer,nullable=False,)

# def create_table():
#     Base.metadata.create_all(engine)