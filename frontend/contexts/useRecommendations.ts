import { useState } from "react"
import { fetchRecommendations } from "@/services/activityService"
import { RecommendResponse, Mood } from "@/types/activity"

// Custom hook for fetching and managing mood-based activity recommendations
export function useRecommendations() {
  const [data, setData] = useState<RecommendResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)


  // Fetch recommendations based on selected mood and intensity level
  async function recommend(mood: Mood, intensity: number) {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchRecommendations(mood, intensity)
      setData(result)
    } catch {
      setError("Could not load recommendations. Please try again.")
    } finally {
      setLoading(false)
    }
  }
   
  // Reset recommendations and clear error states
  function reset() {
    setData(null)
    setError(null)
  }

  return { data, loading, error, recommend, reset }
}