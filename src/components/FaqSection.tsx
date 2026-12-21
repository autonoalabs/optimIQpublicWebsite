'use client';

import React from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { AI_ASSISTANT_ENABLED, PAGE_FAQS, type FaqPageKey } from '@/data/faqs';
import { useLanguage } from '@/context/LanguageContext';

interface FaqSectionProps {
  pageKey: FaqPageKey;
  surfaceClass?: string;
}

export function FaqSection({ pageKey, surfaceClass = 'surface-paper' }: FaqSectionProps) {
  const { isAr } = useLanguage();
  const cfg = PAGE_FAQS[pageKey];

  const openAssistant = () => {
    if (!AI_ASSISTANT_ENABLED) return;
    window.dispatchEvent(new CustomEvent('optimiq:open-assistant', { detail: { pageKey } }));
  };

  return (
    <section
      id={`faq-${pageKey}`}
      className={`py-16 lg:py-20 ${surfaceClass} hairline-bottom scroll-mt-24`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#2E8C77]">
            {isAr ? 'الأسئلة الشائعة' : 'FAQ'}
          </div>
          <h2 className="serif-brand text-3xl sm:text-4xl font-bold text-[#0C2E2A]">
            {isAr ? cfg.headingAr : cfg.headingEn}
          </h2>
          <p className="text-sm text-[#144D43]">
            {isAr ? cfg.subtitleAr : cfg.subtitleEn}
          </p>
        </div>

        <div className="divide-y divide-[#2E8C77]/25 border border-[#2E8C77]/35 rounded-3xl overflow-hidden bg-[#F4FBF9] shadow-sm">
          {cfg.items.map((item, idx) => (
            <details key={`${pageKey}-${idx}`} className="group p-6" open={idx === 0}>
              <summary className="list-none flex items-center justify-between gap-4 font-bold text-sm sm:text-[15px] text-[#0C2E2A] cursor-pointer">
                <span>{isAr ? item.qAr : item.qEn}</span>
                <ChevronDown
                  className="w-5 h-5 text-[#2E8C77] flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-xs sm:text-sm text-[#144D43] mt-3 leading-relaxed pe-8">
                {isAr ? item.aAr : item.aEn}
              </p>
            </details>
          ))}
        </div>

        <div className="rounded-2xl bg-[#0C2E2A] border border-[#2E8C77]/60 px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-start">
            <div className="text-sm font-bold text-[#F4FBF9]">
              {isAr ? 'هل لديك سؤال يتجاوز الأسئلة الشائعة؟' : 'Still have a question beyond these FAQs?'}
            </div>
            <div className="text-xs text-[#9FE7D6] mt-0.5">
              {isAr
                ? 'اسأل مساعد OptimIQ الذكي المدعوم بـ Gemini للحصول على إجابة فورية.'
                : 'Ask the OptimIQ Gemini AI Assistant for an instant answer.'}
            </div>
          </div>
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
                ? 'btn-mint px-5 py-3 rounded-xl text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap flex-shrink-0'
                : 'bg-[#7BD5C2] text-[#0C2E2A] opacity-60 cursor-not-allowed px-5 py-3 rounded-xl text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap flex-shrink-0'
            }
          >
            <Sparkles className="w-4 h-4" />
            <span>{isAr ? 'اسأل مساعد OptimIQ' : 'Ask OptimIQ AI'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
