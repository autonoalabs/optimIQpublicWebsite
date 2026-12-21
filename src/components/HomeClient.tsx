'use client';

import React from 'react';
import Link from 'next/link';
import { HeroVideoSection, type HeroTextSlide } from './HeroVideoSection';
import { FaqSection } from './FaqSection';
import { useLanguage } from '@/context/LanguageContext';

const HOME_SLIDES: Record<'en' | 'ar', HeroTextSlide[]> = {
  en: [
    {
      eyebrow: 'OPTIMIQ CONSULTUS',
      headline: 'Proven, Not Polished.',
      sub: 'Real results beat a nice-looking CV. Every time.',
      ctaText: 'Explore OptimIQ Certified',
      ctaHref: '/certified',
    },
    {
      eyebrow: 'FOR ORGANIZATIONS & BOARDS',
      headline: 'The Right Expert. Without the Big-Firm Bill.',
      sub: 'Seasoned consultants, advisors and project managers, already verified.',
      ctaText: 'Find Your Expert',
      ctaHref: '/for-clients',
    },
    {
      eyebrow: 'FOR CONSULTANTS, ADVISORS & PMs',
      headline: 'Your Results Speak First.',
      sub: 'Better projects. Global clients. A clear path up.',
      ctaText: 'Apply in 2 Minutes',
      ctaHref: '/for-consultants',
    },
    {
      eyebrow: 'FOR BOUTIQUE & MID-SIZE FIRMS',
      headline: 'Grow Bigger. Without Hiring More.',
      sub: 'The right clients, and verified experts when you need them.',
      ctaText: 'Register Your Firm',
      ctaHref: '/for-consulting-firms',
    },
  ],
  ar: [
    {
      eyebrow: 'أوبتيم آي كيو كونسلتس',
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

  return (
    <div className="fade-enter">
      {/* HERO MASTHEAD — SLIDING TEXT (5-COL) + SINGLE STATIC VIDEO (7-COL) */}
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
      />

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

      {/* FAQ */}
      <FaqSection pageKey="home" surfaceClass="surface-mist" />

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
