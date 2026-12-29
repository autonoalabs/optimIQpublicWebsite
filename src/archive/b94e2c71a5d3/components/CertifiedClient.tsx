'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { HeroVideoSection } from './HeroVideoSection';
import {
  CertifiedEligibilitySection,
  CertifiedQuadrantsSection,
} from './BlueprintInfographics';
import { FaqSection } from './FaqSection';
import {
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
    tagEn: 'Level I',
    tagAr: 'المستوى الأول',
    descEn: 'Ready for trusted client work.',
    descAr: 'جاهز لأعمال العملاء الموثوقة.',
  },
  {
    id: 'professional',
    numeral: 'II',
    tier: 'Professional',
    tagEn: 'Level II',
    tagAr: 'المستوى الثاني',
    descEn: 'Leads defined workstreams.',
    descAr: 'يقود مسارات عمل محددة.',
  },
  {
    id: 'senior',
    numeral: 'III',
    tier: 'Senior Practitioner',
    tagEn: 'Level III',
    tagAr: 'المستوى الثالث',
    descEn: 'Complex, high-stakes mandates.',
    descAr: 'مشاريع معقدة وعالية الأهمية.',
  },
  {
    id: 'principal',
    numeral: 'IV',
    tier: 'Principal',
    tagEn: 'Level IV',
    tagAr: 'المستوى الرابع',
    descEn: 'Highest level of trust.',
    descAr: 'أعلى مستوى من الثقة.',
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
        headline={isAr ? 'اعتماد OptimIQ. يُكتسَب، ولا يُدَّعى.' : 'OptimIQ Certified.'}
        headlineItalic={!isAr ? 'Earned, Not Claimed.' : undefined}
        sub={
          isAr
            ? 'اعتماد مبني على مشاريع حقيقية، ونتائج فعلية، وآراء عملاء حقيقيين.'
            : 'A certification built on real projects, real results and real client feedback.'
        }
        primaryCta={{
          label: isAr ? 'ابدأ اعتمادك' : 'Begin Your Certification',
          href: '/b94e2c71a5d3/for-consultants#consultant-app-form',
        }}
        secondaryCta={{
          label: isAr ? 'تعاقد مع كفاءات معتمدة' : 'Hire Certified Talent',
          href: '/b94e2c71a5d3/for-clients',
        }}
        filmNumber={5}
        videoTitleEn="FILM 05 · OPTIMIQ CERTIFIED"
        videoTitleAr="فيلم 05 · اعتماد OPTIMIQ"
        duration="1:15"
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      {/* Four Quadrants of Verification (Blueprint Sec 3) */}
      <CertifiedQuadrantsSection />

      {/* Animated 4-stage verification pipeline (exact Blueprint stages) */}
      <section className="surface-dark editorial-grid-dark relative overflow-hidden py-20 lg:py-24">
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
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[
                { idx: '01', en: 'Prove your fit', ar: 'أثبت أهليتك', subEn: 'Credentials checked', subAr: 'التحقق من المؤهلات' },
                { idx: '02', en: 'Show your work', ar: 'أعرض إنجازاتك', subEn: 'Real case evidence', subAr: 'أدلة مشاريع حقيقية' },
                { idx: '03', en: 'Confirm the impact', ar: 'تأكيد الأثر', subEn: 'We speak to past clients', subAr: 'نتواصل مع العملاء السابقين' },
                { idx: '04', en: 'Earn your standing', ar: 'نيل الاعتماد', subEn: 'Panel review', subAr: 'مراجعة لجنة التقييم' },
              ].map((step, i) => (
                <motion.div
                  key={step.idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.12, ease: EASE_EDITORIAL }}
                  className="space-y-3"
                >
                  <span
                    className={`inline-flex w-7 h-7 items-center justify-center rounded-full mono-label text-[10px] ${
                      i === 3
                        ? 'bg-[#7BD5C2] text-[#061A17] font-semibold'
                        : 'bg-[#061A17] border border-[#7BD5C2]/60 text-[#7BD5C2]'
                    }`}
                  >
                    {step.idx}
                  </span>
                  <div className="serif-brand text-xl text-[#F5F7F5] font-normal">
                    {isAr ? step.ar : step.en}
                  </div>
                  <div className="text-[12px] text-[#9EB9B0]">
                    {isAr ? step.subAr : step.subEn}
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
                      {isAr ? t.tagAr : t.tagEn}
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
                      Tier {activeTier.numeral} · {isAr ? activeTier.tagAr : activeTier.tagEn}
                    </div>
                    <h3 className="serif-brand text-4xl sm:text-5xl font-normal text-[#061A17]">
                      {activeTier.tier}
                    </h3>
                    <p className="text-[17px] text-[#061A17] font-medium">
                      {isAr ? activeTier.descAr : activeTier.descEn}
                    </p>
                    <p className="text-[15px] text-[#47615A] leading-[1.78] max-w-xl">
                      {isAr
                        ? 'تتم مراجعة الاعتماد دورياً عبر تقييم العملاء واستمرارية العمل.'
                        : 'Reviewed over time through client feedback and continued work.'}
                    </p>
                    <p className="text-[12px] text-[#5B7069] italic">
                      {isAr
                        ? 'لا تُنشر درجات أو عتبات تقييم رقمية على هذه الصفحة.'
                        : 'No scores or thresholds are published on the page.'}
                    </p>
                    <div className="pt-3">
                      <Link
                        href="/b94e2c71a5d3/for-consultants#consultant-app-form"
                        className="btn-deep-teal rounded-[2px] px-7 py-3.5 text-[13px] inline-block"
                      >
                        {isAr ? 'ابدأ اعتمادك ←' : 'Begin Your Certification →'}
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

      {/* Confidentiality + Eligibility (Blueprint Sec 6 & 7) */}
      <CertifiedEligibilitySection />

      <FaqSection pageKey="certified" surfaceClass="bg-[#E6ECE9]" />

      {/* Closing band (Blueprint Sec 8) */}
      <section className="py-24 surface-dark text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <h2 className="serif-brand text-3xl sm:text-5xl font-normal text-[#F5F7F5]">
            {isAr ? 'هل أنت مستعد لإثبات قدراتك؟' : 'Ready to Prove What'}{' '}
            {!isAr && <em className="italic text-[#9FE7D6]">You Can Do?</em>}
          </h2>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/b94e2c71a5d3/for-consultants#consultant-app-form"
              className="btn-mint rounded-[2px] px-7 py-3.5 text-[13px]"
            >
              {isAr ? 'ابدأ اعتمادك' : 'Begin Your Certification'}
            </Link>
            <Link href="/b94e2c71a5d3/contact" className="btn-outline-mint rounded-[2px] px-7 py-3.5 text-[13px]">
              {isAr ? 'تحدث مع فريقنا' : 'Talk to Our Team'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
