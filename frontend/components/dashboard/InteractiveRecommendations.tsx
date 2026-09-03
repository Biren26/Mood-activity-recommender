"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlayCircle, Sparkles, RefreshCw, Clock, Gauge, ArrowRight } from "lucide-react";
import { Mood, Activity } from "@/types/activity";
import { ActivityRecommendationItem } from "@/types/dashboard";

interface Props {
  currentMood: Mood;
  onLaunchVideo: (activity: Activity) => void;
}

const POOL_OF_ACTIVITIES: Record<Mood, ActivityRecommendationItem[]> = {
  calm: [
    {
      id: "rec-calm-1",
      title: "10 Min Gentle Yoga Flow",
      desc: "Release gentle tension & stay in a centered flow",
      duration: "10 min",
      durationMinutes: 10,
      category: "yoga",
      intensityLevel: "low",
      img: "/yoga.png",
    },
    {
      id: "rec-calm-2",
      title: "Deep Peace Ambient Music",
      desc: "Warm acoustic and soothing binaural chords",
      duration: "20 min",
      durationMinutes: 20,
      category: "music",
      intensityLevel: "low",
      img: "/music.jpg",
    },
    {
      id: "rec-calm-3",
      title: "Mindful Breath Awareness",
      desc: "Observe the breath without judgment or strain",
      duration: "10 min",
      durationMinutes: 10,
      category: "meditation",
      intensityLevel: "low",
      img: "/meditation.jpg",
    },
    {
      id: "rec-calm-4",
      title: "Gratitude & Stillness Journal",
      desc: "Capture the quiet moments of the day",
      duration: "15 min",
      durationMinutes: 15,
      category: "journaling",
      intensityLevel: "low",
      img: "/journal.jpg",
    },
  ],
  stressed: [
    {
      id: "rec-stressed-1",
      title: "4-7-8 Deep Box Breathing",
      desc: "Down-regulate the sympathetic nervous system quickly",
      duration: "5 min",
      durationMinutes: 5,
      category: "breathing",
      intensityLevel: "low",
      img: "/meditation.jpg",
    },
    {
      id: "rec-stressed-2",
      title: "Stress Relief Neck & Shoulder Yoga",
      desc: "Melt physical stress stored in the upper body",
      duration: "15 min",
      durationMinutes: 15,
      category: "yoga",
      intensityLevel: "medium",
      img: "/yoga.png",
    },
    {
      id: "rec-stressed-3",
      title: "Nature Sounds & Rain Frequencies",
      desc: "Calm mental chatter with gentle rainfall and thunder",
      duration: "30 min",
      durationMinutes: 30,
      category: "music",
      intensityLevel: "low",
      img: "/music.jpg",
    },
    {
      id: "rec-stressed-4",
      title: "Brain Dump Journaling",
      desc: "Unload worries and pending thoughts onto paper",
      duration: "10 min",
      durationMinutes: 10,
      category: "journaling",
      intensityLevel: "low",
      img: "/journal.jpg",
    },
  ],
  happy: [
    {
      id: "rec-happy-1",
      title: "Uplifting Morning Vinyasa",
      desc: "Channel your positive energy into energizing movement",
      duration: "20 min",
      durationMinutes: 20,
      category: "yoga",
      intensityLevel: "medium",
      img: "/yoga.png",
    },
    {
      id: "rec-happy-2",
      title: "Joy & Gratitude Meditation",
      desc: "Anchor into warmth, love, and appreciation",
      duration: "10 min",
      durationMinutes: 10,
      category: "meditation",
      intensityLevel: "low",
      img: "/meditation.jpg",
    },
    {
      id: "rec-happy-3",
      title: "High-Energy Feel-Good Beats",
      desc: "Upbeat melodies to celebrate your vibrant mood",
      duration: "25 min",
      durationMinutes: 25,
      category: "music",
      intensityLevel: "high",
      img: "/music.jpg",
    },
    {
      id: "rec-happy-4",
      title: "Creative Expression Journal",
      desc: "Dream big and sketch your current inspirations",
      duration: "15 min",
      durationMinutes: 15,
      category: "journaling",
      intensityLevel: "medium",
      img: "/journal.jpg",
    },
  ],
  anxious: [
    {
      id: "rec-anxious-1",
      title: "5-4-3-2-1 Sensory Grounding",
      desc: "Anchor awareness into the physical present reality",
      duration: "8 min",
      durationMinutes: 8,
      category: "meditation",
      intensityLevel: "low",
      img: "/meditation.jpg",
    },
    {
      id: "rec-anxious-2",
      title: "Solfeggio 528Hz Anxiety Relief",
      desc: "Harmonic healing tone to ease anxious tension",
      duration: "20 min",
      durationMinutes: 20,
      category: "music",
      intensityLevel: "low",
      img: "/music.jpg",
    },
    {
      id: "rec-anxious-3",
      title: "Restorative Yin Yoga",
      desc: "Grounding, supported postures to soothe the mind",
      duration: "15 min",
      durationMinutes: 15,
      category: "yoga",
      intensityLevel: "low",
      img: "/yoga.png",
    },
    {
      id: "rec-anxious-4",
      title: "Safety & Reassurance Breathing",
      desc: "Slow diaphragmatic breaths to restore balance",
      duration: "10 min",
      durationMinutes: 10,
      category: "breathing",
      intensityLevel: "low",
      img: "/journal.jpg",
    },
  ],
  sad: [
    {
      id: "rec-sad-1",
      title: "Self-Compassion Heart Meditation",
      desc: "Hold space for your feelings with gentle kindness",
      duration: "12 min",
      durationMinutes: 12,
      category: "meditation",
      intensityLevel: "low",
      img: "/meditation.jpg",
    },
    {
      id: "rec-sad-2",
      title: "Comforting Piano & Cello Melodies",
      desc: "A warm, gentle auditory hug for tender moments",
      duration: "25 min",
      durationMinutes: 25,
      category: "music",
      intensityLevel: "low",
      img: "/music.jpg",
    },
    {
      id: "rec-sad-3",
      title: "Slow Restorative Stretches",
      desc: "Zero-effort relaxing stretches in bed or on a rug",
      duration: "15 min",
      durationMinutes: 15,
      category: "yoga",
      intensityLevel: "low",
      img: "/yoga.png",
    },
    {
      id: "rec-sad-4",
      title: "Expressive Writing Journal",
      desc: "Let out without filter whatever wants to be heard",
      duration: "10 min",
      durationMinutes: 10,
      category: "journaling",
      img: "/journal.jpg",
      intensityLevel: "low",
    },
  ],
  tired: [
    {
      id: "rec-tired-1",
      title: "Yoga Nidra for Deep Rest",
      desc: "Non-sleep deep rest (NSDR) for mental recovery",
      duration: "15 min",
      durationMinutes: 15,
      category: "meditation",
      intensityLevel: "low",
      img: "/meditation.jpg",
    },
    {
      id: "rec-tired-2",
      title: "Delta Wave Sleep Soundscape",
      desc: "Induce restorative rest and parasympathetic ease",
      duration: "30 min",
      durationMinutes: 30,
      category: "music",
      intensityLevel: "low",
      img: "/music.jpg",
    },
    {
      id: "rec-tired-3",
      title: "Gentle Spine & Hip Relief",
      desc: "Easy, lazy stretches to recharge tired muscles",
      duration: "10 min",
      durationMinutes: 10,
      category: "yoga",
      intensityLevel: "low",
      img: "/yoga.png",
    },
    {
      id: "rec-tired-4",
      title: "Pranayama Energy Boost Breathing",
      desc: "Gentle oxygenation to dispel brain fog",
      duration: "5 min",
      durationMinutes: 5,
      category: "breathing",
      intensityLevel: "medium",
      img: "/journal.jpg",
    },
  ],
  focused: [
    {
      id: "rec-focused-1",
      title: "Deep Work Binaural Beats",
      desc: "Alpha & Gamma wave rhythm for intense flow state",
      duration: "45 min",
      durationMinutes: 45,
      category: "music",
      intensityLevel: "medium",
      img: "/study.jpg",
    },
    {
      id: "rec-focused-2",
      title: "5 Min Clarity Meditation",
      desc: "Sharpen mental priorities and eliminate distractions",
      duration: "5 min",
      durationMinutes: 5,
      category: "meditation",
      intensityLevel: "low",
      img: "/meditation.jpg",
    },
    {
      id: "rec-focused-3",
      title: "Posture Reset for Desk Work",
      desc: "Open the chest and align spine during work breaks",
      duration: "10 min",
      durationMinutes: 10,
      category: "yoga",
      intensityLevel: "low",
      img: "/yoga.png",
    },
    {
      id: "rec-focused-4",
      title: "Goal & Strategy Journaling",
      desc: "Structure your execution plan with clarity",
      duration: "15 min",
      durationMinutes: 15,
      category: "journaling",
      intensityLevel: "medium",
      img: "/journal.jpg",
    },
  ],
};

export default function InteractiveRecommendations({
  currentMood,
  onLaunchVideo,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [shuffleKey, setShuffleKey] = useState<number>(0);

  const moodPool = POOL_OF_ACTIVITIES[currentMood] || POOL_OF_ACTIVITIES.calm;

  const filteredItems = useMemo(() => {
    let items = moodPool;
    if (selectedCategory !== "all") {
      items = items.filter((i) => i.category === selectedCategory);
    }
    // If shuffle is clicked, reverse/rotate items
    if (shuffleKey > 0) {
      return [...items].reverse();
    }
    return items;
  }, [moodPool, selectedCategory, shuffleKey]);

  const handleStart = (item: ActivityRecommendationItem) => {
    const act: Activity = {
      id: item.id,
      name: item.title,
      category: item.category,
      description: item.desc,
      duration_minutes: item.durationMinutes,
      intensity_level: item.intensityLevel,
    };
    onLaunchVideo(act);
  };

  return (
    <Card className="flex flex-col h-full lg:row-span-2 shadow-sm rounded-3xl border border-stone-200/70 dark:border-stone-800 bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm justify-between">
      <CardHeader className="p-6 pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="text-xl font-bold text-stone-900 dark:text-stone-100">
              Recommended for You
            </CardTitle>
            <Sparkles className="w-4 h-4 text-[#F26532]" />
          </div>
          <button
            onClick={() => setShuffleKey((k) => k + 1)}
            title="Refresh recommendations"
            className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 transition-colors"
          >
            <RefreshCw className="w-4 h-4 hover:rotate-180 transition-transform duration-500" />
          </button>
        </div>

        <p className="text-xs text-stone-500 dark:text-stone-400 capitalize">
          Curated for your current <strong>{currentMood}</strong> state
        </p>

        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 pt-3 overflow-x-auto no-scrollbar">
          {["all", "meditation", "music", "yoga", "breathing"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg capitalize whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? "bg-[#F26532] text-white shadow-xs"
                  : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="p-6 pt-3 space-y-3 flex-1 flex flex-col justify-between">
        <div className="space-y-3 flex-1">
          {filteredItems.slice(0, 3).map((item) => (
            <div
              key={item.id}
              onClick={() => handleStart(item)}
              className="flex items-center gap-3.5 p-3 rounded-2xl border border-stone-200/70 dark:border-stone-800/80 bg-stone-50/50 dark:bg-stone-950/40 hover:bg-white dark:hover:bg-stone-900 hover:border-[#F26532]/50 dark:hover:border-[#F26532]/50 hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-stone-200 dark:bg-stone-800 shadow-inner">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <PlayCircle className="w-6 h-6 text-white group-hover:scale-110 transition-transform drop-shadow" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-sm text-stone-900 dark:text-stone-100 truncate group-hover:text-[#F26532] transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-stone-500 dark:text-stone-400 truncate mt-0.5">
                  {item.desc}
                </p>
                <div className="flex items-center gap-2 mt-1.5 text-[10px] text-stone-400 font-medium">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.duration}
                  </span>
                  <span>•</span>
                  <span className="capitalize">{item.category}</span>
                </div>
              </div>

              <div className="flex-shrink-0">
                <div className="w-7 h-7 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-400 group-hover:bg-[#F26532] group-hover:text-white transition-all">
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 text-center">
          <button
            onClick={() => handleStart(filteredItems[0] || moodPool[0])}
            className="w-full py-2.5 rounded-full bg-[#F26532]/10 hover:bg-[#F26532]/20 text-[#F26532] text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Start Featured Practice
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
