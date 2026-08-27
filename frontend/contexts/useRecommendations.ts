import { useState } from "react"
import { fetchRecommendations } from "@/services/activityService"
import { RecommendResponse, Mood } from "@/types/activity"

//hooks for recommendation
export function useRecommendations() {
  const [data, setData] = useState<RecommendResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)


  //hooks for mood 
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
   
  //it rest the data and error 
  function reset() {
    setData(null)
    setError(null)
  }

  return { data, loading, error, recommend, reset }
}