'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import {
  ApertureImage,
  EASE_EDITORIAL,
  EditorialReveal,
} from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import { ProtoHeroSlider } from './ProtoHeroSlider';
import { ProtoFilmBand } from './ProtoFilmBand';
import { ProtoFaq } from './ProtoFaq';

interface LevelInfo {
  id: string;
  numeral: string;
  nameEn: string;
  nameAr: string;
  shortEn: string;
  shortAr: string;
  descEn: string;
  descAr: string;
  experienceEn: string;
  experienceAr: string;
  consultingEn: string;
  consultingAr: string;
  projectsEn: string;
  projectsAr: string;
  internationalEn: string;
  internationalAr: string;
  roleEn: string;
  roleAr: string;
}

const LEVELS: LevelInfo[] = [
  {
    id: 'associate',
    numeral: '01',
    nameEn: 'Associate',
    nameAr: 'مشارك',
    shortEn: 'Trusted client work',
    shortAr: 'أعمال عملاء موثوقة',
    descEn: 'Trusted to deliver structured client work within a team.',
    descAr: 'موثوق لتنفيذ أعمال العملاء ضمن فريق استشاري.',
    experienceEn: 'Structured industry grounding',
    experienceAr: 'أساس مهني منظم',
    consultingEn: 'Guided advisory delivery',
    consultingAr: 'تنفيذ استشاري موثوق',
    projectsEn: 'Defined client workstreams',
    projectsAr: 'مسارات عمل واضحة للعملاء',
    internationalEn: 'Regional or home market',
    internationalAr: 'سوق محلي أو إقليمي',
    roleEn: 'Workstream contributor / analyst',
    roleAr: 'مساهم في مسار عمل / محلل',
  },
  {
    id: 'professional',
    numeral: '02',
    nameEn: 'Professional',
    nameAr: 'محترف',
    shortEn: 'Leads workstreams',
    shortAr: 'يقود مسارات العمل',
    descEn: 'Leads workstreams and owns clear parts of a client project.',
    descAr: 'يقود مسارات عمل ويتحمّل مسؤولية أجزاء واضحة من المشروع.',
    experienceEn: 'Established track record',
    experienceAr: 'خبرة مهنية راسخة',
    consultingEn: 'Independent workstream leadership',
    consultingAr: 'قيادة مستقلة لمسارات العمل',
    projectsEn: 'Confirmed delivered components',
    projectsAr: 'مخرجات مشاريع مؤكدة',
    internationalEn: 'Multi-market exposure preferred',
    internationalAr: 'خبرة متعددة الأسواق مفضّلة',
    roleEn: 'Workstream or module lead',
    roleAr: 'قائد مسار عمل أو وحدة',
  },
  {
    id: 'senior',
    numeral: '03',
    nameEn: 'Senior Practitioner',
    nameAr: 'ممارس أول',
    shortEn: 'High-stakes projects',
    shortAr: 'مشاريع عالية الأهمية',
    descEn: 'Trusted to own complex, high-stakes mandates end to end.',
    descAr: 'موثوق لقيادة مشاريع معقدة وعالية الأهمية من البداية للنهاية.',
    experienceEn: 'Extensive sector leadership',
    experienceAr: 'قيادة قطاعية واسعة',
    consultingEn: 'Complex engagement ownership',
    consultingAr: 'إدارة مشاريع معقدة بالكامل',
    projectsEn: 'High-impact client outcomes',
    projectsAr: 'نتائج مؤثرة ومؤكدة من العملاء',
    internationalEn: 'Cross-border GCC / global delivery',
    internationalAr: 'تسليم عابر للحدود في الخليج والعالم',
    roleEn: 'Engagement lead / senior advisor',
    roleAr: 'قائد مشروع / مستشار أول',
  },
  {
    id: 'principal',
    numeral: '04',
    nameEn: 'Principal',
    nameAr: 'مستشار رئيسي',
    shortEn: 'Highest trust',
    shortAr: 'أعلى مستوى من الثقة',
    descEn: 'The highest level of client trust, for board-level and flagship work.',
    descAr: 'أعلى مستوى من ثقة العملاء، لأعمال مجالس الإدارة والمبادرات الكبرى.',
    experienceEn: 'Executive & board-level calibre',
    experienceAr: 'خبرة قيادية على مستوى مجالس الإدارة',
    consultingEn: 'Strategic mandate direction',
    consultingAr: 'توجيه المبادرات الاستراتيجية الكبرى',
    projectsEn: 'Flagship transformations & boards',
    projectsAr: 'تحوّلات كبرى وأعمال مجالس إدارة',
    internationalEn: 'Proven multi-region track record',
    internationalAr: 'سجل مثبت في عدة أقاليم',
    roleEn: 'Board advisor / programme director',
    roleAr: 'مستشار مجلس إدارة / مدير برنامج',
  },
];

export function ProtoCertified() {
  const { isAr } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(2);
  const active = LEVELS[activeIdx];

  const foundations = [
    {
      idx: '01',
      en: 'Credentials',
      ar: 'المؤهلات والاعتمادات',
      subEn: 'Education, certifications and career history checked directly against records.',
      subAr: 'الشهادات المهنية والأكاديمية والخلفيات الوظيفية التي يتم التحقق منها.',
    },
    {
      idx: '02',
      en: 'Expertise',
      ar: 'الخبرة التخصصية',
      subEn: 'Real, practical mastery of the discipline and sound judgement under pressure.',
      subAr: 'إتقان عملي حقيقي في التخصص وسلوك منضبط تحت ضغط العمل.',
    },
    {
      idx: '03',
      en: 'Experience',
      ar: 'الخبرة العملية',
      subEn: 'Depth of sector and consulting experience, plus stakeholder navigation.',
      subAr: 'عمق الممارسة القطاعية والاستشارية وتوجيه أصحاب المصلحة.',
    },
    {
      idx: '04',
      en: 'Delivered results',
      ar: 'النتائج المسلَّمة',
      subEn: 'Tangible outcomes confirmed directly with past clients and real delivery.',
      subAr: 'أثر ملموس تؤكده شهادات العملاء السابقين وإنجاز الأعمال فعلياً.',
    },
  ];

  const stages = [
    { idx: '01', en: 'Prove your fit', ar: 'أثبت ملاءمتك', subEn: 'Credentials checked', subAr: 'التحقق من المؤهلات' },
    { idx: '02', en: 'Show your work', ar: 'اعرض أعمالك', subEn: 'Real case evidence', subAr: 'أدلة من مشاريع حقيقية' },
    { idx: '03', en: 'Confirm the impact', ar: 'تأكيد الأثر', subEn: 'We speak to past clients', subAr: 'نتحدث مع عملائك السابقين' },
    { idx: '04', en: 'Earn your level', ar: 'نيل مستواك', subEn: 'Panel review', subAr: 'مراجعة لجنة التقييم' },
  ];

  const elig = [
    [
      isAr ? 'من يمكنه التقديم' : 'Who can apply',
      isAr
        ? 'المستشارون والخبراء الاستراتيجيون ومديرو المشاريع ذوو الخبرة العملية الفعلية.'
        : 'Consultants, Advisors and PMs with real experience in the role.',
    ],
    [
      isAr ? 'ما نطلبه منك' : 'What we ask for',
      isAr
        ? 'ملف مكتمل وسيرة ذاتية محدّثة ومقدمة مختصرة عن أبرز أعمالك.'
        : 'A complete profile, a current CV and a short introduction.',
    ],
    [
      isAr ? 'الخطوات التالية' : 'What happens next',
      isAr
        ? 'مراجعة الملف ومحادثة قصيرة ثم إعلان النتيجة والمستوى المعتمد.'
        : 'Profile review, a short conversation, then your result.',
    ],
    [
      isAr ? 'الحفاظ على الاعتماد' : 'Staying certified',
      isAr
        ? 'تحديث دوري يستند إلى آراء العملاء والأعمال الجديدة المنفّذة.'
        : 'Reviewed over time through client feedback and continued work.',
    ],
  ];

  const faqs = [
    {
      q: isAr ? 'هل يمكن شراء اعتماد OptimIQ؟' : 'Can OptimIQ Certified status be bought?',
      a: isAr
        ? 'لا. لا يمكن شراؤه أو اختصار مراحله. يُكتسب الاعتماد من خلال أعمال حقيقية ويُؤكّد عبر العملاء السابقين.'
        : 'No. It cannot be bought or fast-tracked. It is earned on real work and confirmed by past clients.',
    },
    {
      q: isAr ? 'ما المستويات الأربعة للاعتماد؟' : 'What are the four levels?',
      a: isAr
        ? 'مشارك ومحترف وممارس أول ومستشار رئيسي. يعكس كل مستوى حجم المشاريع وأهميتها والنتائج المسلَّمة.'
        : 'Associate, Professional, Senior Practitioner and Principal. Each reflects the scale and stakes of the work you have delivered.',
    },
    {
      q: isAr ? 'ماذا يشمل التقييم؟' : 'What does the evaluation include?',
      a: isAr
        ? 'أربع مراحل واضحة: التحقق من المؤهلات، وأدلة المشاريع، ومحادثات مع عملاء سابقين، ومراجعة لجنة متخصصة.'
        : 'Four stages: credentials, case evidence, conversations with past clients and a panel review.',
    },
    {
      q: isAr ? 'هل يمكنني الترقّي إلى مستوى أعلى؟' : 'Can I move up a level?',
      a: isAr
        ? 'نعم. تتم مراجعة تقييمات العملاء والمشاريع الجديدة مع الوقت، والأداء القوي يرفع مستواك.'
        : 'Yes. Client feedback and new work are reviewed over time, and strong delivery moves you up.',
    },
    {
      q: isAr ? 'كيف يتحقق العميل من اعتماد الممارس؟' : "How can clients check a practitioner's certification?",
      a: isAr
        ? 'يعرض كل ملف معتمد مستواه الحالي ومعرّف تحقق مستقل يمكن للعميل التأكد منه مباشرة.'
        : 'Each certified profile displays its current level alongside a verification link or ID.',
    },
  ];

  return (
    <div className="fade-enter">
      <ProtoHeroSlider
        slides={[
          {
            eye: isAr ? 'اعتماد OptimIQ · المعيار' : 'OptimIQ Certified · The Standard',
            h: isAr ? 'اعتماد OptimIQ.' : 'OptimIQ Certified.',
            hItalic: isAr ? 'يُكتسب ولا يُدّعى.' : 'Earned, Not Claimed.',
            p: isAr
              ? 'اعتماد مبني على مشاريع حقيقية ونتائج فعلية وتقييمات موثّقة من العملاء.'
              : 'A certification built on real projects, real results and real client feedback.',
            cta: isAr ? 'ابدأ رحلة الاعتماد' : 'Begin Your Certification',
            href: '/for-consultants#form',
          },
        ]}
        secondaryCta={{
          label: isAr ? 'تعاقد مع خبراء معتمدين' : 'Hire Certified Talent',
          href: '/for-clients',
        }}
        filmLabelEn="TEASER 5 · EARNED, NOT CLAIMED"
        filmLabelAr="فيلم 5 · يُكتسب ولا يُدّعى"
        filmDuration="0:45"
        filmDialogTitle="Teaser 5 · Earned, Not Claimed · 45 sec"
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      {/* 2. Standalone Film */}
      <ProtoFilmBand
        id="film"
        layout="wide"
        tone="dark"
        eyebrow={isAr ? 'فيلم 5 · 45 ثانية' : 'Teaser 5 · 45 sec'}
        title={isAr ? 'ليس كل شخص ينال' : 'Not Everyone Gets'}
        titleItalic={isAr ? 'هذا الاعتماد.' : 'This.'}
        cardTitle={isAr ? 'يُكتسب ولا يُدّعى' : 'Earned, Not Claimed'}
        duration="0:45"
        dialogTitle="Teaser 5 · Earned, Not Claimed · 45 sec"
      />

      {/* 3. Four Foundations */}
      <section className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'الركائز الأربع' : 'Four Foundations'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.6rem] font-normal text-[#061A17]">
              {isAr ? 'أربع ركائز نفحصها بدقة.' : 'Four Foundations We Examine.'}
            </h2>
            <p className="text-[16.5px] text-[#47615A]">
              {isAr
                ? 'يُقيّم كل محور بصورة موضوعية وتقديرية: نظامنا ينظّم الأدلة، ومراجعون متمرّسون يتخذون القرار النهائي.'
                : 'Each foundation is assessed objectively and subjectively: our system organises the evidence, and experienced reviewers make the final call.'}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 border-t border-[#C6D4CE] pt-10">
            {foundations.map((q, i) => (
              <EditorialReveal key={q.idx} delay={i * 0.08} className="space-y-2.5">
                <span className="serif-brand text-4xl text-[#2E8C77] leading-none block tabular-nums">
                  {q.idx}
                </span>
                <h3 className="serif-brand text-xl text-[#061A17] font-normal">
                  {isAr ? q.ar : q.en}
                </h3>
                <p className="text-[16.5px] text-[#47615A] leading-relaxed">
                  {isAr ? q.subAr : q.subEn}
                </p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Animated 4-Stage Pipeline */}
      <section className="surface-dark editorial-grid-dark relative overflow-hidden py-20 lg:py-24">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex items-center gap-3">
            <span className="w-5 h-[2px] bg-[#7BD5C2] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#F4FBF9]">
              {isAr ? 'أربع مراحل. دون اختصارات.' : 'Four Stages. No Shortcuts.'}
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
              {stages.map((step, i) => (
                <motion.div
                  key={step.idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.12, ease: EASE_EDITORIAL }}
                  className="space-y-3"
                >
                  <span
                    className={`inline-flex w-7 h-7 items-center justify-center rounded-full mono-label text-[14px] ${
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
                  <div className="text-[15.5px] text-[#9EB9B0]">
                    {isAr ? step.subAr : step.subEn}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Unboxed 4-Level Index + Who Qualifies */}
      <section id="levels" className="py-24 lg:py-32 bg-[#E6ECE9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <EditorialReveal className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'أربعة مستويات' : 'Four Levels'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[3rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'أربعة مستويات.' : 'Four Levels.'}{' '}
              {!isAr && <em className="italic text-[#1E6C5D]">Earned in Order.</em>}
            </h2>
            <p className="text-[16.5px] text-[#47615A]">
              {isAr
                ? 'اختر أي مستوى لاستعراض طبيعة المسؤولية والأعمال المرتبطة به.'
                : 'Select any level to view the scope of responsibility and delivered work it reflects.'}
            </p>
          </EditorialReveal>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 divide-y divide-[#B8C8C2] border-t border-b border-[#B8C8C2]">
              {LEVELS.map((lv, i) => {
                const isSelected = i === activeIdx;
                return (
                  <button
                    key={lv.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveIdx(i)}
                    className={`relative w-full text-start py-6 ps-5 transition-colors flex items-baseline justify-between gap-4 ${
                      isSelected ? 'text-[#061A17]' : 'text-[#47615A] hover:text-[#061A17]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="proto-cert-level-rail"
                        transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                        className="absolute start-0 inset-y-4 w-[2px] bg-[#061A17]"
                      />
                    )}
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`mono-label text-[14px] ${
                          isSelected ? 'text-[#1E6C5D] font-semibold' : 'text-[#2E8C77]'
                        }`}
                      >
                        {lv.numeral}
                      </span>
                      <span className={`serif-brand text-2xl sm:text-[1.75rem] ${isSelected ? 'font-medium text-[#061A17]' : 'font-normal'}`}>
                        {isAr ? lv.nameAr : lv.nameEn}
                      </span>
                    </div>
                    <span className="text-[15px] opacity-80">{isAr ? lv.shortAr : lv.shortEn}</span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 space-y-10">
              <div className="min-h-[250px]" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                    className="space-y-6"
                  >
                    <div className="space-y-3">
                      <div className="mono-label text-[14px] text-[#1E6C5D]">
                        {active.numeral} · {isAr ? active.shortAr : active.shortEn}
                      </div>
                      <h3 className="serif-brand text-4xl sm:text-5xl font-normal text-[#061A17]">
                        {isAr ? active.nameAr : active.nameEn}
                      </h3>
                      <p className="text-[18.5px] text-[#061A17] font-medium">
                        {isAr ? active.descAr : active.descEn}
                      </p>
                    </div>

                    <div className="border-t border-b border-[#B8C8C2] py-5 space-y-3">
                      <div className="mono-label text-[14px] text-[#1E6C5D]">
                        {isAr
                          ? 'ملخص مستوى المسؤولية'
                          : 'Level scope & profile'}
                      </div>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-[16.5px]">
                        {[
                          [isAr ? 'الخبرة الإجمالية' : 'Experience', isAr ? active.experienceAr : active.experienceEn],
                          [isAr ? 'الخبرة الاستشارية' : 'Consulting', isAr ? active.consultingAr : active.consultingEn],
                          [isAr ? 'المشاريع' : 'Projects', isAr ? active.projectsAr : active.projectsEn],
                          [isAr ? 'الخبرة الدولية' : 'International', isAr ? active.internationalAr : active.internationalEn],
                          [isAr ? 'الدور المعتاد' : 'Role', isAr ? active.roleAr : active.roleEn],
                        ].map(([label, val]) => (
                          <div key={label}>
                            <div className="mono-label text-[13.5px] text-[#47615A] mb-0.5">{label}</div>
                            <div className="font-semibold text-[#061A17]">{val}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/for-consultants#form"
                      className="btn-deep-teal rounded-[2px] px-7 py-3.5 text-[16px] inline-flex items-center min-h-[48px]"
                    >
                      {isAr ? 'ابدأ رحلة الاعتماد ←' : 'Begin Your Certification →'}
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>

              <ApertureImage
                src="/images/hero/hero-4-firms.jpg"
                alt={
                  isAr
                    ? 'واجهة معمارية تعبر عن المعايير المهنية الصارمة'
                    : 'Geometric glass facade symbolising structured certification'
                }
                aspectClass="aspect-[21/9]"
                imgClassName="contrast-[1.06] saturate-[0.45] brightness-[0.82]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Confidential Method Band (standalone dark padlock band per certified.html & 28 Dec spec) */}
      <section className="py-20 lg:py-24 surface-dark editorial-grid-dark border-b border-[#7BD5C2]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center gap-8">
          <div
            aria-hidden="true"
            className="w-16 h-16 rounded-[2px] border border-[#7BD5C2]/40 bg-[#0C2E2A] text-[#7BD5C2] flex items-center justify-center flex-shrink-0"
          >
            <Lock className="w-7 h-7" strokeWidth={1.6} />
          </div>
          <div className="space-y-3 max-w-3xl">
            <h2 className="serif-brand text-3xl sm:text-[2.6rem] leading-[1.08] font-normal text-[#F5F7F5]">
              {isAr ? 'لماذا تبقى المنهجية سرية؟' : 'Why the Method Stays'}{' '}
              {!isAr && <em className="italic text-[#9FE7D6]">Confidential.</em>}
            </h2>
            <p className="text-[17.5px] sm:text-[18px] text-[#C6DCD5] leading-[1.72]">
              {isAr
                ? 'المعيار صارم وليس مصمماً ليكون سهلاً. نحتفظ بتفاصيل المنهجية سرية لضمان عدالتها ومصداقيتها للجميع.'
                : 'The OptimIQ standard is rigorous and not designed to be easy. We keep the exact method confidential so it stays fair and trusted.'}
            </p>
          </div>
        </div>
      </section>

      {/* 7. Before You Begin (Eligibility) */}
      <section id="eligibility" className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="serif-brand text-3xl sm:text-[2.6rem] font-normal text-[#061A17]">
            {isAr ? 'قبل أن تبدأ.' : 'Before You Begin.'}
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#C6D4CE] pt-10">
            {elig.map(([h, p]) => (
              <div key={h} className="space-y-2">
                <h3 className="inline-flex items-center gap-2.5 text-[16.5px] font-semibold tracking-[-0.015em] text-[#061A17]"><span className="w-4 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" /><span>{h}</span></h3>
                <p className="text-[16px] text-[#061A17] leading-relaxed">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProtoFaq
        title={isAr ? 'أسئلة حول اعتماد OptimIQ.' : 'Questions About OptimIQ Certified.'}
        items={faqs}
        surfaceClass="bg-[#E6ECE9]"
      />

      <section className="py-24 surface-dark text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <h2 className="serif-brand text-3xl sm:text-5xl font-normal text-[#F5F7F5]">
            {isAr ? 'هل أنت مستعد لإثبات ما تستطيع تقديمه؟' : 'Ready to Prove What'}{' '}
            {!isAr && <em className="italic text-[#9FE7D6]">You Can Do?</em>}
          </h2>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/for-consultants#form"
              className="btn-mint rounded-[2px] px-7 py-3.5 text-[16px] min-h-[48px] inline-flex items-center"
            >
              {isAr ? 'ابدأ رحلة الاعتماد' : 'Begin Your Certification'}
            </Link>
            <Link
              href="/contact"
              className="btn-outline-mint rounded-[2px] px-7 py-3.5 text-[16px] min-h-[48px] inline-flex items-center"
            >
              {isAr ? 'تحدث إلى فريقنا' : 'Talk to Our Team'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
