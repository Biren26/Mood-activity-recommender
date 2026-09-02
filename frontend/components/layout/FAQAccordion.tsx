'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQAccordion({ items }: { items: { q: string, a: string }[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(142,78,20,0.05)] cursor-pointer"
          onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
        >
          <div className="px-6 py-4 flex justify-between items-center hover:bg-surface-container-low/50 transition-colors">
            <span className="font-semibold text-on-background">{item.q}</span>
            <motion.div animate={{ rotate: activeIndex === idx ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown className="text-on-surface-variant w-5 h-5" />
            </motion.div>
          </div>
          <AnimatePresence>
            {activeIndex === idx && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-4">
                  <p className="text-on-surface-variant text-sm pt-3 border-t border-outline-variant/30 mt-1 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
