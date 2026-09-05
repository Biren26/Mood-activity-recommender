import { api } from "@/lib/axios"

// Fetch personalized activity recommendations based on mood and intensity
export async function fetchRecommendations(mood: string, intensity: number) {
  const { data } = await api.post("/recommend/", { mood, intensity })
  return data
}


// Track when a user opens an activity card within a recommendation session
export async function trackActivityOpen(sessionId: string, activityId: string) {
  await api.patch(`/recommend/session/${sessionId}/activity/${activityId}`, { was_opened: true })
}

// Track when a user marks an activity as completed
export async function trackActivityComplete(sessionId: string, activityId: string) {
  await api.patch(`/recommend/session/${sessionId}/activity/${activityId}`, { was_completed: true })
}

// Save user's post-activity reflection mood rating
export async function savePostMood(sessionId: string, rating: number) {
  await api.patch(`/recommend/session/${sessionId}/post-mood`, { post_mood_rating: rating })
}

// Fetch relevant YouTube instructional/guided videos for a selected activity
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

