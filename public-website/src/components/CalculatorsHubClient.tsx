'use client';

import React, { useState } from 'react';
import { ClientCalculator, ConsultantCalculator, FirmCalculator } from './Calculators';
import { FaqSection } from './FaqSection';
import { useLanguage } from '@/context/LanguageContext';

export function CalculatorsHubClient() {
  const { isAr } = useLanguage();
  const [tab, setTab] = useState<'clients' | 'experts' | 'firms'>('clients');

  return (
    <div className="fade-enter">
      <section className="py-16 surface-mist hairline-bottom">
        <div className="max-w-6xl mx-auto px-4 space-y-8">
        <div className="surface-dark p-9 rounded-3xl flex flex-wrap items-center justify-between gap-4 border border-[#2E8C77]">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7BD5C2]">
              {isAr ? 'مؤشرات القياس التفاعلية' : 'BENCHMARK DIAGNOSTICS'}
            </span>
            <h1 className="serif-brand text-3xl sm:text-4xl font-semibold mt-1 text-[#F4FBF9]">
              {isAr ? 'الحاسبات التفاعلية للقيمة والعوائد' : 'Interactive Audience Calculators'}
            </h1>
            <p className="text-sm text-[#DFEFEA] mt-1">
              {isAr
                ? 'استكشف وفورات تكلفة المشروع، أو العائد الإضافي للمستشار، أو استعادة إيرادات الشركات.'
                : 'Explore project cost savings, consultant earnings upside, or partner firm revenue recovery.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'clients', en: 'For Clients', ar: 'للعملاء' },
                { id: 'experts', en: 'For Consultants', ar: 'للمستشارين' },
                { id: 'firms', en: 'For Firms', ar: 'للشركات' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={
                  tab === t.id
                    ? 'px-4 py-2.5 rounded-xl text-xs font-bold bg-[#7BD5C2] text-[#0C2E2A]'
                    : 'px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#123B34] text-[#F4FBF9] border border-[#2E8C77]'
                }
              >
                {isAr ? t.ar : t.en}
              </button>
            ))}
          </div>
        </div>

        {tab === 'clients' && <ClientCalculator />}
        {tab === 'experts' && <ConsultantCalculator />}
        {tab === 'firms' && <FirmCalculator />}
        </div>
      </section>

      <FaqSection pageKey="calculators" surfaceClass="surface-paper" />
    </div>
  );
}
