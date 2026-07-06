"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import {
  savePostMood,
} from "@/services/activityService";

interface Props {
  sessionId: string;
  onDone: () => void;
}

export default function PostMoodRating({
  sessionId,
  onDone,
}: Props) {
  const [selected, setSelected] =
    useState<number | null>(null);

  const [saved, setSaved] =
    useState(false);

  async function handleSave() {
    if (!selected) return;

    await savePostMood(
      sessionId,
      selected
    );

    setSaved(true);

    setTimeout(() => {
      onDone();
    }, 1500);
  }

  if (saved) {
    return (
      <div
        className="
          mt-6
          rounded-xl
          border
          bg-card
          p-6
        "
      >
        <h3 className="font-semibold">
          Thanks!
        </h3>

        <p className="text-sm text-muted-foreground mt-2">
          Your feedback was saved and
          will improve future
          recommendations.
        </p>
      </div>
    );
  }

  return (
    <div
      className="
        mt-6
        rounded-xl
        border
        bg-card
        p-6
      "
    >
      <h3 className="font-semibold">
        How do you feel now?
      </h3>

      <p className="text-sm text-muted-foreground mt-2">
        Rate your mood after
        completing the activity.
      </p>

      <div className="flex gap-3 mt-5">
        {[1, 2, 3, 4, 5].map(
          (n) => (
            <button
              key={n}
              onClick={() =>
                setSelected(n)
              }
              className={`
                h-12
                w-12
                rounded-full
                border
                font-semibold
                transition-all
                ${
                  selected !== null &&
                  n <= selected
                    ? "bg-orange-500 text-white border-orange-500"
                    : ""
                }
              `}
            >
              {n}
            </button>
          )
        )}
      </div>

      <Button
        className="mt-5"
        disabled={!selected}
        onClick={handleSave}
      >
        Save feedback
      </Button>
    </div>
  );
}