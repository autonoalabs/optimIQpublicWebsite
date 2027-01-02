'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, Sparkles } from 'lucide-react';
import { EASE_EDITORIAL, EditorialReveal, HairlineDraw } from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import { useProtoUi } from './ProtoContext';

export interface ProtoFaqItem {
  q: string;
  a: string;
}

export function ProtoFaq({
  title,
  items,
  surfaceClass = 'surface-paper',
}: {
  title: string;
  items: ProtoFaqItem[];
  paddingTop?: number;
  surfaceClass?: string;
}) {
  const { isAr } = useLanguage();
  const { openAssistant } = useProtoUi();
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section className={`py-24 lg:py-32 ${surfaceClass} scroll-mt-24`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <EditorialReveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'الأسئلة الشائعة' : 'Frequently Asked'}
              </span>
            </div>

            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.06] font-normal text-[#061A17]">
              {title}
            </h2>

            <div className="pt-6 border-t border-[#C6D4CE] space-y-3.5 max-w-xs">
              <div className="mono-label text-[14px] text-[#1E6C5D]">
                {isAr ? 'مساعد OptimIQ' : 'Quick Help'}
              </div>
              <p className="text-[16px] text-[#47615A] leading-[1.68]">
                {isAr
                  ? 'هل لديك سؤال محدد؟ افتح نافذة المساعد السريع لتوجيهك فوراً.'
                  : 'Have a specific question? Open Ask OptimIQ for instant routing to the right path.'}
              </p>
              <button
                type="button"
                onClick={openAssistant}
                className="btn-deep-teal rounded-[2px] px-4 py-2.5 text-[15px] inline-flex items-center gap-2 whitespace-nowrap min-h-[44px]"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#7BD5C2]" />
                <span>{isAr ? 'اسأل OptimIQ' : 'Ask OptimIQ'}</span>
              </button>
            </div>
          </EditorialReveal>

          <div className="lg:col-span-8">
            <HairlineDraw tone="light" />
            <div className="divide-y divide-[#C6D4CE]">
              {items.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-6 sm:py-7 flex items-start justify-between gap-6 text-start group focus:outline-none"
                    >
                      <div className="flex items-start gap-5 sm:gap-7 min-w-0">
                        <span className="mono-label text-[14.5px] text-[#2E8C77] pt-1.5 flex-shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`serif-brand text-[1.25rem] sm:text-[1.5rem] leading-[1.25] font-normal transition-colors ${
                            isOpen
                              ? 'text-[#061A17]'
                              : 'text-[#144D43] group-hover:text-[#061A17]'
                          }`}
                        >
                          {item.q}
                        </span>
                      </div>

                      <span className="mt-1.5 text-[#061A17] flex-shrink-0" aria-hidden="true">
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-[#2E8C77]" />
                        ) : (
                          <Plus className="w-4 h-4 text-[#47615A] group-hover:text-[#061A17]" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                          className="overflow-hidden"
                        >
                          <p className="ps-9 sm:ps-12 pe-8 pb-7 text-[16.5px] text-[#47615A] leading-[1.78] max-w-2xl">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
            <HairlineDraw tone="light" />
          </div>
        </div>
      </div>
    </section>
  );
}
