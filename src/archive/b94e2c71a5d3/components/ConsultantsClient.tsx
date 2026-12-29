'use client';

import React, { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Loader2 } from 'lucide-react';
import { ConsultantCalculator } from './Calculators';
import { HeroVideoSection, type HeroTextSlide } from './HeroVideoSection';
import { WorkflowNodeGraph } from './WorkflowNodeGraph';
import {
  EngagementTypesStrip,
  FiveStepJourneyRail,
  ThreeRolesStrip,
} from './BlueprintInfographics';
import { FaqSection } from './FaqSection';
import { EditorialReveal } from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';

/** Exact Blueprint Part C — For Consultants 3-slide hero (manual-only). */
const CONS_SLIDES: Record<'en' | 'ar', HeroTextSlide[]> = {
  en: [
    {
      eyebrow: 'For Consultants, Advisors & PMs',
      headline: "Brilliant Work Shouldn't Need",
      headlineItalic: 'a Famous Logo.',
      sub: 'Too many capable professionals are overlooked for lack of a big-brand employer or network.',
      ctaText: 'See How That Changes',
      action: 'next',
    },
    {
      eyebrow: 'One Standard for Everyone',
      headline: 'Be Recognized for What',
      headlineItalic: "You've Actually Delivered.",
      sub: 'Global firm, boutique or independent: the same evaluation applies to all.',
      ctaText: 'Apply in 2 Minutes',
      action: 'form',
    },
    {
      eyebrow: 'Premium Mandates',
      headline: 'Stop Chasing Clients.',
      headlineItalic: 'Let the Right Ones Find You.',
      sub: 'Engagements across the GCC, Europe and Asia-Pacific, some never advertised publicly.',
      ctaText: 'See Where OptimIQ Could Take You',
      action: 'calc',
    },
  ],
  ar: [
    {
      eyebrow: 'للمستشارين والخبراء الاستراتيجيين ومديري المشاريع',
      headline: 'العمل المتميز لا يحتاج إلى شعار شهير.',
      sub: 'كثير من الكفاءات المتميزة تُغفَل بسبب غياب اسم شركة كبرى أو شبكة معارف.',
      ctaText: 'اكتشف كيف يتغير ذلك',
      action: 'next',
    },
    {
      eyebrow: 'معيار واحد للجميع',
      headline: 'احصل على التقدير بناءً على ما أنجزته فعلياً.',
      sub: 'شركة عالمية أو متخصصة أو مستقل: يخضع الجميع لنفس التقييم المستقل.',
      ctaText: 'قدّم طلبك في دقيقتين',
      action: 'form',
    },
    {
      eyebrow: 'مشاريع منتقاة',
      headline: 'توقّف عن ملاحقة العملاء، ودع العملاء المناسبين يجدونك.',
      sub: 'فرص استشارية عبر الخليج وأوروبا وآسيا والمحيط الهادئ، بعضها غير معلن للعامة.',
      ctaText: 'اكتشف إلى أين يمكنك الوصول',
      action: 'calc',
    },
  ],
};

const DOMAINS = [
  'Strategy & Growth',
  'Revenue Enhancement',
  'Customer & Market Experience',
  'Digital Transformation',
  'AI & Emerging Tech',
  'Supply Chain & ESG',
  'Finance & Operations',
  'Talent & Manpower',
  'People, L&D & Culture',
];

export function ConsultantsClient() {
  const { lang, isAr } = useLanguage();
  const membersLoginUrl = useMembersPortalLoginUrl();
  const router = useRouter();

  const [profile, setProfile] = useState({ level: 'Senior Practitioner', upside: '+$30K – $40K' });
  const handleCalcChange = useCallback((data: { level: string; upside: string }) => {
    setProfile(data);
  }, []);

  const [roleType, setRoleType] = useState('Consultant');
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experienceYears, setExperienceYears] = useState('10–15 years');
  const [mainDomain, setMainDomain] = useState('Strategy & Growth');
  const [profileUrl, setProfileUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [websiteHp, setWebsiteHp] = useState('');
  const [formLoadedAt] = useState(() => Date.now());

  const scrollToForm = () =>
    document.getElementById('consultant-app-form')?.scrollIntoView({ behavior: 'smooth' });

  const handleSlideAction = (action: 'next' | 'form' | 'calc', goNext: () => void) => {
    if (action === 'next') goNext();
    else if (action === 'form') scrollToForm();
    else document.getElementById('expert-calc-sec')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!fullName.trim() || !workEmail.trim() || !phone.trim() || !profileUrl.trim()) {
      setErrorMsg(
        isAr ? 'يرجى تعبئة جميع الحقول المطلوبة (*).' : 'Please complete all required fields (*).'
      );
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'consultant',
          roleType,
          fullName,
          workEmail,
          phone,
          experienceYears,
          mainDomain,
          profileUrl,
          startingTier: profile.level,
          estimatedUpside: profile.upside,
          language: lang,
          websiteHp,
          formLoadedAt,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Unable to submit right now.');
        setSubmitting(false);
        return;
      }
      router.push('/b94e2c71a5d3/thank-you?type=consultant');
    } catch {
      setErrorMsg('Network error while submitting. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="fade-enter">
      {/* 1 · HERO */}
      <HeroVideoSection
        slides={CONS_SLIDES[lang]}
        onSlideAction={handleSlideAction}
        secondaryCta={{
          label: isAr ? 'حاسبة العوائد' : 'Earnings Pathway',
          href: '#expert-calc-sec',
        }}
        filmNumber={3}
        videoTitleEn="FILM 03 · FOR CONSULTANTS"
        videoTitleAr="فيلم 03 · للمستشارين"
        duration="1:15"
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      {/* 2 · FILM 3 TAKEAWAYS */}
      <section className="py-12 surface-dark border-b border-[#7BD5C2]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <h2 className="serif-brand text-2xl sm:text-3xl text-[#F5F7F5] font-normal">
            {isAr ? 'تقييم عادل. وفرص أفضل.' : 'Fair Evaluation. Better Opportunities.'}
          </h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[13px] text-[#C6DCD5]">
            {[
              isAr ? 'نتائجك أهم من اسم شركتك السابقة' : "Your results count more than your employer's name",
              isAr ? 'تصنيف موثّق يدعم أجرك المهني' : 'A verified standing that supports your rate',
              isAr ? 'مشاريع غير معلنة للعامة' : 'Mandates that are not advertised publicly',
            ].map((pt) => (
              <span key={pt} className="inline-flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#7BD5C2] flex-shrink-0" />
                <span>{pt}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3 · CHOOSE YOUR PATH (3 roles — pre-fills form) */}
      <ThreeRolesStrip
        mode="consultants"
        onPickRole={(val) => {
          setRoleType(val);
          scrollToForm();
        }}
      />

      {/* 4 · 5-STEP JOURNEY */}
      <FiveStepJourneyRail />

      {/* 5 · EARNINGS PATHWAY CALCULATOR */}
      <section id="expert-calc-sec" className="py-20 lg:py-24 surface-paper scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <EditorialReveal className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'مسار العوائد' : 'Earnings Pathway'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.08] font-normal text-[#061A17]">
              {isAr ? 'إلى أين يمكن أن تأخذك OptimIQ؟' : 'Where Could OptimIQ Take You?'}
            </h2>
          </EditorialReveal>
          <ConsultantCalculator onChange={handleCalcChange} />
        </div>
      </section>

      {/* 6 · LIVE BRANCHING WORKFLOW */}
      <WorkflowNodeGraph domain="consultants" id="consultant-workflow" />

      {/* 7 · ENGAGEMENT TYPES */}
      <EngagementTypesStrip />

      {/* 8 · QUICK APPLICATION (STAGE 1) */}
      <section id="consultant-app-form" className="py-20 lg:py-28 surface-paper scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <EditorialReveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'التقديم السريع' : 'Quick Application'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'قدّم طلبك في دقيقتين.' : 'Apply in 2 Minutes.'}
            </h2>
            <p className="text-[15px] text-[#47615A] leading-[1.72]">
              {isAr
                ? 'نؤكد بريدك الإلكتروني وهاتفك، ثم تكمل ملفك الكامل في بوابة الأعضاء بالسرعة التي تناسبك.'
                : 'We verify your email and phone, then you complete your full profile in the portal at your own pace.'}
            </p>
            <div className="pt-6 border-t border-[#C6D4CE] space-y-3 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="mono-label text-[10px] text-[#1E6C5D]">
                  {isAr ? 'ملف الحاسبة المرفق' : 'Attached Profile'}
                </span>
                <span className="mono-label text-[10px] text-[#061A17]">✓ {isAr ? 'جاهز' : 'Ready'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#DCE5E1]">
                <span className="text-[#47615A]">{isAr ? 'المستوى المبدئي' : 'Starting Tier'}</span>
                <strong className="text-[#061A17]">{profile.level}</strong>
              </div>
              <div className="flex justify-between py-2 border-b border-[#DCE5E1]">
                <span className="text-[#47615A]">{isAr ? 'العائد التقديري' : 'Est. Upside'}</span>
                <strong className="text-[#1E6C5D] tabular-nums" dir="ltr">
                  {profile.upside}
                </strong>
              </div>
            </div>
          </EditorialReveal>

          <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-8" noValidate>
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="cons-website-hp">Company Website</label>
              <input
                id="cons-website-hp"
                name="websiteHp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteHp}
                onChange={(e) => setWebsiteHp(e.target.value)}
              />
            </div>

            <div className="space-y-2.5">
              <span className="block mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'أتقدم بصفة *' : "I'm applying as *"}
              </span>
              <div
                className="flex flex-wrap gap-x-7 gap-y-2 border-b border-[#B8C8C2]"
                role="group"
                aria-label={isAr ? 'أتقدم بصفة' : "I'm applying as"}
              >
                {['Consultant', 'Strategic Advisor', 'Project Manager'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRoleType(r)}
                    className={`pb-3 text-[13px] sm:text-[14px] transition-colors border-b-2 -mb-px ${
                      roleType === r
                        ? 'border-[#061A17] text-[#061A17] font-semibold'
                        : 'border-transparent text-[#47615A] hover:text-[#061A17]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="cons-full-name" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'الاسم الكامل *' : 'Full name *'}
                </label>
                <input
                  id="cons-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="cons-work-email" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'البريد الإلكتروني للعمل *' : 'Work email *'}
                </label>
                <input
                  id="cons-work-email"
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="editorial-input"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="cons-phone" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                </label>
                <input
                  id="cons-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+966 / +971 / +91 ..."
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="cons-experience" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'سنوات الخبرة *' : 'Years of experience *'}
                </label>
                <select
                  id="cons-experience"
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(e.target.value)}
                  className="editorial-input"
                >
                  <option>5–10 years</option>
                  <option>10–15 years</option>
                  <option>15–20 years</option>
                  <option>20+ years</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="cons-domain" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'التخصص الرئيسي *' : 'Primary expertise *'}
                </label>
                <select
                  id="cons-domain"
                  value={mainDomain}
                  onChange={(e) => setMainDomain(e.target.value)}
                  className="editorial-input"
                >
                  {DOMAINS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="cons-profile-url" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'رابط LinkedIn أو السيرة الذاتية *' : 'LinkedIn URL or CV *'}
                </label>
                <input
                  id="cons-profile-url"
                  type="text"
                  required
                  value={profileUrl}
                  onChange={(e) => setProfileUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/..."
                  className="editorial-input"
                />
              </div>
            </div>

            {errorMsg && (
              <div role="alert" className="py-3 border-b border-red-400 text-red-900 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            <div className="pt-2 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className="btn-deep-teal rounded-[2px] px-8 py-4 text-[13px] disabled:opacity-60 inline-flex items-center gap-2"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>
                    {submitting
                      ? isAr
                        ? 'جارٍ الإرسال...'
                        : 'Submitting...'
                      : isAr
                        ? 'ابدأ طلبي'
                        : 'Start My Application'}
                  </span>
                </button>
                <span className="text-[13px] text-[#47615A]">
                  {isAr ? 'مسجّل مسبقاً؟ ' : 'Already registered? '}
                  <a
                    href={membersLoginUrl}
                    className="text-[#061A17] font-semibold underline underline-offset-4"
                  >
                    {isAr ? 'دخول بوابة الأعضاء' : 'Members Portal Login'}
                  </a>
                </span>
              </div>
              <p className="text-[12px] text-[#47615A]">
                {isAr
                  ? 'يبقى ملفك خاصاً، ولا يُعرض على أي عميل إلا عند مطابقة مشروع محدد.'
                  : 'Your profile stays private. It is shown to a client only when a specific mandate matches.'}
              </p>
            </div>
          </form>
        </div>
      </section>

      {/* 9 · FAQ */}
      <FaqSection pageKey="consultants" surfaceClass="bg-[#E6ECE9]" />
    </div>
  );
}
