import { MoodOption } from "@/types/activity";

import yogaImg from "@/assets/images/yoga.png";
import meditationImg from "@/assets/images/meditation.jpg";
import musicImg from "@/assets/images/music.jpg";
import studyImg from "@/assets/images/study.jpg";
import breathingImg from "@/assets/images/breathing.jpg";
import natureImg from "@/assets/images/nature.jpg";
import journalImg from "@/assets/images/journal.jpg";
import socialImg from "@/assets/images/social.jpg";
import exerciseImg from "@/assets/images/exercise.jpg";
import sleepImg from "@/assets/images/sleep.jpg";
import creativeImg from "@/assets/images/creative.jpg";

export const MOODS: MoodOption[] = [
  {
    key: "happy",
    label: "Happy",
    icon: "☀️",
    border: "#E8603C",
    bg: "#FAEADA",
    text: "#8B3A1A",
  },
  {
    key: "calm",
    label: "Calm",
    icon: "🍃",
    border: "#1D9E75",
    bg: "#E1F5EE",
    text: "#085041",
  },
  {
    key: "stressed",
    label: "Stressed",
    icon: "⚡",
    border: "#D85A30",
    bg: "#FAECE7",
    text: "#712B13",
  },
  {
    key: "sad",
    label: "Sad",
    icon: "☁️",
    border: "#7A5C4A",
    bg: "#F5EDE6",
    text: "#3D2010",
  },
  {
    key: "tired",
    label: "Tired",
    icon: "🌙",
    border: "#7F77DD",
    bg: "#EEEDFE",
    text: "#26215C",
  },
  {
    key: "anxious",
    label: "Anxious",
    icon: "🌊",
    border: "#D4537E",
    bg: "#FBEAF0",
    text: "#4B1528",
  },
  {
    key: "focused",
    label: "Focused",
    icon: "🧠",
    border: "#378ADD",
    bg: "#E6F1FB",
    text: "#042C53",
  },
];

export const INTENSITY_LABELS = {
  1: "Very mild",
  2: "Mild",
  3: "Moderate",
  4: "Strong",
  5: "Very strong",
};

export const ACTIVITY_IMAGES: Record<string, any> = {
  exercise: exerciseImg,
  yoga: yogaImg,
  meditation: meditationImg,
  music: musicImg,
  study: studyImg,
  journaling: journalImg,
  social: socialImg,
  breathing: breathingImg,
  grounding: natureImg,
  nature_walk: natureImg,
  rest: sleepImg,
  creative: creativeImg,
};

export const ACTIVITY_COLORS = {
  exercise: "from-orange-200 to-orange-50",
  yoga: "from-green-200 to-green-50",
  meditation: "from-purple-200 to-purple-50",
  music: "from-pink-200 to-pink-50",
  study: "from-blue-200 to-blue-50",
  journaling: "from-yellow-200 to-yellow-50",
  social: "from-lime-200 to-lime-50",
  breathing: "from-teal-200 to-teal-50",
  grounding: "from-emerald-200 to-emerald-50",
  nature_walk: "from-green-200 to-green-50",
  rest: "from-indigo-200 to-indigo-50",
  creative: "from-amber-200 to-amber-50",
};