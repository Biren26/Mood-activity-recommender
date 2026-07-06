import { api } from "@/lib/axios"


export async function fetchRecommendations(mood: string, intensity: number) {
  const { data } = await api.post("/recommend/", { mood, intensity })
  return data
}

export async function trackActivityOpen(sessionId: string, activityId: string) {
  await api.patch(`/recommend/session/${sessionId}/activity/${activityId}`, { was_opened: true })
}

export async function trackActivityComplete(sessionId: string, activityId: string) {
  await api.patch(`/recommend/session/${sessionId}/activity/${activityId}`, { was_completed: true })
}

export async function savePostMood(sessionId: string, rating: number) {
  await api.patch(`/recommend/session/${sessionId}/post-mood`, { post_mood_rating: rating })
}
