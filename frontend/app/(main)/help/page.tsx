import Image from 'next/image';
import { Mail, MessageCircle, BookOpen, Lightbulb } from 'lucide-react';
import FAQAccordion from '@/components/layout/FAQAccordion';

export default function HelpCenter() {
  const faqs = [
    {
      q: 'How does MoodActivity work?',
      a: 'MoodActivity tracks your daily moods and activities to provide personalized insights and recommendations for a healthier routine.',
    },
    {
      q: 'How are activity recommendations generated?',
      a: 'We use an algorithm that analyzes your past entries to suggest activities that have positively impacted your mood in similar situations.',
    },
    {
      q: 'Is my data safe and private?',
      a: 'Yes, your privacy is our top priority. All data is encrypted and securely stored. We never share your personal information with third parties.',
    },
    {
      q: 'Can I view my past mood history?',
      a: "Absolutely! You can access detailed logs and charts of your mood history in the 'History' section of the app.",
    },
    {
      q: 'Can I suggest a new activity?',
      a: 'We love suggestions! You can submit new activity ideas through the Feedback form below.',
    },
  ];

  return (
    <main className="w-full max-w-5xl mx-auto px-6 py-12 md:py-20 flex-grow">
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-on-background">Help Center</h1>
          <p className="text-xl md:text-2xl font-display font-medium text-primary-container leading-snug">
            We&apos;re here to help you make the most out of MoodActivity.
          </p>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="relative w-full max-w-md h-64 bg-surface-container-low rounded-2xl overflow-hidden flex items-center justify-center border border-outline-variant/30">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgn7lKW_CMNDNYhiCj-vcIhIsXXxpkgrhOBsbx_tHuFfvtDnuUpgstnkOrOMlq5t4EcXmvoVR2BWk36WJ9C4APLRttE50GWj2a_sIyYuv1NTatBFzKmGHoe6mvMFAi57Jo1Lsd1S199D8rT331qc_Y0uvtmD41tEYEJZyCxK6QZ9ZhFJ77b1o-iUtm4SzopfnwIzoO2vef1uu3txgPWcD8ZeZbMedQZpJtwzxCk79XUxWWwQ6Z9JQt"
              alt="Help Center Illustration"
              fill
              className="object-contain p-6"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mb-24">
        <h2 className="text-2xl font-display font-bold text-on-background mb-8">Frequently Asked Questions</h2>
        <FAQAccordion items={faqs} />
      </section>

      {/* Still Need Help Section */}
      <section className="mb-16">
        <h2 className="text-2xl font-display font-bold text-on-background mb-8">Still Need Help?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email Support Card */}
          <div className="bg-surface-container-lowest rounded-2xl p-8 flex flex-col items-center text-center border border-outline-variant/30 shadow-[0_4px_20px_rgba(142,78,20,0.05)] hover:border-primary-container/30 transition-colors">
            <div className="w-16 h-16 rounded-full bg-secondary-fixed flex items-center justify-center mb-5">
              <Mail className="text-primary-container w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-primary-container mb-2">Email Us</h3>
            <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">Send us an email and we&apos;ll get back to you.</p>
            <a href="mailto:support@moodactivity.com" className="text-primary font-semibold text-sm hover:underline mt-auto">
              support@moodactivity.com
            </a>
          </div>

          {/* Feedback Card */}
          <div className="bg-surface-container-lowest rounded-2xl p-8 flex flex-col items-center text-center border border-outline-variant/30 shadow-[0_4px_20px_rgba(142,78,20,0.05)] hover:border-primary-container/30 transition-colors">
            <div className="w-16 h-16 rounded-full bg-secondary-fixed flex items-center justify-center mb-5">
              <MessageCircle className="text-primary-container w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-primary-container mb-2">Feedback</h3>
            <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">Help us improve by sharing your feedback.</p>
            <a href="#" className="text-primary font-semibold text-sm hover:underline mt-auto">
              Give Feedback
            </a>
          </div>

          {/* User Guide Card */}
          <div className="bg-surface-container-lowest rounded-2xl p-8 flex flex-col items-center text-center border border-outline-variant/30 shadow-[0_4px_20px_rgba(142,78,20,0.05)] hover:border-primary-container/30 transition-colors">
            <div className="w-16 h-16 rounded-full bg-secondary-fixed flex items-center justify-center mb-5">
              <BookOpen className="text-primary-container w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-primary-container mb-2">User Guide</h3>
            <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">Learn more about using MoodActivity effectively.</p>
            <a href="#" className="text-primary font-semibold text-sm hover:underline mt-auto">
              View Guide
            </a>
          </div>
        </div>
      </section>

      {/* Tip Banner */}
      <section className="bg-surface-container-low rounded-2xl p-6 flex items-start sm:items-center gap-4 border border-outline-variant/20">
        <Lightbulb className="text-primary-container w-8 h-8 shrink-0 mt-0.5 sm:mt-0" />
        <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
          <strong>Tip:</strong> Track your mood regularly to get the most accurate recommendations that truly help you.
        </p>
      </section>
    </main>
  );
}
