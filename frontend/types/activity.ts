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
  top_pick: Activity       
  other_options: Activity[]
}

export interface YouTubeVideo {
  video_id: string
  title: string
  description: string
  thumbnail_url: string
  channel_title: string
  embed_url: string
}

export interface ActivityVideoResponse {
  query_used: string
  primary_video: YouTubeVideo | null
  videos: YouTubeVideo[]
}