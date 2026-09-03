"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame, CheckCircle2, Circle, Trophy, Sparkles } from "lucide-react";
import { MoodLogEntry } from "@/types/dashboard";

interface Props {
  streakDays: number;
  history: MoodLogEntry[];
}

export default function InteractiveStreakCard({ streakDays, history }: Props) {
  const [selectedDayIndex, setSelectedDayIndex] = useState<number | null>(null);

  // Map the 7 days of this week
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const fullDayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Match history entries to day indices
  const weekEntries = history.slice(-7);

  return (
    <Card className="flex flex-col h-full shadow-sm rounded-3xl border border-stone-200/70 dark:border-stone-800 bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm justify-between">
      <CardHeader className="p-6 pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-bold text-stone-900 dark:text-stone-100">
          Your Streak
        </CardTitle>
        <div className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
          <Trophy className="w-3.5 h-3.5" />
          <span>Active</span>
        </div>
      </CardHeader>

      <CardContent className="p-6 pt-2 flex flex-col items-center justify-center flex-1">
        {/* Flame Badge */}
        <div className="relative group cursor-pointer">
          <div className="w-18 h-18 rounded-3xl bg-gradient-to-tr from-amber-500/20 via-[#F26532]/20 to-orange-500/10 flex items-center justify-center mb-3 shadow-inner border border-[#F26532]/30 transition-transform group-hover:scale-110">
            <Flame className="h-10 w-10 text-[#F26532] animate-bounce duration-1000 fill-[#F26532]/20" />
          </div>
        </div>

        <h3 className="text-4xl font-extrabold text-stone-900 dark:text-stone-100 tracking-tight">
          {streakDays} <span className="text-xl font-medium text-stone-500">days</span>
        </h3>
        <p className="text-xs text-[#F26532] mt-1 mb-5 font-bold uppercase tracking-wider flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" />
          Keep the momentum going!
        </p>

        {/* 7 Days Interactive Strip */}
        <div className="flex justify-between w-full max-w-[280px] bg-stone-50 dark:bg-stone-950/60 p-2.5 rounded-2xl border border-stone-200/60 dark:border-stone-800/60">
          {days.map((day, i) => {
            const entry = weekEntries[i];
            const isCompleted = i < 6 || streakDays >= 7;
            const isSelected = selectedDayIndex === i;

            return (
              <div
                key={i}
                onClick={() => setSelectedDayIndex(isSelected ? null : i)}
                className={`flex flex-col items-center gap-1.5 p-1 rounded-xl cursor-pointer transition-all ${
                  isSelected
                    ? "bg-white dark:bg-stone-900 shadow-sm border border-[#F26532]"
                    : "hover:bg-stone-200/50 dark:hover:bg-stone-800"
                }`}
              >
                <span className="text-[10px] font-bold text-stone-500 dark:text-stone-400">
                  {day}
                </span>
                {isCompleted ? (
                  <CheckCircle2 className="h-5 w-5 text-[#F26532] fill-[#F26532]/10" />
                ) : (
                  <Circle className="h-5 w-5 text-stone-300 dark:text-stone-700" />
                )}
              </div>
            );
          })}
        </div>

        {/* Day Detail Popover / Hint */}
        {selectedDayIndex !== null && weekEntries[selectedDayIndex] && (
          <div className="mt-3 text-center text-xs p-2 rounded-xl bg-[#F26532]/10 text-stone-700 dark:text-stone-300 w-full max-w-[280px] animate-in fade-in duration-150">
            <strong className="text-stone-900 dark:text-stone-100">{fullDayNames[selectedDayIndex]}:</strong>{" "}
            {weekEntries[selectedDayIndex].mood} (Intensity {weekEntries[selectedDayIndex].intensity}/5)
          </div>
        )}

        <div className="w-full max-w-[280px] mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-[11px] text-stone-500">
          <span>Next Milestone: <strong>10 Days</strong></span>
          <span className="font-semibold text-[#F26532]">3 days to go</span>
        </div>
      </CardContent>
    </Card>
  );
}
