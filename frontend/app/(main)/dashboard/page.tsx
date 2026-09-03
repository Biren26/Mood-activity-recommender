"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Leaf,
  Pencil,
  Heart,
  Activity as ActivityIcon,
  Music,
  Sparkles,
  PlusCircle,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useDashboardState } from "@/hooks/useDashboardState";
import { MOODS } from "@/lib/moods";
import { Activity } from "@/types/activity";

// Interactive Dashboard Components
import MoodLogModal from "@/components/dashboard/MoodLogModal";
import InteractiveMoodHistory from "@/components/dashboard/InteractiveMoodHistory";
import InteractiveActivitiesList from "@/components/dashboard/InteractiveActivitiesList";
import InteractiveStreakCard from "@/components/dashboard/InteractiveStreakCard";
import InteractiveRecommendations from "@/components/dashboard/InteractiveRecommendations";
import ActivityVideoModal from "@/components/mood/ActivityVideoModal";

export default function Dashboard() {
  const { user } = useAuth();
  const {
    currentMood,
    currentIntensity,
    currentNote,
    moodHistory,
    activities,
    streakDays,
    stats,
    logMood,
    toggleActivity,
    addActivity,
    deleteActivity,
  } = useDashboardState();

  // Modals state
  const [isMoodModalOpen, setIsMoodModalOpen] = useState(false);
  const [selectedVideoActivity, setSelectedVideoActivity] = useState<Activity | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Timeframe for Progress card
  const [progressTimeframe, setProgressTimeframe] = useState<"week" | "month">("month");

  // Dynamic Greeting based on time of day
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  }, []);

  const userName = useMemo(() => {
    if (user?.name) {
      return user.name.split(" ")[0];
    }
    return "Biren";
  }, [user]);

  const activeMoodObj = useMemo(() => {
    return MOODS.find((m) => m.key === currentMood) ?? MOODS[1];
  }, [currentMood]);

  // Launch Video Modal
  const handleLaunchVideo = (activity: Activity) => {
    setSelectedVideoActivity(activity);
    setIsVideoModalOpen(true);
  };

  // On Complete Activity from Video Modal
  const handleCompleteVideoActivity = (_sessionId: string, activityId: string) => {
    // Find matching in activities and mark completed if exists
    const match = activities.find((a) => a.id === activityId || a.title === selectedVideoActivity?.name);
    if (match && !match.completed) {
      toggleActivity(match.id);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-stone-50/50 dark:bg-stone-950/50">
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 max-w-7xl">
        {/* Header Greeting & Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-100 font-display">
                {greeting}, {userName}
              </h1>
              <Leaf className="h-7 w-7 text-primary animate-pulse" />
            </div>
            <p className="text-stone-500 dark:text-stone-400 text-base sm:text-lg font-medium">
              Track your state of mind, build daily streaks, and restore balance.
            </p>
          </div>

          <Button
            onClick={() => setIsMoodModalOpen(true)}
            className="self-start sm:self-auto rounded-full bg-[#F26532] hover:bg-[#e05322] text-white px-6 h-12 font-semibold shadow-md shadow-[#F26532]/20 transition-all hover:scale-105 active:scale-95 gap-2 cursor-pointer"
          >
            <PlusCircle className="w-5 h-5" />
            Log Mood Now
          </Button>
        </div>

        {/* Top Grid Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. Today's Mood Card */}
          <Card className="flex flex-col h-full shadow-sm rounded-3xl border border-stone-200/70 dark:border-stone-800 bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm justify-between">
            <CardHeader className="flex flex-row items-center justify-between pb-2 p-6">
              <CardTitle className="text-xl font-bold text-stone-900 dark:text-stone-100">
                Today&apos;s Mood
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMoodModalOpen(true)}
                className="h-8 gap-1 rounded-full text-xs font-semibold hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5 text-[#F26532]" />
                Edit
              </Button>
            </CardHeader>

            <CardContent className="flex flex-col items-center justify-center flex-1 py-4 gap-3 p-6 pt-0">
              <button
                onClick={() => setIsMoodModalOpen(true)}
                className="group relative text-7xl transition-transform hover:scale-110 cursor-pointer"
                title="Click to change mood"
              >
                {activeMoodObj.emoji}
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#F26532] text-white text-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Pencil className="w-3 h-3" />
                </div>
              </button>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-100 capitalize">
                  {activeMoodObj.label}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                  Intensity: <span className="font-bold text-[#F26532]">{currentIntensity}</span> / 5
                </p>
              </div>

              {/* 5-bar Intensity Meter */}
              <div className="flex gap-1.5 w-full max-w-[200px] justify-center mt-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <button
                    key={i}
                    onClick={() => logMood(currentMood, i, currentNote)}
                    title={`Set intensity to ${i}`}
                    className={`h-2 flex-1 rounded-full transition-all cursor-pointer ${
                      i <= currentIntensity
                        ? "bg-[#F26532] hover:opacity-80"
                        : "bg-stone-200 dark:bg-stone-800 hover:bg-stone-300"
                    }`}
                  />
                ))}
              </div>

              {currentNote && (
                <p className="text-[11px] text-stone-500 dark:text-stone-400 italic text-center line-clamp-1 mt-1">
                  &ldquo;{currentNote}&rdquo;
                </p>
              )}
            </CardContent>
          </Card>

          {/* 2. Interactive Streak Card */}
          <InteractiveStreakCard streakDays={streakDays} history={moodHistory} />

          {/* 3. Interactive Recommendations Card */}
          <InteractiveRecommendations
            currentMood={currentMood}
            onLaunchVideo={handleLaunchVideo}
          />

          {/* 4. Interactive Mood History Chart */}
          <InteractiveMoodHistory
            history={moodHistory}
            onOpenLogModal={() => setIsMoodModalOpen(true)}
          />

          {/* 5. Interactive Today's Activities Checklist */}
          <InteractiveActivitiesList
            activities={activities}
            onToggle={toggleActivity}
            onAdd={addActivity}
            onDelete={deleteActivity}
            onLaunchVideo={handleLaunchVideo}
          />

          {/* 6. Dynamic Smart Weekly Insight */}
          <Card className="bg-gradient-to-br from-[#F26532] to-[#de4f1b] text-white overflow-hidden relative md:col-span-1 lg:col-span-1 shadow-lg rounded-3xl border-none">
            <CardContent className="p-6 flex flex-col justify-between h-full relative z-10">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                      <Lightbulb className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="font-bold text-lg">Weekly Insight</h3>
                  </div>
                  <span className="text-[10px] uppercase font-bold bg-white/20 px-2 py-0.5 rounded-full">
                    AI Summary
                  </span>
                </div>

                <div className="max-w-[75%] space-y-2">
                  <p className="text-base font-bold leading-snug">
                    You felt most calm & focused during morning sessions.
                  </p>
                  <p className="text-xs text-white/80 leading-relaxed">
                    Completing meditation before 10 AM boosted your day-long calm rating by +35%. Keep it up!
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => setIsMoodModalOpen(true)}
                  className="px-4 py-2 rounded-full bg-white text-[#F26532] text-xs font-bold shadow-sm hover:bg-stone-50 transition-transform active:scale-95"
                >
                  Log Daily Reflection
                </button>
              </div>

              {/* Decorative Background Artwork */}
              <div className="absolute -bottom-4 -right-4 w-36 h-36 opacity-30 pointer-events-none">
                <Image
                  src="/journal.jpg"
                  alt="Insight Illustration"
                  fill
                  className="object-contain mix-blend-overlay rounded-full"
                />
              </div>
            </CardContent>
          </Card>

          {/* 7. Nurturing Motivation Banner */}
          <Card className="md:col-span-2 overflow-hidden relative min-h-[220px] flex items-center bg-stone-100/80 dark:bg-stone-900/80 rounded-3xl border border-stone-200/70 dark:border-stone-800 shadow-sm">
            <div className="p-8 relative z-10 w-full sm:w-1/2 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F26532]">
                Daily Mindfulness
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight text-stone-900 dark:text-stone-100 font-display">
                You deserve to feel good.
              </h3>
              <p className="text-stone-500 dark:text-stone-400 text-sm sm:text-base">
                Take a gentle pause for yourself today. Even 5 minutes of mindful breath shifts your baseline state. 🤍
              </p>
              <div className="pt-2">
                <Button
                  onClick={() => {
                    handleLaunchVideo({
                      id: "quick-breath",
                      name: "5 Min Mindful Pause",
                      category: "breathing",
                      description: "Reset your nervous system with slow diaphragmatic breaths",
                      duration_minutes: 5,
                      intensity_level: "low",
                    });
                  }}
                  variant="outline"
                  className="rounded-full text-xs font-bold border-stone-300 dark:border-stone-700 hover:bg-white dark:hover:bg-stone-800 cursor-pointer"
                >
                  Start 5-Min Pause
                </Button>
              </div>
            </div>

            <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-1/2 grayscale contrast-125 brightness-105 opacity-90">
              <Image
                src="/meditation.jpg"
                alt="Mindful relaxation"
                fill
                className="object-cover object-center"
              />
            </div>
          </Card>

          {/* 8. Interactive Progress Stats */}
          <Card className="md:col-span-1 shadow-sm rounded-3xl border border-stone-200/70 dark:border-stone-800 bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm flex flex-col justify-between">
            <CardHeader className="flex flex-row items-center justify-between pb-2 p-6">
              <CardTitle className="text-xl font-bold text-stone-900 dark:text-stone-100">
                Your Progress
              </CardTitle>
              <div className="flex items-center gap-1 p-0.5 rounded-xl bg-stone-100 dark:bg-stone-800">
                <button
                  onClick={() => setProgressTimeframe("week")}
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-lg transition-all ${
                    progressTimeframe === "week"
                      ? "bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-xs"
                      : "text-stone-500"
                  }`}
                >
                  Week
                </button>
                <button
                  onClick={() => setProgressTimeframe("month")}
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-lg transition-all ${
                    progressTimeframe === "month"
                      ? "bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-xs"
                      : "text-stone-500"
                  }`}
                >
                  Month
                </button>
              </div>
            </CardHeader>

            <CardContent className="p-6 pt-2 grid grid-cols-2 gap-3.5">
              <div className="bg-stone-50 dark:bg-stone-950/50 p-3.5 rounded-2xl flex flex-col items-center justify-center text-center border border-stone-200/50 dark:border-stone-800/50 hover:border-stone-300 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-white dark:bg-stone-900 flex items-center justify-center mb-1.5 shadow-xs">
                  <Leaf className="h-4.5 w-4.5 text-emerald-600" />
                </div>
                <p className="text-2xl font-extrabold text-stone-900 dark:text-stone-100">
                  {progressTimeframe === "month" ? stats.totalSessions : Math.round(stats.totalSessions / 4)}
                </p>
                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider mt-0.5">
                  Total Sessions
                </p>
              </div>

              <div className="bg-stone-50 dark:bg-stone-950/50 p-3.5 rounded-2xl flex flex-col items-center justify-center text-center border border-stone-200/50 dark:border-stone-800/50 hover:border-stone-300 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-white dark:bg-stone-900 flex items-center justify-center mb-1.5 shadow-xs">
                  <Heart className="h-4.5 w-4.5 text-rose-500" />
                </div>
                <p className="text-2xl font-extrabold text-stone-900 dark:text-stone-100">
                  {progressTimeframe === "month" ? stats.meditations : Math.round(stats.meditations / 4)}
                </p>
                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider mt-0.5">
                  Meditations
                </p>
              </div>

              <div className="bg-stone-50 dark:bg-stone-950/50 p-3.5 rounded-2xl flex flex-col items-center justify-center text-center border border-stone-200/50 dark:border-stone-800/50 hover:border-stone-300 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-white dark:bg-stone-900 flex items-center justify-center mb-1.5 shadow-xs">
                  <ActivityIcon className="h-4.5 w-4.5 text-orange-500" />
                </div>
                <p className="text-2xl font-extrabold text-stone-900 dark:text-stone-100">
                  {progressTimeframe === "month" ? stats.exercises : Math.round(stats.exercises / 4)}
                </p>
                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider mt-0.5">
                  Exercises
                </p>
              </div>

              <div className="bg-stone-50 dark:bg-stone-950/50 p-3.5 rounded-2xl flex flex-col items-center justify-center text-center border border-stone-200/50 dark:border-stone-800/50 hover:border-stone-300 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-white dark:bg-stone-900 flex items-center justify-center mb-1.5 shadow-xs">
                  <Music className="h-4.5 w-4.5 text-amber-500" />
                </div>
                <p className="text-2xl font-extrabold text-stone-900 dark:text-stone-100">
                  {progressTimeframe === "month" ? stats.musicMinutes : Math.round(stats.musicMinutes / 4)}
                </p>
                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider mt-0.5">
                  Music
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Interactive Mood Log Modal */}
      <MoodLogModal
        isOpen={isMoodModalOpen}
        onClose={() => setIsMoodModalOpen(false)}
        initialMood={currentMood}
        initialIntensity={currentIntensity}
        initialNote={currentNote}
        onSave={logMood}
      />

      {/* Interactive Video Session Modal */}
      {selectedVideoActivity && (
        <ActivityVideoModal
          isOpen={isVideoModalOpen}
          onClose={() => setIsVideoModalOpen(false)}
          activity={selectedVideoActivity}
          mood={currentMood}
          sessionId="dashboard-session"
          onComplete={handleCompleteVideoActivity}
        />
      )}
    </div>
  );
}