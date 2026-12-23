'use client';

import React, { useCallback, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Loader2 } from 'lucide-react';
import { ClientCalculator } from './Calculators';
import { HeroVideoSection, type HeroTextSlide } from './HeroVideoSection';
import { BenefitFlowSection } from './BenefitFlowSection';
import { FaqSection } from './FaqSection';
import { EditorialReveal } from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

const CLIENT_SLIDES: Record<'en' | 'ar', HeroTextSlide[]> = {
  en: [
    {
      eyebrow: 'For Organizations · The Problem',
      headline: 'Great CV.',
      headlineItalic: 'Wrong Fit?',
      sub: 'Anyone can write a great CV. Real delivered outcomes are harder to fake.',
      ctaText: 'See How We Fix It',
      action: 'next',
    },
    {
      eyebrow: 'For Organizations · The Fix',
      headline: 'Proven Before',
      headlineItalic: 'You Meet Them.',
      sub: 'Every shortlisted expert is independently checked on actual past delivery.',
      ctaText: 'Share Your Requirement',
      action: 'form',
    },
    {
      eyebrow: 'For Organizations · The Proof',
      headline: 'Pay for Expertise,',
      headlineItalic: 'Not the Logo.',
      sub: 'Senior practitioners without legacy big-firm overhead.',
      ctaText: 'See What You Could Keep',
      action: 'calc',
    },
  ],
  ar: [
    {
      eyebrow: 'للمؤسسات · المشكلة',
      headline: 'سيرة ذاتية رائعة.. واختيار غير مناسب؟',
      sub: 'يمكن لأي شخص كتابة سيرة ذاتية متقنة، لكن النتائج الفعلية يصعب تزييفها.',
      ctaText: 'اكتشف كيف نعالج ذلك',
      action: 'next',
    },
    {
      eyebrow: 'للمؤسسات · الحل',
      headline: 'مُثبَتون قبل أن تلتقيهم.',
      sub: 'يتم تقييم كل خبير بناءً على ما أنجزه فعلياً على أرض الواقع.',
      ctaText: 'شاركنا متطلبات مشروعك',
      action: 'form',
    },
    {
      eyebrow: 'للمؤسسات · الإثبات',
      headline: 'ادفع مقابل الخبرة، لا مقابل الشعار.',
      sub: 'كفاءات قيادية متمرسة دون النفقات الإدارية الباهظة للشركات الكبرى.',
      ctaText: 'احسب ما يمكنك توفيره',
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

export function ClientsClient() {
  const { lang, isAr } = useLanguage();
  const router = useRouter();

  const [benchmark, setBenchmark] = useState({ budget: '$500K', totalKept: '$180K – $240K' });
  const handleCalcChange = useCallback((data: { budget: string; totalKept: string }) => {
    setBenchmark(data);
  }, []);

  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [needType, setNeedType] = useState('A Consultant');
  const [domainArea, setDomainArea] = useState('Strategy & Growth');
  const [summary, setSummary] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [websiteHp, setWebsiteHp] = useState('');
  const [formLoadedAt] = useState(() => Date.now());

  const handleSlideAction = (action: 'next' | 'form' | 'calc', goNext: () => void) => {
    if (action === 'next') goNext();
    else if (action === 'form') {
      document.getElementById('client-req-form')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      document.getElementById('client-calc-sec')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!fullName.trim() || !workEmail.trim() || !phone.trim() || !organization.trim()) {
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
          kind: 'client',
          fullName,
          workEmail,
          phone,
          organization,
          needType,
          domainArea,
          summary,
          plannedBudget: benchmark.budget,
          estimatedValueKept: benchmark.totalKept,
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
      router.push('/thank-you?type=client');
    } catch {
      setErrorMsg('Network error while submitting. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="fade-enter">
      <HeroVideoSection
        slides={CLIENT_SLIDES[lang]}
        onSlideAction={handleSlideAction}
        secondaryCta={{
          label: isAr ? 'حاسبة التوفير' : 'Value Calculator',
          href: '#client-calc-sec',
        }}
        filmNumber={2}
        videoTitleEn="FILM 02 · FOR ORGANIZATIONS"
        videoTitleAr="فيلم 02 · للمؤسسات"
        duration="1:00"
        backgroundImage="/images/hero/hero-2-clients.jpg"
      />

      {/* OPEN CALCULATOR */}
      <section id="client-calc-sec" className="py-24 lg:py-28 bg-[#E6ECE9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'حاسبة قيمة العميل' : 'Client Value Calculator'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.9rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'ادفع مقابل الخبرة، لا مقابل النفقات الإدارية.' : 'Pay for expertise,'}{' '}
              {!isAr && <em className="italic text-[#1E6C5D]">not overhead.</em>}
            </h2>
          </EditorialReveal>
          <ClientCalculator onChange={handleCalcChange} />
        </div>
      </section>

      {/* ANIMATED CLIENT BENEFITS FLOW */}
      <BenefitFlowSection domain="clients" id="client-flow" />

      {/* OPEN PRACTICE INDEX (ZERO GRID BOXES) */}
      <section className="py-24 lg:py-28 surface-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
                <span className="mono-label text-[10px] text-[#1E6C5D]">
                  {isAr ? 'مجالات الممارسة' : 'Practice Matrix'}
                </span>
              </div>
              <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.08] font-normal text-[#061A17]">
                {isAr ? 'تسعة مجالات تخصصية — اختر مجالك' : 'Nine practice areas.'}{' '}
                {!isAr && <em className="italic text-[#1E6C5D]">Select your domain.</em>}
              </h2>
            </div>
            <span className="mono-label text-[10px] text-[#47615A]">
              {isAr ? 'انقر لتعبئة النموذج أدناه' : 'Click to pre-fill inquiry'}
            </span>
          </EditorialReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-0 border-t border-[#C6D4CE]">
            {DOMAINS.map((area, idx) => {
              const selected = domainArea === area;
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() => {
                    setDomainArea(area);
                    document.getElementById('client-req-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`group text-start py-6 border-b transition-colors flex items-baseline justify-between gap-4 ${
                    selected
                      ? 'border-[#061A17] text-[#061A17]'
                      : 'border-[#C6D4CE] hover:border-[#061A17] text-[#144D43] hover:text-[#061A17]'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`mono-label text-[10px] flex-shrink-0 ${
                        selected ? 'text-[#061A17] font-semibold' : 'text-[#2E8C77]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`serif-brand text-[20px] leading-snug ${
                        selected ? 'font-medium text-[#061A17]' : 'font-normal'
                      }`}
                    >
                      {area}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      selected ? 'text-[#061A17]' : 'text-[#47615A]/70'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* OPEN EDITORIAL MANDATE FORM (ZERO BOX WRAPPER) */}
      <section id="client-req-form" className="py-24 lg:py-32 bg-[#E6ECE9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Sticky Context */}
          <EditorialReveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'موجز المشروع' : 'Mandate Brief'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'شاركنا متطلبات مشروعك' : 'Share Your Requirement'}
            </h2>
            <p className="text-[15px] text-[#47615A] leading-[1.72]">
              {isAr
                ? 'يستغرق دقيقتين تقريباً. نرد خلال يوم عمل واحد.'
                : 'Takes about 2 minutes. Our advisory desk responds within 1 business day.'}
            </p>

            {/* Open hairline-separated benchmark summary */}
            <div className="pt-6 border-t border-[#9FB5AD] space-y-3 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="mono-label text-[10px] text-[#1E6C5D]">
                  {isAr ? 'التقدير المرفق' : 'Attached Benchmark'}
                </span>
                <span className="mono-label text-[10px] text-[#061A17]">✓ {isAr ? 'مرتبط' : 'Linked'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#C6D4CE]">
                <span className="text-[#47615A]">{isAr ? 'الميزانية' : 'Planned Budget'}</span>
                <strong className="text-[#061A17] tabular-nums" dir="ltr">
                  {benchmark.budget}
                </strong>
              </div>
              <div className="flex justify-between py-2 border-b border-[#C6D4CE]">
                <span className="text-[#47615A]">{isAr ? 'القيمة المحتفظ بها' : 'Value Kept'}</span>
                <strong className="text-[#1E6C5D] tabular-nums" dir="ltr">
                  {benchmark.totalKept}
                </strong>
              </div>
            </div>
          </EditorialReveal>

          {/* Right Open Underline Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-8" noValidate>
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="client-website-hp">Company Website</label>
              <input
                id="client-website-hp"
                name="websiteHp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteHp}
                onChange={(e) => setWebsiteHp(e.target.value)}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="client-full-name" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'الاسم الكامل *' : 'Full name *'}
                </label>
                <input
                  id="client-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Tariq Al-Mansoori"
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="client-work-email" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'البريد الإلكتروني للعمل *' : 'Work email *'}
                </label>
                <input
                  id="client-work-email"
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="name@organization.com"
                  className="editorial-input"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="client-phone" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                </label>
                <input
                  id="client-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+966 / +971 ..."
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="client-organization" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'المؤسسة *' : 'Organization *'}
                </label>
                <input
                  id="client-organization"
                  type="text"
                  required
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Enterprise or Ministry Name"
                  className="editorial-input"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <span className="block mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'أحتاج إلى *' : 'I need *'}
              </span>
              <div
                className="flex flex-wrap gap-x-7 gap-y-2 border-b border-[#B8C8C2]"
                role="group"
                aria-label={isAr ? 'أحتاج إلى' : 'I need'}
              >
                {['A Consultant', 'A Strategic Advisor', 'A Project Manager', 'Not sure yet'].map((need) => (
                  <button
                    key={need}
                    type="button"
                    onClick={() => setNeedType(need)}
                    className={`pb-3 text-[13px] sm:text-[14px] transition-colors border-b-2 -mb-px ${
                      needType === need
                        ? 'border-[#061A17] text-[#061A17] font-semibold'
                        : 'border-transparent text-[#47615A] hover:text-[#061A17]'
                    }`}
                  >
                    {need}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="client-domain-area" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                {isAr ? 'المجال التخصصي' : 'Domain Area'}
              </label>
              <select
                id="client-domain-area"
                value={domainArea}
                onChange={(e) => setDomainArea(e.target.value)}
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
              <label htmlFor="client-summary" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                {isAr ? 'ما الذي ترغب في حله أو إنجازه؟' : 'What do you want to solve?'}
              </label>
              <textarea
                id="client-summary"
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Brief summary of outcomes and timeline..."
                className="editorial-input"
              />
            </div>

            {errorMsg && (
              <div role="alert" className="py-3 border-b border-red-400 text-red-900 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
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
                      ? 'شاركنا متطلبات مشروعك'
                      : 'Share Your Requirement'}
                </span>
              </button>
              <span className="text-[13px] text-[#47615A]">
                {isAr ? 'هل تفضل محادثة مباشرة؟ ' : 'Prefer a direct conversation? '}
                <Link href="/contact" className="text-[#061A17] font-semibold underline underline-offset-4">
                  {isAr ? 'احجز مكالمة لمدة 20 دقيقة' : 'Book a 20-minute call'}
                </Link>
              </span>
            </div>
          </form>
        </div>
      </section>

      <FaqSection pageKey="clients" surfaceClass="surface-paper" />
    </div>
  );
}
