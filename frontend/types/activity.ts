export type Mood = "happy" | "calm" | "sad" | "anxious" | "tired" | "focused" | "stressed"

export interface Activity {
  id: string
  name: string
  category: string
  description: string
  duration_minutes: number
  intensity_level: "low" | "medium" | "high"
}

export interface MoodOption {
  key: Mood
  label: string
  emoji: string
  color: string
  icon?: string
  border?: string
  bg?: string
  text?: string
}

export interface RecommendResponse {
  session_id: string
  mood: Mood
  intensity: number
  top_pick: Activity       // Activity is already in your types
  other_options: Activity[]
}