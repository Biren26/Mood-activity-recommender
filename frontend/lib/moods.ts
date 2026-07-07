import { MoodOption } from "@/types/activity";
import type { StaticImageData } from "next/image"

import yogaImg from "@/assets/images/yoga.png";
import meditationImg from "@/assets/images/meditation.jpg";
import musicImg from "@/assets/images/music.jpg";
import studyImg from "@/assets/images/study.jpg";
import breathingImg from "@/assets/images/breathing.jpg";
import natureImg from "@/assets/images/nature.jpg";
import journalImg from "@/assets/images/journal.jpg";
import socialImg from "@/assets/images/social.jpg";
import exerciseImg from "@/assets/images/exercise.jpg";
import sleepImg from "@/assets/images/sleep.jpg";
import creativeImg from "@/assets/images/creative.jpg";

export const MOODS: MoodOption[] = [
  { key: "happy", label: "Happy", emoji: "😀", color: "bg-amber-100/50 text-amber-900 border-amber-200 dark:bg-amber-900/30 dark:text-amber-200 dark:border-amber-800" },
  { key: "calm", label: "Calm", emoji: "😌", color: "bg-emerald-100/50 text-emerald-900 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-200 dark:border-emerald-800" },
  { key: "stressed", label: "Stressed", emoji: "😰", color: "bg-blue-100/50 text-blue-900 border-blue-200 dark:bg-blue-900/30 dark:text-blue-200 dark:border-blue-800" },
  { key: "sad", label: "Sad", emoji: "😢", color: "bg-indigo-100/50 text-indigo-900 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-200 dark:border-indigo-800" },
  { key: "tired", label: "Tired", emoji: "😴", color: "bg-orange-100/50 text-orange-900 border-orange-200 dark:bg-orange-900/30 dark:text-orange-200 dark:border-orange-800" },
  { key: "anxious", label: "Anxious", emoji: "😨", color: "bg-red-100/50 text-red-900 border-red-200 dark:bg-red-900/30 dark:text-red-200 dark:border-red-800" },
  { key: "focused", label: "Focused", emoji: "🎯", color: "bg-stone-100/50 text-stone-900 border-stone-200 dark:bg-stone-800/50 dark:text-stone-300 dark:border-stone-700" },
]
 
export const INTENSITIES = [
  { value: 1, label: "Mild • barely noticeable" },
  { value: 2, label: "Slight • a little bit" },
  { value: 3, label: "Moderate • somewhat" },
  { value: 4, label: "Strong • quite impactful" },
  { value: 5, label: "Severe • very intense" },
]
 
export const ACTIVITY_IMAGES: Record<string, StaticImageData> = {
  yoga: yogaImg,
  music: musicImg,
  journaling: journalImg,
  study: studyImg,
  exercise: exerciseImg,
  meditation: meditationImg,
  breathing: breathingImg,
  nature: natureImg,
  social: socialImg,
  sleep: sleepImg,
  creative: creativeImg,
}