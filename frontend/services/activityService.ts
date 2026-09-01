import { api } from "@/lib/axios"

// API calls for recommendation
export async function fetchRecommendations(mood: string, intensity: number) {
  const { data } = await api.post("/recommend/", { mood, intensity })
  return data
}


//API calls for session and activity tracking 
export async function trackActivityOpen(sessionId: string, activityId: string) {
  await api.patch(`/recommend/session/${sessionId}/activity/${activityId}`, { was_opened: true })
}

export async function trackActivityComplete(sessionId: string, activityId: string) {
  await api.patch(`/recommend/session/${sessionId}/activity/${activityId}`, { was_completed: true })
}

export async function savePostMood(sessionId: string, rating: number) {
  await api.patch(`/recommend/session/${sessionId}/post-mood`, { post_mood_rating: rating })
}

// API call for fetching YouTube videos for an activity
export async function fetchActivityVideos(params: {
  activity_id?: string
  activity_name: string
  category: string
  mood?: string
  duration_minutes?: number
}) {
  const { data } = await api.post("/recommend/video", params)
  return data
}

