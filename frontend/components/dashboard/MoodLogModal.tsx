"use client";

import { useState, useEffect } from "react";
import { X, Sparkles, HeartHandshake, Check } from "lucide-react";
import { MOODS, INTENSITIES } from "@/lib/moods";
import { Mood } from "@/types/activity";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialMood: Mood;
  initialIntensity: number;
  initialNote?: string;
  onSave: (mood: Mood, intensity: number, note?: string) => void;
}

export default function MoodLogModal({
  isOpen,
  onClose,
  initialMood,
  initialIntensity,
  initialNote = "",
  onSave,
}: Props) {
  const [selectedMood, setSelectedMood] = useState<Mood>(initialMood);
  const [selectedIntensity, setSelectedIntensity] = useState<number>(initialIntensity);
  const [note, setNote] = useState<string>(initialNote);

  useEffect(() => {
    if (isOpen) {
      setSelectedMood(initialMood);
      setSelectedIntensity(initialIntensity);
      setNote(initialNote || "");
    }
  }, [isOpen, initialMood, initialIntensity, initialNote]);

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // ESC key listener
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentMoodObj = MOODS.find((m) => m.key === selectedMood) ?? MOODS[0];
  const currentIntensityObj = INTENSITIES.find((i) => i.value === selectedIntensity) ?? INTENSITIES[2];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(selectedMood, selectedIntensity, note);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-lg rounded-[28px] bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-2xl overflow-hidden my-auto animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F26532]/10 text-[#F26532] flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                Log Your Mood
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                How is your body and mind feeling right now?
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-6">
          {/* Mood Selection */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              1. Select Mood
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {MOODS.map((mood) => {
                const isSelected = selectedMood === mood.key;
                return (
                  <button
                    type="button"
                    key={mood.key}
                    onClick={() => setSelectedMood(mood.key as Mood)}
                    className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl border transition-all text-center ${
                      isSelected
                        ? "border-[#F26532] bg-[#F26532]/10 text-[#F26532] font-semibold scale-105 shadow-sm"
                        : "border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-950 text-stone-700 dark:text-stone-300 hover:border-stone-300 dark:hover:border-stone-700"
                    }`}
                  >
                    <span className="text-2xl">{mood.emoji}</span>
                    <span className="text-xs">{mood.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Intensity Selection */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                2. Intensity ({selectedIntensity}/5)
              </label>
              <span className="text-xs font-medium text-[#F26532]">
                {currentIntensityObj.label.split("•")[0].trim()}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((level) => {
                const isSelected = selectedIntensity === level;
                return (
                  <button
                    type="button"
                    key={level}
                    onClick={() => setSelectedIntensity(level)}
                    className={`flex-1 h-11 rounded-xl font-bold text-sm transition-all border ${
                      isSelected
                        ? "bg-[#F26532] text-white border-[#F26532] shadow-sm shadow-[#F26532]/20 scale-105"
                        : "bg-stone-100 dark:bg-stone-800 border-transparent text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700"
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 italic">
              {currentIntensityObj.label}
            </p>
          </div>

          {/* Reflection Note */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              3. Quick Reflection (Optional)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What triggered this feeling or what are you doing?"
              className="w-full px-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#F26532] transition-all"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 text-sm font-medium hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F26532] hover:bg-[#e05322] text-white text-sm font-semibold shadow-md shadow-[#F26532]/20 transition-all active:scale-95"
            >
              <Check className="w-4 h-4" />
              Save Mood Entry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
