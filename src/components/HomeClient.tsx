'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FilmPlayer } from './FilmPlayer';
import { useLanguage } from '@/context/LanguageContext';

const HOME_SLIDES = {
  en: [
    {
      eyebrow: 'OPTIMIQ CONSULTUS',
      headline: 'Proven, Not Polished.',
      sub: 'Real results beat a nice-looking CV. Every time.',
      ctaText: 'Watch the Film',
      ctaHref: '#home-video-sec',
      badge: 'VERIFIED PRACTITIONER RECORD · CTQ 9.8 / 10',
      cardTitle: 'Senior Practitioner #409',
      cardTag: 'OPTIMIQ CERTIFIED',
      cardDesc: '3 GCC Post-Merger Integrations Delivered · Client Outcomes Directly Confirmed',
      checks: ['Knowledge ✓', 'Behaviour ✓', 'Judgement ✓'],
    },
    {
      eyebrow: 'FOR ORGANIZATIONS & BOARDS',
      headline: 'The Right Expert. Without the Big-Firm Bill.',
      sub: 'Seasoned consultants, advisors and project managers, already verified.',
      ctaText: 'Find Your Expert',
      ctaHref: '/for-clients',
      badge: 'SHORTLIST MATCH · RIYADH & DUBAI',
      cardTitle: 'Lead Transformation Advisor',
      cardTag: 'VERIFIED',
      cardDesc: 'Confirmed Sovereign & Enterprise Delivery · Value Retained on $500K scope: $180K – $240K',
      checks: ['14 Yrs Execution ✓', 'PMO Lead ✓', 'No Overhead ✓'],
    },
    {
      eyebrow: 'FOR CONSULTANTS, ADVISORS & PMs',
      headline: 'Your Results Speak First.',
      sub: 'Better projects. Global clients. A clear path up.',
      ctaText: 'Apply in 2 Minutes',
      ctaHref: '/for-consultants',
      badge: 'DIRECT MANDATE INVITATION · DIFC / RIYADH',
      cardTitle: 'National Transformation PMO (6 Months)',
      cardTag: 'MATCHED',
      cardDesc: 'Matched on verified past delivery · Tier: Senior Practitioner · Projected Upside: +$30K – $40K',
      checks: ['Direct Mandates ✓', 'Global Clients ✓', 'Clear Path Up ✓'],
    },
    {
      eyebrow: 'FOR BOUTIQUE & MID-SIZE FIRMS',
      headline: 'Grow Bigger. Without Hiring More.',
      sub: 'The right clients, and verified experts when you need them.',
      ctaText: 'Register Your Firm',
      ctaHref: '/for-consulting-firms',
      badge: 'ON-DEMAND CERTIFIED BENCH',
      cardTitle: 'Core Team + OptimIQ Certified Bench',
      cardTag: '$0 PAYROLL',
      cardDesc: 'Win back $700K – $1M/yr in missed work with zero extra permanent salary cost.',
      checks: ['Firm Core ✓', '+OptimIQ Bench ✓', 'Your Brand ✓'],
    },
  ],
  ar: [
    {
      eyebrow: 'أوبتيم آي كيو كونسلتس',
      headline: 'مُثبَتٌ بالإنجاز، لا بالمظهر.',
      sub: 'النتائج الحقيقية أقوى من سيرة ذاتية جميلة. في كل مرة.',
      ctaText: 'شاهد الفيلم التعريفي',
      ctaHref: '#home-video-sec',
      badge: 'سجل ممارس موثّق · التقييم 9.8 / 10',
      cardTitle: 'ممارس أول #409',
      cardTag: 'مُعتمَد من OptimIQ',
      cardDesc: 'إنجاز 3 مشاريع اندماج وتكامل في الخليج · نتائج مؤكدة مباشرة مع العملاء',
      checks: ['المعرفة ✓', 'السلوك ✓', 'الحكم المهني ✓'],
    },
    {
      eyebrow: 'للمؤسسات والجهات الحكومية والشركات',
      headline: 'الخبير المناسب، دون فاتورة الشركات الكبرى.',
      sub: 'مستشارون وخبراء استراتيجيون ومديرو مشاريع متمرسون، مُثبَتون قبل أن تلتقيهم.',
      ctaText: 'ابحث عن خبيرك',
      ctaHref: '/for-clients',
      badge: 'قائمة مختصرة متوافقة · الرياض ودبي',
      cardTitle: 'مستشار رئيسي للتحول المؤسسي',
      cardTag: 'موثّق',
      cardDesc: 'سجل تسليم موثّق · القيمة الموفّرة في مشروع $500K: $180K – $240K',
      checks: ['14 عاماً تنفيذ ✓', 'قيادة PMO ✓', 'بلا نفقات زائدة ✓'],
    },
    {
      eyebrow: 'للمستشارين والخبراء الاستراتيجيين ومديري المشاريع',
      headline: 'نتائجك تتحدث أولاً.',
      sub: 'مشاريع أفضل. عملاء عالميون. مسار واضح للارتقاء.',
      ctaText: 'قدّم طلبك في دقيقتين',
      ctaHref: '/for-consultants',
      badge: 'دعوة مباشرة لمشروع جديد · دبي / الرياض',
      cardTitle: 'برنامج التحول الوطني وإدارة المشاريع (6 أشهر)',
      cardTag: 'متطابق',
      cardDesc: 'الترشيح بناءً على نتائجك الموثّقة · العائد السنوي الإضافي: +$30K – $40K',
      checks: ['مشاريع مباشرة ✓', 'عملاء عالميون ✓', 'مسار ترقٍ واضح ✓'],
    },
    {
      eyebrow: 'لشركات الاستشارات المتخصصة والمتوسطة',
      headline: 'انمُ أكثر، دون توظيف المزيد.',
      sub: 'العملاء المناسبون، وخبراء موثّقون جاهزون متى احتجت إليهم.',
      ctaText: 'سجّل شركتك الآن',
      ctaHref: '/for-consulting-firms',
      badge: 'طاقة استيعابية مرنة ومعتمدة',
      cardTitle: 'فريق الشركة + شبكة OptimIQ المعتمدة',
      cardTag: '$0 رواتب إضافية',
      cardDesc: 'استعد ما بين $700K – $1M سنوياً من المشاريع الفائتة دون رواتب ثابتة إضافية.',
      checks: ['فريق الشركة ✓', '+OptimIQ ✓', 'علامتك لك ✓'],
    },
  ],
};

const PRACTICE_DOMAINS = [
  { en: 'Strategy & Growth', ar: 'الاستراتيجية والنمو' },
  { en: 'Revenue Enhancement', ar: 'تعزيز الإيرادات' },
  { en: 'Customer & Market Experience', ar: 'تجربة العملاء والسوق' },
  { en: 'Digital Transformation', ar: 'التحول الرقمي' },
  { en: 'AI & Emerging Tech', ar: 'الذكاء الاصطناعي والتقنيات الناشئة' },
  { en: 'Supply Chain & ESG', ar: 'سلاسل الإمداد والاستدامة' },
  { en: 'Finance & Operations', ar: 'المالية والعمليات' },
  { en: 'Talent & Manpower', ar: 'المواهب والقوى العاملة' },
  { en: 'People, L&D & Culture', ar: 'الموارد البشرية والتدريب والثقافة' },
];

export function HomeClient() {
  const { lang, isAr } = useLanguage();
  const [slideIdx, setSlideIdx] = useState(0);

  const slides = HOME_SLIDES[lang];
  const slide = slides[slideIdx];

  return (
    <div className="fade-enter">
      {/* HERO MASTHEAD */}
      <section className="surface-dark relative overflow-hidden py-16 lg:py-24 hairline-bottom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#123B34] border border-[#2E8C77]/60 text-[11px] font-bold tracking-[0.18em] uppercase text-[#7BD5C2]">
                <span>{slide.eyebrow}</span>
              </div>

              <h1 className="serif-brand text-4xl sm:text-5xl lg:text-[64px] font-bold leading-[1.08] text-[#F4FBF9]">
                {slide.headline}
              </h1>

              <p className="text-lg sm:text-xl text-[#DFEFEA] max-w-2xl leading-relaxed">
                {slide.sub}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                {slide.ctaHref.startsWith('#') ? (
                  <a href={slide.ctaHref} className="btn-mint px-7 py-4 rounded-xl text-sm">
                    {slide.ctaText}
                  </a>
                ) : (
                  <Link href={slide.ctaHref} className="btn-mint px-7 py-4 rounded-xl text-sm">
                    {slide.ctaText}
                  </Link>
                )}
                <Link href="/calculators" className="btn-outline-mint px-6 py-4 rounded-xl text-sm">
                  {isAr ? 'اعرف القيمة التي نضيفها' : 'Know the value we add'}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#123B34]/90 border border-[#2E8C77] rounded-3xl p-6 sm:p-7 shadow-2xl space-y-4">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-[#7BD5C2] pb-3 border-b border-[#2E8C77]/50">
                  <span>{slide.badge}</span>
                </div>
                <div className="p-5 rounded-2xl bg-[#0C2E2A] border border-[#7BD5C2] text-[#F4FBF9] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="serif-brand text-xl font-bold">{slide.cardTitle}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#7BD5C2] text-[#0C2E2A] text-[10px] font-extrabold whitespace-nowrap flex-shrink-0">
                      {slide.cardTag}
                    </span>
                  </div>
                  <p className="text-xs text-[#DFEFEA] leading-relaxed">{slide.cardDesc}</p>
                  <div className="grid grid-cols-3 gap-2 pt-2 text-[11px] text-[#9FE7D6] text-center">
                    {slide.checks.map((c) => (
                      <div key={c} className="p-2 rounded bg-[#123B34]">
                        {c}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setSlideIdx((prev) => (prev + 3) % 4)}
                    className="px-3.5 py-2 rounded-lg bg-[#0C2E2A] border border-[#2E8C77] text-xs font-bold text-[#9FE7D6] hover:border-[#7BD5C2]"
                  >
                    ←
                  </button>
                  <span className="text-xs font-mono text-[#7BD5C2]">{slideIdx + 1} / 4</span>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((prev) => (prev + 1) % 4)}
                    className="px-3.5 py-2 rounded-lg bg-[#0C2E2A] border border-[#2E8C77] text-xs font-bold text-[#9FE7D6] hover:border-[#7BD5C2]"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Audience Selector Bar */}
          <div className="mt-12 pt-8 border-t border-[#2E8C77]/35 flex flex-wrap gap-3">
            {(
              [
                { idx: 0, en: '01 · Proven, Not Polished', ar: '01 · مُثبَتٌ بالإنجاز' },
                { idx: 1, en: '02 · For Clients', ar: '02 · للعملاء' },
                { idx: 2, en: '03 · For Consultants', ar: '03 · للمستشارين' },
                { idx: 3, en: '04 · For Consulting Firms', ar: '04 · لشركات الاستشارات' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.idx}
                type="button"
                onClick={() => setSlideIdx(tab.idx)}
                className={
                  slideIdx === tab.idx
                    ? 'px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition bg-[#7BD5C2] text-[#0C2E2A]'
                    : 'px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition bg-[#123B34] text-[#DFEFEA] border border-[#2E8C77]/50 hover:border-[#7BD5C2]'
                }
              >
                {isAr ? tab.ar : tab.en}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* NINE ADVISORY DOMAINS TICKER (Moved upwards per client feedback) */}
      <section className="py-5 surface-mist hairline-bottom overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-2.5 text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#1E6C5D]">
            {isAr
              ? 'تسعة مجالات استشارية · تأثير مترابط'
              : 'NINE ADVISORY DOMAINS · CONNECTED IMPACT'}
          </span>
        </div>
        <div className="marquee-track items-center">
          {[...PRACTICE_DOMAINS, ...PRACTICE_DOMAINS].map((domain, idx) => (
            <React.Fragment key={`${domain.en}-${idx}`}>
              <span className="px-5 py-1.5 text-xs sm:text-sm font-bold text-[#0C2E2A] whitespace-nowrap">
                {isAr ? domain.ar : domain.en}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* BRAND FILM SHOWCASE */}
      <section id="home-video-sec" className="py-20 surface-paper hairline-bottom scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#2E8C77]">
              {isAr ? 'الفيلم التعريفي' : 'BRAND FILM'}
            </div>
            <h2 className="serif-brand text-3xl sm:text-4xl font-bold text-[#0C2E2A]">
              {isAr ? 'لماذا تتفوق النتائج على السيرة الذاتية الجميلة' : 'Why Results Beat Nice CVs'}
            </h2>
          </div>
          <FilmPlayer
            filmNumber={1}
            titleEn="FILM 01 · PROVEN, NOT POLISHED"
            titleAr="فيلم 01 · مُثبَتٌ بالإنجاز، لا بالمظهر"
            duration="0:45"
          />
        </div>
      </section>

      {/* THE SELECTION GAP — EQUATION COMPARISON */}
      <section className="py-20 surface-mist hairline-bottom">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#1E6C5D]">
              {isAr ? 'فجوة الاختيار' : 'THE SELECTION GAP'}
            </div>
            <h2 className="serif-brand text-3xl sm:text-4xl font-bold text-[#0C2E2A]">
              {isAr
                ? 'معظم قرارات التوظيف الاستشاري تعتمد على معلومات محدودة'
                : 'Most Experts Are Chosen on Too Little Proof.'}
            </h2>
            <p className="text-sm text-[#144D43]">
              {isAr
                ? 'أساس غير كافٍ لاختيار مستشار لمشاريع عالية الأهمية والقيمة.'
                : 'Faulty basis for choosing a consultant, even for important, high-value work.'}
            </p>
          </div>

          <div className="space-y-5">
            {/* ROW 1: THE PROBLEM */}
            <div className="surface-dark rounded-3xl p-6 sm:p-8 border border-[#2E8C77]/50 shadow-xl">
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 lg:gap-3">
                <div className="lg:w-36 flex-shrink-0">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9FE7D6]">
                    {isAr ? 'المشكلة' : 'THE PROBLEM'}
                  </span>
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1.15fr] items-center gap-3">
                  <div className="px-4 py-4 rounded-2xl bg-[#123B34] border border-[#2E8C77]/60 text-center">
                    <div className="text-xs sm:text-sm font-semibold text-[#F4FBF9]">
                      {isAr ? 'توصية صديق' : "A Friend's Reference"}
                    </div>
                  </div>

                  <span className="text-center text-xl font-bold text-[#7BD5C2]">+</span>

                  <div className="px-4 py-4 rounded-2xl bg-[#123B34] border border-[#2E8C77]/60 text-center">
                    <div className="text-xs sm:text-sm font-semibold text-[#F4FBF9]">
                      {isAr ? 'سيرة ذاتية منمّقة' : 'Decorated CV / Resume'}
                    </div>
                  </div>

                  <span className="text-center text-xl font-bold text-[#7BD5C2]">+</span>

                  <div className="px-4 py-4 rounded-2xl bg-[#123B34] border border-[#2E8C77]/60 text-center">
                    <div className="text-xs sm:text-sm font-semibold text-[#F4FBF9]">
                      {isAr ? 'اللقاء الأول' : 'First Meeting'}
                    </div>
                  </div>

                  <span className="text-center text-xl font-bold text-[#7BD5C2]">=</span>

                  <div className="px-4 py-4 rounded-2xl bg-[#C94D4D] border border-[#E07070]/60 text-center shadow-md">
                    <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                      {isAr ? 'معلومات محدودة / خطأ مكلف' : 'Limited Information / Costly Mistake'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ROW 2: WITH OPTIMIQ */}
            <div className="surface-dark rounded-3xl p-6 sm:p-8 border border-[#7BD5C2] shadow-2xl">
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 lg:gap-3">
                <div className="lg:w-36 flex-shrink-0">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7BD5C2]">
                    {isAr ? 'مع OPTIMIQ' : 'WITH OPTIMIQ'}
                  </span>
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1.15fr] items-center gap-3">
                  <div className="text-center space-y-1.5">
                    <div className="px-4 py-3.5 rounded-2xl bg-[#123B34] border border-[#2E8C77] text-xs sm:text-sm font-semibold text-[#F4FBF9]">
                      {isAr ? 'خبرة مُتحقق منها' : 'Verified experience'}
                    </div>
                    <div className="text-[11px] text-[#9FE7D6]">
                      {isAr ? 'بدء عمل سريع' : 'Fast onboarding'}
                    </div>
                  </div>

                  <span className="text-center text-xl font-bold text-[#7BD5C2] md:pb-5">+</span>

                  <div className="text-center space-y-1.5">
                    <div className="px-4 py-3.5 rounded-2xl bg-[#123B34] border border-[#2E8C77] text-xs sm:text-sm font-semibold text-[#F4FBF9]">
                      {isAr ? 'كفاءات مُقيَّمة' : 'Assessed competencies'}
                    </div>
                    <div className="text-[11px] text-[#9FE7D6]">
                      {isAr ? 'صفر تخمين' : 'Zero guesswork'}
                    </div>
                  </div>

                  <span className="text-center text-xl font-bold text-[#7BD5C2] md:pb-5">+</span>

                  <div className="text-center space-y-1.5">
                    <div className="px-4 py-3.5 rounded-2xl bg-[#123B34] border border-[#2E8C77] text-xs sm:text-sm font-semibold text-[#F4FBF9]">
                      {isAr ? 'نتائج مشاريع مؤكدة' : 'Confirmed project results'}
                    </div>
                    <div className="text-[11px] text-[#9FE7D6]">
                      {isAr ? 'عائد استثمار متوقع' : 'Predictable ROI'}
                    </div>
                  </div>

                  <span className="text-center text-xl font-bold text-[#7BD5C2] md:pb-5">=</span>

                  <div className="text-center space-y-1.5">
                    <div className="px-4 py-3.5 rounded-2xl bg-[#7BD5C2] text-[#0C2E2A] text-xs sm:text-sm font-extrabold shadow-md">
                      {isAr ? '✓ اختيار واثق ومُثبَت' : '✓ Confident Hire'}
                    </div>
                    <div className="text-[11px] text-[#7BD5C2] font-semibold">
                      {isAr ? 'مُثبَت قبل اللقاء' : 'Proven before you meet'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE CHECKS VERIFICATION */}
      <section className="py-20 surface-paper hairline-bottom">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#2E8C77]">
              {isAr ? 'منهجية التحقق' : 'THREE CHECKS ARCHITECTURE'}
            </div>
            <h2 className="serif-brand text-3xl sm:text-4xl font-bold text-[#0C2E2A]">
              {isAr ? 'كل خبير يمر بثلاثة فحوصات مستقلة' : 'Every Specialist Passes Three Independent Checks'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: isAr ? 'المعرفة التخصصية' : 'Domain Knowledge',
                desc: isAr
                  ? 'تقييم تقني ومنهجي عميق في مجال التخصص الفعلي.'
                  : 'Deep technical and sector evaluation confirming real-world mastery.',
              },
              {
                num: '02',
                title: isAr ? 'السلوك والحكم المهني' : 'Behaviour & Judgement',
                desc: isAr
                  ? 'اختبار كيفية القيادة والتعامل مع أصحاب المصلحة في المواقف الحرجة.'
                  : 'Scenario-tested executive presence, stakeholder alignment, and judgement.',
              },
              {
                num: '03',
                title: isAr ? 'مكالمات العملاء السابقين' : 'Direct Client Calls',
                desc: isAr
                  ? 'التواصل المباشر مع رعاة المشاريع السابقين لتأكيد الأثر والنتائج.'
                  : 'Direct verification with past executive sponsors on delivered outcomes.',
              },
            ].map((item) => (
              <article key={item.num} className="bg-[#DFEFEA]/45 p-7 rounded-3xl border border-[#2E8C77]/35 space-y-3">
                <div className="serif-brand text-3xl font-bold text-[#2E8C77]">{item.num}</div>
                <h3 className="serif-brand text-xl font-bold text-[#0C2E2A]">{item.title}</h3>
                <p className="text-sm text-[#144D43] leading-relaxed">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* THREE AUDIENCE DOORS */}
      <section className="py-20 surface-mist hairline-bottom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#1E6C5D]">
              {isAr ? 'أين مكانك؟' : 'WHERE DO YOU FIT?'}
            </div>
            <h2 className="serif-brand text-3xl sm:text-4xl font-bold text-[#0C2E2A]">
              {isAr ? 'ثلاث بوابات مصممة لاحتياجك' : 'Three Doors Built Around Your Mandate'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#F4FBF9] p-8 rounded-3xl border border-[#2E8C77]/40 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2E8C77]">
                  {isAr ? 'للمؤسسات والعملاء' : 'FOR CLIENTS'}
                </div>
                <h3 className="serif-brand text-2xl font-bold text-[#0C2E2A]">
                  {isAr ? 'أحتاج إلى خبير موثّق' : 'I Need a Proven Expert'}
                </h3>
                <p className="text-sm text-[#144D43]">
                  {isAr
                    ? 'احصل على قائمة مختصرة من المستشارين والخبراء الاستراتيجيين ومديري المشاريع دون تكاليف الشركات الكبرى.'
                    : 'Get shortlisted consultants, strategic advisors, and PMs without big-firm overhead.'}
                </p>
              </div>
              <Link href="/for-clients" className="btn-deep-teal px-6 py-3.5 rounded-xl text-xs text-center">
                {isAr ? 'استكشف مسار العملاء ←' : 'Explore For Clients →'}
              </Link>
            </div>

            <div className="bg-[#F4FBF9] p-8 rounded-3xl border border-[#2E8C77]/40 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2E8C77]">
                  {isAr ? 'للمستشارين والخبراء' : 'FOR CONSULTANTS'}
                </div>
                <h3 className="serif-brand text-2xl font-bold text-[#0C2E2A]">
                  {isAr ? 'أنا مستشار أو مدير مشاريع' : "I'm a Practitioner"}
                </h3>
                <p className="text-sm text-[#144D43]">
                  {isAr
                    ? 'اجعل نتائجك الموثّقة تجلب لك مشاريع أفضل وعملاء عالميين ومسار اعتماد واضح.'
                    : 'Let your verified outcomes bring better mandates, global clients, and clear progression.'}
                </p>
              </div>
              <Link href="/for-consultants" className="btn-deep-teal px-6 py-3.5 rounded-xl text-xs text-center">
                {isAr ? 'استكشف مسار المستشارين ←' : 'Explore For Consultants →'}
              </Link>
            </div>

            <div className="bg-[#F4FBF9] p-8 rounded-3xl border border-[#2E8C77]/40 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2E8C77]">
                  {isAr ? 'لشركات الاستشارات' : 'FOR CONSULTING FIRMS'}
                </div>
                <h3 className="serif-brand text-2xl font-bold text-[#0C2E2A]">
                  {isAr ? 'أدير شركة استشارات' : 'I Run a Consulting Firm'}
                </h3>
                <p className="text-sm text-[#144D43]">
                  {isAr
                    ? 'وسّع طاقتك الاستيعابية واربح مناقصات أكبر مع خبراء معتمدين عند الحاجة.'
                    : 'Win larger mandates and scale delivery on demand with zero extra permanent payroll.'}
                </p>
              </div>
              <Link href="/for-consulting-firms" className="btn-deep-teal px-6 py-3.5 rounded-xl text-xs text-center">
                {isAr ? 'استكشف مسار الشركات ←' : 'Explore For Firms →'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING BAND */}
      <section className="py-20 surface-dark text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <h2 className="serif-brand text-3xl sm:text-5xl font-bold text-[#F4FBF9]">
            {isAr ? 'نتائج حقيقية. خبراء مُثبَتون.' : 'Real Results. Verified Practitioners.'}
          </h2>
          <p className="text-base text-[#DFEFEA]">
            {isAr
              ? 'ابدأ رحلتك اليوم سواء كنت تبحث عن خبير، أو تنضم كاستشاري، أو توسّع أعمال شركتك.'
              : 'Start today — whether you are commissioning a critical project, joining as a practitioner, or scaling your consulting firm.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link href="/for-clients" className="btn-mint px-7 py-4 rounded-xl text-sm">
              {isAr ? 'شاركنا متطلبات مشروعك' : 'Share a Requirement'}
            </Link>
            <Link href="/certified" className="btn-outline-mint px-7 py-4 rounded-xl text-sm">
              {isAr ? 'تعرّف على اعتماد OptimIQ' : 'Explore OptimIQ Certified'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
