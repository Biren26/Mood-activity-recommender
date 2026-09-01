# app/api/routes/recommend.py
import uuid
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession
from uuid import UUID

from app.database import get_db
from app.rules import get_recommended_categories
from app.models import Activity, MoodSession, SessionActivity, User
from app.core.security import decode_token
from app.schemas.user import (
    RecommendRequest,
    RecommendResponse,
    SessionActivityUpdate,
    PostMoodUpdate,
    ActivityVideoRequest,
    ActivityVideoResponse,
)
from app.services.youtube_service import build_activity_search_query, search_youtube_videos

router = APIRouter(prefix="/recommend", tags=["recommendations"])

async def _get_or_create_user(db: AsyncSession, user_id: UUID) -> User:
    """
    The frontend doesn't have auth wired up yet and calls the API with a
    hardcoded placeholder user_id (see hooks/useRecommendations.ts). Without
    this, every /recommend/ call would 500 with a foreign-key violation on a
    fresh database. Once real auth exists, this becomes a no-op for real users
    (they'll already exist) and can be removed for anonymous ones.
    """
    result = await db.execute(
        select(User).where(User.id == user_id)
    )
    user = result.scalar_one_or_none()
    
    if user:
        return user
    
    user = User(
        id=user_id,
        name="Guest",
        email=f"guest-{user_id}@placeholder.local",
        password_hash="unset",
    )
    db.add(user)
    await db.flush()
    return user

@router.post("/", response_model=RecommendResponse)
async def get_recommendations(
    body: RecommendRequest,
    request: Request,
    user_id: Optional[UUID] = None,
    db: AsyncSession = Depends(get_db)
):
    if not user_id:
        token = request.cookies.get("access_token")
        if token:
            try:
                payload = decode_token(token)
                if payload:
                    sub = payload.get("sub")
                    if sub:
                        user_id = UUID(sub)
            except Exception:
                pass

    if not user_id:
        user_id = UUID("00000000-0000-0000-0000-000000000001")

    await _get_or_create_user(db, user_id)

    # 1. Get ordered categories from the rule engine
    categories = get_recommended_categories(body.mood, body.intensity)

    # 2. Fetch one activity per category (randomized so repeat visits aren't
    #    stuck seeing the exact same activity every time)
    activities = []
    seen_ids = set()
    
    for cat in categories:
        result = await db.execute(
            select(Activity)
            .where(Activity.category == cat)
            .order_by(func.random())
            .limit(1)
        )
        activity = result.scalar_one_or_none()
        
        if activity and activity.id not in seen_ids:
            activities.append(activity)
            seen_ids.add(activity.id)

    if not activities:
        raise HTTPException(
            status_code=404,
            detail="No activities found for this mood/intensity. Has the activities table been seeded? Run seed.py.",
        )

    # 3. Log the session
    session = MoodSession(
        user_id=user_id,
        mood=body.mood,
        intensity=body.intensity
    )
    db.add(session)
    await db.flush()

    # 4. Log which activities were shown at which rank
    for rank, activity in enumerate(activities, start=1):
        db.add(
            SessionActivity(
                session_id=session.id,
                activity_id=activity.id,
                was_recommended=True,
                rank_shown=rank,
            )
        )
    
    await db.commit()

    return RecommendResponse(
        session_id=session.id,
        mood=body.mood,
        intensity=body.intensity,
        top_pick=activities[0],
        other_options=activities[1:],
    )

@router.patch("/session/{session_id}/activity/{activity_id}")
async def update_activity_interaction(
    session_id: UUID,
    activity_id: UUID,
    body: SessionActivityUpdate,
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(SessionActivity)
        .where(
            SessionActivity.session_id == session_id,
            SessionActivity.activity_id == activity_id,
        )
    )
    sa = result.scalar_one_or_none()
    
    if not sa:
        raise HTTPException(status_code=404, detail="Not found")
    
    if body.was_opened is not None:
        sa.was_opened = body.was_opened
    if body.was_completed is not None:
        sa.was_completed = body.was_completed
    
    await db.commit()
    return {"status": "updated"}

@router.patch("/session/{session_id}/post-mood")
async def update_post_mood(
    session_id: UUID,
    body: PostMoodUpdate,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(MoodSession).where(MoodSession.id == session_id)
    )
    session = result.scalar_one_or_none()
    
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    
    session.post_mood_rating = body.post_mood_rating
    await db.commit()
    return {"status": "saved", "post_mood_rating": body.post_mood_rating}

@router.post("/video", response_model=ActivityVideoResponse)
async def get_activity_video(
    body: ActivityVideoRequest,
):
    """
    Constructs a YouTube search query from the selected activity and
    calls YouTube Data API v3 to return embeddable videos.
    """
    query = build_activity_search_query(
        activity_name=body.activity_name,
        category=body.category,
        mood=body.mood,
        duration_minutes=body.duration_minutes,
    )
    
    videos = await search_youtube_videos(query=query, max_results=4)
    
    primary_video = videos[0] if videos else None
    
    return ActivityVideoResponse(
        query_used=query,
        primary_video=primary_video,
        videos=videos,
    )