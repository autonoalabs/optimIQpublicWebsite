'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe2, Plane, UserCheck, Users } from 'lucide-react';
import { EASE_EDITORIAL, EditorialReveal } from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

/* ── 1. HOME SEC 5 · LOCAL–GLOBAL TEAM ─────────────────────────────────── */
export function LocalGlobalTeamDiagram() {
  const { isAr } = useLanguage();

  return (
    <section className="py-20 lg:py-28 surface-dark vertical-hairlines-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-[#7BD5C2]" aria-hidden="true" />
            <span className="mono-label text-[10px] text-[#7BD5C2]">
              {isAr ? 'نموذج الفريق المحلي–العالمي' : 'Local–Global Team Model'}
            </span>
          </div>
          <h2 className="serif-brand text-[2.2rem] sm:text-[3.1rem] leading-[1.06] font-normal text-[#F5F7F5]">
            {isAr
              ? 'رؤية محلية. خبرة عالمية.'
              : 'Local Insight. Global Expertise.'}{' '}
            <em className="italic text-[#9FE7D6]">
              {isAr ? 'قائد واحد مسؤول.' : 'One Accountable Lead.'}
            </em>
          </h2>
        </div>

        {/* Open architectural tree diagram */}
        <div className="max-w-4xl mx-auto pt-4">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="mx-auto max-w-sm text-center pb-6 border-b border-[#7BD5C2] space-y-2"
          >
            <div className="inline-flex items-center gap-2 mono-label text-[10px] text-[#7BD5C2]">
              <UserCheck className="w-3.5 h-3.5" />
              <span>{isAr ? 'قيادة موحّدة' : 'Accountable Lead'}</span>
            </div>
            <div className="serif-brand text-2xl sm:text-3xl text-[#F5F7F5]">
              {isAr ? 'قائد واحد مسؤول' : 'One accountable lead'}
            </div>
            <p className="text-[13px] text-[#9EB9B0]">
              {isAr ? 'مستشار استراتيجي أو مدير مشاريع' : 'Strategic Advisor or PM'}
            </p>
          </motion.div>

          {/* Animated vertical stem & horizontal branch */}
          <div aria-hidden="true" className="hidden sm:flex flex-col items-center">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="w-px h-8 bg-[#7BD5C2]/60 origin-top"
            />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.65, delay: 0.2, ease: EASE_EDITORIAL }}
              className="w-1/2 h-px bg-[#7BD5C2]/60"
            />
            <div className="w-1/2 flex justify-between">
              <div className="w-px h-6 bg-[#7BD5C2]/60" />
              <div className="w-px h-6 bg-[#7BD5C2]/60" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-10 sm:gap-14 pt-6 sm:pt-0">
            <EditorialReveal delay={0.12} className="space-y-4 sm:text-center border-t sm:border-t-0 border-[#7BD5C2]/25 pt-6 sm:pt-2">
              <div className="flex sm:justify-center items-center gap-2.5 text-[#7BD5C2]">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="w-8 h-8 rounded-full bg-[#0C2E2A] border border-[#7BD5C2]/45 flex items-center justify-center"
                  >
                    <Users className="w-3.5 h-3.5" />
                  </span>
                ))}
              </div>
              <div className="mono-label text-[10px] text-[#7BD5C2]">
                {isAr ? 'مستشارون محليون' : 'Local Consultants'}
              </div>
              <p className="text-[14px] text-[#C6DCD5] leading-[1.7] max-w-xs sm:mx-auto">
                {isAr
                  ? 'اللغة · الثقافة · الوصول لأصحاب المصلحة. حضور يومي على أرض الواقع.'
                  : 'Language · culture · stakeholder access. On the ground, every day.'}
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.22} className="space-y-4 sm:text-center border-t sm:border-t-0 border-[#7BD5C2]/25 pt-6 sm:pt-2">
              <div className="flex sm:justify-center items-center gap-2.5 text-[#061A17]">
                {[0, 1].map((i) => (
                  <span
                    key={i}
                    className="w-8 h-8 rounded-full bg-[#7BD5C2] flex items-center justify-center"
                  >
                    <Globe2 className="w-3.5 h-3.5" />
                  </span>
                ))}
              </div>
              <div className="mono-label text-[10px] text-[#7BD5C2]">
                {isAr ? 'خبراء دوليون' : 'International Specialists'}
              </div>
              <p className="text-[14px] text-[#C6DCD5] leading-[1.7] max-w-xs sm:mx-auto">
                {isAr
                  ? 'خبرة عميقة فقط عند الحاجة الفعلية. عن بُعد أولاً، وفي الموقع عند الأهمية.'
                  : 'Deep expertise, only where needed. Remote first, on-site when it counts.'}
              </p>
            </EditorialReveal>
          </div>
        </div>

        <p className="text-center serif-brand text-xl sm:text-2xl text-[#DFEFEA] pt-4 border-t border-[#7BD5C2]/15 max-w-3xl mx-auto">
          {isAr
            ? 'ادفع مقابل الخبرة التي يحتاجها مشروعك، لا مقابل فريق دولي كامل في الموقع.'
            : 'Pay for the expertise your project needs, not a full international team on-site.'}
        </p>
      </div>
    </section>
  );
}

/* ── 2. CLIENTS SEC 3 · SEATS INFOGRAPHIC ──────────────────────────────── */
export function SeatsComparisonInfographic() {
  const { isAr } = useLanguage();

  return (
    <section className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
            <span className="mono-label text-[10px] text-[#1E6C5D]">
              {isAr ? 'لماذا التكلفة أقل' : 'Why It Costs Less'}
            </span>
          </div>
          <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.08] font-normal text-[#061A17]">
            {isAr ? 'ادفع مقابل الخبرة،' : 'Pay for Expertise,'}{' '}
            <em className="italic text-[#1E6C5D]">{isAr ? 'لا مقابل النفقات الإدارية.' : 'Not Overhead.'}</em>
          </h2>
        </div>

        <div className="divide-y divide-[#C6D4CE] border-t border-b border-[#C6D4CE]">
          {/* Row 1: Traditional firm */}
          <div className="py-8 grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-3 mono-label text-[11px] text-[#64736E]">
              {isAr ? 'الشركة التقليدية' : 'Traditional firm'}
            </div>
            <div className="md:col-span-5 flex flex-wrap gap-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.35, delay: i * 0.06, ease: EASE_EDITORIAL }}
                  className="w-11 h-12 rounded-[6px] bg-[#E8E2D8] border border-[#C6B9A4] flex flex-col items-center justify-center text-[#7A5D2E]"
                  aria-label={isAr ? 'مقعد دولي' : 'International seat'}
                >
                  <Users className="w-4 h-4" />
                  <Plane className="w-2.5 h-2.5 mt-0.5" />
                </motion.div>
              ))}
            </div>
            <p className="md:col-span-4 text-[14px] text-[#5B7069] leading-relaxed">
              {isAr
                ? 'كل مقعد بتكلفة دولية كاملة، إضافة إلى مصاريف السفر والإقامة.'
                : 'Every seat at international rates, plus travel & accommodation.'}
            </p>
          </div>

          {/* Row 2: OptimIQ team */}
          <div className="py-8 grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-3 mono-label text-[11px] text-[#061A17] font-semibold">
              {isAr ? 'فريق OptimIQ' : 'OptimIQ team'}
            </div>
            <div className="md:col-span-5 flex flex-wrap gap-3">
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={`loc-${i}`}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.35, delay: i * 0.06, ease: EASE_EDITORIAL }}
                  className="w-11 h-12 rounded-[6px] bg-[#061A17] flex items-center justify-center text-[#F5F7F5]"
                  aria-label={isAr ? 'مستشار محلي' : 'Local consultant'}
                >
                  <Users className="w-4 h-4" />
                </motion.div>
              ))}
              {[0, 1].map((i) => (
                <motion.div
                  key={`int-${i}`}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.35, delay: 0.28 + i * 0.08, ease: EASE_EDITORIAL }}
                  className="w-11 h-12 rounded-[6px] bg-[#7BD5C2] flex items-center justify-center text-[#061A17]"
                  aria-label={isAr ? 'خبير دولي' : 'International specialist'}
                >
                  <Globe2 className="w-4 h-4" />
                </motion.div>
              ))}
            </div>
            <p className="md:col-span-4 text-[14px] text-[#061A17] font-medium leading-relaxed">
              {isAr
                ? 'التكلفة الدولية فقط حين تكون هناك حاجة حقيقية للخبرة المتخصصة.'
                : 'International rates only where the expertise is genuinely needed.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#5B7069]">
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#061A17]" />
              <span>{isAr ? 'مستشار محلي' : 'Local consultant'}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#7BD5C2]" />
              <span>{isAr ? 'خبير دولي' : 'International specialist'}</span>
            </span>
          </div>
          <span className="italic">{isAr ? 'مثال توضيحي لفريق من ستة خبراء' : 'Illustrative team of six'}</span>
        </div>
      </div>
    </section>
  );
}

/* ── 3. THREE ROLES STRIP (CLIENTS & CONSULTANTS) ──────────────────────── */
export function ThreeRolesStrip({
  mode,
  onPickRole,
}: {
  mode: 'clients' | 'consultants';
  onPickRole?: (role: string) => void;
}) {
  const { isAr } = useLanguage();
  const roles =
    mode === 'clients'
      ? [
          {
            idx: '01',
            value: 'Consulting Engagement',
            title: isAr ? 'مستشار' : 'Consultant',
            desc: isAr
              ? 'خبرة عملية مركّزة في الاستراتيجية والتقنية والعمليات والمالية.'
              : 'Hands-on expertise for focused work in strategy, technology, operations or finance.',
            cta: isAr ? 'اطلب مستشاراً ←' : 'Request a Consultant →',
          },
          {
            idx: '02',
            value: 'Strategic Advisory',
            title: isAr ? 'مستشار استراتيجي' : 'Strategic Advisor',
            desc: isAr
              ? 'حُكم قيادي رفيع للقرارات التي تحمل مخاطر استراتيجية حقيقية.'
              : 'Senior judgment for decisions that carry real business risk.',
            cta: isAr ? 'اطلب مستشاراً استراتيجياً ←' : 'Request an Advisor →',
          },
          {
            idx: '03',
            value: 'Project Leadership',
            title: isAr ? 'مدير مشاريع' : 'Project Manager',
            desc: isAr
              ? 'قائد يتولى مسؤولية النتيجة النهائية وليس الجدول الزمني فقط.'
              : 'A leader who owns the outcome, not just the schedule.',
            cta: isAr ? 'اطلب مدير مشاريع ←' : 'Request a PM →',
          },
        ]
      : [
          {
            idx: '01',
            value: 'Consultant',
            title: isAr ? 'مستشار' : 'Consultant',
            desc: isAr
              ? 'حلّ مشكلات حقيقية لعملاء يقدّرون الدليل والنتيجة.'
              : 'Solve real problems for clients who value evidence.',
            cta: isAr ? 'قدّم كمستشار ←' : 'Apply as a Consultant →',
          },
          {
            idx: '02',
            value: 'Strategic Advisor',
            title: isAr ? 'مستشار استراتيجي' : 'Strategic Advisor',
            desc: isAr
              ? 'قدّم حكماً قيادياً لقرارات عالية التأثير والمخاطر.'
              : 'Bring senior judgment to high-stakes decisions.',
            cta: isAr ? 'قدّم كمستشار استراتيجي ←' : 'Apply as an Advisor →',
          },
          {
            idx: '03',
            value: 'Project Manager',
            title: isAr ? 'مدير مشاريع' : 'Project Manager',
            desc: isAr
              ? 'قُد المشاريع المعقدة وتملّك نتائجها التنفيذية.'
              : 'Lead complex work and own its delivery.',
            cta: isAr ? 'قدّم كمدير مشاريع ←' : 'Apply as a PM →',
          },
        ];

  return (
    <section className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
            <span className="mono-label text-[10px] text-[#1E6C5D]">
              {mode === 'clients'
                ? isAr
                  ? 'من يمكنك التعاقد معه'
                  : 'Who You Can Engage'
                : isAr
                  ? 'اختر مسارك'
                  : 'Choose Your Path'}
            </span>
          </div>
          <h2 className="serif-brand text-3xl sm:text-[2.6rem] leading-[1.08] font-normal text-[#061A17]">
            {mode === 'clients'
              ? isAr
                ? 'ثلاثة طرق للاستعانة بخبرة مُثبتة.'
                : 'Three Ways to Bring In Proven Expertise.'
              : isAr
                ? 'أي مسار يصف عملك بشكل أدق؟'
                : 'Which Best Describes Your Work?'}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10 border-t border-[#C6D4CE] pt-10">
          {roles.map((r, i) => (
            <EditorialReveal key={r.value} delay={i * 0.08} className="group flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="mono-label text-[10px] text-[#2E8C77]">{r.idx}</span>
                <h3 className="serif-brand text-2xl sm:text-[1.9rem] font-normal text-[#061A17]">
                  {r.title}
                </h3>
                <p className="text-[14px] sm:text-[15px] text-[#47615A] leading-[1.7]">{r.desc}</p>
              </div>
              {onPickRole && (
                <button
                  type="button"
                  onClick={() => onPickRole(r.value)}
                  className="text-start pt-3 border-t border-[#C6D4CE] group-hover:border-[#061A17] text-[13px] font-semibold text-[#061A17] group-hover:text-[#1E6C5D] transition-colors"
                >
                  {r.cta}
                </button>
              )}
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 4. NINE LEVERS WITH HOVER/CLICK SUB-SERVICES (CLIENTS SEC 7) ──────── */
const NINE_LEVERS_DATA = [
  {
    name: 'Strategy & Growth',
    ar: 'الاستراتيجية والنمو',
    subs: 'Transformation · Go-to-market · Operational excellence',
  },
  {
    name: 'Revenue Enhancement',
    ar: 'تعزيز الإيرادات',
    subs: 'Business development · Marketing · Sales',
  },
  {
    name: 'Customer & Market Experience',
    ar: 'تجربة العملاء والسوق',
    subs: 'Customer journeys · Brand · CX',
  },
  {
    name: 'Digital Transformation',
    ar: 'التحول الرقمي',
    subs: 'Cybersecurity · Cloud · Data & analytics',
  },
  {
    name: 'AI & Emerging Tech',
    ar: 'الذكاء الاصطناعي والتقنيات الناشئة',
    subs: 'GenAI integration · Automation · Machine learning',
  },
  {
    name: 'Supply Chain & ESG',
    ar: 'سلاسل الإمداد والاستدامة',
    subs: 'Sustainable sourcing · Logistics · ESG compliance',
  },
  {
    name: 'Finance & Operations',
    ar: 'المالية والعمليات',
    subs: 'FP&A · Legal compliance · Process improvement',
  },
  {
    name: 'Talent & Manpower',
    ar: 'المواهب والقوى العاملة',
    subs: 'High-volume sourcing · Mobilization · Executive search',
  },
  {
    name: 'People, L&D & Culture',
    ar: 'الموارد البشرية والتدريب والثقافة',
    subs: 'Corporate training · Leadership coaching · Change',
  },
];

export function NineLeversInteractiveGrid({
  selectedDomain,
  onSelectDomain,
}: {
  selectedDomain: string;
  onSelectDomain: (name: string) => void;
}) {
  const { isAr } = useLanguage();

  return (
    <section className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'تسعة مجالات استشارية' : 'Nine Levers'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.6rem] leading-[1.08] font-normal text-[#061A17]">
              {isAr
                ? 'تحدٍ واحد. المجالات المناسبة. نتيجة ملموسة.'
                : 'One Problem. The Right Levers.'}{' '}
              {!isAr && <em className="italic text-[#1E6C5D]">A Measurable Result.</em>}
            </h2>
          </div>
          <span className="mono-label text-[10px] text-[#47615A]">
            {isAr ? 'اختر لتعبئة النموذج أدناه' : 'Click to pre-select in form'}
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t border-[#C6D4CE]">
          {NINE_LEVERS_DATA.map((lever, idx) => {
            const active = selectedDomain === lever.name;
            return (
              <button
                key={lever.name}
                type="button"
                onClick={() => onSelectDomain(lever.name)}
                className={`group text-start py-6 border-b transition-colors space-y-1.5 ${
                  active
                    ? 'border-[#061A17] text-[#061A17]'
                    : 'border-[#C6D4CE] hover:border-[#061A17] text-[#061A17]'
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="mono-label text-[10px] text-[#2E8C77]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className={`serif-brand text-[20px] ${active ? 'font-medium' : 'font-normal'}`}>
                    {isAr ? lever.ar : lever.name}
                  </span>
                </div>
                <p className="ps-7 text-[12px] text-[#5B7069] leading-relaxed">{lever.subs}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── 5. CONSULTANTS SEC 4 · 5-STEP JOURNEY ─────────────────────────────── */
export function FiveStepJourneyRail() {
  const { isAr } = useLanguage();
  const steps = [
    { idx: '01', en: 'Register', ar: 'التسجيل', subEn: 'Verify email + phone', subAr: 'تأكيد البريد والهاتف' },
    { idx: '02', en: 'Build profile', ar: 'بناء الملف', subEn: 'Expertise · evidence', subAr: 'الخبرة والأدلة' },
    { idx: '03', en: 'Interview', ar: 'المقابلة', subEn: 'A short conversation', subAr: 'حوار مهني قصير' },
    { idx: '04', en: 'Review', ar: 'المراجعة', subEn: 'Real people assess fit', subAr: 'تقييم من خبراء' },
    { idx: '05', en: 'Your result', ar: 'النتيجة', subEn: 'See your standing', subAr: 'اعرف مستواك' },
  ];

  return (
    <section className="py-20 lg:py-24 bg-[#E6ECE9] border-b border-[#C6D4CE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
            <span className="mono-label text-[10px] text-[#1E6C5D]">
              {isAr ? 'رحلة الانضمام' : 'Your Journey'}
            </span>
          </div>
          <h2 className="serif-brand text-3xl sm:text-[2.6rem] leading-[1.08] font-normal text-[#061A17]">
            {isAr ? 'خمس خطوات واضحة. احفظ وتابع في أي وقت.' : 'Five Clear Steps.'}{' '}
            {!isAr && <em className="italic text-[#1E6C5D]">Save and Resume Anytime.</em>}
          </h2>
        </div>

        <div className="relative">
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.0, ease: EASE_EDITORIAL }}
            className="hidden md:block absolute top-[14px] inset-x-0 h-px bg-[#061A17]/30 origin-left rtl:origin-right"
          />
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
            {steps.map((s, i) => (
              <motion.div
                key={s.idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: i * 0.1, ease: EASE_EDITORIAL }}
                className="space-y-3"
              >
                <span
                  className={`inline-flex w-7 h-7 rounded-full items-center justify-center mono-label text-[10px] ${
                    i === 4 ? 'bg-[#7BD5C2] text-[#061A17] font-semibold' : 'bg-[#061A17] text-[#F5F7F5]'
                  }`}
                >
                  {s.idx}
                </span>
                <div className="serif-brand text-xl text-[#061A17] font-normal">
                  {isAr ? s.ar : s.en}
                </div>
                <div className="text-[12px] text-[#47615A]">{isAr ? s.subAr : s.subEn}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 6. CONSULTANTS SEC 6 · ENGAGEMENT TYPES ───────────────────────────── */
export function EngagementTypesStrip() {
  const { isAr } = useLanguage();
  const types = [
    { key: 'P', en: 'Project-based', ar: 'بنظام المشروع', subEn: 'Fixed scope, clear timeline', subAr: 'نطاق محدد وجدول واضح' },
    { key: 'R', en: 'Retainer', ar: 'تعاقد مستمر', subEn: 'Ongoing hours, steady income', subAr: 'ساعات مستمرة ودخل مستقر' },
    { key: 'S', en: 'Success fee', ar: 'أجر مرتبط بالنتيجة', subEn: 'Higher upside for measurable impact', subAr: 'عائد أعلى مقابل أثر قابل للقياس' },
  ];

  return (
    <section className="py-16 lg:py-20 bg-[#E6ECE9] border-b border-[#C6D4CE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="mono-label text-[10px] text-[#1E6C5D]">
          {isAr ? 'كيف يتم التعاقد معك' : 'How You Are Engaged'}
        </div>
        <div className="grid md:grid-cols-3 gap-10 border-t border-[#B8C8C2] pt-8">
          {types.map((t) => (
            <div key={t.key} className="flex items-start gap-4">
              <span className="w-8 h-8 rounded-full bg-[#061A17] text-[#7BD5C2] flex items-center justify-center mono-label text-[11px] font-semibold flex-shrink-0">
                {t.key}
              </span>
              <div className="space-y-1">
                <div className="serif-brand text-2xl text-[#061A17] font-normal">
                  {isAr ? t.ar : t.en}
                </div>
                <p className="text-[13px] text-[#47615A]">{isAr ? t.subAr : t.subEn}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 7. FIRMS SEC 3 · CHALLENGE → RESOLUTION ───────────────────────────── */
export function FirmChallengeResolution() {
  const { isAr } = useLanguage();
  const rows = [
    {
      fromEn: 'Big brands win before delivery is compared',
      fromAr: 'العلامات الكبرى تفوز قبل مقارنة جودة التنفيذ',
      toEn: 'Independent evaluation: merit over marketing',
      toAr: 'تقييم مستقل: الجدارة قبل التسويق',
    },
    {
      fromEn: 'Premium work never reaches public tender',
      fromAr: 'المشاريع الكبرى لا تُطرح في مناقصات عامة',
      toEn: 'Matched to selected, pre-qualified mandates',
      toAr: 'مطابقة مع مشاريع منتقاة ومؤهلة مسبقاً',
    },
    {
      fromEn: 'A mandate outgrows your bench overnight',
      fromAr: 'يكبر المشروع فجأة عن طاقة فريقك',
      toEn: "Draw on OptimIQ's verified pool",
      toAr: 'استعن بخبراء OptimIQ الموثّقين فوراً',
    },
    {
      fromEn: 'Partnership feels like losing your identity',
      fromAr: 'تخشى أن تفقد هويتك عند الشراكة',
      toEn: 'You keep your brand and your clients',
      toAr: 'تحتفظ بعلامتك التجارية وعملائك',
    },
  ];

  return (
    <section className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
            <span className="mono-label text-[10px] text-[#1E6C5D]">
              {isAr ? 'التحدي ← الحل' : 'Challenge → Resolution'}
            </span>
          </div>
          <h2 className="serif-brand text-3xl sm:text-[2.6rem] font-normal text-[#061A17]">
            {isAr ? 'كيف نزيل عوائق النمو أمام شركتك.' : 'Where Firms Get Stuck.'}{' '}
            {!isAr && <em className="italic text-[#1E6C5D]">How OptimIQ Clears the Way.</em>}
          </h2>
        </div>

        <div className="divide-y divide-[#C6D4CE] border-t border-b border-[#C6D4CE]">
          {rows.map((row, i) => (
            <motion.div
              key={row.fromEn}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.06, ease: EASE_EDITORIAL }}
              className="py-6 grid md:grid-cols-12 gap-4 items-center"
            >
              <div className="md:col-span-5 text-[15px] text-[#64736E]">
                {isAr ? row.fromAr : row.fromEn}
              </div>
              <div className="hidden md:flex md:col-span-1 justify-center text-[#2E8C77]">
                {isAr ? '←' : '→'}
              </div>
              <div className="md:col-span-6 text-[15px] font-semibold text-[#061A17]">
                {isAr ? row.toAr : row.toEn}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 8. FIRMS SEC 6 · GROWTH LOOP ──────────────────────────────────────── */
export function FirmGrowthLoopDiagram() {
  const { isAr } = useLanguage();

  return (
    <section className="py-20 lg:py-24 surface-dark vertical-hairlines-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-[#7BD5C2]" aria-hidden="true" />
            <span className="mono-label text-[10px] text-[#7BD5C2]">
              {isAr ? 'حلقة النمو' : 'The Growth Loop'}
            </span>
          </div>
          <h2 className="serif-brand text-3xl sm:text-[2.8rem] leading-[1.06] font-normal text-[#F5F7F5]">
            {isAr ? 'محركان.' : 'Two Engines.'}{' '}
            <em className="italic text-[#9FE7D6]">
              {isAr ? 'منحنى نمو واحد.' : 'One Growth Curve.'}
            </em>
          </h2>
          <p className="text-[15px] text-[#C6DCD5] leading-[1.72]">
            {isAr
              ? 'إيرادات أكبر. تنفيذ أدق. ومكانة سوقية أقوى.'
              : 'More revenue. Sharper delivery. A stronger position.'}
          </p>
        </div>

        <div className="lg:col-span-7 flex justify-center">
          <div className="relative w-full max-w-[540px] py-6 flex flex-col items-center">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-square flex items-center justify-center">
              <svg viewBox="0 0 360 360" className="w-full h-full" aria-hidden="true">
                <g transform="translate(180 180)">
                  <motion.circle
                    cx="0"
                    cy="0"
                    r="118"
                    fill="none"
                    stroke="rgba(123,213,194,0.45)"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                  />
                </g>
              </svg>

              <div className="absolute top-1 inset-x-0 flex justify-center">
                <div className="bg-[#0C2E2A] border border-[#7BD5C2]/40 px-4 py-2.5 text-center shadow-lg">
                  <div className="text-[13px] font-semibold text-[#F5F7F5]">
                    {isAr ? 'طلب أكبر' : 'More demand'}
                  </div>
                  <div className="mono-label text-[9px] text-[#9EB9B0]">
                    {isAr ? 'مشاريع منتقاة' : 'Selected client mandates'}
                  </div>
                </div>
              </div>

              <div className="absolute serif-brand text-xl sm:text-2xl text-[#7BD5C2] text-center max-w-[160px] leading-tight pointer-events-none">
                {isAr ? 'نمو متصاعد ومستدام' : 'Compounding Growth'}
              </div>
            </div>

            <div className="relative z-10 -mt-10 sm:-mt-12 w-full grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-10">
              <div className="bg-[#0C2E2A] border border-[#7BD5C2]/40 px-4 py-3 text-center shadow-lg">
                <div className="text-[13px] font-semibold text-[#F5F7F5]">
                  {isAr ? 'برامج أكبر' : 'Bigger programs'}
                </div>
                <div className="mono-label text-[9px] text-[#9EB9B0]">
                  {isAr ? 'مشاريع متعددة السنوات' : 'Larger, multi-year mandates'}
                </div>
              </div>
              <div className="bg-[#0C2E2A] border border-[#7BD5C2]/40 px-4 py-3 text-center shadow-lg">
                <div className="text-[13px] font-semibold text-[#F5F7F5]">
                  {isAr ? 'طاقة معتمدة' : 'Certified capacity'}
                </div>
                <div className="mono-label text-[9px] text-[#9EB9B0]">
                  {isAr ? 'فريقك + خبراء OptimIQ' : "Your team + OptimIQ's bench"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 9. FIRMS SEC 7 · FIRM CERTIFICATION TIERS ─────────────────────────── */
export function FirmTiersLadder() {
  const { isAr } = useLanguage();
  const [active, setActive] = useState(2);
  const tiers = [
    { num: 'I', name: 'Provisional', ar: 'مبدئي', subEn: 'Getting started', subAr: 'مرحلة البداية' },
    { num: 'II', name: 'Approved', ar: 'معتمد', subEn: 'Standard mandates', subAr: 'المشاريع القياسية' },
    { num: 'III', name: 'Premier', ar: 'متقدم', subEn: 'Priority for strategic work', subAr: 'أولوية للمشاريع الاستراتيجية' },
    { num: 'IV', name: 'Strategic Partner', ar: 'شريك استراتيجي', subEn: 'Board-level programs', subAr: 'برامج مجالس الإدارة' },
  ];

  return (
    <section className="py-20 lg:py-24 bg-[#E6ECE9] border-b border-[#C6D4CE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
            <span className="mono-label text-[10px] text-[#1E6C5D]">
              {isAr ? 'اعتماد الشركات' : 'Firm Certification'}
            </span>
          </div>
          <h2 className="serif-brand text-3xl sm:text-[2.6rem] font-normal text-[#061A17]">
            {isAr ? 'اعتمد شركتك، لا فريقك فقط.' : 'Certify More Than Your People.'}{' '}
            {!isAr && <em className="italic text-[#1E6C5D]">Certify Your Firm.</em>}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#B8C8C2] pt-10">
          {tiers.map((t, i) => (
            <button
              key={t.num}
              type="button"
              onClick={() => setActive(i)}
              className="text-start space-y-3 group focus:outline-none"
            >
              <div
                className={`h-[3px] w-full transition-colors duration-300 ${
                  active >= i ? 'bg-[#061A17]' : 'bg-[#B8C8C2]'
                }`}
              />
              <div className="mono-label text-[10px] text-[#1E6C5D]">Tier {t.num}</div>
              <div className="serif-brand text-2xl text-[#061A17] font-normal">
                {isAr ? t.ar : t.name}
              </div>
              <p className="text-[13px] text-[#47615A]">{isAr ? t.subAr : t.subEn}</p>
            </button>
          ))}
        </div>

        <p className="text-[12px] text-[#47615A] pt-2">
          {isAr
            ? 'معايير المستويات موضحة في دليل شراكة الشركات.'
            : 'Tier criteria are explained in the Firm Partnership Guide.'}
        </p>
      </div>
    </section>
  );
}

/* ── 10. CERTIFIED SEC 3 & 7 · QUADRANTS + ELIGIBILITY ─────────────────── */
export function CertifiedQuadrantsSection() {
  const { isAr } = useLanguage();
  const quadrants = [
    { idx: '01', en: 'Domain capability', ar: 'القدرة التخصصية', subEn: 'Real, practical knowledge of the subject', subAr: 'معرفة عملية حقيقية في المجال' },
    { idx: '02', en: 'Behavior under pressure', ar: 'السلوك تحت الضغط', subEn: 'How they handle difficult moments', subAr: 'التعامل المهني مع المواقف الصعبة' },
    { idx: '03', en: 'Stakeholder navigation', ar: 'إدارة أصحاب المصلحة', subEn: 'Relationships and disagreement', subAr: 'بناء العلاقات وحل الخلافات' },
    { idx: '04', en: 'Outcome ownership', ar: 'ملكية النتيجة', subEn: 'Seeing work through to a real result', subAr: 'إنجاز العمل حتى تحقيق نتيجة فعلية' },
  ];

  return (
    <section className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
            <span className="mono-label text-[10px] text-[#1E6C5D]">
              {isAr ? 'ماذا نقيّم' : 'What We Examine'}
            </span>
          </div>
          <h2 className="serif-brand text-3xl sm:text-[2.6rem] font-normal text-[#061A17]">
            {isAr ? 'أربعة محاور للتقييم المستقل.' : 'Four Quadrants of Verification.'}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 border-t border-[#C6D4CE] pt-10">
          {quadrants.map((q, i) => (
            <EditorialReveal key={q.idx} delay={i * 0.08} className="space-y-2.5">
              <span className="serif-brand text-4xl text-[#2E8C77] leading-none block tabular-nums">
                {q.idx}
              </span>
              <h3 className="serif-brand text-xl text-[#061A17] font-normal">
                {isAr ? q.ar : q.en}
              </h3>
              <p className="text-[13px] text-[#47615A] leading-relaxed">
                {isAr ? q.subAr : q.subEn}
              </p>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CertifiedEligibilitySection() {
  const { isAr } = useLanguage();
  const eligibility = [
    { titleEn: 'Who can apply', titleAr: 'من يمكنه التقديم', bodyEn: 'Consultants, Advisors and PMs with real experience in the role.', bodyAr: 'المستشارون والخبراء الاستراتيجيون ومديرو المشاريع ذوو الخبرة الفعلية.' },
    { titleEn: 'What we ask for', titleAr: 'ماذا نطلب منك', bodyEn: 'A complete profile, a current CV and a short introduction.', bodyAr: 'ملف متكامل، وسيرة ذاتية محدثة، ومقدمة تعريفية قصيرة.' },
    { titleEn: 'What happens next', titleAr: 'الخطوة التالية', bodyEn: 'Profile review, a short conversation, then your result.', bodyAr: 'مراجعة الملف، ومقابلة قصيرة، ثم إعلان مستواك.' },
    { titleEn: 'Staying certified', titleAr: 'الحفاظ على الاعتماد', bodyEn: 'Reviewed over time through client feedback and continued work.', bodyAr: 'مراجعة دورية عبر تقييم العملاء واستمرارية الإنجاز.' },
  ];

  return (
    <section className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 max-w-3xl">
          <div className="mono-label text-[10px] text-[#1E6C5D]">
            {isAr ? 'سرية المنهجية' : 'Why the Method Stays Confidential'}
          </div>
          <p className="serif-brand text-2xl sm:text-3xl text-[#061A17] leading-[1.28] font-normal">
            {isAr
              ? 'المعيار صارم، ويعترف بالخبرة الحقيقية أينما اكتُسبت، وليس مصمماً ليكون سهلاً. نحافظ على سرية المنهجية الدقيقة ليبقى عادلاً وموثوقاً.'
              : 'The standard is rigorous, recognizes real experience wherever it was gained, and is not designed to be easy. We keep the exact method confidential so it stays fair and trusted.'}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#C6D4CE] pt-10">
          {eligibility.map((item) => (
            <div key={item.titleEn} className="space-y-2">
              <div className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? item.titleAr : item.titleEn}
              </div>
              <p className="text-[14px] text-[#061A17] leading-relaxed">
                {isAr ? item.bodyAr : item.bodyEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CertifiedQuadrantsAndEligibility() {
  return (
    <>
      <CertifiedQuadrantsSection />
      <CertifiedEligibilitySection />
    </>
  );
}
