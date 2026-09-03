"use client";

import { useState, useEffect, useCallback } from "react";
import { Mood } from "@/types/activity";
import { MoodLogEntry, DailyActivityItem, DashboardStats } from "@/types/dashboard";

const STORAGE_KEY_PREFIX = "felto_dashboard_state_v1";

const DEFAULT_MOOD_HISTORY: MoodLogEntry[] = [
  { id: "1", mood: "calm", intensity: 3, timestamp: new Date(Date.now() - 6 * 86400000).toISOString(), day: "Mon", dateFormatted: "Aug 28", note: "Morning breathwork helped start the week grounded" },
  { id: "2", mood: "stressed", intensity: 2, timestamp: new Date(Date.now() - 5 * 86400000).toISOString(), day: "Tue", dateFormatted: "Aug 29", note: "Busy afternoon meetings, listened to calm music" },
  { id: "3", mood: "focused", intensity: 4, timestamp: new Date(Date.now() - 4 * 86400000).toISOString(), day: "Wed", dateFormatted: "Aug 30", note: "Productive flow state on project deliverables" },
  { id: "4", mood: "happy", intensity: 5, timestamp: new Date(Date.now() - 3 * 86400000).toISOString(), day: "Thu", dateFormatted: "Aug 31", note: "Walk in the park during sunset" },
  { id: "5", mood: "calm", intensity: 4, timestamp: new Date(Date.now() - 2 * 86400000).toISOString(), day: "Fri", dateFormatted: "Sep 1", note: "Evening meditation before winding down" },
  { id: "6", mood: "calm", intensity: 3, timestamp: new Date(Date.now() - 1 * 86400000).toISOString(), day: "Sat", dateFormatted: "Sep 2", note: "Relaxing reading session with herbal tea" },
  { id: "7", mood: "calm", intensity: 3, timestamp: new Date().toISOString(), day: "Sun", dateFormatted: "Today", note: "Feeling peaceful and present" },
];

const DEFAULT_ACTIVITIES: DailyActivityItem[] = [
  {
    id: "act-1",
    title: "Morning Meditation",
    category: "meditation",
    duration: "10 min",
    durationMinutes: 10,
    completed: true,
    description: "Centered mindfulness to align mental focus for the day",
  },
  {
    id: "act-2",
    title: "Calm Lo-Fi Music",
    category: "music",
    duration: "20 min",
    durationMinutes: 20,
    completed: true,
    description: "Ambient soothing frequencies for nervous system regulation",
  },
  {
    id: "act-3",
    title: "Gentle Yoga Flow",
    category: "yoga",
    duration: "15 min",
    durationMinutes: 15,
    completed: false,
    description: "Full body gentle stretch to release physical tension",
  },
  {
    id: "act-4",
    title: "Evening Reflection Journal",
    category: "journaling",
    duration: "10 min",
    durationMinutes: 10,
    completed: false,
    description: "3 prompt gratitude journaling to decompress before sleep",
  },
];

export function useDashboardState() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentMood, setCurrentMood] = useState<Mood>("calm");
  const [currentIntensity, setCurrentIntensity] = useState<number>(3);
  const [currentNote, setCurrentNote] = useState<string>("Feeling peaceful and present");
  const [moodHistory, setMoodHistory] = useState<MoodLogEntry[]>(DEFAULT_MOOD_HISTORY);
  const [activities, setActivities] = useState<DailyActivityItem[]>(DEFAULT_ACTIVITIES);
  const [streakDays, setStreakDays] = useState<number>(7);

  // Initialize from LocalStorage
  useEffect(() => {
    try {
      const savedMood = localStorage.getItem(`${STORAGE_KEY_PREFIX}_mood`);
      const savedIntensity = localStorage.getItem(`${STORAGE_KEY_PREFIX}_intensity`);
      const savedNote = localStorage.getItem(`${STORAGE_KEY_PREFIX}_note`);
      const savedHistory = localStorage.getItem(`${STORAGE_KEY_PREFIX}_history`);
      const savedActivities = localStorage.getItem(`${STORAGE_KEY_PREFIX}_activities`);
      const savedStreak = localStorage.getItem(`${STORAGE_KEY_PREFIX}_streak`);

      if (savedMood) setCurrentMood(savedMood as Mood);
      if (savedIntensity) setCurrentIntensity(Number(savedIntensity));
      if (savedNote) setCurrentNote(savedNote);
      if (savedHistory) setMoodHistory(JSON.parse(savedHistory));
      if (savedActivities) setActivities(JSON.parse(savedActivities));
      if (savedStreak) setStreakDays(Number(savedStreak));
    } catch {
      // Ignore localStorage read errors
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Sync to LocalStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(`${STORAGE_KEY_PREFIX}_mood`, currentMood);
      localStorage.setItem(`${STORAGE_KEY_PREFIX}_intensity`, String(currentIntensity));
      localStorage.setItem(`${STORAGE_KEY_PREFIX}_note`, currentNote);
      localStorage.setItem(`${STORAGE_KEY_PREFIX}_history`, JSON.stringify(moodHistory));
      localStorage.setItem(`${STORAGE_KEY_PREFIX}_activities`, JSON.stringify(activities));
      localStorage.setItem(`${STORAGE_KEY_PREFIX}_streak`, String(streakDays));
    } catch {
      // Ignore write errors
    }
  }, [isLoaded, currentMood, currentIntensity, currentNote, moodHistory, activities, streakDays]);

  // Log a new mood
  const logMood = useCallback((mood: Mood, intensity: number, note?: string) => {
    setCurrentMood(mood);
    setCurrentIntensity(intensity);
    if (note !== undefined) setCurrentNote(note);

    const todayDayName = new Date().toLocaleDateString("en-US", { weekday: "short" });
    const todayFormatted = "Today";

    const newEntry: MoodLogEntry = {
      id: String(Date.now()),
      mood,
      intensity,
      timestamp: new Date().toISOString(),
      day: todayDayName,
      dateFormatted: todayFormatted,
      note: note || `Feeling ${mood} (Intensity ${intensity}/5)`,
    };

    setMoodHistory((prev) => {
      // Replace today's entry if it exists at the end, or append
      const lastEntry = prev[prev.length - 1];
      const isToday = lastEntry && (lastEntry.dateFormatted === "Today" || new Date(lastEntry.timestamp).toDateString() === new Date().toDateString());
      
      if (isToday) {
        return [...prev.slice(0, -1), newEntry];
      } else {
        return [...prev, newEntry];
      }
    });

    setStreakDays((prev) => Math.max(prev, 7));
  }, []);

  // Toggle activity complete
  const toggleActivity = useCallback((activityId: string) => {
    setActivities((prev) =>
      prev.map((act) => (act.id === activityId ? { ...act, completed: !act.completed } : act))
    );
  }, []);

  // Add custom activity
  const addActivity = useCallback((newAct: Omit<DailyActivityItem, "id" | "completed">) => {
    const item: DailyActivityItem = {
      ...newAct,
      id: `custom-${Date.now()}`,
      completed: false,
      isCustom: true,
    };
    setActivities((prev) => [...prev, item]);
  }, []);

  // Delete custom activity
  const deleteActivity = useCallback((activityId: string) => {
    setActivities((prev) => prev.filter((act) => act.id !== activityId));
  }, []);

  // Calculated Stats
  const completedCount = activities.filter((a) => a.completed).length;
  const totalActivities = activities.length;
  const progressPercent = totalActivities > 0 ? Math.round((completedCount / totalActivities) * 100) : 0;

  const stats: DashboardStats = {
    totalSessions: 57 + (completedCount > 2 ? completedCount - 2 : 0),
    meditations: 20 + activities.filter((a) => a.category === "meditation" && a.completed).length - 1,
    exercises: 14 + activities.filter((a) => (a.category === "yoga" || a.category === "exercise") && a.completed).length,
    musicMinutes: 18 + activities.filter((a) => a.category === "music" && a.completed).length,
    currentStreak: streakDays,
    longestStreak: 12,
  };

  return {
    isLoaded,
    currentMood,
    currentIntensity,
    currentNote,
    moodHistory,
    activities,
    streakDays,
    completedCount,
    totalActivities,
    progressPercent,
    stats,
    logMood,
    toggleActivity,
    addActivity,
    deleteActivity,
  };
}
