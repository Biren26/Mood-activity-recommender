"use client";

import Image from "next/image";
import { ArrowRight, Clock, Gauge, Star, Users, Wind, Hand, Trees, Moon, Palette } from "lucide-react";
import { Activity } from "@/types/activity";
import { ACTIVITY_IMAGES } from "@/lib/moods";

// Icon + color fallback for categories that don't have a dedicated photo yet.
// Add a matching entry to ACTIVITY_IMAGES in lib/moods.ts if you shoot a photo for one later.
const ACTIVITY_FALLBACK_ICON: Record<string, { icon: typeof Users; bg: string; iconColor: string }> = {
  social: { icon: Users, bg: "bg-lime-100 dark:bg-lime-900/30", iconColor: "text-lime-700 dark:text-lime-300" },
  breathing: { icon: Wind, bg: "bg-teal-100 dark:bg-teal-900/30", iconColor: "text-teal-700 dark:text-teal-300" },
  grounding: { icon: Hand, bg: "bg-sky-100 dark:bg-sky-900/30", iconColor: "text-sky-700 dark:text-sky-300" },
  nature_walk: { icon: Trees, bg: "bg-green-100 dark:bg-green-900/30", iconColor: "text-green-700 dark:text-green-300" },
  rest: { icon: Moon, bg: "bg-violet-100 dark:bg-violet-900/30", iconColor: "text-violet-700 dark:text-violet-300" },
  creative: { icon: Palette, bg: "bg-amber-100 dark:bg-amber-900/30", iconColor: "text-amber-700 dark:text-amber-300" },
};

interface Props {
  activity: Activity;
  rank: number;
  sessionId: string;
  onOpen: (sessionId: string, activityId: string) => void;
  /** "grid" (default): compact vertical card, photo on top.
   *  "featured": wide horizontal card, text on left / photo on right,
   *  with a single border wrapping both sides. Use for a standalone top pick. */
  variant?: "grid" | "featured";
}

export default function ActivityCard({ activity, rank, sessionId, onOpen, variant = "grid" }: Props) {
  const isTop = rank === 1;
  const img = ACTIVITY_IMAGES[activity.category];
  const fallback = ACTIVITY_FALLBACK_ICON[activity.category] ?? ACTIVITY_FALLBACK_ICON.rest;
  const FallbackIcon = fallback.icon;
  const durationLabel = activity.duration_minutes ? `${activity.duration_minutes} min` : "Any";

  const photo = img ? (
    <Image
      src={img}
      alt={activity.name}
      fill
      className="object-cover transition-transform duration-500 group-hover:scale-105 dark:opacity-90"
    />
  ) : (
    <div className={`absolute inset-0 flex items-center justify-center ${fallback.bg}`}>
      <FallbackIcon className={`w-10 h-10 ${fallback.iconColor}`} />
    </div>
  );

  if (variant === "featured") {
    return (
      <div
        onClick={() => onOpen(sessionId, activity.id)}
        className="group cursor-pointer w-full rounded-[28px] border-2 border-[#F26532] shadow-md shadow-[#F26532]/10 bg-white dark:bg-stone-900 overflow-hidden flex flex-col sm:flex-row"
      >
        {/* Text content — left */}
        <div className="flex-1 p-6 sm:p-7 flex flex-col justify-center gap-3 order-2 sm:order-1">
          <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-[#F26532] text-white text-[11px] font-semibold">
            <Star className="w-3 h-3 fill-white" />
            Top pick
          </span>
          <h3 className="font-bold text-stone-900 dark:text-stone-100 text-xl sm:text-2xl">
            {activity.name}
          </h3>
          <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed">
            {activity.description}
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-1">
            <span className="flex items-center gap-1.5 text-sm text-stone-500 dark:text-stone-400 bg-stone-50 dark:bg-stone-950 px-3 py-1.5 rounded-full border border-stone-100 dark:border-stone-800">
              <Clock className="w-4 h-4 opacity-70" />
              {durationLabel}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-stone-500 dark:text-stone-400 bg-stone-50 dark:bg-stone-950 px-3 py-1.5 rounded-full border border-stone-100 dark:border-stone-800 capitalize">
              <Gauge className="w-4 h-4 opacity-70" />
              {activity.intensity_level} energy
            </span>
            <span className="text-sm text-stone-500 dark:text-stone-400 capitalize">
              {activity.category}
            </span>
          </div>
          <button className="self-start inline-flex items-center gap-2 rounded-full bg-[#F26532] text-white px-6 py-3 text-sm font-medium mt-2 shadow-sm shadow-[#F26532]/20 transition-transform group-hover:scale-[1.02]">
            Start activity
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Photo — right */}
        <div className="relative w-full h-48 sm:h-auto sm:w-72 flex-shrink-0 order-1 sm:order-2">
          {photo}
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => onOpen(sessionId, activity.id)}
      className="group cursor-pointer w-full"
    >
      <div
        className={`rounded-[28px] bg-white dark:bg-stone-900 p-3 shadow-sm border transition-all duration-300 hover:shadow-md flex flex-col gap-4 h-full ${
          isTop
            ? "border-2 border-[#F26532] shadow-md shadow-[#F26532]/10"
            : "border-stone-100 dark:border-stone-800 hover:border-stone-200 dark:hover:border-stone-700"
        }`}
      >
        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-950">
          {photo}

          {isTop && (
            <div className="absolute top-2 left-2 flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F26532] text-white text-[11px] font-semibold shadow-sm">
              <Star className="w-3 h-3 fill-white" />
              Top pick
            </div>
          )}
        </div>

        <div className="flex flex-col px-2 pb-2 mt-auto">
          <h3 className="font-bold text-stone-900 dark:text-stone-100 text-[17px] mb-1">{activity.name}</h3>
          <p className="text-stone-500 dark:text-stone-400 text-sm font-medium mb-4 line-clamp-2">
            {activity.description}
          </p>
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center text-stone-500 dark:text-stone-400 text-sm font-medium bg-stone-50 dark:bg-stone-950 px-2.5 py-1 rounded-full border border-stone-100 dark:border-stone-800">
              <Clock className="w-4 h-4 mr-1.5 opacity-70" />
              {durationLabel}
            </div>
            <button className="w-8 h-8 rounded-full bg-[#F26532] text-white flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm shadow-[#F26532]/20">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}