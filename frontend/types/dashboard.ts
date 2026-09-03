import { Mood } from "./activity";

export interface MoodLogEntry {
  id: string;
  mood: Mood;
  intensity: number; // 1 - 5
  timestamp: string; // ISO string
  day: string; // e.g. "Mon", "Tue"
  dateFormatted: string; // e.g. "Sep 3"
  note?: string;
}

export interface DailyActivityItem {
  id: string;
  title: string;
  category: "meditation" | "music" | "yoga" | "journaling" | "exercise" | "breathing" | "nature" | "custom";
  duration: string;
  durationMinutes: number;
  completed: boolean;
  timeLabel?: string;
  description?: string;
  isCustom?: boolean;
}

export interface ActivityRecommendationItem {
  id: string;
  title: string;
  desc: string;
  duration: string;
  durationMinutes: number;
  category: string;
  intensityLevel: "low" | "medium" | "high";
  img: string;
}

export interface DashboardStats {
  totalSessions: number;
  meditations: number;
  exercises: number;
  musicMinutes: number;
  currentStreak: number;
  longestStreak: number;
}
