import { MoodOption } from "@/types/activity";
import type { StaticImageData } from "next/image"

// Predefined mood categories with display styling and emojis
export const MOODS: MoodOption[] = [
  { key: "happy", label: "Happy", emoji: "😀", color: "bg-amber-100/50 text-amber-900 border-amber-200 dark:bg-amber-900/30 dark:text-amber-200 dark:border-amber-800" },
  { key: "calm", label: "Calm", emoji: "😌", color: "bg-emerald-100/50 text-emerald-900 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-200 dark:border-emerald-800" },
  { key: "stressed", label: "Stressed", emoji: "😰", color: "bg-blue-100/50 text-blue-900 border-blue-200 dark:bg-blue-900/30 dark:text-blue-200 dark:border-blue-800" },
  { key: "sad", label: "Sad", emoji: "😢", color: "bg-indigo-100/50 text-indigo-900 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-200 dark:border-indigo-800" },
  { key: "tired", label: "Tired", emoji: "😴", color: "bg-orange-100/50 text-orange-900 border-orange-200 dark:bg-orange-900/30 dark:text-orange-200 dark:border-orange-800" },
  { key: "anxious", label: "Anxious", emoji: "😨", color: "bg-red-100/50 text-red-900 border-red-200 dark:bg-red-900/30 dark:text-red-200 dark:border-red-800" },
  { key: "focused", label: "Focused", emoji: "🎯", color: "bg-stone-100/50 text-stone-900 border-stone-200 dark:bg-stone-800/50 dark:text-stone-300 dark:border-stone-700" },
]
 

// Intensity scale options for mood rating (1 - 5)
export const INTENSITIES = [
  { value: 1, label: "Mild • barely noticeable" },
  { value: 2, label: "Slight • a little bit" },
  { value: 3, label: "Moderate • somewhat" },
  { value: 4, label: "Strong • quite impactful" },
  { value: 5, label: "Severe • very intense" },
]
 
// Static image asset mappings for activity categories
export const ACTIVITY_IMAGES: Record<string, string> = {
  yoga: "/yoga.png",
  music: "/music.jpg",
  journaling: "/journal.jpg",
  study: "/study.jpg",
  exercise: "/exercise.jpg",
  meditation: "/meditation.jpg",
  breathing: "/breathing.jpg",
  nature: "/nature.jpg",
  social: "/social.jpg",
  sleep: "/sleep.jpg",
  creative: "/creative.jpg",
}