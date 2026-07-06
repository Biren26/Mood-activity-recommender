"use client";

import { Mood } from "@/types/activity";
import { MOODS, INTENSITY_LABELS } from "@/lib/moods";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

interface Props {
  onSubmit: (mood: Mood, intensity: number) => void;
  loading: boolean;
}

export default function MoodSelector({
  onSubmit,
  loading,
}: Props) {
  const [selectedMood, setSelectedMood] =
    useState<Mood>("sad");

  const [intensity, setIntensity] =
    useState<number>(4);

  return (
    <section className="space-y-8">

      {/* Mood */}
      <div>
        <h3 className="font-semibold text-lg mb-4">
          How are you feeling?
        </h3>

        <div className="flex flex-wrap gap-3">
          {MOODS.map((mood) => (
            <button
              key={mood.key}
              onClick={() =>
                setSelectedMood(mood.key)
              }
              className={`
                px-5
                py-3
                rounded-full
                border
                transition-all
                flex
                items-center
                gap-2
                ${
                  selectedMood === mood.key
                    ? "border-orange-500 bg-orange-50 dark:bg-orange-950"
                    : "border-border bg-background"
                }
              `}
            >
              <span>{mood.icon}</span>
              <span>{mood.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Intensity */}
      <div>
        <h3 className="font-semibold text-lg mb-4">
          Intensity
        </h3>

        <div className="flex gap-3">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setIntensity(n)}
              className={`
                h-12
                w-12
                rounded-full
                border
                font-semibold
                transition-all
                ${
                  n <= intensity
                    ? "bg-orange-500 text-white border-orange-500"
                    : "border-border"
                }
              `}
            >
              {n}
            </button>
          ))}
        </div>

        <p className="text-sm text-muted-foreground mt-3">
          {
            INTENSITY_LABELS[
              intensity as keyof typeof INTENSITY_LABELS
            ]
          }
        </p>
      </div>

      <Button
        size="lg"
        disabled={loading}
        onClick={() =>
          onSubmit(
            selectedMood,
            intensity
          )
        }
        className="
          rounded-full
          bg-[#F26532]
          hover:bg-[#E05220]
          text-white
        "
      >
        {loading
          ? "Finding..."
          : "Get recommendations"}

        {!loading && (
          <ArrowRight className="ml-2 h-5 w-5" />
        )}
      </Button>
    </section>
  );
}