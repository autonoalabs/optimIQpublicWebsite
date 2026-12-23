'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { HeroVideoSection } from './HeroVideoSection';
import { FaqSection } from './FaqSection';
import {
  AmbientSpotlight,
  ApertureImage,
  EASE_EDITORIAL,
  EditorialReveal,
} from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

const TIERS = [
  {
    id: 'associate',
    numeral: 'I',
    tier: 'Associate',
    yrsEn: '0–5 Years',
    yrsAr: '0–5 سنوات',
    descEn: 'Rising specialist with verified delivery.',
    descAr: 'ممارس صاعد بسجل مشاريع موثّق.',
    scopeEn: 'Executes defined analytical, research, and implementation workstreams alongside senior engagement leads under direct client supervision.',
    scopeAr: 'ينفّذ مسارات التحليل والبحث والتنفيذ المحددة بإشراف مباشر من قيادة المشروع.',
  },
  {
    id: 'professional',
    numeral: 'II',
    tier: 'Professional',
    yrsEn: '5–10 Years',
    yrsAr: '5–10 سنوات',
    descEn: 'Independent workstream lead on enterprise mandates.',
    descAr: 'قائد مسار مستقل في المشاريع المؤسسية.',
    scopeEn: 'Owns end-to-end delivery modules, leads client stakeholder workshops, and demonstrates repeatable commercial impact.',
    scopeAr: 'يدير وحدات تسليم متكاملة ويقود ورش العمل مع أصحاب المصلحة ويحقق نتائج قابلة للقياس.',
  },
  {
    id: 'senior',
    numeral: 'III',
    tier: 'Senior Practitioner',
    yrsEn: '10–15 Years',
    yrsAr: '10–15 سنة',
    descEn: 'Seasoned lead across transformation & PMO delivery.',
    descAr: 'خبير قيادي في التحول وبرامج PMO.',
    scopeEn: 'Architects multi-track transformation mandates, manages executive governance, and coaches cross-functional project teams.',
    scopeAr: 'يصمم برامج التحول متعددة المسارات ويدير الحوكمة التنفيذية ويوجه الفرق متعددة التخصصات.',
  },
  {
    id: 'principal',
    numeral: 'IV',
    tier: 'Principal',
    yrsEn: '15+ Years',
    yrsAr: '+15 سنة',
    descEn: 'Board-level & national programme executive advisor.',
    descAr: 'مستشار مجالس إدارة واستراتيجيات وطنية.',
    scopeEn: 'Advises C-suites, ministerial committees, and corporate boards on capital allocation, strategic pivots, and national-scale execution.',
    scopeAr: 'يقدّم المشورة لمجالس الإدارة واللجان التنفيذية والقيادات العليا في القرارات الاستراتيجية الكبرى.',
  },
] as const;

export function CertifiedClient() {
  const { isAr } = useLanguage();
  const [activeId, setActiveId] = useState<(typeof TIERS)[number]['id']>('senior');
  const activeTier = TIERS.find((t) => t.id === activeId) || TIERS[2];

  return (
    <div className="fade-enter">
      <HeroVideoSection
        eyebrow={isAr ? 'اعتماد OPTIMIQ · المعيار التنفيذي' : 'OptimIQ Certified · The Standard'}
        headline={isAr ? 'يُكتسَب بالإنجاز، ولا يُدَّعى.' : 'Earned,'}
        headlineItalic={!isAr ? 'Not Claimed.' : undefined}
        sub={
          isAr
            ? 'لا يمكن شراؤه ولا يمكن تزييفه. يتم منح اعتماد OptimIQ فقط بعد اجتياز التقييم المستقل للمعرفة والسلوك ونتائج العملاء السابقين.'
            : 'It cannot be bought or faked. OptimIQ Certified is awarded only after independent validation of domain mastery, executive behaviour, and direct client outcome confirmation.'
        }
        primaryCta={{
          label: isAr ? 'تقدّم للاعتماد' : 'Apply for Certification',
          href: '/for-consultants#consultant-app-form',
        }}
        secondaryCta={{
          label: isAr ? 'وظّف خبيراً معتمداً' : 'Hire Certified Experts',
          href: '/for-clients',
        }}
        filmNumber={5}
        videoTitleEn="FILM 05 · OPTIMIQ CERTIFIED"
        videoTitleAr="فيلم 05 · اعتماد OPTIMIQ"
        duration="0:45"
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      {/* Animated 5-stage verification pipeline */}
      <section className="surface-dark editorial-grid-dark relative overflow-hidden py-20 lg:py-24">
        <AmbientSpotlight size={560} color="rgba(123, 213, 194, 0.1)" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-[#7BD5C2]" aria-hidden="true" />
            <span className="mono-label text-[10px] text-[#7BD5C2]">
              {isAr ? 'رحلة الاعتماد المستقل' : 'Verification Pipeline'}
            </span>
          </div>

          <div className="relative">
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.15, ease: EASE_EDITORIAL }}
              className="hidden md:block absolute top-[14px] inset-x-0 h-px bg-[#7BD5C2]/45 origin-left rtl:origin-right"
            />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
              {[
                { idx: '01', en: 'Brief Intake', ar: 'استلام الطلب' },
                { idx: '02', en: 'Domain Review', ar: 'مراجعة التخصص' },
                { idx: '03', en: 'Behaviour Check', ar: 'اختبار السلوك' },
                { idx: '04', en: 'Sponsor Calls', ar: 'مراجعة العملاء' },
                { idx: '05', en: 'Certified', ar: 'معتمد رسمياً' },
              ].map((step, i) => (
                <motion.div
                  key={step.idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.12, ease: EASE_EDITORIAL }}
                  className="space-y-4"
                >
                  <span
                    className={`inline-flex w-7 h-7 items-center justify-center rounded-full mono-label text-[10px] ${
                      i === 4
                        ? 'bg-[#7BD5C2] text-[#061A17] font-semibold'
                        : 'bg-[#061A17] border border-[#7BD5C2]/60 text-[#7BD5C2]'
                    }`}
                  >
                    {step.idx}
                  </span>
                  <div className="serif-brand text-xl text-[#F5F7F5] font-normal">
                    {isAr ? step.ar : step.en}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open unboxed 4-tier ladder */}
      <section className="py-24 lg:py-32 bg-[#E6ECE9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <EditorialReveal className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'سلم الاعتماد المهني' : 'Meritocratic Ladder'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[3rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'مستويات الاعتماد الأربعة' : 'Four certified'}{' '}
              {!isAr && <em className="italic text-[#1E6C5D]">practitioner tiers.</em>}
            </h2>
          </EditorialReveal>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Open hairline-ruled tier index */}
            <div className="lg:col-span-5 divide-y divide-[#B8C8C2] border-t border-b border-[#B8C8C2]">
              {TIERS.map((t) => {
                const active = t.id === activeId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveId(t.id)}
                    className={`relative w-full text-start py-6 ps-5 transition-colors flex items-baseline justify-between gap-4 ${
                      active ? 'text-[#061A17]' : 'text-[#47615A] hover:text-[#061A17]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cert-tier-rail"
                        transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                        className="absolute start-0 inset-y-4 w-[2px] bg-[#061A17]"
                      />
                    )}
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`mono-label text-[10px] ${
                          active ? 'text-[#1E6C5D] font-semibold' : 'text-[#2E8C77]'
                        }`}
                      >
                        Tier {t.numeral}
                      </span>
                      <span
                        className={`serif-brand text-2xl sm:text-[1.75rem] ${
                          active ? 'font-medium text-[#061A17]' : 'font-normal'
                        }`}
                      >
                        {t.tier}
                      </span>
                    </div>
                    <span className="mono-label text-[10px] whitespace-nowrap opacity-80">
                      {isAr ? t.yrsAr : t.yrsEn}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Open editorial spotlight + unframed photo */}
            <div className="lg:col-span-7 space-y-10">
              <div className="min-h-[210px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTier.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                    className="space-y-4"
                  >
                    <div className="mono-label text-[10px] text-[#1E6C5D]">
                      Tier {activeTier.numeral} · {isAr ? activeTier.yrsAr : activeTier.yrsEn}
                    </div>
                    <h3 className="serif-brand text-4xl sm:text-5xl font-normal text-[#061A17]">
                      {activeTier.tier}
                    </h3>
                    <p className="text-[17px] text-[#061A17] font-medium">
                      {isAr ? activeTier.descAr : activeTier.descEn}
                    </p>
                    <p className="text-[15px] text-[#47615A] leading-[1.78] max-w-xl">
                      {isAr ? activeTier.scopeAr : activeTier.scopeEn}
                    </p>
                    <div className="pt-3">
                      <Link
                        href="/for-consultants#consultant-app-form"
                        className="btn-deep-teal rounded-[2px] px-7 py-3.5 text-[13px] inline-block"
                      >
                        {isAr ? 'ابدأ طلب الاعتماد ←' : 'Begin Certification Review →'}
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <ApertureImage
                src="/images/hero/hero-4-firms.jpg"
                alt={
                  isAr
                    ? 'واجهة معمارية تعبر عن المعايير المهنية الصارمة'
                    : 'Geometric glass facade symbolizing structured certification'
                }
                aspectClass="aspect-[21/9]"
                imgClassName="contrast-[1.06] saturate-[0.45] brightness-[0.82]"
              />
            </div>
          </div>
        </div>
      </section>

      <FaqSection pageKey="certified" surfaceClass="surface-paper" />
    </div>
  );
}
