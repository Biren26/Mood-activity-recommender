"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { savePostMood } from "@/services/activityService";

interface Props {
  sessionId: string;
  onDone: () => void;
}

export default function PostMoodRating({ sessionId, onDone }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    if (!selected) return;
    await savePostMood(sessionId, selected);
    setSaved(true);
    setTimeout(onDone, 1500);
  }

  if (saved) {
    return (
      <div className="rounded-2xl border border-stone-100 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 flex items-center gap-3 mt-4">
        <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
          <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-300" />
        </div>
        <div>
          <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">Thanks! Feedback saved.</p>
          <p className="text-xs text-stone-500 dark:text-stone-400">This helps improve your future recommendations.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-stone-100 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 mt-4">
      <p className="text-sm font-semibold text-stone-900 dark:text-stone-100 mb-1">How do you feel now?</p>
      <p className="text-xs text-stone-500 dark:text-stone-400 mb-3">
        Rate your mood after the activity — this improves future recommendations.
      </p>
      <div className="flex items-center gap-2 mb-3">
        {[1, 2, 3, 4, 5].map((n) => {
          const isSelected = selected !== null && n <= selected;
          return (
            <button
              key={n}
              onClick={() => setSelected(n)}
              className={`flex items-center justify-center w-9 h-9 rounded-full font-medium text-sm transition-all border ${
                isSelected
                  ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700"
                  : "bg-[#FDF6EE] dark:bg-stone-950 text-stone-500 dark:text-stone-400 border-stone-200 dark:border-stone-800"
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>
      <button
        onClick={handleSave}
        disabled={!selected}
        className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
          selected
            ? "bg-[#F26532] hover:bg-[#E05220] text-white"
            : "bg-stone-200 dark:bg-stone-800 text-stone-400 dark:text-stone-500 cursor-not-allowed"
        }`}
      >
        Save feedback
      </button>
    </div>
  );
}