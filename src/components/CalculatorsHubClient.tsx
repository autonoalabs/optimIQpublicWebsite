'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ClientCalculator, ConsultantCalculator, FirmCalculator } from './Calculators';
import { FaqSection } from './FaqSection';
import { EASE_EDITORIAL } from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

export function CalculatorsHubClient() {
  const { isAr } = useLanguage();
  const [tab, setTab] = useState<'clients' | 'experts' | 'firms'>('clients');

  const tabs = [
    { id: 'clients', idx: '01', en: 'For Clients', ar: 'للعملاء' },
    { id: 'experts', idx: '02', en: 'For Consultants', ar: 'للمستشارين' },
    { id: 'firms', idx: '03', en: 'For Firms', ar: 'للشركات' },
  ] as const;

  return (
    <div className="fade-enter">
      <section className="surface-dark editorial-grid-dark pt-16 lg:pt-24 pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#7BD5C2]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#7BD5C2]">
                {isAr ? 'مؤشرات القياس التفاعلية' : 'Benchmark Diagnostics'}
              </span>
            </div>
            <h1 className="serif-brand text-[2.4rem] sm:text-[3.6rem] leading-[1.04] font-normal text-[#F5F7F5]">
              {isAr ? 'الحاسبات التفاعلية للقيمة والعوائد' : 'Interactive Value'}{' '}
              {!isAr && <em className="italic text-[#9FE7D6]">&amp; Earnings Models</em>}
            </h1>
            <p className="text-[15px] sm:text-[16px] text-[#C6DCD5] max-w-xl leading-[1.72]">
              {isAr
                ? 'استكشف وفورات تكلفة المشروع، أو العائد الإضافي للمستشار، أو استعادة إيرادات الشركات.'
                : 'Quantify project cost savings, practitioner utilization upside, or boutique firm bid recovery — linked directly to your submission.'}
            </p>
          </div>

          {/* Open underline tabs anchored cleanly along the bottom edge of the masthead */}
          <div
            role="tablist"
            aria-label={isAr ? 'نوع الحاسبة' : 'Calculator model'}
            className="flex flex-wrap items-center gap-8 border-t border-[#7BD5C2]/15 pt-5"
          >
            {tabs.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  className={`relative pb-5 text-[14px] whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[#F5F7F5] font-semibold'
                      : 'text-[#9EB9B0] hover:text-[#F5F7F5]'
                  }`}
                >
                  <span className="inline-flex items-baseline gap-2.5">
                    <span className="mono-label text-[10px] text-[#7BD5C2]">{t.idx}</span>
                    <span>{isAr ? t.ar : t.en}</span>
                  </span>
                  {active && (
                    <motion.span
                      layoutId="calc-hub-tab"
                      transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-[#7BD5C2]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-[#E6ECE9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            >
              {tab === 'clients' && <ClientCalculator />}
              {tab === 'experts' && <ConsultantCalculator />}
              {tab === 'firms' && <FirmCalculator />}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <FaqSection pageKey="calculators" surfaceClass="surface-paper" />
    </div>
  );
}
