'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_EDITORIAL } from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import {
  ProtoClientCalculator,
  ProtoConsultantCalculator,
  ProtoFirmCalculator,
} from './ProtoCalculator';
import { ProtoFaq } from './ProtoFaq';

type CalcTab = 'clients' | 'consultants' | 'firms';

const TABS: { key: CalcTab; idx: string; labelEn: string; labelAr: string }[] = [
  { key: 'clients', idx: '01', labelEn: 'For Clients', labelAr: 'للعملاء' },
  { key: 'consultants', idx: '02', labelEn: 'For Consultants', labelAr: 'للمستشارين' },
  { key: 'firms', idx: '03', labelEn: 'For Firms', labelAr: 'للشركات' },
];

export function ProtoCalculators() {
  const { isAr } = useLanguage();
  const [tab, setTab] = useState<CalcTab>('clients');

  useEffect(() => {
    const syncFromHash = () => {
      const h = (window.location.hash || '#clients').slice(1);
      if (h === 'clients' || h === 'consultants' || h === 'firms') {
        setTab(h);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const selectTab = (key: CalcTab) => {
    setTab(key);
    window.history.replaceState(null, '', `#${key}`);
    document.getElementById('calc')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const faqs = [
    {
      q: isAr ? 'هل هذه النتائج عروض أسعار مضمونة؟' : 'Are the results guaranteed quotes?',
      a: isAr
        ? 'لا. هي نطاقات استرشادية من نموذج المقارنة المرجعية لـ OptimIQ، ويُتفق على الشروط النهائية بعد فهم احتياجك بدقة.'
        : "No. They are illustrative ranges from OptimIQ's benchmark model. Final terms are agreed after we understand your exact need.",
    },
    {
      q: isAr ? 'ماذا تُظهر الحاسبات الثلاث؟' : 'What do the three calculators show?',
      a: isAr
        ? 'ما يمكن للعميل الاحتفاظ به في مشروعه، وما يمكن للممارس إضافته إلى دخله السنوي، وما يمكن للشركة استعادته من المشاريع الفائتة.'
        : 'What a client could keep on a project, what a professional could add to their yearly earnings, and what a firm could win back from missed work.',
    },
    {
      q: isAr ? 'هل تُحفظ إجاباتي أو تُرسل لكم؟' : 'Are my answers saved or sent to you?',
      a: isAr
        ? 'تُستخدم إجاباتك فقط لحساب النطاق على الخادم ولا ترتبط بهويتك. لا تصل لفريقنا إلا إذا وضعت علامة على خيار “تضمين تقديري” عند إرسال النموذج.'
        : 'Your answers are used only to work out your range and are not linked to you. They reach our team with your details only if you tick “Include my estimate” when you submit a form.',
    },
    {
      q: isAr ? 'هل يمكنني الحصول على رقم خاص بمشروعي؟' : 'Can I get a figure for my own project?',
      a: isAr
        ? 'نعم. بعد مشاركة تفاصيل مشروعك نعدّ لك عرضاً مخصّصاً يتضمن النطاق المقترح والتوفير الممكن.'
        : 'Yes. Share your project brief and we will prepare a customised proposal showing the tailored scope and possible savings.',
    },
  ];

  return (
    <div className="fade-enter">
      <section className="surface-dark editorial-grid-dark pt-16 lg:pt-24 pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#7BD5C2] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#F4FBF9]">
                {isAr ? 'حاسبات القيمة' : 'Value Calculators'}
              </span>
            </div>
            <h1 className="serif-brand text-[2.4rem] sm:text-[3.6rem] leading-[1.04] font-normal text-[#F5F7F5]">
              {isAr ? 'اكتشف ما يمكن أن تعنيه' : 'See What OptimIQ'}{' '}
              {!isAr && <em className="italic text-[#9FE7D6]">Could Mean for You.</em>}
              {isAr && ' OptimIQ لك.'}
            </h1>
            <p className="text-[16.5px] sm:text-[18px] text-[#C6DCD5] max-w-xl leading-[1.72]">
              {isAr
                ? 'ثلاث حاسبات سريعة: ما يمكن لمشروعك الاحتفاظ به، وما يمكن لخبرتك تحقيقه، وما يمكن لشركتك استعادته.'
                : 'Three quick calculators: what your project could keep, what your experience could earn, and what your firm could win back.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={isAr ? 'الحاسبات' : 'Calculators'}
            className="flex flex-wrap items-center gap-8 border-t border-[#7BD5C2]/15 pt-5"
          >
            {TABS.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectTab(t.key)}
                  className={`relative pb-5 text-[17.5px] whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[#F5F7F5] font-semibold'
                      : 'text-[#9EB9B0] hover:text-[#F5F7F5]'
                  }`}
                >
                  <span className="inline-flex items-baseline gap-2.5">
                    <span className="mono-label text-[14px] text-[#7BD5C2]">{t.idx}</span>
                    <span>{isAr ? t.labelAr : t.labelEn}</span>
                  </span>
                  {active && (
                    <motion.span
                      layoutId="proto-calc-hub-tab"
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

      <section id="calc" className="py-20 lg:py-28 bg-[#E6ECE9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="space-y-8"
            >
              {tab === 'clients' && (
                <>
                  <div className="space-y-2 max-w-2xl">
                    <h2 className="serif-brand text-3xl sm:text-[2.7rem] font-normal text-[#061A17]">
                      {isAr
                        ? 'كم يكلّفك مشروعك القادم فعلياً؟'
                        : 'What Is Your Next Project Really Costing You?'}
                    </h2>
                    <p className="text-[16.5px] text-[#47615A]">
                      {isAr ? 'ثلاثة أسئلة. نطاق واحد واضح.' : 'Three questions. One clear range.'}
                    </p>
                  </div>
                  <ProtoClientCalculator ctaHref="/for-clients#form" showConceptGate />
                </>
              )}

              {tab === 'consultants' && (
                <>
                  <div className="space-y-2 max-w-2xl">
                    <h2 className="serif-brand text-3xl sm:text-[2.7rem] font-normal text-[#061A17]">
                      {isAr
                        ? 'ماذا يمكن أن تحقق لك خبرتك؟'
                        : 'What Could Your Experience Earn You?'}
                    </h2>
                    <p className="text-[16.5px] text-[#47615A]">
                      {isAr
                        ? 'أربعة أسئلة. اطّلع على فرصتك الإضافية ومستوى البداية.'
                        : 'Four questions. See your upside and where you could start.'}
                    </p>
                  </div>
                  <ProtoConsultantCalculator ctaHref="/for-consultants#form" showConceptGate />
                </>
              )}

              {tab === 'firms' && (
                <>
                  <div className="space-y-2 max-w-2xl">
                    <h2 className="serif-brand text-3xl sm:text-[2.7rem] font-normal text-[#061A17]">
                      {isAr
                        ? 'كم من الأعمال فاتت شركتك العام الماضي؟'
                        : 'How Much Work Did Your Firm Miss Last Year?'}
                    </h2>
                    <p className="text-[16.5px] text-[#47615A]">
                      {isAr
                        ? 'أربعة أسئلة. اكتشف ما يمكنك استعادته.'
                        : 'Four questions. See what you could win back.'}
                    </p>
                  </div>
                  <ProtoFirmCalculator ctaHref="/for-consulting-firms#form" showConceptGate />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <ProtoFaq
        title={isAr ? 'أسئلة حول الحاسبات.' : 'Questions About the Calculators.'}
        items={faqs}
        surfaceClass="surface-paper"
      />

      <section className="py-24 surface-dark text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <h2 className="serif-brand text-3xl sm:text-5xl font-normal text-[#F5F7F5]">
            {isAr ? 'غير متأكد أي مسار يناسبك؟' : 'Not Sure Which Fits You?'}
          </h2>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/for-clients#form" className="btn-mint rounded-[2px] px-7 py-3.5 text-[16px] min-h-[48px] inline-flex items-center">
              {isAr ? 'ابحث عن خبير' : 'Find an Expert'}
            </Link>
            <Link href="/for-consultants#form" className="btn-outline-mint rounded-[2px] px-7 py-3.5 text-[16px] min-h-[48px] inline-flex items-center">
              {isAr ? 'قدّم كمستشار' : 'Apply as a Consultant'}
            </Link>
            <Link href="/for-consulting-firms#form" className="btn-outline-mint rounded-[2px] px-7 py-3.5 text-[16px] min-h-[48px] inline-flex items-center">
              {isAr ? 'سجّل شركتك' : 'Register Your Firm'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
