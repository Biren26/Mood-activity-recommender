"use client";

import Image from "next/image";

import {
  Activity,
} from "@/types/activity";

import {
  ACTIVITY_IMAGES,
} from "@/lib/moods";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

interface Props {
  activity: Activity;
  rank: number;
  sessionId: string;
  onOpen: (
    sessionId: string,
    activityId: string
  ) => void;
}

export default function ActivityCard({
  activity,
  rank,
  sessionId,
  onOpen,
}: Props) {
  const image =
    ACTIVITY_IMAGES[
      activity.category
    ];

  const isTop =
    rank === 1;

  return (
    <Card
      onClick={() =>
        onOpen(
          sessionId,
          activity.id
        )
      }
      className="
        cursor-pointer
        overflow-hidden
        transition-all
        hover:-translate-y-1
        hover:shadow-lg
        dark:hover:shadow-black/30
      "
    >
      {/* Image */}
      <div className="relative">
        <Image
          src={image}
          alt={activity.name}
          className="h-48 w-full object-cover"
        />

        {isTop && (
          <div
            className="
              absolute
              top-3
              left-3
              rounded-full
              bg-[#F26532]
              px-3
              py-1
              text-xs
              text-white
            "
          >
            ★ Top Pick
          </div>
        )}
      </div>

      {/* Content */}
      <CardContent className="space-y-3 py-4">
        <h3 className="font-semibold text-lg">
          {activity.name}
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-2">
          {
            activity.description
          }
        </p>

        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground">
            {
              activity.duration_minutes
            }
            min
          </span>

          <span
            className="
              rounded-full
              bg-orange-100
              dark:bg-orange-900
              px-3
              py-1
              text-xs
            "
          >
            {
              activity.intensity_level
            }
          </span>
        </div>
      </CardContent>
    </Card>
  );
}