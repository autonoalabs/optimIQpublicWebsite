'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { HeroVideoSection, type HeroTextSlide } from './HeroVideoSection';
import {
  ExpertDossierArtifact,
  StickyChapterNav,
  WorkspaceShowcase,
} from './PlatformArtifacts';
import { WorkflowNodeGraph } from './WorkflowNodeGraph';
import { FaqSection } from './FaqSection';
import { LocalGlobalTeamDiagram } from './BlueprintInfographics';
import {
  AmbientSpotlight,
  EASE_EDITORIAL,
  EditorialReveal,
  MeridianVectorPlate,
  NineArcBlueprint,
  VelocityMarquee,
} from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

/** Exact client Blueprint Part C — Home 4-slide hero copy (manual-only per user preference). */
const HOME_SLIDES: Record<'en' | 'ar', HeroTextSlide[]> = {
  en: [
    {
      eyebrow: 'Verified Consulting Talent',
      headline: 'Proof Before',
      headlineItalic: 'Promises.',
      sub: 'Every Consultant, Strategic Advisor and Project Manager is evaluated before you ever see their profile.',
      ctaText: 'Watch How It Works',
      ctaHref: '#selection-gap',
    },
    {
      eyebrow: 'For Organizations',
      headline: 'The Right Expert.',
      headlineItalic: 'In Days, Not Months.',
      sub: 'Skip the CV guesswork. Meet pre-evaluated experts matched to your actual problem.',
      ctaText: 'Share Your Requirement',
      ctaHref: '/b94e2c71a5d3/for-clients',
    },
    {
      eyebrow: 'For Consultants, Advisors & PMs',
      headline: 'Your Work Speaks.',
      headlineItalic: "We Make Sure It's Heard.",
      sub: "Be evaluated on real results, not your last employer's name, and reach mandates that are never advertised.",
      ctaText: 'Apply in 2 Minutes',
      ctaHref: '/b94e2c71a5d3/for-consultants',
    },
    {
      eyebrow: 'For Consulting Firms',
      headline: 'Compete on Merit.',
      headlineItalic: 'Win Bigger Mandates.',
      sub: 'Certified practitioners, extra bench on demand, and your brand stays yours.',
      ctaText: 'Register Your Firm',
      ctaHref: '/b94e2c71a5d3/for-consulting-firms',
    },
  ],
  ar: [
    {
      eyebrow: 'كفاءات استشارية موثّقة',
      headline: 'الدليل قبل الوعود.',
      sub: 'يتم تقييم كل مستشار وخبير استراتيجي ومدير مشاريع قبل أن تطّلع على ملفه.',
      ctaText: 'اكتشف كيف نعمل',
      ctaHref: '#selection-gap',
    },
    {
      eyebrow: 'للمؤسسات',
      headline: 'الخبير المناسب. خلال أيام لا أشهر.',
      sub: 'تجاوز التخمين في السير الذاتية والتقِ بخبراء مُقيَّمين ومطابقين لتحديك الفعلي.',
      ctaText: 'شاركنا متطلبات مشروعك',
      ctaHref: '/b94e2c71a5d3/for-clients',
    },
    {
      eyebrow: 'للمستشارين والخبراء الاستراتيجيين ومديري المشاريع',
      headline: 'إنجازاتك تتحدث. ونحن نضمن سماعها.',
      sub: 'يتم تقييمك بناءً على نتائجك الفعلية لا اسم شركتك السابقة، لتصل إلى مشاريع غير معلنة.',
      ctaText: 'قدّم طلبك في دقيقتين',
      ctaHref: '/b94e2c71a5d3/for-consultants',
    },
    {
      eyebrow: 'لشركات الاستشارات',
      headline: 'نافس بالجدارة. واربح مشاريع أكبر.',
      sub: 'خبراء معتمدون، وطاقة استيعابية مرنة عند الطلب، وتبقى علامتك التجارية لك.',
      ctaText: 'سجّل شركتك الآن',
      ctaHref: '/b94e2c71a5d3/for-consulting-firms',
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

export function HomeClient() {
  const { lang, isAr } = useLanguage();
  const arrowChar = isAr ? '←' : '→';

  const gapRows = [
    {
      idx: '01',
      today: isAr ? 'توصية صديق' : "A friend's referral",
      optimiq: isAr ? 'معرفة مُتحقّق منها' : 'Verified knowledge',
    },
    {
      idx: '02',
      today: isAr ? 'سيرة ذاتية منمّقة' : 'A polished CV',
      optimiq: isAr ? 'سلوك مُختبَر عملياً' : 'Tested behavior',
    },
    {
      idx: '03',
      today: isAr ? 'لقاء واحد جيد' : 'One good meeting',
      optimiq: isAr ? 'نتائج مؤكدة من العملاء' : 'Confirmed results',
    },
    {
      idx: '04',
      today: isAr ? 'اختيار غير مناسب ومكلف' : 'Costly mismatch',
      optimiq: isAr ? 'اختيار واثق ومُثبَت' : 'Confident hire',
      isOutcome: true,
    },
  ];

  /** Exact Blueprint Home Sec 4 — Knowledge · Behavior · Judgment */
  const checks = [
    {
      num: '01',
      title: isAr ? 'المعرفة' : 'Knowledge',
      desc: isAr ? 'مؤكدة، وليست مفترضة.' : 'Confirmed, not assumed.',
      detail: isAr
        ? 'تحقق عملي في مجال التخصص الفعلي'
        : 'Real domain mastery verified before introductions',
    },
    {
      num: '02',
      title: isAr ? 'السلوك' : 'Behavior',
      desc: isAr ? 'كيف يعملون فعلياً مع العملاء.' : 'How they actually work with clients.',
      detail: isAr
        ? 'تقييم التواصل والعمل مع أصحاب المصلحة'
        : 'Collaboration, clarity, and stakeholder composure',
    },
    {
      num: '03',
      title: isAr ? 'الحكم المهني' : 'Judgment',
      desc: isAr ? 'مُختبَر، وليس مُدَّعى.' : 'Tested, not claimed.',
      detail: isAr
        ? 'اتخاذ القرار في المواقف الصعبة'
        : 'Decision quality under real mandate pressure',
    },
  ] as const;

  /** Exact Blueprint Home Sec 6 — Three Doors copy & CTAs */
  const doors = [
    {
      idx: '01',
      tag: isAr ? 'المؤسسات' : 'Organizations',
      title: isAr ? 'المؤسسات' : 'Organizations',
      desc: isAr
        ? 'تعاقد مع مستشارين وخبراء استراتيجيين ومديري مشاريع مُثبَتين بنظام المشروع أو التعاقد المستمر أو أجر مرتبط بالنتيجة.'
        : 'Engage proven Consultants, Strategic Advisors and Project Managers by project, retainer or success fee.',
      cta: isAr ? 'ابحث عن خبيرك' : 'Find Your Expert',
      href: '/b94e2c71a5d3/for-clients',
      kind: 'photo' as const,
      img: '/images/hero/hero-2-clients.jpg',
    },
    {
      idx: '02',
      tag: isAr ? 'المستشارون والخبراء' : 'Consultants & Advisors',
      title: isAr ? 'المستشارون والخبراء' : 'Consultants & Advisors',
      desc: isAr
        ? 'إنجازاتك المكتملة أهم من تصميم سيرتك الذاتية أو اسم شركتك السابقة.'
        : "Your completed work counts for more than your CV's design or your employer's name.",
      cta: isAr ? 'انضم إلى الشبكة' : 'Join the Network',
      href: '/b94e2c71a5d3/for-consultants',
      kind: 'vector' as const,
      img: '',
    },
    {
      idx: '03',
      tag: isAr ? 'شركات الاستشارات' : 'Consulting Firms',
      title: isAr ? 'شركات الاستشارات' : 'Consulting Firms',
      desc: isAr
        ? 'أثبت جودة فريقك، ووسّع طاقتك الاستيعابية عند الطلب، وحافظ على هويتك.'
        : 'Show the quality of your team, scale your bench, and keep your identity.',
      cta: isAr ? 'شراكة مع شركتك' : 'Partner Your Firm',
      href: '/b94e2c71a5d3/for-consulting-firms',
      kind: 'photo' as const,
      img: '/images/hero/hero-4-firms.jpg',
    },
  ];

  return (
    <div className="fade-enter">
      {/* 1 · HERO — Exact Blueprint 4 slides (manual-only) + Film 1 poster */}
      <HeroVideoSection
        slides={HOME_SLIDES[lang]}
        secondaryCta={{
          label: isAr ? 'اعرف القيمة التي نضيفها' : 'Know the value we add',
          href: '/b94e2c71a5d3/calculators',
        }}
        filmNumber={1}
        videoTitleEn="FILM 01 · OPTIMIQ IN 60 SECONDS"
        videoTitleAr="فيلم 01 · OPTIMIQ في 60 ثانية"
        duration="1:00"
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      {/* Evolved Attio sticky chapter navigation */}
      <StickyChapterNav />

      {/* Nine Levers velocity marquee */}
      <section className="py-5 surface-paper border-b border-[#C6D4CE] overflow-hidden">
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

      {/* Evolved Attio 4-layer spatial workspace preview (score-free) */}
      <WorkspaceShowcase />

      {/* Evolved Attio live branching workflow engine (score-free, Blueprint copy) */}
      <WorkflowNodeGraph domain="clients" allowSwitch id="workflow" />

      {/* 2 · THE PROBLEM — Exact Blueprint TODAY vs WITH OPTIMIQ */}
      <section id="selection-gap" className="py-20 lg:py-28 surface-paper scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'المشكلة' : 'The Problem'}
              </span>
            </div>
            <h2 className="serif-brand text-[2.2rem] sm:text-[3.1rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr
                ? 'معظم القرارات الاستشارية تُتَّخذ بناءً على'
                : 'Most Consulting Decisions Are Made on'}{' '}
              <em className="italic text-[#1E6C5D]">
                {isAr ? 'أدلة محدودة جداً.' : 'Too Little Evidence.'}
              </em>
            </h2>
          </EditorialReveal>

          <div>
            <div className="hidden md:grid md:grid-cols-12 gap-8 pb-4 border-b border-[#061A17] mono-label text-[10px]">
              <div className="md:col-span-2 text-[#47615A]">{isAr ? 'الخطوة' : 'Stage'}</div>
              <div className="md:col-span-5 text-[#7A3530]">{isAr ? 'اليوم' : 'Today'}</div>
              <div className="md:col-span-5 text-[#1E6C5D]">{isAr ? 'مع OptimIQ' : 'With OptimIQ'}</div>
            </div>
            <div className="divide-y divide-[#C6D4CE]">
              {gapRows.map((row, i) => (
                <motion.div
                  key={row.idx}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: i * 0.06, ease: EASE_EDITORIAL }}
                  className={`grid md:grid-cols-12 gap-3 md:gap-8 py-6 sm:py-7 items-baseline ${
                    row.isOutcome ? 'border-b-2 border-[#061A17]' : ''
                  }`}
                >
                  <span className="md:col-span-2 mono-label text-[10px] text-[#2E8C77]">
                    {row.idx}
                  </span>
                  <span
                    className={`md:col-span-5 text-[16px] ${
                      row.isOutcome
                        ? 'text-[#7A3530] font-semibold line-through decoration-[#7A3530]/40'
                        : 'text-[#5B7069]'
                    }`}
                  >
                    {row.today}
                  </span>
                  <span
                    className={`md:col-span-5 text-[16px] flex items-center gap-2.5 ${
                      row.isOutcome ? 'text-[#061A17] font-semibold' : 'text-[#0C2E2A] font-medium'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                        row.isOutcome ? 'bg-[#1E6C5D]' : 'bg-[#7BD5C2]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{row.optimiq}</span>
                  </span>
                </motion.div>
              ))}
            </div>
            <div className="ruler-ticks mt-1" aria-hidden="true" />
          </div>

          <p className="text-[15px] text-[#47615A] max-w-2xl leading-[1.72]">
            {isAr
              ? 'OptimIQ ليست منصة وظائف ولا وكالة توظيف ولا قاعدة بيانات للسير الذاتية. إنها شبكة استشارية موثّقة بمعيارها المهني الخاص.'
              : 'OptimIQ is not a job board, a staffing agency or a résumé database. It is a verified consulting network with its own professional standard.'}
          </p>
        </div>
      </section>

      {/* Evolved Obsidian editorial thesis + self-building verified record (score-free) */}
      <section
        id="thesis"
        className="surface-dark editorial-grid-dark relative overflow-hidden py-24 lg:py-28 scroll-mt-24"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          <EditorialReveal className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#7BD5C2]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#7BD5C2]">
                {isAr ? 'ملف التحقق الموثّق' : 'Verified Practitioner Record'}
              </span>
            </div>
            <h2 className="serif-brand text-[2.2rem] sm:text-[3.1rem] leading-[1.06] font-normal text-[#F5F7F5]">
              {isAr ? 'مُقيَّمون قبل أن' : 'Evaluated before you'}{' '}
              <em className="italic text-[#9FE7D6]">
                {isAr ? 'تلتقيهم.' : 'meet them.'}
              </em>
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#C6DCD5] leading-[1.78] max-w-lg">
              {isAr
                ? 'OptimIQ ليست منصة وظائف ولا وكالة توظيف ولا قاعدة بيانات للسير الذاتية. إنها شبكة استشارية موثّقة بمعيارها المهني الخاص.'
                : 'OptimIQ is not a job board, a staffing agency or a résumé database. It is a verified consulting network with its own professional standard.'}
            </p>
            <div className="pt-2">
              <Link href="/b94e2c71a5d3/certified" className="btn-outline-mint rounded-[2px] px-6 py-3 text-[12px]">
                {isAr ? 'اكتشف اعتماد OptimIQ' : 'Discover OptimIQ Certified'}
              </Link>
            </div>
          </EditorialReveal>

          <div className="lg:col-span-6">
            <ExpertDossierArtifact />
          </div>
        </div>
      </section>

      {/* 4 · THE GOLD STANDARD — Calm, scannable Blueprint 3-check strip */}
      <section id="checks" className="py-20 lg:py-24 surface-paper scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-6 items-end">
            <EditorialReveal className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
                <span className="mono-label text-[10px] text-[#1E6C5D]">
                  {isAr ? 'المعيار الذهبي' : 'The Gold Standard'}
                </span>
              </div>
              <h2 className="serif-brand text-[2.2rem] sm:text-[3.1rem] leading-[1.06] font-normal text-[#061A17]">
                {isAr
                  ? 'كل محترف يجتاز نفس الفحوصات الثلاثة.'
                  : 'Every Professional Passes'}{' '}
                {!isAr && <em className="italic text-[#1E6C5D]">the Same Three Checks.</em>}
              </h2>
            </EditorialReveal>
            <div className="lg:col-span-5 lg:text-end">
              <Link
                href="/b94e2c71a5d3/certified"
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#061A17] border-b border-[#061A17] pb-1.5 hover:text-[#1E6C5D] hover:border-[#1E6C5D] transition"
              >
                <span>{isAr ? 'اكتشف اعتماد OptimIQ' : 'Discover OptimIQ Certified'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-10 border-t border-b border-[#C6D4CE] py-10">
            {checks.map((item) => (
              <EditorialReveal key={item.num} className="space-y-3">
                <span className="serif-brand text-4xl text-[#2E8C77] leading-none block tabular-nums">
                  {item.num}
                </span>
                <h3 className="serif-brand text-2xl sm:text-[1.9rem] text-[#061A17] font-normal">
                  {item.title}
                </h3>
                <p className="text-[15px] text-[#061A17] font-medium leading-[1.6]">{item.desc}</p>
                <p className="text-[13px] text-[#47615A] leading-[1.6]">{item.detail}</p>
              </EditorialReveal>
            ))}
          </div>

          <p className="bg-[#061A17] text-[#F5F7F5] px-6 py-4 text-[13px] font-medium max-w-3xl">
            {isAr
              ? 'التقنية تنظّم الأدلة، والخبراء المتمرسون يتخذون القرار النهائي.'
              : 'Technology organizes the evidence. Experienced people make the final call.'}
          </p>
        </div>
      </section>

      {/* 5 · LOCAL–GLOBAL TEAM (Blueprint Home Sec 5) */}
      <LocalGlobalTeamDiagram />

      {/* 6 · THREE DOORS — Exact Blueprint copy & CTAs */}
      <section id="doors" className="py-20 lg:py-28 bg-[#E6ECE9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'اختر مسارك' : 'Three Doors'}
              </span>
            </div>
            <h2 className="serif-brand text-[2.2rem] sm:text-[3.1rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'أين مكانك؟' : 'Where Do You Fit?'}
            </h2>
          </EditorialReveal>

          <div className="grid md:grid-cols-3 gap-10 lg:gap-12">
            {doors.map((door, idx) => (
              <EditorialReveal key={door.idx} delay={idx * 0.08} className="group flex flex-col justify-between">
                <div className="space-y-5">
                  <Link href={door.href} className="block relative aspect-[4/3] overflow-hidden bg-[#061A17]">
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
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2.5 mono-label text-[10px] text-[#1E6C5D]">
                      <span>{door.idx}</span>
                      <span className="w-4 h-px bg-[#2E8C77]/60" aria-hidden="true" />
                      <span>{door.tag}</span>
                    </div>
                    <h3 className="serif-brand text-2xl sm:text-[1.9rem] font-normal text-[#061A17]">
                      {door.title}
                    </h3>
                    <p className="text-[14px] text-[#47615A] leading-[1.7]">{door.desc}</p>
                  </div>
                </div>
                <div className="pt-6">
                  <Link
                    href={door.href}
                    className="relative w-full py-3.5 border-t border-[#9FB5AD] flex items-center justify-between text-[13px] font-semibold text-[#061A17] group-hover:text-[#1E6C5D] transition-colors"
                  >
                    <span>{door.cta}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                      {arrowChar}
                    </span>
                  </Link>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ section */}
      <FaqSection pageKey="home" surfaceClass="surface-paper" />

      {/* 8 · CLOSING BAND — Exact Blueprint wording + 3 CTAs */}
      <section className="surface-dark editorial-grid-dark relative overflow-hidden py-24 lg:py-28">
        <AmbientSpotlight size={660} color="rgba(123, 213, 194, 0.1)" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-8">
            <h2 className="serif-brand text-[2.4rem] sm:text-[3.6rem] leading-[1.04] font-normal text-[#F5F7F5]">
              {isAr ? 'نحن نتحقق من الكفاءة.' : 'We Verify the Talent.'}{' '}
              <em className="italic text-[#9FE7D6]">
                {isAr ? 'وأنت تضمن النتيجة.' : 'You Secure the Outcome.'}
              </em>
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/b94e2c71a5d3/for-clients" className="btn-mint rounded-[2px] px-6 py-3.5 text-[13px]">
                {isAr ? 'ابحث عن خبير' : 'Find an Expert'}
              </Link>
              <Link
                href="/b94e2c71a5d3/for-consultants"
                className="btn-outline-mint rounded-[2px] px-6 py-3.5 text-[13px]"
              >
                {isAr ? 'تقدّم كمستشار' : 'Apply as a Consultant'}
              </Link>
              <Link
                href="/b94e2c71a5d3/for-consulting-firms"
                className="btn-outline-mint rounded-[2px] px-6 py-3.5 text-[13px]"
              >
                {isAr ? 'سجّل شركتك' : 'Register Your Firm'}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <NineArcBlueprint className="w-52 h-52 sm:w-60 sm:h-60" />
          </div>
        </div>
      </section>
    </div>
  );
}
