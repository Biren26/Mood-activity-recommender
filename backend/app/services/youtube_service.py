import html
import logging
from typing import Optional
import httpx

from app.core.config import get_settings
from app.schemas.user import YouTubeVideoInfo

logger = logging.getLogger("youtube_service")
settings = get_settings()

YOUTUBE_SEARCH_URL = "https://www.googleapis.com/youtube/v3/search"


def build_activity_search_query(
    activity_name: str,
    category: str,
    mood: Optional[str] = None,
    duration_minutes: Optional[int] = None,
) -> str:
    """
    Constructs an optimized, contextual YouTube search query tailored for
    guided mental health, mindfulness, relaxation, and activity tutorials.
    """
    category_lower = (category or "").lower().replace("_", " ")
    name_clean = activity_name.strip()

    # Category-specific enhancements
    if "breath" in category_lower:
        base_query = f"{name_clean} guided breathing exercise"
    elif "ground" in category_lower:
        base_query = f"{name_clean} guided grounding technique"
    elif "nature" in category_lower or "walk" in category_lower:
        base_query = f"{name_clean} relaxing nature walk scenery"
    elif "rest" in category_lower or "sleep" in category_lower:
        base_query = f"{name_clean} relaxing meditation"
    elif "creative" in category_lower:
        base_query = f"{name_clean} beginner creative guide"
    elif "social" in category_lower:
        base_query = f"{name_clean} connection guide"
    elif "yoga" in name_clean.lower() or "stretch" in name_clean.lower():
        base_query = f"{name_clean} guided routine"
    else:
        base_query = f"{name_clean} {category_lower} tutorial guide"

    # Append duration context if reasonable
    if duration_minutes and 3 <= duration_minutes <= 60:
        base_query += f" {duration_minutes} min"

    return base_query.strip()


async def search_youtube_videos(
    query: str,
    max_results: int = 4,
) -> list[YouTubeVideoInfo]:
    """
    Calls YouTube Data API v3 to search for embeddable videos matching the query.
    """
    api_key = settings.YOUTUBE_API_KEY
    if not api_key:
        logger.warning("YOUTUBE_API_KEY is not configured in environment settings.")
        return []

    params = {
        "part": "snippet",
        "q": query,
        "type": "video",
        "videoEmbeddable": "true",
        "maxResults": max_results,
        "key": api_key,
    }

    async with httpx.AsyncClient(timeout=10.0) as client:
        try:
            response = await client.get(YOUTUBE_SEARCH_URL, params=params)
            response.raise_for_status()
            data = response.json()
        except httpx.HTTPStatusError as e:
            logger.error(f"YouTube API returned error status {e.response.status_code}: {e.response.text}")
            return []
        except Exception as e:
            logger.error(f"Failed to query YouTube Data API: {str(e)}")
            return []

    items = data.get("items", [])
    videos: list[YouTubeVideoInfo] = []

    for item in items:
        video_id = item.get("id", {}).get("videoId")
        if not video_id:
            continue

        snippet = item.get("snippet", {})
        title = html.unescape(snippet.get("title", "YouTube Video"))
        description = html.unescape(snippet.get("description", ""))
        channel_title = html.unescape(snippet.get("channelTitle", ""))

        thumbnails = snippet.get("thumbnails", {})
        thumbnail_url = (
            thumbnails.get("high", {}).get("url")
            or thumbnails.get("medium", {}).get("url")
            or thumbnails.get("default", {}).get("url")
            or f"https://img.youtube.com/vi/{video_id}/hqdefault.jpg"
        )

        embed_url = f"https://www.youtube-nocookie.com/embed/{video_id}"

        videos.append(
            YouTubeVideoInfo(
                video_id=video_id,
                title=title,
                description=description,
                thumbnail_url=thumbnail_url,
                channel_title=channel_title,
                embed_url=embed_url,
            )
        )

    return videos
