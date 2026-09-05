"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Activity, RecommendResponse } from "@/types/activity";
import { MOODS } from "@/lib/moods";
import ActivityCard from "./ActivityCard";
import PostMoodRating from "./PostMoodRating";
import ActivityVideoModal from "./ActivityVideoModal";
import { trackActivityOpen, trackActivityComplete } from "@/services/activityService";

interface Props {
  data: RecommendResponse;
  onReset: () => void;
}

export default function RecommendationSection({ data, onReset }: Props) {
  const [showRating, setShowRating] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const mood = MOODS.find((m) => m.key === data.mood);

  async function handleOpen(sessionId: string, activityId: string) {
    // Find the clicked activity from top_pick or other_options
    const target =
      data.top_pick.id === activityId
        ? data.top_pick
        : data.other_options.find((act) => act.id === activityId) ?? data.top_pick;

    setSelectedActivity(target);
    setIsVideoModalOpen(true);

    try {
      await trackActivityOpen(sessionId, activityId);
    } catch {
      // Non-critical tracking error; continue gracefully
    }
  }

  async function handleCompleteActivity(sessionId: string, activityId: string) {
    try {
      await trackActivityComplete(sessionId, activityId);
    } catch {
      // Non-critical tracking error; continue gracefully
    }
    setIsVideoModalOpen(false);
    setShowRating(true);
  }

  return (
    <Card className="rounded-[32px] border-none shadow-sm overflow-hidden bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm">
      <CardContent className="p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-start sm:items-center justify-between gap-4 mb-8 flex-wrap">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500 mb-1">
              Recommended for you
            </p>
            <p className="text-lg font-semibold text-stone-900 dark:text-stone-100">
              Based on your {mood?.label.toLowerCase() ?? data.mood} mood · intensity {data.intensity}/5
            </p>
          </div>
          <button
            onClick={onReset}
            className="px-4 py-2 rounded-full border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-stone-600 dark:text-stone-400 text-sm font-medium hover:bg-stone-50 dark:hover:bg-stone-900 transition-colors whitespace-nowrap"
          >
            Change mood
          </button>
        </div>

        {/* Featured top pick activity */}
        <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500 mb-3">
          Top pick for you
        </p>
        <div className="mb-10">
          <ActivityCard
            activity={data.top_pick}
            rank={1}
            sessionId={data.session_id}
            onOpen={handleOpen}
            variant="featured"
          />
        </div>

        {/* Additional recommended activity options */}
        <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500 mb-4">
          More activities for your mood
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {data.other_options.map((activity, i) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              rank={i + 2}
              sessionId={data.session_id}
              onOpen={handleOpen}
            />
          ))}
        </div>

        {showRating && (
          <PostMoodRating sessionId={data.session_id} onDone={() => setShowRating(false)} />
        )}

        {selectedActivity && (
          <ActivityVideoModal
            isOpen={isVideoModalOpen}
            onClose={() => setIsVideoModalOpen(false)}
            activity={selectedActivity}
            mood={data.mood}
            sessionId={data.session_id}
            onComplete={handleCompleteActivity}
          />
        )}
      </CardContent>
    </Card>
  );
}