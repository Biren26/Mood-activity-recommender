"use client";

import Image from "next/image";
import { ArrowRight, Clock, Star, Users, Wind, Hand, Trees, Moon, Palette } from "lucide-react";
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
}

export default function ActivityCard({ activity, rank, sessionId, onOpen }: Props) {
  const isTop = rank === 1;
  const img = ACTIVITY_IMAGES[activity.category];
  const fallback = ACTIVITY_FALLBACK_ICON[activity.category] ?? ACTIVITY_FALLBACK_ICON.rest;
  const FallbackIcon = fallback.icon;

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
          {img ? (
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
          )}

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
              {activity.duration_minutes ? `${activity.duration_minutes} min` : "Any"}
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