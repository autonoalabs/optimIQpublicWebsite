'use client';

import React, { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { FilmPlayer } from './FilmPlayer';
import { ConsultantCalculator } from './Calculators';
import { useLanguage } from '@/context/LanguageContext';

const CONS_SLIDES = {
  en: [
    {
      eyebrow: 'FOR PRACTITIONERS · THE PROBLEM',
      headline: 'Great Work. Not Enough Projects?',
      sub: 'Too often, a famous logo beats real results.',
      ctaText: 'See How That Changes',
      action: 'next' as const,
      boxTitle: 'MERIT OVER LOGOS',
      boxBody: 'When organizations hire on brand names alone, seasoned independent practitioners get overlooked. OptimIQ puts verified delivery first.',
    },
    {
      eyebrow: 'FOR PRACTITIONERS · THE STANDARD',
      headline: 'Your Results Speak First.',
      sub: 'Global firm, small firm or independent: one standard for all.',
      ctaText: 'Apply in 2 Minutes',
      action: 'form' as const,
      boxTitle: 'ONE CREDENTIAL FOR ALL',
      boxBody: 'Earn your OptimIQ Certified tier once — Associate, Professional, Senior Practitioner, or Principal — and let pre-scoped mandates find you.',
    },
    {
      eyebrow: 'FOR PRACTITIONERS · THE REWARD',
      headline: 'Better Projects. Global Clients. A Clear Path Up.',
      sub: 'Work with international experts and grow from Associate upward.',
      ctaText: 'See What You Could Earn',
      action: 'calc' as const,
      boxTitle: 'ILLUSTRATIVE ANNUAL UPSIDE',
      boxBody: '+$30K – $40K with 30–40 extra matched project days per year.',
    },
  ],
  ar: [
    {
      eyebrow: 'للمستشارين والخبراء · المشكلة',
      headline: 'إنجازات متميزة.. ولكن مشاريع أقل مما تستحق؟',
      sub: 'في كثير من الأحيان، يتغلب الشعار الشهير على النتائج الحقيقية.',
      ctaText: 'اكتشف كيف يتغير ذلك',
      action: 'next' as const,
      boxTitle: 'الكفاءة فوق الشعارات',
      boxBody: 'في OptimIQ نضع الإنجاز الموثّق أولاً بعيداً عن الاعتماد على أسماء الشركات الكبرى فقط.',
    },
    {
      eyebrow: 'للمستشارين والخبراء · المعيار الموحد',
      headline: 'نتائجك تتحدث أولاً.',
      sub: 'سواء كنت من شركة عالمية أو محلية أو مستقلاً: معيار واحد للجميع.',
      ctaText: 'قدّم طلبك في دقيقتين',
      action: 'form' as const,
      boxTitle: 'اعتماد مهني واحد للجميع',
      boxBody: 'احصل على مستوى اعتماد OptimIQ مرة واحدة ودع المشاريع المناسبة تصل إليك.',
    },
    {
      eyebrow: 'للمستشارين والخبراء · العائد المهني',
      headline: 'مشاريع أفضل. عملاء عالميون. مسار واضح للارتقاء.',
      sub: 'اعمل ضمن فرق دولية متكاملة وارتقِ في مسارك المهني.',
      ctaText: 'احسب دخلك الإضافي المحتمل',
      action: 'calc' as const,
      boxTitle: 'العائد السنوي الإضافي التقديري',
      boxBody: '+$30K – $40K مع 30 إلى 40 يوم عمل إضافي سنوياً.',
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
  const router = useRouter();
  const [slideIdx, setSlideIdx] = useState(0);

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

  const slide = CONS_SLIDES[lang][slideIdx];

  const handleSlideCta = () => {
    if (slide.action === 'next') setSlideIdx(1);
    else if (slide.action === 'form') {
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
      {/* HERO */}
      <section className="surface-dark py-16 lg:py-20 hairline-bottom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#7BD5C2]">
                {slide.eyebrow}
              </div>
              <h1 className="serif-brand text-4xl sm:text-5xl font-bold text-[#F4FBF9]">
                {slide.headline}
              </h1>
              <p className="text-base sm:text-lg text-[#DFEFEA] max-w-xl">{slide.sub}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button type="button" onClick={handleSlideCta} className="btn-mint px-7 py-3.5 rounded-xl text-sm">
                  {slide.ctaText}
                </button>
                <a href="#expert-calc-sec" className="btn-outline-mint px-6 py-3.5 rounded-xl text-sm">
                  {isAr ? 'حاسبة العوائد' : 'Earnings Calculator'}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#123B34] border border-[#2E8C77] rounded-3xl p-7 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#7BD5C2]">
                {slide.boxTitle}
              </div>
              <p className="text-sm text-[#F4FBF9] leading-relaxed">{slide.boxBody}</p>
              <div className="flex gap-2 pt-2">
                {[0, 1, 2].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    className={
                      slideIdx === idx
                        ? 'px-4 py-2 rounded-xl text-xs font-bold bg-[#7BD5C2] text-[#0C2E2A]'
                        : 'px-4 py-2 rounded-xl text-xs font-semibold bg-[#0C2E2A] text-[#DFEFEA] border border-[#2E8C77]/50'
                    }
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILM 3 */}
      <section className="py-16 surface-paper hairline-bottom">
        <div className="max-w-5xl mx-auto px-4 space-y-6">
          <div className="text-center space-y-2">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#2E8C77]">
              {isAr ? 'فيلم المستشارين' : 'PRACTITIONER FILM'}
            </div>
            <h2 className="serif-brand text-3xl font-bold text-[#0C2E2A]">
              {isAr ? 'نتائجك تتحدث أولاً' : 'Your Results Speak First'}
            </h2>
          </div>
          <FilmPlayer
            filmNumber={3}
            titleEn="FILM 03 · FOR CONSULTANTS & ADVISORS"
            titleAr="فيلم 03 · للمستشارين والخبراء"
            duration="1:00"
          />
        </div>
      </section>

      {/* CALCULATOR */}
      <section id="expert-calc-sec" className="py-20 surface-mist hairline-bottom scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#1E6C5D]">
              {isAr ? 'حاسبة عوائد الخبراء' : 'PRACTITIONER EARNINGS CALCULATOR'}
            </div>
            <h2 className="serif-brand text-3xl sm:text-4xl font-bold text-[#0C2E2A]">
              {isAr ? 'احسب دخلك الإضافي ومستوى اعتمادك' : 'Estimate Your Tier & Annual Upside'}
            </h2>
          </div>
          <ConsultantCalculator onChange={handleCalcChange} />
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section id="consultant-app-form" className="py-20 surface-paper scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-[#DFEFEA]/40 rounded-3xl p-8 sm:p-10 border border-[#2E8C77]/40 shadow-lg">
            <h2 className="serif-brand text-3xl font-bold text-[#0C2E2A]">
              {isAr ? 'ابدأ طلب الانضمام' : 'Start Your Application'}
            </h2>
            <p className="text-sm text-[#144D43] mt-1 mb-6">
              {isAr ? 'أكمل ملفك التفصيلي لاحقاً بالسرعة التي تناسبك.' : 'Finish your full profile later, at your own pace.'}
            </p>

            <div className="mb-6 p-4 rounded-xl bg-[#0C2E2A] text-[#F4FBF9] text-xs flex flex-wrap justify-between items-center gap-2">
              <span>
                <strong className="text-[#7BD5C2]">
                  {isAr ? 'ملف الحاسبة المرفق:' : 'Calculator Profile Attached:'}
                </strong>{' '}
                {isAr ? 'المستوى المبدئي' : 'Starting Tier'}{' '}
                <span className="font-bold text-[#7BD5C2]">{profile.level}</span> ·{' '}
                {isAr ? 'العائد التقديري' : 'Est. Upside'}{' '}
                <span className="font-bold">{profile.upside}</span>
              </span>
              <span className="text-[#7BD5C2] font-bold">✓ {isAr ? 'جاهز' : 'Ready'}</span>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-900 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <span className="block text-xs font-bold uppercase text-[#0C2E2A] mb-2">
                  {isAr ? 'أتقدم بصفة *' : "I'm applying as *"}
                </span>
                <div className="flex flex-wrap gap-2" role="group" aria-label={isAr ? 'أتقدم بصفة' : "I'm applying as"}>
                  {['Consultant', 'Strategic Advisor', 'Project Manager'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRoleType(r)}
                      className={
                        roleType === r
                          ? 'px-4 py-2 rounded-full text-xs font-bold bg-[#0C2E2A] text-[#F4FBF9]'
                          : 'px-4 py-2 rounded-full text-xs font-semibold bg-[#F4FBF9] border border-[#2E8C77]/50 text-[#0C2E2A]'
                      }
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cons-full-name" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'الاسم الكامل *' : 'Full name *'}
                  </label>
                  <input
                    id="cons-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-white text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="cons-work-email" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'البريد الإلكتروني للعمل *' : 'Work email *'}
                  </label>
                  <input
                    id="cons-work-email"
                    type="email"
                    required
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-white text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cons-phone" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                  </label>
                  <input
                    id="cons-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+971 / +966 / +91 ..."
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-white text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="cons-experience" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'سنوات الخبرة *' : 'Years of experience *'}
                  </label>
                  <select
                    id="cons-experience"
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-white text-sm"
                  >
                    <option>5–10 years</option>
                    <option>10–15 years</option>
                    <option>15–20 years</option>
                    <option>20+ years</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cons-domain" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'التخصص الرئيسي *' : 'Main domain *'}
                  </label>
                  <select
                    id="cons-domain"
                    value={mainDomain}
                    onChange={(e) => setMainDomain(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-white text-sm"
                  >
                    {DOMAINS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="cons-profile-url" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'رابط LinkedIn أو السيرة الذاتية *' : 'LinkedIn URL or CV link *'}
                  </label>
                  <input
                    id="cons-profile-url"
                    type="text"
                    required
                    value={profileUrl}
                    onChange={(e) => setProfileUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-white text-sm"
                  />
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className="btn-deep-teal px-7 py-4 rounded-xl text-sm disabled:opacity-60 inline-flex items-center gap-2"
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
                <p className="text-xs text-[#144D43] mt-2">
                  {isAr
                    ? 'يبقى ملفك سرياً تماماً حتى يتطابق مع مشروع مناسب.'
                    : 'Your profile stays strictly confidential until a project matches.'}
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
