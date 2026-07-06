import { useState } from "react"
import { fetchRecommendations } from "@/services/activityService"
import { RecommendResponse, Mood } from "@/types/activity"

export function useRecommendations() {
  const [data, setData] = useState<RecommendResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function recommend(mood: Mood, intensity: number) {
    setLoading(true)
    setError(null)
    try {
      // TODO: replace with real user ID from your auth context
      const userId = "00000000-0000-0000-0000-000000000001"
      const result = await fetchRecommendations(mood, intensity, userId)
      setData(result)
    } catch {
      setError("Could not load recommendations. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  function reset() {
    setData(null)
    setError(null)
  }

  return { data, loading, error, recommend, reset }
}