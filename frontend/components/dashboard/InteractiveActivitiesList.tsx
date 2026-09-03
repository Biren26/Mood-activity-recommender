"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  CheckCircle2,
  Circle,
  Play,
  Plus,
  Trash2,
  Heart,
  Music,
  Activity as ActivityIcon,
  BookOpen,
  Sparkles,
  Wind,
  X,
  Check,
} from "lucide-react";
import { DailyActivityItem } from "@/types/dashboard";
import { Activity } from "@/types/activity";

interface Props {
  activities: DailyActivityItem[];
  onToggle: (id: string) => void;
  onAdd: (activity: Omit<DailyActivityItem, "id" | "completed">) => void;
  onDelete: (id: string) => void;
  onLaunchVideo: (activity: Activity) => void;
}

const CATEGORY_ICONS: Record<string, { icon: typeof Heart; color: string; bg: string }> = {
  meditation: { icon: Heart, color: "text-rose-500", bg: "bg-rose-50 dark:bg-rose-950/40" },
  music: { icon: Music, color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-950/40" },
  yoga: { icon: ActivityIcon, color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-950/40" },
  journaling: { icon: BookOpen, color: "text-indigo-500", bg: "bg-indigo-50 dark:bg-indigo-950/40" },
  breathing: { icon: Wind, color: "text-teal-500", bg: "bg-teal-50 dark:bg-teal-950/40" },
  exercise: { icon: ActivityIcon, color: "text-orange-500", bg: "bg-orange-50 dark:bg-orange-950/40" },
  nature: { icon: Sparkles, color: "text-green-500", bg: "bg-green-50 dark:bg-green-950/40" },
  custom: { icon: Sparkles, color: "text-[#F26532]", bg: "bg-[#F26532]/10" },
};

export default function InteractiveActivitiesList({
  activities,
  onToggle,
  onAdd,
  onDelete,
  onLaunchVideo,
}: Props) {
  const [filter, setFilter] = useState<"all" | "active" | "done">("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form state for new activity
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<DailyActivityItem["category"]>("meditation");
  const [newDuration, setNewDuration] = useState("15 min");

  const completedCount = activities.filter((a) => a.completed).length;
  const totalCount = activities.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const filteredActivities = activities.filter((act) => {
    if (filter === "active") return !act.completed;
    if (filter === "done") return act.completed;
    return true;
  });

  const handleCreateActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const durationNum = parseInt(newDuration) || 15;

    onAdd({
      title: newTitle.trim(),
      category: newCategory,
      duration: newDuration,
      durationMinutes: durationNum,
      description: `Daily ${newCategory} practice for mindful wellness`,
      isCustom: true,
    });

    setNewTitle("");
    setIsAddModalOpen(false);
  };

  const handlePlay = (act: DailyActivityItem) => {
    // Map to Activity format for Video modal
    const mapped: Activity = {
      id: act.id,
      name: act.title,
      category: act.category,
      description: act.description || `Guided session for ${act.title}`,
      duration_minutes: act.durationMinutes,
      intensity_level: "medium",
    };
    onLaunchVideo(mapped);
  };

  return (
    <Card className="md:col-span-1 shadow-sm rounded-3xl border border-stone-200/70 dark:border-stone-800 bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm flex flex-col justify-between">
      <CardHeader className="p-6 pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-stone-900 dark:text-stone-100">
            Today&apos;s Activities
          </CardTitle>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F26532]/10 text-[#F26532] hover:bg-[#F26532]/20 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Goal
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 pt-2">
          {(["all", "active", "done"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg capitalize transition-all ${
                filter === f
                  ? "bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 shadow-xs"
                  : "text-stone-500 hover:text-stone-900 dark:hover:text-stone-200"
              }`}
            >
              {f} ({f === "all" ? totalCount : f === "active" ? totalCount - completedCount : completedCount})
            </button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="p-6 pt-3 space-y-3 flex-1 flex flex-col justify-between">
        {/* Activity Items List */}
        <div className="space-y-2.5 flex-1 overflow-y-auto max-h-[280px] pr-1">
          {filteredActivities.length === 0 ? (
            <div className="text-center py-8 text-stone-400 text-xs">
              No {filter} activities found.
            </div>
          ) : (
            filteredActivities.map((item) => {
              const catConfig = CATEGORY_ICONS[item.category] || CATEGORY_ICONS.custom;
              const Icon = catConfig.icon;

              return (
                <div
                  key={item.id}
                  className={`group relative flex items-center justify-between p-3 rounded-2xl border transition-all ${
                    item.completed
                      ? "bg-stone-50 dark:bg-stone-950/40 border-stone-200/60 dark:border-stone-800/60 opacity-75"
                      : "bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 shadow-xs"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    {/* Checkbox trigger */}
                    <button
                      onClick={() => onToggle(item.id)}
                      className="flex-shrink-0 cursor-pointer text-stone-400 hover:text-[#F26532] transition-colors"
                      title={item.completed ? "Mark incomplete" : "Mark complete"}
                    >
                      {item.completed ? (
                        <CheckCircle2 className="h-6 w-6 text-emerald-500 fill-emerald-500/10 animate-in zoom-in-50 duration-150" />
                      ) : (
                        <Circle className="h-6 w-6 hover:scale-105 transition-transform" />
                      )}
                    </button>

                    {/* Icon */}
                    <div className={`w-9 h-9 rounded-xl ${catConfig.bg} flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`h-4.5 w-4.5 ${catConfig.color}`} />
                    </div>

                    {/* Text info */}
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm font-semibold truncate ${
                          item.completed
                            ? "line-through text-stone-400 dark:text-stone-500"
                            : "text-stone-900 dark:text-stone-100"
                        }`}
                      >
                        {item.title}
                      </p>
                      <div className="flex items-center gap-2 text-[11px] text-stone-400">
                        <span>{item.duration}</span>
                        <span>•</span>
                        <span className="capitalize">{item.category}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions (Play Guide / Delete) */}
                  <div className="flex items-center gap-1 ml-2 flex-shrink-0">
                    <button
                      onClick={() => handlePlay(item)}
                      title="Launch Video Guide"
                      className="w-8 h-8 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-[#F26532] hover:text-white text-stone-600 dark:text-stone-300 flex items-center justify-center transition-all opacity-80 group-hover:opacity-100"
                    >
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    </button>

                    {item.isCustom && (
                      <button
                        onClick={() => onDelete(item.id)}
                        title="Delete goal"
                        className="w-8 h-8 rounded-full text-stone-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Progress Bar Footer */}
        <div className="pt-3 border-t border-stone-100 dark:border-stone-800/80">
          <div className="flex justify-between items-center mb-1.5 text-xs">
            <span className="font-bold text-[#F26532] uppercase tracking-wider text-[11px]">
              {completedCount} / {totalCount} Completed
            </span>
            <span className="font-semibold text-stone-500 dark:text-stone-400">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2 rounded-full" />
        </div>
      </CardContent>

      {/* Add Custom Activity Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative z-10 w-full max-w-sm rounded-3xl bg-white dark:bg-stone-900 p-6 border border-stone-200 dark:border-stone-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-stone-900 dark:text-stone-100">
                Add Self-Care Goal
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateActivity} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-1 block">
                  Activity Name
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Afternoon Nature Walk"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#F26532]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-1 block">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs font-medium"
                  >
                    <option value="meditation">Meditation</option>
                    <option value="music">Music</option>
                    <option value="yoga">Yoga</option>
                    <option value="journaling">Journaling</option>
                    <option value="breathing">Breathing</option>
                    <option value="exercise">Exercise</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-1 block">
                    Duration
                  </label>
                  <select
                    value={newDuration}
                    onChange={(e) => setNewDuration(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs font-medium"
                  >
                    <option value="5 min">5 min</option>
                    <option value="10 min">10 min</option>
                    <option value="15 min">15 min</option>
                    <option value="20 min">20 min</option>
                    <option value="30 min">30 min</option>
                    <option value="Any">Any</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-full border text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#F26532] text-white text-xs font-semibold shadow-sm hover:bg-[#e05322]"
                >
                  Add Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Card>
  );
}
