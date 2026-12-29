'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, Sparkles } from 'lucide-react';
import { EASE_EDITORIAL, EditorialReveal, HairlineDraw } from './motion/MotionPrimitives';
import { AI_ASSISTANT_ENABLED, PAGE_FAQS, type FaqPageKey } from '@/archive/b94e2c71a5d3/data/faqs';
import { useLanguage } from '@/context/LanguageContext';

interface FaqSectionProps {
  pageKey: FaqPageKey;
  surfaceClass?: string;
}

export function FaqSection({ pageKey, surfaceClass = 'surface-paper' }: FaqSectionProps) {
  const { isAr } = useLanguage();
  const cfg = PAGE_FAQS[pageKey];
  const [openIdx, setOpenIdx] = useState<number>(0);

  const openAssistant = () => {
    if (!AI_ASSISTANT_ENABLED) return;
    window.dispatchEvent(new CustomEvent('optimiq:open-assistant', { detail: { pageKey } }));
  };

  return (
    <section
      id={`faq-${pageKey}`}
      className={`py-24 lg:py-32 ${surfaceClass} scroll-mt-24`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Open sticky editorial index — zero box frame */}
          <EditorialReveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'الأسئلة الشائعة' : 'Frequently Asked'}
              </span>
            </div>

            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? cfg.headingAr : cfg.headingEn}
            </h2>

            <p className="text-[15px] text-[#47615A] leading-[1.72] max-w-sm">
              {isAr ? cfg.subtitleAr : cfg.subtitleEn}
            </p>

            {/* Open hairline-separated AI concierge note (no dark box) */}
            <div className="pt-6 border-t border-[#C6D4CE] space-y-3.5 max-w-xs">
              <div className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'مساعد OptimIQ الذكي' : 'Advisory Concierge'}
              </div>
              <p className="text-[13px] text-[#47615A] leading-[1.68]">
                {AI_ASSISTANT_ENABLED
                  ? isAr
                    ? 'اسأل مساعد OptimIQ الذكي المدعوم بـ Gemini للحصول على إجابة فورية.'
                    : 'Ask the OptimIQ Gemini AI Assistant for an instant, source-cited answer.'
                  : isAr
                    ? 'المساعد الذكي قيد المعايرة حالياً ومُعطّل مؤقتاً.'
                    : 'The AI assistant is temporarily paused during review. Contact our team for immediate help.'}
              </p>
              <button
                type="button"
                disabled={!AI_ASSISTANT_ENABLED}
                aria-disabled={!AI_ASSISTANT_ENABLED}
                onClick={openAssistant}
                aria-label={
                  AI_ASSISTANT_ENABLED
                    ? undefined
                    : isAr
                      ? 'مساعد OptimIQ الذكي معطّل مؤقتاً'
                      : 'OptimIQ AI Assistant (temporarily disabled)'
                }
                title={
                  AI_ASSISTANT_ENABLED
                    ? undefined
                    : isAr
                      ? 'مساعد OptimIQ الذكي معطّل مؤقتاً'
                      : 'OptimIQ AI Assistant is temporarily disabled'
                }
                className={
                  AI_ASSISTANT_ENABLED
                    ? 'btn-deep-teal rounded-[2px] px-4 py-2.5 text-[12px] inline-flex items-center gap-2 whitespace-nowrap'
                    : 'bg-[#061A17] text-[#F5F7F5] opacity-45 cursor-not-allowed rounded-[2px] px-4 py-2.5 text-[12px] font-medium inline-flex items-center gap-2 whitespace-nowrap'
                }
              >
                <Sparkles className="w-3.5 h-3.5 text-[#7BD5C2]" />
                <span>{isAr ? 'اسأل مساعد OptimIQ' : 'Ask OptimIQ AI'}</span>
              </button>
            </div>
          </EditorialReveal>

          {/* Open hairline-ruled accordion */}
          <div className="lg:col-span-8">
            <HairlineDraw tone="light" />
            <div className="divide-y divide-[#C6D4CE]">
              {cfg.items.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={`${pageKey}-${idx}`}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-6 sm:py-7 flex items-start justify-between gap-6 text-start group focus:outline-none"
                    >
                      <div className="flex items-start gap-5 sm:gap-7 min-w-0">
                        <span className="mono-label text-[11px] text-[#2E8C77] pt-1.5 flex-shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`serif-brand text-[1.25rem] sm:text-[1.5rem] leading-[1.25] font-normal transition-colors ${
                            isOpen
                              ? 'text-[#061A17]'
                              : 'text-[#144D43] group-hover:text-[#061A17]'
                          }`}
                        >
                          {isAr ? item.qAr : item.qEn}
                        </span>
                      </div>

                      <span
                        className="mt-1.5 text-[#061A17] flex-shrink-0 transition-transform duration-200"
                        aria-hidden="true"
                      >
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
                          <p className="ps-9 sm:ps-12 pe-8 pb-7 text-[15px] text-[#47615A] leading-[1.78] max-w-2xl">
                            {isAr ? item.aAr : item.aEn}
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
