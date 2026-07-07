"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Heart, Clock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

import { MOODS, INTENSITIES } from "@/lib/moods";
import { MoodOption, RecommendResponse } from "@/types/activity";
import { useRecommendations } from "@/contexts/useRecommendations";
import RecommendationSection from "@/components/mood/RecommendationSelection";

import heroImg from "@/assets/images/hero1.png";
import yogaImg from "@/assets/images/yoga.png";
import musicImg from "@/assets/images/music.jpg";
import journalImg from "@/assets/images/journal.jpg";
import studyImg from "@/assets/images/study.jpg";
import exerciseImg from "@/assets/images/exercise.jpg";
import meditationImg from "@/assets/images/meditation.jpg";
import footerImg from "@/assets/images/footer.jpg";

// Static "evergreen" activities for the browse rail lower on the page — unrelated to
// the live mood-based recommendations, kept exactly as in the original design.
const RECOMMENDATIONS = [
  { title: "Yoga Flow", desc: "Release tension", duration: "15 min", img: yogaImg },
  { title: "Calm Music", desc: "Relax your mind", duration: "Any", img: musicImg },
  { title: "Meditation", desc: "Find inner peace", duration: "10 min", img: meditationImg },
  { title: "Journaling", desc: "Reflect & express", duration: "10 min", img: journalImg },
  { title: "Study Focus", desc: "Stay productive", duration: "30 min", img: studyImg },
  { title: "Light Exercise", desc: "Boost your mood", duration: "15 min", img: exerciseImg },
];

export default function Home() {
  const [selectedMood, setSelectedMood] = useState<MoodOption>(
    MOODS.find((m) => m.key === "sad") ?? MOODS[0]
  );
  const [selectedIntensity, setSelectedIntensity] = useState<number>(4);

  const { data, loading, error, recommend, reset } = useRecommendations();

  async function handleGetRecommendations() {
    await recommend(selectedMood.key, selectedIntensity);
    setTimeout(() => {
      document.getElementById("recommendations")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  function handleReset() {
    reset();
  }

  return (
    <main className="min-h-screen pt-4 sm:pt-12 md:pt-16 pb-12 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8">

      {/* SECTION 1: HERO SECTION */}
      <section className="mb-8">
        <div className="relative w-full h-[480px] sm:h-[450px] lg:h-[500px] rounded-[32px] overflow-hidden flex flex-col sm:flex-row shadow-sm border border-stone-200/50 dark:border-stone-800/50 bg-white dark:bg-stone-900 group">
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={heroImg}
              alt="Peaceful sunset landscape"
              fill
              className="object-cover object-[center_30%] dark:opacity-80"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#FBF6F0]/95 via-[#FBF6F0]/80 dark:from-stone-950/95 dark:via-stone-950/80 to-transparent sm:w-2/3 md:w-3/5 lg:w-1/2" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FBF6F0]/90 via-transparent dark:from-stone-950/90 dark:via-transparent to-transparent sm:hidden" />
          </div>

          <div className="relative z-10 flex flex-col justify-between sm:justify-center p-8 sm:p-12 md:p-16 w-full sm:w-[60%] lg:w-1/2 h-full">
            <div>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-stone-900 dark:text-stone-100 leading-[1.1] tracking-tight mb-4 drop-shadow-sm">
                How are you <br />
                <span className="text-[#F26532] italic pr-2">feeling</span> today?
              </h1>
              <p className="text-stone-600/90 dark:text-stone-400 text-lg max-w-[280px] sm:max-w-md leading-relaxed font-medium">
                Choose your mood, rate how strongly you feel it, and get personalized activity recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-col gap-6">

        {/* SECTION 2: MOOD SELECTION */}
        <Card className="rounded-[32px] border-none shadow-sm overflow-hidden bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm">
          <CardContent className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <h2 className="font-semibold text-lg text-stone-900 dark:text-stone-100 whitespace-nowrap pl-2 sm:pl-0">I feel...</h2>

            <ScrollArea className="w-full">
              <div className="flex w-max space-x-3 p-1">
                {MOODS.map((mood) => {
                  const isSelected = selectedMood.key === mood.key;
                  return (
                    <button
                      key={mood.key}
                      onClick={() => setSelectedMood(mood)}
                      className={`flex items-center gap-2 px-5 py-3 rounded-full transition-all duration-300 border ${
                        isSelected
                          ? mood.color
                          : "bg-white dark:bg-stone-950 border-stone-100 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:border-stone-300 dark:hover:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-900 shadow-sm"
                      }`}
                    >
                      <span className="text-xl">{mood.emoji}</span>
                      <span className="font-medium text-sm">{mood.label}</span>
                    </button>
                  );
                })}
              </div>
              <ScrollBar orientation="horizontal" className="hidden" />
            </ScrollArea>
          </CardContent>
        </Card>

        {/* SECTION 3: INTENSITY SELECTION */}
        <Card className="rounded-[32px] border-none shadow-sm overflow-hidden bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm">
          <CardContent className="p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center gap-8 justify-between">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 w-full lg:w-auto">
              <h2 className="font-semibold text-lg text-stone-900 dark:text-stone-100 pl-1 sm:pl-0">How intense?</h2>

              <div className="flex items-center gap-3 sm:gap-4 pl-1 sm:pl-0">
                {[1, 2, 3, 4, 5].map((num) => {
                  const isSelected = selectedIntensity === num;
                  return (
                    <button
                      key={num}
                      onClick={() => setSelectedIntensity(num)}
                      className={`flex items-center justify-center w-12 h-12 rounded-full font-medium text-lg transition-all duration-300 shadow-sm border ${
                        isSelected
                          ? "bg-[#F26532] text-white border-[#F26532] scale-110 shadow-md shadow-[#F26532]/20"
                          : "bg-white dark:bg-stone-950 text-stone-600 dark:text-stone-400 border-stone-100 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-900"
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 w-full lg:w-auto justify-between lg:justify-end pl-1 sm:pl-0">
              <div className="flex flex-col">
                <p className="text-[#F26532] font-medium text-sm">
                  {INTENSITIES.find((i) => i.value === selectedIntensity)?.label}
                </p>
                <p className="text-stone-500 dark:text-stone-400 text-sm max-w-[200px] leading-snug mt-1">
                  We'll recommend activities that can help you feel better.
                </p>
              </div>

              <Button
                size="lg"
                onClick={handleGetRecommendations}
                disabled={loading}
                className="rounded-full bg-[#F26532] hover:bg-[#E05220] text-white px-8 h-14 shadow-md shadow-[#F26532]/10 group whitespace-nowrap w-full sm:w-auto mt-4 sm:mt-0 disabled:opacity-70"
              >
                {loading ? (
                  <>
                    Finding activities
                    <Loader2 className="ml-2 h-5 w-5 animate-spin" />
                  </>
                ) : (
                  <>
                    Get recommendations
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Error state */}
        {error && (
          <div className="px-6 py-3 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50 text-red-700 dark:text-red-300 text-sm">
            {error}
          </div>
        )}

        {/* SECTION 3.5: LIVE RECOMMENDATIONS — appears here, below intensity, once loaded */}
        {data && (
          <div id="recommendations">
            <RecommendationSection data={data} onReset={handleReset} />
          </div>
        )}

        {/* SECTION 4: RECOMMENDATIONS (static browse rail) */}
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="font-bold text-xl text-stone-900 dark:text-stone-100 tracking-tight">Explore Popular Activities</h2>
            <button className="text-[#F26532] font-medium text-sm flex items-center hover:underline group">
              View all
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <ScrollArea className="w-full -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex space-x-4 sm:space-x-6 pb-6 pt-2 pr-4">
              {RECOMMENDATIONS.map((rec, i) => (
                <div key={i} className="flex-none w-[240px] sm:w-[280px] group cursor-pointer">
                  <div className="rounded-[28px] bg-white dark:bg-stone-900 p-3 shadow-sm border border-stone-100 dark:border-stone-800 transition-all duration-300 hover:shadow-md hover:border-stone-200 dark:hover:border-stone-700 flex flex-col gap-4 h-full">
                    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-950">
                      <Image
                        src={rec.img}
                        alt={rec.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105 dark:opacity-90"
                      />
                    </div>
                    <div className="flex flex-col px-2 pb-2 mt-auto">
                      <h3 className="font-bold text-stone-900 dark:text-stone-100 text-[17px] mb-1">{rec.title}</h3>
                      <p className="text-stone-500 dark:text-stone-400 text-sm font-medium mb-4">{rec.desc}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center text-stone-500 dark:text-stone-400 text-sm font-medium bg-stone-50 dark:bg-stone-950 px-2.5 py-1 rounded-full border border-stone-100 dark:border-stone-800">
                          <Clock className="w-4 h-4 mr-1.5 opacity-70" />
                          {rec.duration}
                        </div>
                        <button className="w-8 h-8 rounded-full bg-[#F26532] text-white flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm shadow-[#F26532]/20">
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" className="hidden sm:flex" />
          </ScrollArea>
        </div>

        {/* SECTION 5: MOTIVATIONAL FOOTER */}
        <Card className="rounded-[32px] border-none shadow-sm overflow-hidden bg-[#Fdfbf9] dark:bg-stone-900">
          <CardContent className="p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="flex items-start sm:items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-[#F26532]/10 dark:bg-[#F26532]/20 flex items-center justify-center flex-shrink-0 mt-1 sm:mt-0">
                <Heart className="w-8 h-8 text-[#F26532] fill-[#F26532]" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-bold text-xl sm:text-2xl lg:text-3xl text-stone-900 dark:text-stone-100 tracking-tight">You deserve to feel good.</h3>
                <p className="text-stone-500 dark:text-stone-400 font-medium sm:text-lg">Take a moment for yourself today.</p>
              </div>
            </div>

            <div className="relative w-48 h-24 sm:w-56 sm:h-40 lg:w-72 lg:h-40 flex-shrink-0 mix-blend-multiply dark:mix-blend-normal opacity-90 dark:opacity-80">
              <Image
                src={footerImg}
                alt="Candle, stones and plant"
                fill
                className="object-contain sm-object-right "
              />
            </div>
          </CardContent>
        </Card>

      </div>
    </main>
  );
}