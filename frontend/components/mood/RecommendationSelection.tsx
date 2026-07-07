"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { RecommendResponse } from "@/types/activity";
import { MOODS } from "@/lib/moods";
import ActivityCard from "./ActivityCard";
import PostMoodRating from "./PostMoodRating";
import { trackActivityOpen } from "@/services/activityService";

interface Props {
  data: RecommendResponse;
  onReset: () => void;
}

export default function RecommendationSection({ data, onReset }: Props) {
  const [showRating, setShowRating] = useState(false);
  const mood = MOODS.find((m) => m.key === data.mood);
  const allActivities = [data.top_pick, ...data.other_options];

  async function handleOpen(sessionId: string, activityId: string) {
    await trackActivityOpen(sessionId, activityId);
    setShowRating(true);
  }

  return (
    <Card className="rounded-[32px] border-none shadow-sm overflow-hidden bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm">
      <CardContent className="p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500 mb-1">
              Recommended for you
            </p>
            <p className="text-lg font-semibold text-stone-900 dark:text-stone-100">
              Based on your {mood?.label.toLowerCase()} mood · intensity {data.intensity}/5
            </p>
          </div>
          <button
            onClick={onReset}
            className="px-4 py-2 rounded-full border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-stone-600 dark:text-stone-400 text-sm font-medium hover:bg-stone-50 dark:hover:bg-stone-900 transition-colors whitespace-nowrap"
          >
            Change mood
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {allActivities.map((activity, i) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              rank={i + 1}
              sessionId={data.session_id}
              onOpen={handleOpen}
            />
          ))}
        </div>

        {showRating && <PostMoodRating sessionId={data.session_id} onDone={() => setShowRating(false)} />}
      </CardContent>
    </Card>
  );
}