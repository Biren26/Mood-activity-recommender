"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  X,
  CheckCircle2,
  ExternalLink,
  Clock,
  Gauge,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  Tv,
} from "lucide-react";
import { Activity, Mood, YouTubeVideo, ActivityVideoResponse } from "@/types/activity";
import { fetchActivityVideos } from "@/services/activityService";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  activity: Activity;
  mood?: Mood;
  sessionId: string;
  onComplete: (sessionId: string, activityId: string) => void;
}

export default function ActivityVideoModal({
  isOpen,
  onClose,
  activity,
  mood,
  sessionId,
  onComplete,
}: Props) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [videoData, setVideoData] = useState<ActivityVideoResponse | null>(null);
  const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (!isOpen || !activity) return;

    let isMounted = true;
    setIsCompleted(false);
    setLoading(true);
    setError(null);
    setActiveVideo(null);

    async function loadVideos() {
      try {
        const data: ActivityVideoResponse = await fetchActivityVideos({
          activity_id: activity.id,
          activity_name: activity.name,
          category: activity.category,
          mood: mood,
          duration_minutes: activity.duration_minutes,
        });

        if (!isMounted) return;

        setVideoData(data);
        if (data.primary_video) {
          setActiveVideo(data.primary_video);
        } else if (data.videos && data.videos.length > 0) {
          setActiveVideo(data.videos[0]);
        } else {
          setError("No matching guided videos found on YouTube for this activity.");
        }
      } catch (err: unknown) {
        if (!isMounted) return;
        const msg = (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail;
        setError(msg || "Unable to load YouTube videos. Please check your connection.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadVideos();

    return () => {
      isMounted = false;
    };
  }, [isOpen, activity, mood]);

  // Handle ESC key press
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when modal is open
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

  if (!isOpen || !activity) return null;

  const durationLabel = activity.duration_minutes ? `${activity.duration_minutes} min` : "Any time";

  const handleComplete = () => {
    setIsCompleted(true);
    onComplete(sessionId, activity.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[28px] sm:rounded-[32px] bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-2xl flex flex-col my-auto transition-all">
        {/* Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-stone-100 dark:border-stone-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F26532]/10 text-[#F26532] flex items-center justify-center flex-shrink-0">
              <Tv className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#F26532]">
                  Guided Session
                </span>
                <span className="text-stone-300 dark:text-stone-700">•</span>
                <span className="text-xs text-stone-500 dark:text-stone-400 capitalize">
                  {activity.category.replace("_", " ")}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 line-clamp-1">
                {activity.name}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 flex items-center justify-center transition-colors hover:bg-stone-200 dark:hover:bg-stone-700"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Section */}
        <div className="p-4 sm:p-6 flex flex-col gap-6">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-stone-950 shadow-inner border border-stone-900/50 flex items-center justify-center">
            {loading && (
              <div className="flex flex-col items-center justify-center gap-3 text-white">
                <Loader2 className="w-9 h-9 animate-spin text-[#F26532]" />
                <p className="text-sm font-medium text-stone-300">
                  Finding best guided YouTube videos for you...
                </p>
              </div>
            )}

            {!loading && error && (
              <div className="flex flex-col items-center justify-center gap-4 text-center p-6 text-white max-w-md">
                <p className="text-sm text-stone-300">{error}</p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setLoading(true);
                      setError(null);
                      fetchActivityVideos({
                        activity_id: activity.id,
                        activity_name: activity.name,
                        category: activity.category,
                        mood: mood,
                        duration_minutes: activity.duration_minutes,
                      }).then((data) => {
                        setVideoData(data);
                        if (data.primary_video) setActiveVideo(data.primary_video);
                      }).catch((e) => setError(e.message || "Retry failed"))
                        .finally(() => setLoading(false));
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-800 hover:bg-stone-700 text-sm font-medium text-white transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Retry Search
                  </button>
                  <a
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                      `${activity.name} ${activity.category} tutorial`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F26532] hover:bg-[#d85424] text-sm font-medium text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Search on YouTube
                  </a>
                </div>
              </div>
            )}

            {!loading && !error && activeVideo && (
              <iframe
                src={`${activeVideo.embed_url}?autoplay=1&rel=0&modestbranding=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            )}
          </div>

          {/* Active Video Info & Details */}
          {activeVideo && !loading && (
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex-1 space-y-1">
                <h3 className="text-base sm:text-lg font-semibold text-stone-900 dark:text-stone-100">
                  {activeVideo.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
                  Channel: <span className="font-medium text-stone-700 dark:text-stone-300">{activeVideo.channel_title}</span>
                </p>
              </div>

              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.video_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 self-start px-3.5 py-1.5 rounded-full border border-stone-200 dark:border-stone-700 text-xs font-medium text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open on YouTube
              </a>
            </div>
          )}

          {/* Alternative Videos Selector */}
          {videoData && videoData.videos && videoData.videos.length > 1 && (
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                <Sparkles className="w-3.5 h-3.5 text-[#F26532]" />
                Alternative Guides & Videos
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {videoData.videos.map((vid) => {
                  const isCurrent = activeVideo?.video_id === vid.video_id;
                  return (
                    <div
                      key={vid.video_id}
                      onClick={() => setActiveVideo(vid)}
                      className={`group cursor-pointer rounded-2xl p-2.5 flex items-center gap-3 border transition-all duration-200 ${
                        isCurrent
                          ? "bg-[#F26532]/10 border-[#F26532] shadow-sm"
                          : "bg-stone-50 dark:bg-stone-950/60 border-stone-200/70 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700"
                      }`}
                    >
                      <div className="relative w-20 h-14 rounded-xl overflow-hidden bg-stone-200 dark:bg-stone-800 flex-shrink-0">
                        <Image 
                          src={vid.thumbnail_url}
                          alt={vid.title}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                          <Play className="w-4 h-4 text-white fill-white" />
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-stone-900 dark:text-stone-100 line-clamp-2 leading-tight">
                          {vid.title}
                        </p>
                        <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate mt-0.5">
                          {vid.channel_title}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Activity Info Footer & Completion Action */}
          <div className="pt-4 border-t border-stone-100 dark:border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-stone-500 dark:text-stone-400">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100 dark:bg-stone-800 font-medium">
                <Clock className="w-3.5 h-3.5 opacity-70" />
                {durationLabel}
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100 dark:bg-stone-800 font-medium capitalize">
                <Gauge className="w-3.5 h-3.5 opacity-70" />
                {activity.intensity_level} energy
              </span>
            </div>

            <button
              onClick={handleComplete}
              disabled={isCompleted}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F26532] text-white px-6 py-3 text-sm font-semibold shadow-md shadow-[#F26532]/20 hover:bg-[#e05322] active:scale-[0.98] transition-all disabled:opacity-60"
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? "Activity Completed!" : "Complete Activity"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
