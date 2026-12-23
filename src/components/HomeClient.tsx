'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { HeroVideoSection, type HeroTextSlide } from './HeroVideoSection';
import { BenefitFlowSection } from './BenefitFlowSection';
import { FaqSection } from './FaqSection';
import {
  AmbientSpotlight,
  ApertureImage,
  ArchitecturalCheckGraphic,
  CountUpStat,
  EASE_EDITORIAL,
  EditorialReveal,
  HairlineDraw,
  MeridianVectorPlate,
  NineArcBlueprint,
  VelocityMarquee,
  WordReveal,
} from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

const HOME_SLIDES: Record<'en' | 'ar', HeroTextSlide[]> = {
  en: [
    {
      eyebrow: 'OptimIQ Consultus · Global Advisory Network',
      headline: 'Proven,',
      headlineItalic: 'Not Polished.',
      sub: 'Real delivered outcomes outlast a well-designed CV. Every single mandate.',
      ctaText: 'Explore OptimIQ Certified',
      ctaHref: '/certified',
    },
    {
      eyebrow: 'For Organizations & Boards',
      headline: 'The Right Expert.',
      headlineItalic: 'Without the Big-Firm Bill.',
      sub: 'Seasoned consultants, strategic advisors, and project managers — independently verified before the first briefing.',
      ctaText: 'Find Your Expert',
      ctaHref: '/for-clients',
    },
    {
      eyebrow: 'For Consultants, Advisors & PMs',
      headline: 'Your Results',
      headlineItalic: 'Speak First.',
      sub: 'Higher-calibre mandates, global client sponsors, and a transparent meritocratic path upward.',
      ctaText: 'Apply in 2 Minutes',
      ctaHref: '/for-consultants',
    },
    {
      eyebrow: 'For Boutique & Mid-Size Firms',
      headline: 'Grow Bigger.',
      headlineItalic: 'Without Hiring More.',
      sub: 'Qualified client opportunities paired with an on-demand bench of certified practitioners.',
      ctaText: 'Register Your Firm',
      ctaHref: '/for-consulting-firms',
    },
  ],
  ar: [
    {
      eyebrow: 'أوبتيم آي كيو كونسلتس · شبكة استشارية عالمية',
      headline: 'مُثبَتٌ بالإنجاز، لا بالمظهر.',
      sub: 'النتائج الحقيقية أقوى من سيرة ذاتية جميلة. في كل مرة.',
      ctaText: 'استكشف اعتماد OptimIQ',
      ctaHref: '/certified',
    },
    {
      eyebrow: 'للمؤسسات والجهات الحكومية والشركات',
      headline: 'الخبير المناسب، دون فاتورة الشركات الكبرى.',
      sub: 'مستشارون وخبراء استراتيجيون ومديرو مشاريع متمرسون، مُثبَتون قبل أن تلتقيهم.',
      ctaText: 'ابحث عن خبيرك',
      ctaHref: '/for-clients',
    },
    {
      eyebrow: 'للمستشارين والخبراء الاستراتيجيين ومديري المشاريع',
      headline: 'نتائجك تتحدث أولاً.',
      sub: 'مشاريع أفضل. عملاء عالميون. مسار واضح للارتقاء.',
      ctaText: 'قدّم طلبك في دقيقتين',
      ctaHref: '/for-consultants',
    },
    {
      eyebrow: 'لشركات الاستشارات المتخصصة والمتوسطة',
      headline: 'انمُ أكثر، دون توظيف المزيد.',
      sub: 'العملاء المناسبون، وخبراء موثّقون جاهزون متى احتجت إليهم.',
      ctaText: 'سجّل شركتك الآن',
      ctaHref: '/for-consulting-firms',
    },
  ],
};

const PRACTICE_DOMAINS = [
  { idx: '01', en: 'Strategy & Growth', ar: 'الاستراتيجية والنمو' },
  { idx: '02', en: 'Revenue Enhancement', ar: 'تعزيز الإيرادات' },
  { idx: '03', en: 'Customer & Market Experience', ar: 'تجربة العملاء والسوق' },
  { idx: '04', en: 'Digital Transformation', ar: 'التحول الرقمي' },
  { idx: '05', en: 'AI & Emerging Tech', ar: 'الذكاء الاصطناعي والتقنيات الناشئة' },
  { idx: '06', en: 'Supply Chain & ESG', ar: 'سلاسل الإمداد والاستدامة' },
  { idx: '07', en: 'Finance & Operations', ar: 'المالية والعمليات' },
  { idx: '08', en: 'Talent & Manpower', ar: 'المواهب والقوى العاملة' },
  { idx: '09', en: 'People, L&D & Culture', ar: 'الموارد البشرية والتدريب والثقافة' },
];

type LedgerView = 'both' | 'conventional' | 'optimiq';

export function HomeClient() {
  const { lang, isAr } = useLanguage();
  const [ledgerView, setLedgerView] = useState<LedgerView>('both');
  const [activeCheck, setActiveCheck] = useState<0 | 1 | 2>(0);

  const arrowChar = isAr ? '←' : '→';

  const gapRows = [
    {
      idx: '01',
      label: isAr ? 'أساس الاختيار' : 'Selection Basis',
      conventional: isAr ? 'توصية صديق أو معارف غير موثقة' : "A friend's informal reference",
      optimiq: isAr ? 'خبرة قطاعية مُتحقَّق منها مستقلاً' : 'Independently verified domain track record',
      note: isAr ? 'بدء عمل سريع' : 'Fast onboarding',
    },
    {
      idx: '02',
      label: isAr ? 'مؤشر الكفاءة' : 'Evidence Signal',
      conventional: isAr ? 'سيرة ذاتية منمّقة ومظهر لفظي' : 'Decorated CV & polished pitch deck',
      optimiq: isAr ? 'كفاءات مُقيَّمة عملياً وتحت الضغط' : 'Assessed competencies & executive judgement',
      note: isAr ? 'صفر تخمين' : 'Zero guesswork',
    },
    {
      idx: '03',
      label: isAr ? 'اختبار الملاءمة' : 'Due Diligence',
      conventional: isAr ? 'انطباع اللقاء الأول فقط' : 'Impressions from a single first meeting',
      optimiq: isAr ? 'مكالمات مباشرة مع رعاة المشاريع السابقين' : 'Direct reference calls with past client sponsors',
      note: isAr ? 'عائد متوقع' : 'Predictable ROI',
    },
    {
      idx: '04',
      label: isAr ? 'النتيجة المتوقعة' : 'Decision Outcome',
      conventional: isAr ? 'معلومات محدودة قد تؤدي لخطأ مكلف' : 'Limited proof — high risk of a costly mis-hire',
      optimiq: isAr ? 'اختيار واثق ومُثبَت قبل بدء التعاقد' : 'Confident hire — proven before you meet',
      note: isAr ? 'مُثبَت قبل اللقاء' : 'Proven day one',
      isOutcome: true,
    },
  ];

  const checks = [
    {
      num: '01',
      tag: isAr ? 'المعرفة' : 'Technical Depth',
      title: isAr ? 'المعرفة التخصصية' : 'Domain Knowledge',
      desc: isAr
        ? 'تقييم تقني ومنهجي عميق في مجال التخصص الفعلي بعيداً عن الصياغة الورقية والمسميات الوظيفية العامة.'
        : 'Deep technical and sector evaluation confirming applied mastery — far beyond paper credentials or generic consulting vocabulary.',
      detail: isAr
        ? 'مراجعة المنهجيات · تحليل الحالات الفعلية'
        : 'Methodology audit · Applied sector case review',
    },
    {
      num: '02',
      tag: isAr ? 'السلوك' : 'Executive Conduct',
      title: isAr ? 'السلوك والحكم المهني' : 'Behaviour & Judgement',
      desc: isAr
        ? 'اختبار كيفية القيادة وإدارة أصحاب المصلحة واتخاذ القرار تحت ضغط التنفيذ الواقعي.'
        : 'Scenario-tested leadership, stakeholder alignment, and composure under ambiguous, high-stakes delivery pressure.',
      detail: isAr
        ? 'حضور تنفيذي · مواءمة أصحاب المصلحة'
        : 'Executive presence · Stakeholder alignment',
    },
    {
      num: '03',
      tag: isAr ? 'الأثر' : 'Verified Track Record',
      title: isAr ? 'مكالمات العملاء السابقين' : 'Direct Client Calls',
      desc: isAr
        ? 'التواصل المباشر مع رعاة المشاريع السابقين لتأكيد الأثر المالي والتنفيذي الفعلي قبل ترشيح أي خبير.'
        : 'Direct verification conversations with previous executive sponsors to confirm measurable impact and project delivery.',
      detail: isAr
        ? 'تحقق مستقل · تأكيد النتائج المالية'
        : 'Independent sponsor calls · Confirmed outcomes',
    },
  ] as const;

  const doors = [
    {
      idx: '01',
      tag: isAr ? 'للعملاء والمؤسسات' : 'For Clients',
      title: isAr ? 'أحتاج إلى خبير موثّق' : 'I Need a Proven Expert',
      desc: isAr
        ? 'احصل على قائمة مختصرة من المستشارين والخبراء الاستراتيجيين ومديري المشاريع دون تكاليف الشركات الكبرى.'
        : 'Commission shortlisted consultants, strategic advisors, and PMs without legacy big-firm overhead.',
      cta: isAr ? 'استكشف مسار العملاء' : 'Explore For Clients',
      href: '/for-clients',
      kind: 'photo' as const,
      img: '/images/hero/hero-2-clients.jpg',
    },
    {
      idx: '02',
      tag: isAr ? 'للمستشارين والخبراء' : 'For Consultants',
      title: isAr ? 'أنا مستشار أو مدير مشاريع' : "I'm a Practitioner",
      desc: isAr
        ? 'اجعل نتائجك الموثّقة تجلب لك مشاريع أفضل وعملاء عالميين ومسار اعتماد واضح.'
        : 'Let verified project outcomes bring higher-value mandates, global sponsors, and clear tier progression.',
      cta: isAr ? 'استكشف مسار المستشارين' : 'Explore For Consultants',
      href: '/for-consultants',
      kind: 'vector' as const,
      img: '',
    },
    {
      idx: '03',
      tag: isAr ? 'لشركات الاستشارات' : 'For Consulting Firms',
      title: isAr ? 'أدير شركة استشارات' : 'I Run a Consulting Firm',
      desc: isAr
        ? 'وسّع طاقتك الاستيعابية واربح مناقصات أكبر مع خبراء معتمدين عند الحاجة.'
        : 'Win larger mandates and plug in certified specialists on demand — without permanent payroll risk.',
      cta: isAr ? 'استكشف مسار الشركات' : 'Explore For Firms',
      href: '/for-consulting-firms',
      kind: 'photo' as const,
      img: '/images/hero/hero-4-firms.jpg',
    },
  ];

  return (
    <div className="fade-enter">
      {/* 01 · KINETIC EDITORIAL MASTHEAD + MAGNETIC FILM POSTER (crisp skyscraper photo) */}
      <HeroVideoSection
        slides={HOME_SLIDES[lang]}
        secondaryCta={{
          label: isAr ? 'اعرف القيمة التي نضيفها' : 'Know the value we add',
          href: '/calculators',
        }}
        filmNumber={1}
        videoTitleEn="FILM 01 · PROVEN, NOT POLISHED"
        videoTitleAr="فيلم 01 · مُثبَتٌ بالإنجاز، لا بالمظهر"
        duration="0:45"
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      {/* 02 · SCROLL-VELOCITY REACTIVE DOMAIN MARQUEE */}
      <section className="py-5 bg-[#E6ECE9] border-b border-[#C6D4CE] overflow-hidden">
        <VelocityMarquee baseVelocity={22} isAr={isAr}>
          {PRACTICE_DOMAINS.map((domain) => (
            <React.Fragment key={domain.en}>
              <span className="inline-flex items-baseline gap-2.5 px-7 py-1 whitespace-nowrap">
                <span className="mono-label text-[10px] text-[#2E8C77]">{domain.idx}</span>
                <span className="serif-brand text-[18px] sm:text-[20px] text-[#061A17] font-normal">
                  {isAr ? domain.ar : domain.en}
                </span>
              </span>
              <span className="w-1 h-1 rounded-full bg-[#2E8C77]/55 flex-shrink-0" aria-hidden="true" />
            </React.Fragment>
          ))}
        </VelocityMarquee>
      </section>

      {/* 03 · THE SELECTION GAP — OPEN HORIZONTAL-RULE LEDGER */}
      <section className="py-24 lg:py-32 surface-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <EditorialReveal className="max-w-2xl space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
                <span className="mono-label text-[10px] text-[#1E6C5D]">
                  {isAr ? 'فجوة الاختيار' : 'The Selection Gap'}
                </span>
              </div>
              <h2 className="serif-brand text-[2.3rem] sm:text-[3.3rem] leading-[1.04] font-normal text-[#061A17]">
                <WordReveal
                  inViewOnly
                  text={
                    isAr
                      ? 'معظم قرارات التوظيف الاستشاري تعتمد على معلومات محدودة.'
                      : 'Most experts are chosen on'
                  }
                  stagger={0.045}
                />
                {!isAr && (
                  <>
                    {' '}
                    <em className="italic text-[#1E6C5D]">
                      <WordReveal inViewOnly text="too little proof." delay={0.18} stagger={0.06} />
                    </em>
                  </>
                )}
              </h2>
              <p className="text-[15px] text-[#47615A] max-w-xl leading-[1.72]">
                {isAr
                  ? 'أساس غير كافٍ لاختيار مستشار لمشاريع عالية الأهمية والقيمة.'
                  : 'An unexamined basis for commissioning advisory talent on high-stakes, high-value mandates.'}
              </p>
            </EditorialReveal>

            <div
              role="tablist"
              aria-label={isAr ? 'عرض المقارنة' : 'Comparison view'}
              className="flex items-center gap-6 border-b border-[#C6D4CE] self-start lg:self-end"
            >
              {(
                [
                  { id: 'both', en: 'Compare Both', ar: 'مقارنة شاملة' },
                  { id: 'conventional', en: 'Conventional', ar: 'التقليدية' },
                  { id: 'optimiq', en: 'With OptimIQ', ar: 'مع OptimIQ' },
                ] as const
              ).map((opt) => {
                const active = ledgerView === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setLedgerView(opt.id)}
                    className={`relative pb-3 text-[13px] whitespace-nowrap transition-colors ${
                      active
                        ? 'text-[#061A17] font-semibold'
                        : 'text-[#47615A] hover:text-[#061A17]'
                    }`}
                  >
                    <span>{isAr ? opt.ar : opt.en}</span>
                    {active && (
                      <motion.span
                        layoutId="ledger-view-rule"
                        transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                        className="absolute bottom-[-1px] inset-x-0 h-[2px] bg-[#061A17]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="hidden md:grid md:grid-cols-12 gap-8 pb-4 border-b border-[#061A17] mono-label text-[10px]">
              <div className="md:col-span-3 text-[#47615A]">
                {isAr ? 'المعيار' : 'Criterion'}
              </div>
              {ledgerView !== 'optimiq' && (
                <div
                  className={`${
                    ledgerView === 'both' ? 'md:col-span-4' : 'md:col-span-9'
                  } text-[#7A3530]`}
                >
                  {isAr ? 'الطريقة التقليدية' : 'Conventional Hiring'}
                </div>
              )}
              {ledgerView !== 'conventional' && (
                <div
                  className={`${
                    ledgerView === 'both' ? 'md:col-span-5' : 'md:col-span-9'
                  } text-[#1E6C5D]`}
                >
                  {isAr ? 'مع OptimIQ · المعيار المُثبَت' : 'With OptimIQ · Proven Standard'}
                </div>
              )}
            </div>

            <div className="divide-y divide-[#C6D4CE]">
              {gapRows.map((row, i) => (
                <motion.div
                  key={row.idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: i * 0.07, ease: EASE_EDITORIAL }}
                  className={`group grid md:grid-cols-12 gap-4 md:gap-8 py-7 sm:py-9 items-baseline transition-colors hover:bg-[#E6ECE9]/40 ${
                    row.isOutcome ? 'border-b-2 border-[#061A17]' : ''
                  }`}
                >
                  <div className="md:col-span-3 flex items-baseline gap-3.5 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                    <span className="mono-label text-[10px] text-[#2E8C77]">{row.idx}</span>
                    <span
                      className={`serif-brand text-[20px] sm:text-[22px] text-[#061A17] ${
                        row.isOutcome ? 'font-medium' : 'font-normal'
                      }`}
                    >
                      {row.label}
                    </span>
                  </div>

                  {ledgerView !== 'optimiq' && (
                    <div
                      className={`${
                        ledgerView === 'both' ? 'md:col-span-4' : 'md:col-span-9'
                      } text-[15px] leading-[1.6] ${
                        row.isOutcome
                          ? 'text-[#7A3530] font-semibold line-through decoration-[#7A3530]/40'
                          : 'text-[#64736E]'
                      }`}
                    >
                      <span className="md:hidden mono-label text-[9px] text-[#7A3530] block mb-1">
                        {isAr ? 'التقليدية' : 'Conventional'}
                      </span>
                      {row.conventional}
                    </div>
                  )}

                  {ledgerView !== 'conventional' && (
                    <div
                      className={`${
                        ledgerView === 'both' ? 'md:col-span-5' : 'md:col-span-9'
                      } flex flex-col sm:flex-row sm:items-baseline justify-between gap-2`}
                    >
                      <span
                        className={`text-[15px] sm:text-[16px] leading-[1.6] flex items-baseline gap-2.5 ${
                          row.isOutcome
                            ? 'text-[#061A17] font-semibold'
                            : 'text-[#0C2E2A] font-medium'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 translate-y-[-1px] transition-transform duration-300 group-hover:scale-150 ${
                            row.isOutcome ? 'bg-[#1E6C5D]' : 'bg-[#7BD5C2]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{row.optimiq}</span>
                      </span>
                      <span className="mono-label text-[9px] text-[#1E6C5D] flex-shrink-0">
                        {row.note}
                      </span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 · FULL-BLEED THESIS + SCROLL-SCRUBBED APERTURE SKYLINE */}
      <section className="surface-dark relative overflow-hidden">
        <AmbientSpotlight size={600} color="rgba(123, 213, 194, 0.09)" />
        <div className="relative z-10 grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[600px]">
            <ApertureImage
              src="/images/hero/hero-2-clients.jpg"
              alt={
                isAr
                  ? 'أفق مدينة حديثة عند الغسق يعكس نطاق الأعمال الإقليمية والعالمية'
                  : 'Dusk GCC metropolitan skyline representing cross-border executive advisory'
              }
              aspectClass="h-full w-full min-h-[340px] lg:min-h-[600px]"
              imgClassName="contrast-[1.08] saturate-[0.55] brightness-[0.78]"
            />
          </div>

          <EditorialReveal className="lg:col-span-6 px-6 sm:px-12 lg:px-16 xl:px-24 py-20 lg:py-28 flex flex-col justify-center space-y-10">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#7BD5C2]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#7BD5C2]">
                {isAr ? 'الفلسفة الاستشارية' : 'The Thesis'}
              </span>
            </div>

            <blockquote className="serif-brand text-[2rem] sm:text-[2.7rem] leading-[1.16] font-normal text-[#F5F7F5] max-w-xl">
              {isAr
                ? '«المؤسسات لا تفشل لغياب العروض المنمّقة، بل تفشل حين يُختار الخبير قبل اختبار قدرته الفعلية على التنفيذ.»'
                : '“Organizations rarely stumble from a shortage of polished decks — they stumble when an advisor is hired before their delivery is ever tested.”'}
            </blockquote>

            <HairlineDraw tone="dark" className="max-w-lg" />

            <div className="flex flex-wrap gap-10 sm:gap-14">
              <div>
                <CountUpStat
                  target={9}
                  className="serif-brand text-4xl sm:text-5xl text-[#7BD5C2] font-normal leading-none block"
                />
                <div className="mono-label text-[10px] text-[#9EB9B0] mt-2">
                  {isAr ? 'مجالات استشارية' : 'Advisory Domains'}
                </div>
              </div>
              <div>
                <CountUpStat
                  target={3}
                  className="serif-brand text-4xl sm:text-5xl text-[#7BD5C2] font-normal leading-none block"
                />
                <div className="mono-label text-[10px] text-[#9EB9B0] mt-2">
                  {isAr ? 'فحوصات مستقلة' : 'Independent Checks'}
                </div>
              </div>
              <div>
                <CountUpStat
                  target={4}
                  className="serif-brand text-4xl sm:text-5xl text-[#7BD5C2] font-normal leading-none block"
                />
                <div className="mono-label text-[10px] text-[#9EB9B0] mt-2">
                  {isAr ? 'مستويات اعتماد' : 'Certification Tiers'}
                </div>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 05 · INTERACTIVE STICKY THREE-CHECKS SHOWCASE WITH MORPHING ARCHITECTURAL BLUEPRINT */}
      <section className="py-24 lg:py-32 surface-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid lg:grid-cols-12 gap-6 items-end">
            <EditorialReveal className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
                <span className="mono-label text-[10px] text-[#1E6C5D]">
                  {isAr ? 'منهجية التحقق' : 'Three Checks Architecture'}
                </span>
              </div>
              <h2 className="serif-brand text-[2.3rem] sm:text-[3.3rem] leading-[1.05] font-normal text-[#061A17]">
                <WordReveal
                  inViewOnly
                  text={
                    isAr
                      ? 'كل خبير يمر بثلاثة فحوصات مستقلة.'
                      : 'Every specialist passes'
                  }
                  stagger={0.05}
                />
                {!isAr && (
                  <>
                    {' '}
                    <em className="italic text-[#1E6C5D]">
                      <WordReveal
                        inViewOnly
                        text="three independent checks."
                        delay={0.16}
                        stagger={0.06}
                      />
                    </em>
                  </>
                )}
              </h2>
            </EditorialReveal>
            <EditorialReveal delay={0.1} className="lg:col-span-5 lg:text-end">
              <Link
                href="/certified"
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#061A17] border-b border-[#061A17] pb-1.5 hover:text-[#1E6C5D] hover:border-[#1E6C5D] transition"
              >
                <span>{isAr ? 'تفاصيل معيار الاعتماد' : 'Read the certification standard'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </EditorialReveal>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left sticky morphing SVG diagram */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-center lg:items-start space-y-6 pt-4">
              <ArchitecturalCheckGraphic activeIndex={activeCheck} />
              <div className="space-y-1.5 text-center lg:text-start">
                <div className="mono-label text-[10px] text-[#1E6C5D]">
                  {isAr ? `المرحلة ${checks[activeCheck].num}` : `Stage ${checks[activeCheck].num} / 03`}
                </div>
                <div className="serif-brand text-2xl text-[#061A17] font-normal">
                  {checks[activeCheck].title}
                </div>
                <div className="mono-label text-[9px] text-[#47615A]">
                  {checks[activeCheck].detail}
                </div>
              </div>
            </div>

            {/* Right scrollable / hover-interactive editorial chapters */}
            <div className="lg:col-span-7">
              <HairlineDraw tone="light" />
              <div className="divide-y divide-[#C6D4CE]">
                {checks.map((item, idx) => {
                  const i = idx as 0 | 1 | 2;
                  const active = activeCheck === i;
                  return (
                    <motion.button
                      key={item.num}
                      type="button"
                      onMouseEnter={() => setActiveCheck(i)}
                      onFocus={() => setActiveCheck(i)}
                      onClick={() => setActiveCheck(i)}
                      onViewportEnter={() => setActiveCheck(i)}
                      viewport={{ amount: 0.65 }}
                      className="w-full text-start py-10 sm:py-14 flex flex-col sm:flex-row gap-6 sm:gap-10 items-start group focus:outline-none relative"
                    >
                      <span
                        aria-hidden="true"
                        className={`hidden sm:block absolute start-0 top-0 bottom-0 w-[2px] transition-all duration-300 ${
                          active ? 'bg-[#061A17] opacity-100' : 'opacity-0'
                        }`}
                      />
                      <span
                        className={`sm:ps-6 serif-brand text-5xl sm:text-6xl font-normal leading-none tabular-nums transition-colors duration-300 ${
                          active ? 'text-[#061A17]' : 'text-[#2E8C77]/55 group-hover:text-[#061A17]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <div className="space-y-3">
                        <div className="mono-label text-[10px] text-[#1E6C5D]">{item.tag}</div>
                        <h3 className="serif-brand text-2xl sm:text-[2rem] font-normal text-[#061A17] leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-[15px] text-[#47615A] leading-[1.75] max-w-lg">
                          {item.desc}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
              <HairlineDraw tone="light" />
            </div>
          </div>
        </div>
      </section>

      {/* 06 · THREE AUDIENCE DOORS — UNFRAMED EDITORIAL SPREADS */}
      <section className="py-24 lg:py-32 bg-[#E6ECE9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <EditorialReveal className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'أين مكانك؟' : 'Where Do You Fit?'}
              </span>
            </div>
            <h2 className="serif-brand text-[2.3rem] sm:text-[3.3rem] leading-[1.05] font-normal text-[#061A17]">
              <WordReveal
                inViewOnly
                text={isAr ? 'ثلاث بوابات مصممة لاحتياجك.' : 'Three doors built around'}
                stagger={0.05}
              />
              {!isAr && (
                <>
                  {' '}
                  <em className="italic text-[#1E6C5D]">
                    <WordReveal inViewOnly text="your mandate." delay={0.18} stagger={0.06} />
                  </em>
                </>
              )}
            </h2>
          </EditorialReveal>

          <div className="grid md:grid-cols-3 gap-10 lg:gap-12">
            {doors.map((door, idx) => (
              <EditorialReveal
                key={door.idx}
                delay={idx * 0.1}
                className="group flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <Link
                    href={door.href}
                    className="block relative aspect-[4/3] overflow-hidden bg-[#061A17]"
                  >
                    {door.kind === 'photo' ? (
                      <img
                        src={door.img}
                        alt={door.title}
                        loading="lazy"
                        className="w-full h-full object-cover contrast-[1.08] saturate-[0.35] brightness-[0.8] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-hover:saturate-[0.72]"
                      />
                    ) : (
                      <MeridianVectorPlate />
                    )}
                  </Link>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 mono-label text-[10px] text-[#1E6C5D]">
                      <span>{door.idx}</span>
                      <span className="w-4 h-px bg-[#2E8C77]/60 transition-all duration-300 group-hover:w-8" aria-hidden="true" />
                      <span>{door.tag}</span>
                    </div>
                    <h3 className="serif-brand text-[1.85rem] sm:text-[2rem] font-normal text-[#061A17] leading-[1.12]">
                      {door.title}
                    </h3>
                    <p className="text-[14px] sm:text-[15px] text-[#47615A] leading-[1.72]">
                      {door.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-7">
                  <Link
                    href={door.href}
                    className="relative w-full py-3.5 border-t border-[#9FB5AD] flex items-center justify-between text-[13px] font-semibold text-[#061A17] overflow-hidden group-hover:text-[#1E6C5D] transition-colors"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-[1.5px] bg-[#061A17] origin-left rtl:origin-right scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                    <span>{door.cta}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5">
                      {arrowChar}
                    </span>
                  </Link>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 · INTERACTIVE ANIMATED BENEFITS FLOW (Clients / Consultants / Firms) */}
      <BenefitFlowSection domain="all" id="benefit-flow" />

      {/* 08 · OPEN EDITORIAL FAQ */}
      <FaqSection pageKey="home" surfaceClass="surface-paper" />

      {/* 08 · CLOSING MANIFESTO + SPOTLIGHT + SCROLL-DRAWN BLUEPRINT */}
      <section className="surface-dark editorial-grid-dark relative overflow-hidden py-24 lg:py-32">
        <AmbientSpotlight size={660} color="rgba(123, 213, 194, 0.11)" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <EditorialReveal className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-[#7BD5C2]" aria-hidden="true" />
                <span className="mono-label text-[10px] text-[#7BD5C2]">
                  {isAr ? 'ابدأ اليوم' : 'Begin Your Mandate'}
                </span>
              </div>
              <h2 className="serif-brand text-[2.6rem] sm:text-[3.9rem] leading-[1.02] font-normal text-[#F5F7F5]">
                <WordReveal
                  inViewOnly
                  text={isAr ? 'نتائج حقيقية.' : 'Real results.'}
                  stagger={0.07}
                />{' '}
                <em className="italic text-[#9FE7D6]">
                  <WordReveal
                    inViewOnly
                    text={isAr ? 'خبراء مُثبَتون.' : 'Verified practitioners.'}
                    delay={0.14}
                    stagger={0.07}
                  />
                </em>
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#C6DCD5] max-w-lg leading-[1.72]">
                {isAr
                  ? 'ابدأ رحلتك اليوم سواء كنت تبحث عن خبير، أو تنضم كاستشاري، أو توسّع أعمال شركتك.'
                  : 'Start today — whether you are commissioning a critical project, joining as a verified practitioner, or scaling your consulting firm.'}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="/for-clients" className="btn-mint rounded-[2px] px-7 py-3.5 text-[13px]">
                  {isAr ? 'شاركنا متطلبات مشروعك' : 'Share a Requirement'}
                </Link>
                <Link
                  href="/certified"
                  className="btn-outline-mint rounded-[2px] px-7 py-3.5 text-[13px]"
                >
                  {isAr ? 'تعرّف على اعتماد OptimIQ' : 'Explore OptimIQ Certified'}
                </Link>
              </div>
            </EditorialReveal>

            <div className="lg:col-span-5 flex flex-col items-center lg:items-end gap-4">
              <NineArcBlueprint className="w-64 h-64 sm:w-72 sm:h-72" />
              <div className="mono-label text-[10px] text-[#8FB0A6]">
                Nine Arc Rise · 09 Domains
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
