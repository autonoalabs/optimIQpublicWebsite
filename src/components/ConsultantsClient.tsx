'use client';

import React, { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { FilmPlayer } from './FilmPlayer';
import { ConsultantCalculator } from './Calculators';
import { HeroSplitSlider, type HeroSlideItem } from './HeroSplitSlider';
import { useLanguage } from '@/context/LanguageContext';
import { MEMBERS_PORTAL_LOGIN_URL } from '@/lib/seo';

const CONS_SLIDES: Record<'en' | 'ar', HeroSlideItem[]> = {
  en: [
    {
      eyebrow: 'FOR PRACTITIONERS · THE PROBLEM',
      headline: 'Great Work. Not Enough Projects?',
      sub: 'Too often, a famous logo beats real results.',
      ctaText: 'See How That Changes',
      action: 'next',
      image: '/images/hero/hero-3-consultants.jpg',
      imageAlt: 'Modern dark-teal glass advisory suite representing merit-first practitioner opportunities',
      badge: 'MERIT OVER LOGOS',
      captionTitle: 'Verified Delivery Beats Famous Brand Names',
      captionMeta: 'Putting independent and regional specialists first',
    },
    {
      eyebrow: 'FOR PRACTITIONERS · THE STANDARD',
      headline: 'Your Results Speak First.',
      sub: 'Global firm, small firm or independent: one standard for all.',
      ctaText: 'Apply in 2 Minutes',
      action: 'form',
      image: '/images/hero/hero-1-proven.jpg',
      imageAlt: 'Executive in tailored suit representing OptimIQ Certified practitioner standing',
      badge: 'ONE CREDENTIAL FOR ALL',
      captionTitle: 'Associate · Professional · Senior · Principal',
      captionMeta: 'Earn your OptimIQ Certified tier once and let mandates find you',
    },
    {
      eyebrow: 'FOR PRACTITIONERS · THE REWARD',
      headline: 'Better Projects. Global Clients. A Clear Path Up.',
      sub: 'Work with international experts and grow from Associate upward.',
      ctaText: 'See What You Could Earn',
      action: 'calc',
      image: '/images/hero/hero-2-clients.jpg',
      imageAlt: 'GCC financial district skyline at dusk representing global executive mandates',
      badge: 'ILLUSTRATIVE ANNUAL UPSIDE',
      captionTitle: '+$30K – $40K Projected Annual Earnings Upside',
      captionMeta: 'With 30–40 extra matched project days per year',
    },
  ],
  ar: [
    {
      eyebrow: 'للمستشارين والخبراء · المشكلة',
      headline: 'إنجازات متميزة.. ولكن مشاريع أقل مما تستحق؟',
      sub: 'في كثير من الأحيان، يتغلب الشعار الشهير على النتائج الحقيقية.',
      ctaText: 'اكتشف كيف يتغير ذلك',
      action: 'next',
      image: '/images/hero/hero-3-consultants.jpg',
      imageAlt: 'مكتب استشاري زجاجي حديث يرمز إلى الكفاءة المهنية',
      badge: 'الكفاءة فوق الشعارات',
      captionTitle: 'الإنجاز الموثّق يتفوق على الأسماء الكبرى',
      captionMeta: 'في OptimIQ نضع نتائجك الفعلية أولاً',
    },
    {
      eyebrow: 'للمستشارين والخبراء · المعيار الموحد',
      headline: 'نتائجك تتحدث أولاً.',
      sub: 'سواء كنت من شركة عالمية أو محلية أو مستقلاً: معيار واحد للجميع.',
      ctaText: 'قدّم طلبك في دقيقتين',
      action: 'form',
      image: '/images/hero/hero-1-proven.jpg',
      imageAlt: 'مستشار تنفيذي يرمز إلى معيار اعتماد OptimIQ الموحد',
      badge: 'اعتماد مهني واحد للجميع',
      captionTitle: 'مشارك · محترف · ممارس أول · مستشار رئيسي',
      captionMeta: 'احصل على اعتمادك مرة واحدة ودع المشاريع تصل إليك',
    },
    {
      eyebrow: 'للمستشارين والخبراء · العائد المهني',
      headline: 'مشاريع أفضل. عملاء عالميون. مسار واضح للارتقاء.',
      sub: 'اعمل ضمن فرق دولية متكاملة وارتقِ في مسارك المهني.',
      ctaText: 'احسب دخلك الإضافي المحتمل',
      action: 'calc',
      image: '/images/hero/hero-2-clients.jpg',
      imageAlt: 'أفق الحي المالي في الخليج وقت الغسق يرمز إلى المشاريع العالمية',
      badge: 'العائد السنوي الإضافي التقديري',
      captionTitle: '+$30K – $40K عائد سنوي إضافي متوقع',
      captionMeta: 'مع 30 إلى 40 يوم عمل إضافي سنوياً',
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
      {/* HERO IMAGE SLIDER */}
      <HeroSplitSlider
        slides={CONS_SLIDES[lang]}
        onSlideAction={handleSlideAction}
        secondaryCta={{
          label: isAr ? 'حاسبة العوائد' : 'Earnings Calculator',
          href: '#expert-calc-sec',
        }}
        tabs={[
          { idx: 0, label: isAr ? '01 · المشكلة' : '01 · The Problem' },
          { idx: 1, label: isAr ? '02 · المعيار' : '02 · The Standard' },
          { idx: 2, label: isAr ? '03 · العائد' : '03 · The Reward' },
        ]}
      />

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

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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

              {errorMsg && (
                <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-900 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              <div className="pt-3">
                <div className="flex flex-wrap items-center justify-between gap-4">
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
                  <span className="text-xs text-[#144D43]">
                    {isAr ? 'مسجّل مسبقاً؟ ' : 'Already registered? '}
                    <a href={MEMBERS_PORTAL_LOGIN_URL} className="text-[#0C2E2A] font-bold underline">
                      {isAr ? 'دخول بوابة الأعضاء' : 'Members Portal Login'}
                    </a>
                  </span>
                </div>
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
