'use client';

import React, { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { FirmCalculator } from './Calculators';
import { HeroVideoSection, type HeroTextSlide } from './HeroVideoSection';
import { BenefitFlowSection } from './BenefitFlowSection';
import { FaqSection } from './FaqSection';
import { EditorialReveal } from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';

const FIRM_SLIDES: Record<'en' | 'ar', HeroTextSlide[]> = {
  en: [
    {
      eyebrow: 'For Consulting Firms · The Challenge',
      headline: 'Lost the Bid',
      headlineItalic: 'to a Bigger Name?',
      sub: 'Clients often default to the logo before comparing actual delivery strength.',
      ctaText: 'See How to Change That',
      action: 'next',
    },
    {
      eyebrow: 'For Consulting Firms · The Pipeline',
      headline: 'More of the',
      headlineItalic: 'Right Mandates.',
      sub: 'We connect your firm directly with projects aligned to your core practice.',
      ctaText: 'Register Your Firm',
      action: 'form',
    },
    {
      eyebrow: 'For Consulting Firms · The Scale',
      headline: 'Team Full?',
      headlineItalic: 'Say Yes Anyway.',
      sub: 'Plug in verified certified specialists on demand — zero extra permanent payroll.',
      ctaText: "See What You're Missing",
      action: 'calc',
    },
  ],
  ar: [
    {
      eyebrow: 'لشركات الاستشارات · التحدي',
      headline: 'هل خسرت المناقصة لصالح اسم أكبر؟',
      sub: 'كثيراً ما يختار العملاء الشعار الشهير قبل مقارنة جودة التنفيذ.',
      ctaText: 'اكتشف كيف تغيّر ذلك',
      action: 'next',
    },
    {
      eyebrow: 'لشركات الاستشارات · الفرص المتوافقة',
      headline: 'المزيد من العملاء والمشاريع المناسبة.',
      sub: 'نوصلك بالمشاريع التي تتوافق مع نقاط قوتك وتخصصك.',
      ctaText: 'سجّل شركتك الآن',
      action: 'form',
    },
    {
      eyebrow: 'لشركات الاستشارات · التوسع المرن',
      headline: 'فريقك ممتلئ؟ قل نعم رغم ذلك.',
      sub: 'أضف خبراء موثّقين متى احتجت إليهم، دون أي تكاليف رواتب ثابتة.',
      ctaText: 'احسب قيمة الفرص الفائتة',
      action: 'calc',
    },
  ],
};

export function FirmsClient() {
  const { lang, isAr } = useLanguage();
  const membersLoginUrl = useMembersPortalLoginUrl();
  const router = useRouter();

  const [winBack, setWinBack] = useState('$700K – $1M');
  const handleCalcChange = useCallback((data: { winBack: string }) => {
    setWinBack(data.winBack);
  }, []);

  const [firmName, setFirmName] = useState('');
  const [contactNameTitle, setContactNameTitle] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [needType, setNeedType] = useState('Both');
  const [primaryDomain, setPrimaryDomain] = useState('Strategy & Growth');
  const [firmSize, setFirmSize] = useState('11–50 practitioners');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [websiteHp, setWebsiteHp] = useState('');
  const [formLoadedAt] = useState(() => Date.now());

  const handleSlideAction = (action: 'next' | 'form' | 'calc', goNext: () => void) => {
    if (action === 'next') goNext();
    else if (action === 'form') {
      document.getElementById('firm-req-form')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      document.getElementById('firm-calc-sec')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!firmName.trim() || !contactNameTitle.trim() || !workEmail.trim() || !phone.trim()) {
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
          kind: 'firm',
          firmName,
          contactNameTitle,
          workEmail,
          phone,
          needType,
          primaryDomain,
          firmSize,
          estimatedWinback: winBack,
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
      router.push('/thank-you?type=firm');
    } catch {
      setErrorMsg('Network error while submitting. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="fade-enter">
      <HeroVideoSection
        slides={FIRM_SLIDES[lang]}
        onSlideAction={handleSlideAction}
        secondaryCta={{
          label: isAr ? 'حاسبة نمو الشركات' : 'Firm Win-Back Calculator',
          href: '#firm-calc-sec',
        }}
        filmNumber={4}
        videoTitleEn="FILM 04 · FOR CONSULTING FIRMS"
        videoTitleAr="فيلم 04 · لشركات الاستشارات"
        duration="1:00"
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      <section id="firm-calc-sec" className="py-24 lg:py-28 bg-[#E6ECE9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'حاسبة استعادة الإيرادات' : 'Firm Win-Back Calculator'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.9rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'كم من العمل فات شركتك العام الماضي؟' : 'See what your firm'}{' '}
              {!isAr && <em className="italic text-[#1E6C5D]">could win back.</em>}
            </h2>
          </EditorialReveal>
          <FirmCalculator onChange={handleCalcChange} />
        </div>
      </section>

      {/* ANIMATED FIRM BENEFITS FLOW */}
      <BenefitFlowSection domain="firms" id="firm-flow" />

      <section id="firm-req-form" className="py-24 lg:py-32 surface-paper scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <EditorialReveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'تسجيل الشركاء' : 'Firm Partnership Intake'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'سجّل شركتك الاستشارية' : 'Register Your Firm'}
            </h2>
            <p className="text-[15px] text-[#47615A] leading-[1.72]">
              {isAr
                ? 'يستغرق دقيقة واحدة تقريباً.'
                : 'Takes about a minute. Our partnerships desk replies within 1 business day.'}
            </p>

            <div className="pt-6 border-t border-[#C6D4CE] space-y-3 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="mono-label text-[10px] text-[#1E6C5D]">
                  {isAr ? 'تقدير استعادة الإيرادات' : 'Win-Back Estimate'}
                </span>
                <span className="mono-label text-[10px] text-[#061A17]">✓ {isAr ? 'مرفق' : 'Attached'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#DCE5E1]">
                <span className="text-[#47615A]">{isAr ? 'إمكانية سنوية' : 'Annual Potential'}</span>
                <strong className="text-[#1E6C5D] tabular-nums" dir="ltr">
                  {winBack}
                </strong>
              </div>
            </div>
          </EditorialReveal>

          <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-8" noValidate>
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="firm-website-hp">Company Website</label>
              <input
                id="firm-website-hp"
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
                <label htmlFor="firm-name" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'اسم الشركة *' : 'Firm name *'}
                </label>
                <input
                  id="firm-name"
                  type="text"
                  required
                  value={firmName}
                  onChange={(e) => setFirmName(e.target.value)}
                  placeholder="Your consulting firm"
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="firm-contact-title" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'اسمك والمسمى الوظيفي *' : 'Your name & title *'}
                </label>
                <input
                  id="firm-contact-title"
                  type="text"
                  required
                  value={contactNameTitle}
                  onChange={(e) => setContactNameTitle(e.target.value)}
                  placeholder="Managing Partner / Director"
                  className="editorial-input"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="firm-work-email" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'البريد الإلكتروني للعمل *' : 'Work email *'}
                </label>
                <input
                  id="firm-work-email"
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="partner@firm.com"
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="firm-phone" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                </label>
                <input
                  id="firm-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+971 / +966 / +91 ..."
                  className="editorial-input"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <span className="block mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'ما الذي تحتاجه؟ *' : 'What do you need? *'}
              </span>
              <div
                className="flex flex-wrap gap-x-7 gap-y-2 border-b border-[#B8C8C2]"
                role="group"
                aria-label={isAr ? 'ما الذي تحتاجه' : 'What do you need'}
              >
                {['New clients', 'Extra capacity', 'Both'].map((need) => (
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

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="firm-primary-domain" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'المجال الرئيسي' : 'Primary domain'}
                </label>
                <select
                  id="firm-primary-domain"
                  value={primaryDomain}
                  onChange={(e) => setPrimaryDomain(e.target.value)}
                  className="editorial-input"
                >
                  <option>Strategy &amp; Growth</option>
                  <option>Digital Transformation</option>
                  <option>Finance &amp; Operations</option>
                  <option>AI &amp; Emerging Tech</option>
                  <option>Supply Chain &amp; ESG</option>
                  <option>Revenue Enhancement</option>
                </select>
              </div>
              <div>
                <label htmlFor="firm-size" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'حجم الشركة' : 'Firm size'}
                </label>
                <select
                  id="firm-size"
                  value={firmSize}
                  onChange={(e) => setFirmSize(e.target.value)}
                  className="editorial-input"
                >
                  <option>1–10 practitioners</option>
                  <option>11–50 practitioners</option>
                  <option>51–100 practitioners</option>
                  <option>101–200 practitioners</option>
                  <option>200+ practitioners</option>
                </select>
              </div>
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
                      ? 'سجّل شركتك'
                      : 'Register Your Firm'}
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
          </form>
        </div>
      </section>

      <FaqSection pageKey="firms" surfaceClass="bg-[#E6ECE9]" />
    </div>
  );
}
