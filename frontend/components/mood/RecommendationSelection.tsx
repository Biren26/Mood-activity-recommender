"use client";

import { useState } from "react";

import {
  RecommendResponse,
} from "@/types/activity";

import {
  MOODS,
} from "@/lib/moods";

import ActivityCard from "./ActivityCard";

import PostMoodRating from "./PostMoodRating";

import {
  trackActivityOpen,
} from "@/services/activityService";

interface Props {
  data: RecommendResponse;
  onReset: () => void;
}

export default function RecommendationSection({
  data,
  onReset,
}: Props) {
  const [
    showRating,
    setShowRating,
  ] = useState(false);

  const mood =
    MOODS.find(
      (m) =>
        m.key === data.mood
    );

  const activities = [
    data.top_pick,
    ...data.other_options,
  ];

  async function handleOpen(
    sessionId: string,
    activityId: string
  ) {
    await trackActivityOpen(
      sessionId,
      activityId
    );

    setShowRating(true);
  }

  return (
    <section className="space-y-8">

      {/* Header */}

      <div className="flex justify-between items-center">
        <div>
          <p
            className="
              uppercase
              tracking-wider
              text-sm
              text-muted-foreground
            "
          >
            Recommended
          </p>

          <h2 className="text-2xl font-bold">
            Based on your{" "}
            {mood?.label.toLowerCase()}
            {" "}mood
          </h2>

          <p className="text-muted-foreground">
            Intensity {
              data.intensity
            }/5
          </p>
        </div>

        <button
          onClick={onReset}
          className="
            rounded-full
            border
            px-4
            py-2
          "
        >
          Change mood
        </button>
      </div>

      {/* Cards */}

      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-6
        "
      >
        {activities.map(
          (
            activity,
            index
          ) => (
            <ActivityCard
              key={
                activity.id
              }
              activity={
                activity
              }
              rank={
                index + 1
              }
              sessionId={
                data.session_id
              }
              onOpen={
                handleOpen
              }
            />
          )
        )}
      </div>

      {showRating && (
        <PostMoodRating
          sessionId={
            data.session_id
          }
          onDone={() =>
            setShowRating(
              false
            )
          }
        />
      )}
    </section>
  );
}