'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, XCircle } from 'lucide-react';
import {
  AmbientSpotlight,
  CountUpStat,
  EASE_EDITORIAL,
  EditorialReveal,
  MeridianVectorPlate,
  NineArcBlueprint,
  VelocityMarquee,
} from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import { ProtoHeroSlider, type ProtoSlide } from './ProtoHeroSlider';
import { ProtoFilmBand } from './ProtoFilmBand';
import { useProtoUi } from './ProtoContext';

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

function HomeChapterNav() {
  const { isAr } = useLanguage();
  const chapters = [
    { id: 'problem', en: 'The Problem', ar: 'المشكلة' },
    { id: 'verify', en: 'Four Foundations', ar: 'الركائز الأربع' },
    { id: 'film', en: 'Film', ar: 'الفيلم' },
    { id: 'proof', en: 'Proof', ar: 'الإثبات' },
    { id: 'doors', en: 'Three Doors', ar: 'اختر مسارك' },
  ];
  const [active, setActive] = useState('problem');

  useEffect(() => {
    const els = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav
      aria-label={isAr ? 'أقسام الصفحة' : 'Page chapters'}
      className="hidden md:block sticky top-[62px] z-30 transform-gpu bg-[#F5F7F5]/[0.98] border-b border-[#C6D4CE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-5 divide-x rtl:divide-x-reverse divide-[#DCE5E1]">
        {chapters.map((ch) => {
          const isCurrent = active === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              onClick={(e) => {
                const target = document.getElementById(ch.id);
                if (target) {
                  e.preventDefault();
                  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  setActive(ch.id);
                }
              }}
              className={`relative py-3 text-center text-[12px] whitespace-nowrap transition-colors ${
                isCurrent
                  ? 'text-[#061A17] font-semibold bg-[#E6ECE9]/55'
                  : 'text-[#5B7069] hover:text-[#061A17]'
              }`}
            >
              <span>{isAr ? ch.ar : ch.en}</span>
              {isCurrent && (
                <motion.span
                  layoutId="home-chapter-active-bar"
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className="absolute bottom-0 inset-x-0 h-[2px] bg-[#061A17]"
                />
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

export function ProtoHome() {
  const { isAr } = useLanguage();
  const { openFilm } = useProtoUi();
  const arrowChar = isAr ? '←' : '→';

  const slides: ProtoSlide[] = isAr
    ? [
        {
          tab: 'الجميع',
          eye: 'OptimIQ',
          h: 'مُثبَتٌ بالإنجاز، لا بالمظهر.',
          p: 'النتائج الحقيقية تتفوق على السيرة الذاتية المنمقة. في كل مرة.',
          cta: 'شاهد الفيلم',
          onCtaClick: () => openFilm('OptimIQ Consultus · 60 sec', '/prototype/film.mp4'),
        },
        {
          tab: 'المؤسسات',
          eye: 'للمؤسسات',
          h: 'الخبير المناسب. خلال أيام لا أشهر.',
          p: 'تجاوز التخمين في السير الذاتية والتقِ بخبراء مُقيَّمين ومطابقين لتحديك الفعلي.',
          cta: 'ابحث عن خبيرك',
          href: '/for-clients',
        },
        {
          tab: 'المستشارون',
          eye: 'للمستشارين والخبراء ومديري المشاريع',
          h: 'عملك يتحدث عنك. ونحن نضمن سماعه.',
          p: 'يتم تقييمك على نتائجك الفعلية لا اسم جهة عملك. اصل إلى مشاريع غير معلنة.',
          cta: 'قدّم طلبك في دقيقتين',
          href: '/for-consultants#form',
        },
        {
          tab: 'شركات الاستشارات',
          eye: 'لشركات الاستشارات',
          h: 'نافس بالجدارة. واربح مشاريع أكبر.',
          p: 'خبراء موثّقون وطاقة استيعابية مرنة عند الطلب، وتبقى علامتك التجارية لك.',
          cta: 'سجّل شركتك',
          href: '/for-consulting-firms#form',
        },
      ]
    : [
        {
          tab: 'Everyone',
          eye: 'OptimIQ',
          h: 'Proven,',
          hItalic: 'Not Polished.',
          p: 'Real results beat a nice-looking CV. Every time.',
          cta: 'Watch the Film',
          onCtaClick: () => openFilm('OptimIQ Consultus · 60 sec', '/prototype/film.mp4'),
        },
        {
          tab: 'Organizations',
          eye: 'For Organizations',
          h: 'The Right Expert.',
          hItalic: 'In Days, Not Months.',
          p: 'Skip the CV guesswork. Meet pre-evaluated experts matched to your actual problem.',
          cta: 'Find Your Expert',
          href: '/for-clients',
        },
        {
          tab: 'Consultants',
          eye: 'For Consultants, Advisors & PMs',
          h: 'Your Work Speaks.',
          hItalic: "We Make Sure It's Heard.",
          p: "Judged on real results, not your employer's name. Reach mandates never advertised.",
          cta: 'Apply in 2 Minutes',
          href: '/for-consultants#form',
        },
        {
          tab: 'Consulting Firms',
          eye: 'For Consulting Firms',
          h: 'Compete on Merit.',
          hItalic: 'Win Bigger Mandates.',
          p: 'Verified experts, extra bench on demand, and your brand stays yours.',
          cta: 'Register Your Firm',
          href: '/for-consulting-firms#form',
        },
      ];

  const gapRows = [
    {
      idx: '01',
      today: isAr ? 'توصية صديق' : "A friend's referral",
      optimiq: isAr ? 'مؤهلات وخبرة مُتحقّق منها' : 'Checked credentials and experience',
    },
    {
      idx: '02',
      today: isAr ? 'سيرة ذاتية منمقة' : 'A nice-looking CV',
      optimiq: isAr ? 'خبرة مثبتة في أعمال فعلية' : 'Proven expertise in real work',
    },
    {
      idx: '03',
      today: isAr ? 'لقاء واحد جيد' : 'One good meeting',
      optimiq: isAr ? 'نتائج مشاريع مؤكدة من العملاء' : 'Confirmed project results',
    },
    {
      idx: '04',
      today: isAr ? 'اختيار غير مناسب ومكلف' : 'Costly mismatch',
      optimiq: isAr ? 'اختيار واثق' : 'Confident hire',
      isOutcome: true,
    },
  ];

  const foundations = [
    {
      num: '01',
      title: isAr ? 'المؤهلات' : 'Credentials',
      desc: isAr ? 'مراجعة موضوعية للخلفيات والشهادات.' : 'Objective review of background and qualifications.',
    },
    {
      num: '02',
      title: isAr ? 'الخبرة التخصصية' : 'Expertise',
      desc: isAr ? 'معرفة عملية مثبتة في مجال العمل.' : 'Proven practical capability in the subject.',
    },
    {
      num: '03',
      title: isAr ? 'الخبرة العملية' : 'Experience',
      desc: isAr ? 'في القطاع وفي العمل الاستشاري الفعلي.' : 'Sector and consulting experience in real mandates.',
    },
    {
      num: '04',
      title: isAr ? 'النتائج المسلَّمة' : 'Delivered results',
      desc: isAr ? 'مؤكدة مباشرة من العملاء السابقين.' : 'Confirmed directly by past clients.',
    },
  ];

  const doors = [
    {
      idx: '01',
      tag: isAr ? 'المؤسسات' : 'Organizations',
      title: isAr ? 'المؤسسات' : 'Organizations',
      desc: isAr ? 'خبراء موثّقون دون نفقات الشركات الكبرى.' : 'Proven experts, without big-firm overhead.',
      cta: isAr ? 'ابحث عن خبيرك' : 'Find Your Expert',
      href: '/for-clients',
      kind: 'photo' as const,
      img: '/images/hero/hero-2-clients.jpg',
    },
    {
      idx: '02',
      tag: isAr ? 'المستشارون والخبراء' : 'Consultants & Advisors',
      title: isAr ? 'المستشارون والخبراء' : 'Consultants & Advisors',
      desc: isAr ? 'مشاريع أفضل ومسار واضح للارتقاء.' : 'Better projects. A clear path up.',
      cta: isAr ? 'انضم إلى الشبكة' : 'Join the Network',
      href: '/for-consultants',
      kind: 'vector' as const,
      img: '',
    },
    {
      idx: '03',
      tag: isAr ? 'شركات الاستشارات' : 'Consulting Firms',
      title: isAr ? 'شركات الاستشارات' : 'Consulting Firms',
      desc: isAr ? 'عملاء أكثر وخبراء إضافيون عند الحاجة.' : 'More clients. Extra experts when needed.',
      cta: isAr ? 'كن شريكاً معنا' : 'Partner With Us',
      href: '/for-consulting-firms',
      kind: 'photo' as const,
      img: '/images/hero/hero-4-firms.jpg',
    },
  ];

  return (
    <div className="fade-enter">
      {/* 1. Hero Slider */}
      <ProtoHeroSlider
        slides={slides}
        filmLabelEn="FILM 01 · OPTIMIQ IN 60 SECONDS"
        filmLabelAr="فيلم 01 · OPTIMIQ في 60 ثانية"
        filmDuration="1:00"
        filmDialogTitle="OptimIQ Consultus · 60 sec"
        filmSrc="/prototype/film.mp4"
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      {/* Sticky chapter nav */}
      <HomeChapterNav />

      {/* 2. The Problem — Dual Left-to-Right Process Infographics (compact single-screen fit) */}
      <section id="problem" className="py-7 lg:py-9 surface-paper border-b border-[#C6D4CE] scroll-mt-[104px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 lg:space-y-6">
          <EditorialReveal className="max-w-3xl space-y-2">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[14.5px] sm:text-[15.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'المشكلة' : 'The Problem'}
              </span>
            </div>
            <h2 className="serif-brand text-[2rem] sm:text-[2.65rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr
                ? 'معظم الخبراء يُختارون بناءً على'
                : 'Most Experts Are Chosen on'}{' '}
              <em className="italic text-[#1E6C5D]">
                {isAr ? 'أدلة محدودة جداً.' : 'Too Little Proof.'}
              </em>
            </h2>
          </EditorialReveal>

          <div className="space-y-4 lg:space-y-5">
            {/* Process Track 1: TODAY (Left → Right) */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold tracking-[-0.01em] text-[#7A3530]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7A3530]/75" aria-hidden="true" />
                  <span>{isAr ? 'اليوم' : 'Today'}</span>
                </span>
                <span className="flex-1 h-px border-t border-dashed border-[#C7A9A6]" aria-hidden="true" />
                <span className="mono-label text-[9px] text-[#7A3530]/75 hidden sm:inline">
                  {isAr ? 'مسار غير موثَّق' : 'UNVERIFIED PATH'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 lg:gap-0 items-stretch">
                {gapRows.map((row, i) => (
                  <motion.div
                    key={`today-${row.idx}`}
                    initial={{ opacity: 0, x: isAr ? 10 : -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.38, delay: i * 0.06, ease: EASE_EDITORIAL }}
                    className="relative flex items-center"
                  >
                    <div
                      className={`w-full h-full px-4 py-3.5 border rounded-[2px] flex flex-col justify-between gap-2 ${
                        row.isOutcome
                          ? 'bg-[#F8F1F0] border-[#B67E78] text-[#7A3530]'
                          : 'bg-[#FBFBFB] border-[#D3DBD7] text-[#47615A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="mono-label text-[9.5px] text-[#7A3530]/80">{row.idx}</span>
                        {row.isOutcome ? (
                          <XCircle className="w-3.5 h-3.5 text-[#7A3530]" aria-hidden="true" />
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#B9C5C0]" aria-hidden="true" />
                        )}
                      </div>
                      <p
                        className={`text-[14px] leading-[1.35] ${
                          row.isOutcome
                            ? 'font-semibold line-through decoration-[#7A3530]/50'
                            : 'font-medium text-[#3E524C]'
                        }`}
                      >
                        {row.today}
                      </p>
                    </div>
                    {i < gapRows.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden lg:flex items-center justify-center w-6 flex-shrink-0 text-[#9B726D]"
                      >
                        <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Process Track 2: WITH OPTIMIQ (Left → Right) */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold tracking-[-0.01em] text-[#0C2E2A]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E8C77]" aria-hidden="true" />
                  <span>{isAr ? 'مع OptimIQ' : 'With OptimIQ'}</span>
                </span>
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
                  className="flex-1 h-[1.5px] bg-gradient-to-r from-[#2E8C77] via-[#7BD5C2] to-[#0C2E2A] origin-left rtl:origin-right"
                />
                <span className="mono-label text-[9px] text-[#1E6C5D] hidden sm:inline">
                  {isAr ? 'مسار مُثبَت بالإنجاز' : 'EVIDENCE-BACKED PATH'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 lg:gap-0 items-stretch">
                {gapRows.map((row, i) => (
                  <motion.div
                    key={`optimiq-${row.idx}`}
                    initial={{ opacity: 0, x: isAr ? 12 : -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: 0.12 + i * 0.07, ease: EASE_EDITORIAL }}
                    className="relative flex items-center"
                  >
                    <div
                      className={`w-full h-full px-4 py-3.5 border rounded-[2px] flex flex-col justify-between gap-2 transition-colors ${
                        row.isOutcome
                          ? 'bg-[#0C2E2A] border-[#0C2E2A] text-[#F4FBF9]'
                          : 'bg-[#E9F4F0] border-[#8CCBB9] text-[#0C2E2A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`mono-label text-[9.5px] ${
                            row.isOutcome ? 'text-[#7BD5C2]' : 'text-[#1E6C5D]'
                          }`}
                        >
                          {row.idx}
                        </span>
                        {row.isOutcome ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#7BD5C2]" aria-hidden="true" />
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-[#2E8C77]" aria-hidden="true" />
                        )}
                      </div>
                      <p
                        className={`text-[14px] leading-[1.35] ${
                          row.isOutcome ? 'font-semibold text-[#F4FBF9]' : 'font-semibold text-[#0C2E2A]'
                        }`}
                      >
                        {row.optimiq}
                      </p>
                    </div>
                    {i < gapRows.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden lg:flex items-center justify-center w-6 flex-shrink-0 text-[#2E8C77]"
                      >
                        <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <p className="bg-[#061A17] text-[#F4FBF9] px-5 py-3 text-[13.5px] font-medium max-w-3xl border-s-2 border-[#7BD5C2]">
            {isAr
              ? 'OptimIQ ليست منصة وظائف ولا وكالة توظيف ولا قاعدة بيانات للسير الذاتية.'
              : 'OptimIQ is not a job board, a staffing agency or a CV database.'}
          </p>
        </div>
      </section>

      {/* 3. Four Foundations — Compact single-screen archival strip */}
      <section id="verify" className="py-8 lg:py-10 bg-[#E6ECE9] border-b border-[#C6D4CE] scroll-mt-[104px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 lg:space-y-7">
          <div className="grid lg:grid-cols-12 gap-4 items-end">
            <EditorialReveal className="lg:col-span-8 space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[14.5px] sm:text-[15.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                  {isAr ? 'الركائز الأربع' : 'Four Foundations'}
                </span>
              </div>
              <h2 className="serif-brand text-[2rem] sm:text-[2.7rem] leading-[1.06] font-normal text-[#061A17]">
                {isAr
                  ? 'كل خبير يُثبَت على أربع ركائز.'
                  : 'Every Expert Is Proven on'}{' '}
                {!isAr && <em className="italic text-[#1E6C5D]">Four Things.</em>}
              </h2>
            </EditorialReveal>
            <div className="lg:col-span-4 lg:text-end">
              <Link
                href="/certified"
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#061A17] border-b border-[#061A17] pb-1 hover:text-[#1E6C5D] hover:border-[#1E6C5D] transition"
              >
                <span>{isAr ? 'كيف يعمل الاعتماد' : 'How certification works'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-b border-[#B8C8C2] py-6 lg:py-7">
            {foundations.map((item) => (
              <EditorialReveal key={item.num} className="space-y-2">
                <span className="serif-brand text-3xl sm:text-4xl text-[#2E8C77] leading-none block tabular-nums">
                  {item.num}
                </span>
                <h3 className="serif-brand text-xl sm:text-[1.6rem] text-[#061A17] font-normal">
                  {item.title}
                </h3>
                <p className="text-[13.5px] text-[#47615A] leading-[1.6]">{item.desc}</p>
              </EditorialReveal>
            ))}
          </div>

          <p className="bg-[#061A17] text-[#F4FBF9] px-5 py-3 text-[13.5px] font-medium max-w-3xl border-s-2 border-[#7BD5C2]">
            {isAr
              ? 'تقييم موضوعي وذاتي معاً: نظامنا ينظّم الأدلة، والخبراء المتمرسون يتخذون القرار النهائي.'
              : 'Assessed objectively and subjectively: our system organises the evidence, experienced people make the final call.'}
          </p>
        </div>
      </section>

      {/* 4. Home Film — Centered Cinema Video Player */}
      <ProtoFilmBand
        id="film"
        layout="wide"
        tone="dark"
        eyebrow={isAr ? 'الفيلم التعريفي · 1:00' : 'Film · 1:00'}
        title={isAr ? 'لماذا تتفوق النتائج على' : 'Why Results Beat'}
        titleItalic={isAr ? 'السير الذاتية الجميلة.' : 'Nice CVs.'}
        subtitle={
          isAr
            ? 'OptimIQ Consultus في 60 ثانية.'
            : 'OptimIQ Consultus in 60 seconds. Captions on.'
        }
        cardTitle={isAr ? 'مُثبَتٌ بالإنجاز، لا بالمظهر' : 'Proven, Not Polished'}
        duration="1:00"
        dialogTitle="OptimIQ Consultus · 60 sec"
        filmSrc="/prototype/film.mp4"
      />

      {/* 5. Proof Strip */}
      <section id="proof" className="py-12 lg:py-14 surface-paper border-b border-[#C6D4CE] scroll-mt-[104px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <EditorialReveal className="lg:col-span-5 space-y-2.5">
            <h2 className="serif-brand text-3xl sm:text-[2.45rem] font-normal text-[#061A17]">
              {isAr ? 'مُثبَتٌ في الميدان.' : 'Proven in the Field.'}
            </h2>
            <p className="text-[15px] text-[#47615A]">
              {isAr
                ? 'الشبكة التأسيسية تتشكّل الآن عبر منطقة الخليج.'
                : 'Founding network now forming across the GCC.'}
            </p>
          </EditorialReveal>
          <div className="lg:col-span-7 grid grid-cols-3 divide-x rtl:divide-x-reverse divide-[#C6D4CE] border-t border-b border-[#C6D4CE]">
            {[
              { target: 9, lbl: isAr ? 'مجالات تخصص' : 'Areas of expertise' },
              { target: 4, lbl: isAr ? 'ركائز تقييم' : 'Evaluation foundations' },
              { target: 3, lbl: isAr ? 'مكاتب إقليمية' : 'Core markets' },
            ].map(({ target, lbl }) => (
              <div key={lbl} className="py-5 px-4 sm:px-7">
                <div className="serif-brand text-4xl sm:text-5xl text-[#061A17] leading-none mb-2">
                  <CountUpStat target={target} padZero />
                </div>
                <div className="mono-label text-[9.5px] text-[#47615A]">{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Nine areas velocity marquee (moved directly below Proven in the Field) */}
      <section className="py-4 surface-paper border-b border-[#C6D4CE] overflow-hidden">
        <VelocityMarquee baseVelocity={22} isAr={isAr}>
          {PRACTICE_DOMAINS.map((domain) => (
            <React.Fragment key={domain.en}>
              <span className="inline-flex items-baseline gap-2.5 px-7 py-1 whitespace-nowrap">
                <span className="mono-label text-[10px] text-[#2E8C77]">{domain.idx}</span>
                <span className="serif-brand text-[17px] sm:text-[19px] text-[#061A17] font-normal">
                  {isAr ? domain.ar : domain.en}
                </span>
              </span>
              <span className="w-1 h-1 rounded-full bg-[#2E8C77]/55 flex-shrink-0" aria-hidden="true" />
            </React.Fragment>
          ))}
        </VelocityMarquee>
      </section>

      {/* 7. Three Doors — Compact single-screen archival photography cards */}
      <section id="doors" className="py-8 lg:py-10 bg-[#E6ECE9] scroll-mt-[104px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <EditorialReveal className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[14.5px] sm:text-[15.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'اختر مسارك' : 'Three Doors'}
              </span>
            </div>
            <h2 className="serif-brand text-[2rem] sm:text-[2.65rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'أين مكانك؟' : 'Where Do You Fit?'}
            </h2>
          </EditorialReveal>

          <div className="grid md:grid-cols-3 gap-7 lg:gap-9">
            {doors.map((door, idx) => (
              <EditorialReveal key={door.idx} delay={idx * 0.08} className="group flex flex-col justify-between">
                <div className="space-y-3.5">
                  <Link href={door.href} className="block relative h-[180px] sm:h-[195px] overflow-hidden bg-[#061A17]">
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
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5 mono-label text-[10px] text-[#1E6C5D]">
                      <span>{door.idx}</span>
                      <span className="w-4 h-px bg-[#2E8C77]/60" aria-hidden="true" />
                      <span>{door.tag}</span>
                    </div>
                    <h3 className="serif-brand text-2xl sm:text-[1.65rem] font-normal text-[#061A17]">
                      {door.title}
                    </h3>
                    <p className="text-[13.5px] text-[#47615A] leading-[1.6]">{door.desc}</p>
                  </div>
                </div>
                <div className="pt-4">
                  <Link
                    href={door.href}
                    className="relative w-full py-2.5 border-t border-[#9FB5AD] flex items-center justify-between text-[13px] font-semibold text-[#061A17] group-hover:text-[#1E6C5D] transition-colors"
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

      {/* 8. Closing Band — Exact archival layout + NineArcBlueprint */}
      <section className="surface-dark editorial-grid-dark relative overflow-hidden py-24 lg:py-28">
        <AmbientSpotlight size={660} color="rgba(123, 213, 194, 0.1)" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-8">
            <h2 className="serif-brand text-[2.4rem] sm:text-[3.6rem] leading-[1.04] font-normal text-[#F5F7F5]">
              {isAr ? 'نحن نتحقق من الكفاءة.' : 'We Verify the Talent.'}{' '}
              <em className="italic text-[#9FE7D6]">
                {isAr ? 'وأنت تحصل على النتيجة.' : 'You Get the Result.'}
              </em>
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/for-clients#form" className="btn-mint rounded-[2px] px-6 py-3.5 text-[13px] min-h-[48px] inline-flex items-center">
                {isAr ? 'ابحث عن خبير' : 'Find an Expert'}
              </Link>
              <Link
                href="/for-consultants#form"
                className="btn-outline-mint rounded-[2px] px-6 py-3.5 text-[13px] min-h-[48px] inline-flex items-center"
              >
                {isAr ? 'تقدّم كمستشار' : 'Apply as a Consultant'}
              </Link>
              <Link
                href="/for-consulting-firms#form"
                className="btn-outline-mint rounded-[2px] px-6 py-3.5 text-[13px] min-h-[48px] inline-flex items-center"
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
