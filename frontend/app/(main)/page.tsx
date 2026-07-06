"use client";

import MoodSelector
  from "@/components/mood/moodSelector";

import RecommendationSection
  from "@/components/mood/RecommendationSelection";

import {
  useRecommendations,
} from "@/contexts/useRecommendations";

import {
  Mood,
} from "@/types/activity";

export default function RecommendPage() {
  const {
    data,
    loading,
    error,
    recommend,
    reset,
  } =
    useRecommendations();

  async function handleSubmit(
    mood: Mood,
    intensity: number
  ) {
    await recommend(
      mood,
      intensity
    );

    setTimeout(() => {
      document
        .getElementById(
          "recommendations"
        )
        ?.scrollIntoView({
          behavior:
            "smooth",
        });
    }, 100);
  }

  return (
    <main
      className="
        min-h-screen
        bg-background
      "
    >
      <div
        className="
          container
          mx-auto
          px-4
          py-10
          space-y-12
        "
      >
        {/* Hero */}

        <section className="space-y-4">
          <h1
            className="
              text-4xl
              font-bold
            "
          >
            How are you
            feeling today?
          </h1>

          <p
            className="
              text-muted-foreground
              max-w-xl
            "
          >
            Discover
            activities
            tailored to
            your mood.
          </p>
        </section>

        {/* Mood */}

        <MoodSelector
          onSubmit={
            handleSubmit
          }
          loading={
            loading
          }
        />

        {/* Error */}

        {error && (
          <div className="text-red-500">
            {error}
          </div>
        )}

        {/* Result */}

        {data && (
          <div
            id="recommendations"
          >
            <RecommendationSection
              data={data}
              onReset={
                reset
              }
            />
          </div>
        )}
      </div>
    </main>
  );
}