from pydantic import BaseModel, ConfigDict, EmailStr, Field
from uuid import UUID
from datetime import datetime
from typing import Literal, Optional

MoodLiteral = Literal["happy", "calm", "sad", "anxious", "tired", "focused", "stressed"]


class UserCreate(BaseModel):
    name:str
    email:EmailStr
    password:str

class UserLogin(BaseModel):
    email: EmailStr
    password: str
    
class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    name: str
    email: EmailStr
    created_at: datetime


class ActivityOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    name: str
    category: str
    description: Optional[str] = None
    duration_minutes: Optional[int] = None
    intensity_level: Optional[str] = None
 
 
class RecommendRequest(BaseModel):
    mood: MoodLiteral
    intensity: int = Field(ge=1, le=5)


class RecommendResponse(BaseModel):
    session_id: UUID
    mood: str
    intensity: int
    top_pick: ActivityOut
    other_options: list[ActivityOut]
 
 
class SessionActivityUpdate(BaseModel):
    was_opened: Optional[bool] = None
    was_completed: Optional[bool] = None
 
 
class PostMoodUpdate(BaseModel):
    post_mood_rating: int = Field(ge=1, le=5)


class YouTubeVideoInfo(BaseModel):
    video_id: str
    title: str
    description: str
    thumbnail_url: str
    channel_title: str
    embed_url: str


class ActivityVideoRequest(BaseModel):
    activity_id: Optional[str] = None
    activity_name: str
    category: str
    mood: Optional[str] = None
    duration_minutes: Optional[int] = None


class ActivityVideoResponse(BaseModel):
    query_used: str
    primary_video: Optional[YouTubeVideoInfo] = None
    videos: list[YouTubeVideoInfo] = []
 