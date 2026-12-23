'use client';

import React, { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { ConsultantCalculator } from './Calculators';
import { HeroVideoSection, type HeroTextSlide } from './HeroVideoSection';
import { BenefitFlowSection } from './BenefitFlowSection';
import { FaqSection } from './FaqSection';
import { EditorialReveal } from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';

const CONS_SLIDES: Record<'en' | 'ar', HeroTextSlide[]> = {
  en: [
    {
      eyebrow: 'For Practitioners · The Problem',
      headline: 'Great Work.',
      headlineItalic: 'Not Enough Projects?',
      sub: 'Too often, a familiar logo beats real delivered results.',
      ctaText: 'See How That Changes',
      action: 'next',
    },
    {
      eyebrow: 'For Practitioners · The Standard',
      headline: 'Your Results',
      headlineItalic: 'Speak First.',
      sub: 'Global firm, boutique, or independent: one meritocratic standard for all.',
      ctaText: 'Apply in 2 Minutes',
      action: 'form',
    },
    {
      eyebrow: 'For Practitioners · The Reward',
      headline: 'Better Projects.',
      headlineItalic: 'A Clear Path Up.',
      sub: 'Work alongside international specialists and advance from Associate to Principal.',
      ctaText: 'See What You Could Earn',
      action: 'calc',
    },
  ],
  ar: [
    {
      eyebrow: 'للمستشارين والخبراء · المشكلة',
      headline: 'إنجازات متميزة.. ولكن مشاريع أقل مما تستحق؟',
      sub: 'في كثير من الأحيان، يتغلب الشعار الشهير على النتائج الحقيقية.',
      ctaText: 'اكتشف كيف يتغير ذلك',
      action: 'next',
    },
    {
      eyebrow: 'للمستشارين والخبراء · المعيار الموحد',
      headline: 'نتائجك تتحدث أولاً.',
      sub: 'سواء كنت من شركة عالمية أو محلية أو مستقلاً: معيار واحد للجميع.',
      ctaText: 'قدّم طلبك في دقيقتين',
      action: 'form',
    },
    {
      eyebrow: 'للمستشارين والخبراء · العائد المهني',
      headline: 'مشاريع أفضل. عملاء عالميون. مسار واضح للارتقاء.',
      sub: 'اعمل ضمن فرق دولية متكاملة وارتقِ في مسارك المهني.',
      ctaText: 'احسب دخلك الإضافي المحتمل',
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

  const handleSlideAction = (action: 'next' | 'form' | 'calc', goNext: () => void) => {
    if (action === 'next') goNext();
    else if (action === 'form') {
      document.getElementById('consultant-app-form')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      document.getElementById('expert-calc-sec')?.scrollIntoView({ behavior: 'smooth' });
    }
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
      router.push('/thank-you?type=consultant');
    } catch {
      setErrorMsg('Network error while submitting. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="fade-enter">
      <HeroVideoSection
        slides={CONS_SLIDES[lang]}
        onSlideAction={handleSlideAction}
        secondaryCta={{
          label: isAr ? 'حاسبة العوائد' : 'Earnings Calculator',
          href: '#expert-calc-sec',
        }}
        filmNumber={3}
        videoTitleEn="FILM 03 · FOR CONSULTANTS & ADVISORS"
        videoTitleAr="فيلم 03 · للمستشارين والخبراء"
        duration="1:00"
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      <section id="expert-calc-sec" className="py-24 lg:py-28 bg-[#E6ECE9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'حاسبة عوائد الخبراء' : 'Practitioner Earnings Calculator'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.9rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'احسب دخلك الإضافي ومستوى اعتمادك.' : 'Estimate your tier'}{' '}
              {!isAr && <em className="italic text-[#1E6C5D]">&amp; annual upside.</em>}
            </h2>
          </EditorialReveal>
          <ConsultantCalculator onChange={handleCalcChange} />
        </div>
      </section>

      {/* ANIMATED CONSULTANT BENEFITS FLOW */}
      <BenefitFlowSection domain="consultants" id="consultant-flow" />

      {/* Open editorial intake layout — zero box wrapper */}
      <section id="consultant-app-form" className="py-24 lg:py-32 surface-paper scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <EditorialReveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'طلب الانضمام' : 'Practitioner Intake'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'ابدأ طلب الانضمام' : 'Start Your Application'}
            </h2>
            <p className="text-[15px] text-[#47615A] leading-[1.72]">
              {isAr
                ? 'أكمل ملفك التفصيلي لاحقاً بالسرعة التي تناسبك.'
                : 'Complete your full CTQ profile inside the portal at your own pace. Strictly confidential.'}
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
                  placeholder="+971 / +966 / +91 ..."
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
                  {isAr ? 'التخصص الرئيسي *' : 'Main domain *'}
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
                  {isAr ? 'رابط LinkedIn أو السيرة الذاتية *' : 'LinkedIn URL or CV link *'}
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
                  ? 'يبقى ملفك سرياً تماماً حتى يتطابق مع مشروع مناسب.'
                  : 'Your profile stays strictly confidential until a project matches.'}
              </p>
            </div>
          </form>
        </div>
      </section>

      <FaqSection pageKey="consultants" surfaceClass="bg-[#E6ECE9]" />
    </div>
  );
}
