import Image from 'next/image';
import { Target, Heart, Lightbulb, Check } from 'lucide-react';

export default function AboutUs() {
  return (
    <main className="w-full max-w-5xl mx-auto px-6 py-12 md:py-20 flex-grow space-y-20">
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-on-background">About Us</h1>
          <p className="text-2xl font-display font-semibold text-primary leading-snug">
            Empowering better days through mood and meaningful activities.
          </p>
          <p className="text-lg text-on-surface-variant leading-relaxed">
            MoodActivity is designed to help you understand your mood, discover activities that uplift you, and build a
            healthier daily routine. We believe small positive actions can lead to a happier and more balanced life.
          </p>
        </div>
        <div className="flex justify-center items-center">
          <div className="relative w-full max-w-md h-72">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0GpSsOfwoHdVMHxgyGblutH8pgJguL0jdpw2HRqenVyPFlQ3Izr9JQukKbgClKfD0KzBtvmW6bU5JC1OhpRpb6mzxYfxj83iK7b6hpl3LqwzpsQwzBKTJPJWDSE6qoNz4GuU4W4k1xzENVnx0esEMo7G3otnvj8ewxQnG0LY5daRVR5ikru9-9P8wvY9s9jZGb8mqlZCWajcg5VygNXEQNIJRBZ6rPH4YeYUYz4WUgmMsPMNNNjkQ"
              alt="People sitting together talking"
              fill
              className="object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Our Mission Card */}
        <div className="md:col-span-12 bg-surface-container-lowest rounded-2xl p-8 md:p-10 border border-outline-variant/30 shadow-[0_4px_20px_rgba(142,78,20,0.05)] flex flex-col md:flex-row items-start gap-8">
          <div className="w-16 h-16 rounded-full bg-secondary-fixed flex items-center justify-center shrink-0">
            <Target className="text-primary w-8 h-8" />
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-display font-bold text-primary">Our Mission</h2>
            <p className="text-base md:text-lg text-on-surface-variant leading-relaxed max-w-4xl">
              To help everyone manage their emotions better by providing personalized activity recommendations that promote mental well-being and personal growth.
            </p>
          </div>
        </div>

        {/* What We Do Card */}
        <div className="md:col-span-6 bg-surface-container-lowest rounded-2xl p-8 md:p-10 border border-outline-variant/30 shadow-[0_4px_20px_rgba(142,78,20,0.05)]">
          <div className="flex items-center gap-5 mb-8">
            <div className="w-14 h-14 rounded-full bg-secondary-fixed flex items-center justify-center shrink-0">
              <Heart className="text-primary w-7 h-7" />
            </div>
            <h2 className="text-2xl font-display font-bold text-primary">What We Do</h2>
          </div>
          <ul className="space-y-5">
            {[
              'Track and understand your mood',
              'Get personalized activity recommendations',
              'Build positive habits',
              'Improve your overall well-being',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4">
                <Check className="text-primary w-5 h-5 shrink-0 mt-0.5" />
                <span className="text-on-surface-variant text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Why and how We Built This Card */}
        <div className="md:col-span-6 bg-surface-container-lowest rounded-2xl p-8 md:p-10 border border-outline-variant/30 shadow-[0_4px_20px_rgba(142,78,20,0.05)]">
          <div className="flex items-center gap-5 mb-8">
            <div className="w-14 h-14 rounded-full bg-secondary-fixed flex items-center justify-center shrink-0">
              <Lightbulb className="text-primary w-7 h-7" />
            </div>
            <h2 className="text-2xl font-display font-bold text-primary">Why We Built This</h2>
          </div>
          <p className="text-on-surface-variant text-base leading-relaxed">
            In today&apos;s fast-paced world, it&apos;s easy to feel overwhelmed. We built MoodActivity to be your companion in finding simple, effective ways to feel better every day.
          </p>
        </div>
      </section>

      {/* CTA Section, */}
      <section className="bg-secondary-fixed rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 relative overflow-hidden">
        <div className="w-full md:w-1/3 flex justify-center relative z-10">
          <div className="relative w-48 h-48">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBY6f42BztKjztIgQRKmeHU7RruUBF3ytBSMTkyQ1Ljo18BdNLjFrUNDCwKlzyBW-4PxmCIJBNx30CuQRSWt5_CoTJGsIKOAa7ZZfDB3J1mVQriOpa9VrYQgrckl-nffOa174dFkbJSEBnlp1Q1Nv3mvEbfZLsfZuR6U5ZcxST3NpgtHrctVwMmTQiRYSRgwlX8dRm2rhki5gJm_hheKgutsh5P0DVH-b2Fklq87BO_inTe3dl7il-z"
              alt="Person meditating"
              fill
              className="object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="w-full md:w-2/3 space-y-6 relative z-10 text-center md:text-left">
          <h2 className="text-3xl font-display font-bold text-primary">You Matter</h2>
          <p className="text-lg text-on-surface-variant leading-relaxed">
            Your mood is important. Your well-being is our priority.<br className="hidden md:block" />
            We&apos;re here to support you on your journey to a happier you.
          </p>
          <button className="bg-primary-container text-on-primary font-semibold text-sm py-3.5 px-8 rounded-xl flex items-center justify-center gap-2 hover:bg-primary transition-colors mt-6 mx-auto md:mx-0">
            Let&apos;s Grow Together
            <Heart className="w-4 h-4 fill-current" />
          </button>
        </div>
      </section>
    </main>
  );
}
