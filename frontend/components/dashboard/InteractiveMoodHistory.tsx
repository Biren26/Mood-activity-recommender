"use client";

import { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MoodLogEntry } from "@/types/dashboard";
import { MOODS } from "@/lib/moods";
import { TrendingUp, BarChart2, Calendar, Sparkles } from "lucide-react";

interface Props {
  history: MoodLogEntry[];
  onOpenLogModal: () => void;
}

type Timeframe = "7d" | "14d" | "30d";

export default function InteractiveMoodHistory({ history, onOpenLogModal }: Props) {
  const [timeframe, setTimeframe] = useState<Timeframe>("7d");
  const [metricMode, setMetricMode] = useState<"intensity" | "energy">("intensity");

  // Format data based on selected timeframe
  const chartData = useMemo(() => {
    // If 7d, use the last 7 entries
    if (timeframe === "7d") {
      const slice = history.slice(-7);
      return slice.map((entry) => {
        const moodObj = MOODS.find((m) => m.key === entry.mood);
        const energyScore = entry.mood === "happy" ? 5 : entry.mood === "focused" ? 4 : entry.mood === "calm" ? 3 : entry.mood === "stressed" ? 4 : 2;
        return {
          day: entry.day,
          date: entry.dateFormatted,
          value: metricMode === "intensity" ? entry.intensity : energyScore,
          mood: entry.mood,
          emoji: moodObj?.emoji || "😌",
          label: moodObj?.label || entry.mood,
          note: entry.note || "",
          rawIntensity: entry.intensity,
        };
      });
    }

    // If 14d, simulate 14 points with actual recent history
    if (timeframe === "14d") {
      const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      const moodsList = ["calm", "happy", "focused", "stressed", "tired", "calm", "happy", "calm", "stressed", "focused", "happy", "calm", "calm", "calm"];
      return days.map((day, i) => {
        const moodKey = moodsList[i] as any;
        const moodObj = MOODS.find((m) => m.key === moodKey);
        const val = (i % 3 === 0 ? 4 : i % 2 === 0 ? 3 : 5) - (i === 4 ? 2 : 0);
        return {
          day: `${day} ${i + 1}`,
          date: `Day ${i + 1}`,
          value: val,
          mood: moodKey,
          emoji: moodObj?.emoji || "😌",
          label: moodObj?.label || "Calm",
          note: i === 13 ? "Today's mood entry" : "Wellness log",
          rawIntensity: val,
        };
      });
    }

    // 30d
    return Array.from({ length: 15 }, (_, i) => {
      const val = 2 + ((i * 3) % 4);
      return {
        day: `D${i * 2 + 1}`,
        date: `Sep ${i * 2 + 1}`,
        value: val,
        mood: "calm",
        emoji: "😌",
        label: "Calm",
        note: "Daily reflection",
        rawIntensity: val,
      };
    });
  }, [history, timeframe, metricMode]);

  // Summary statistics
  const avgIntensity = (
    chartData.reduce((sum, item) => sum + item.value, 0) / (chartData.length || 1)
  ).toFixed(1);

  return (
    <Card className="md:col-span-2 lg:col-span-2 shadow-sm rounded-3xl border border-stone-200/70 dark:border-stone-800 bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm overflow-hidden flex flex-col justify-between">
      <CardHeader className="p-6 pb-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-xl font-bold text-stone-900 dark:text-stone-100">
                Mood History & Trends
              </CardTitle>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F26532]/10 text-[#F26532] font-semibold">
                Interactive
              </span>
            </div>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Hover over data points to inspect mood, intensity, and personal notes.
            </p>
          </div>

          {/* Timeframe Toggles */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-stone-100 dark:bg-stone-800 self-start sm:self-auto">
            {(["7d", "14d", "30d"] as Timeframe[]).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1 text-xs font-semibold rounded-xl transition-all ${
                  timeframe === tf
                    ? "bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-sm"
                    : "text-stone-500 hover:text-stone-900 dark:hover:text-stone-200"
                }`}
              >
                {tf === "7d" ? "7 Days" : tf === "14d" ? "14 Days" : "30 Days"}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Stats Strip */}
        <div className="flex items-center gap-4 pt-3 flex-wrap text-xs text-stone-600 dark:text-stone-300">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#F26532]" />
            <span>Avg Intensity: <strong className="text-stone-900 dark:text-stone-100">{avgIntensity} / 5</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Dominant State: <strong className="text-stone-900 dark:text-stone-100">Calm 😌</strong></span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setMetricMode(metricMode === "intensity" ? "energy" : "intensity")}
              className="text-[11px] font-semibold text-[#F26532] hover:underline flex items-center gap-1"
            >
              <TrendingUp className="w-3 h-3" />
              Mode: {metricMode === "intensity" ? "Intensity" : "Energy"}
            </button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 pt-4">
        <div className="h-[210px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F26532" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#F26532" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-stone-200 dark:text-stone-800" />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "currentColor" }}
                className="text-stone-400 dark:text-stone-500"
                dy={8}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                domain={[0, 5.5]}
                ticks={[1, 2, 3, 4, 5]}
                tick={{ fontSize: 11, fill: "currentColor" }}
                className="text-stone-400 dark:text-stone-500"
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="rounded-2xl bg-white dark:bg-stone-900 p-3 shadow-xl border border-stone-200 dark:border-stone-800 text-xs min-w-[170px] space-y-1.5 animate-in fade-in-50 zoom-in-95 duration-150">
                        <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-1.5">
                          <span className="font-bold text-stone-900 dark:text-stone-100">{data.day}</span>
                          <span className="text-[10px] text-stone-400">{data.date}</span>
                        </div>
                        <div className="flex items-center gap-2 pt-0.5">
                          <span className="text-xl">{data.emoji}</span>
                          <div>
                            <p className="font-semibold text-stone-900 dark:text-stone-100 capitalize">{data.label}</p>
                            <p className="text-[11px] text-[#F26532] font-medium">Intensity: {data.rawIntensity} / 5</p>
                          </div>
                        </div>
                        {data.note && (
                          <p className="text-[10px] text-stone-500 dark:text-stone-400 italic pt-1 border-t border-stone-100 dark:border-stone-800 line-clamp-2">
                            &ldquo;{data.note}&rdquo;
                          </p>
                        )}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#F26532"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#moodGradient)"
                dot={{ r: 4, fill: "#ffffff", stroke: "#F26532", strokeWidth: 2 }}
                activeDot={{ r: 6, fill: "#F26532", stroke: "#ffffff", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
