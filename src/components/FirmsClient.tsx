'use client';

import React, { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { FilmPlayer } from './FilmPlayer';
import { FirmCalculator } from './Calculators';
import { HeroSplitSlider, type HeroSlideItem } from './HeroSplitSlider';
import { useLanguage } from '@/context/LanguageContext';
import { MEMBERS_PORTAL_LOGIN_URL } from '@/lib/seo';

const FIRM_SLIDES: Record<'en' | 'ar', HeroSlideItem[]> = {
  en: [
    {
      eyebrow: 'FOR CONSULTING FIRMS · THE CHALLENGE',
      headline: 'Lost the Bid to a Bigger Name?',
      sub: 'Clients often pick the logo before comparing delivery.',
      ctaText: 'See How to Change That',
      action: 'next',
      image: '/images/hero/hero-4-firms.jpg',
      imageAlt: 'Modern corporate tower facade representing boutique and mid-size consulting firm growth',
      badge: 'COMPETE ON VERIFIED PROOF',
      captionTitle: 'Outperform Global Logos With Proven Delivery',
      captionMeta: 'Win mandates on verified practitioner outcomes',
    },
    {
      eyebrow: 'FOR CONSULTING FIRMS · THE PIPELINE',
      headline: 'More of the Right Clients and Projects.',
      sub: 'We bring you projects that fit your strengths.',
      ctaText: 'Register Your Firm',
      action: 'form',
      image: '/images/hero/hero-2-clients.jpg',
      imageAlt: 'GCC financial district skyline at dusk representing qualified enterprise mandates',
      badge: 'QUALIFIED MANDATE FLOW',
      captionTitle: 'Pre-Scoped Client Opportunities Matched to Your Practice',
      captionMeta: 'Aligned to your firm sector and domain strengths',
    },
    {
      eyebrow: 'FOR CONSULTING FIRMS · THE SCALE',
      headline: 'Team Full? Say Yes Anyway.',
      sub: 'Add verified experts when you need them. No fixed cost.',
      ctaText: "See What You're Missing",
      action: 'calc',
      image: '/images/hero/hero-3-consultants.jpg',
      imageAlt: 'Modern dark-teal glass advisory suite representing on-demand certified bench capacity',
      badge: 'ANNUAL WIN-BACK POTENTIAL',
      captionTitle: '$700K – $1M Annual Revenue Win-Back Potential',
      captionMeta: 'Scale delivery on demand with $0 extra permanent payroll',
    },
  ],
  ar: [
    {
      eyebrow: 'لشركات الاستشارات · التحدي',
      headline: 'هل خسرت المناقصة لصالح اسم أكبر؟',
      sub: 'كثيراً ما يختار العملاء الشعار الشهير قبل مقارنة جودة التنفيذ.',
      ctaText: 'اكتشف كيف تغيّر ذلك',
      action: 'next',
      image: '/images/hero/hero-4-firms.jpg',
      imageAlt: 'واجهة برج مؤسسي حديث ترمز إلى نمو شركات الاستشارات',
      badge: 'نافس بالإنجاز الموثّق',
      captionTitle: 'تغلب على الشعارات الكبرى بسجل تنفيذ موثّق',
      captionMeta: 'توقف عن خسارة العقود عندما يمتلك فريقك الخبرة الأقوى',
    },
    {
      eyebrow: 'لشركات الاستشارات · الفرص المتوافقة',
      headline: 'المزيد من العملاء والمشاريع المناسبة.',
      sub: 'نوصلك بالمشاريع التي تتوافق مع نقاط قوتك وتخصصك.',
      ctaText: 'سجّل شركتك الآن',
      action: 'form',
      image: '/images/hero/hero-2-clients.jpg',
      imageAlt: 'أفق الحي المالي في الخليج وقت الغسق يرمز إلى تدفق المشاريع المؤهلة',
      badge: 'تدفق مشاريع مؤهلة',
      captionTitle: 'فرص مشاريع محددة النطاق تتطابق مع تخصص شركتك',
      captionMeta: 'شراكات مصممة لنقاط قوتك القطاعية',
    },
    {
      eyebrow: 'لشركات الاستشارات · التوسع المرن',
      headline: 'فريقك ممتلئ؟ قل نعم رغم ذلك.',
      sub: 'أضف خبراء موثّقين متى احتجت إليهم، دون أي تكاليف رواتب ثابتة.',
      ctaText: 'احسب قيمة الفرص الفائتة',
      action: 'calc',
      image: '/images/hero/hero-3-consultants.jpg',
      imageAlt: 'مكتب استشاري زجاجي حديث يرمز إلى الطاقة الاستيعابية المرنة',
      badge: 'إمكانية استعادة الأعمال سنوياً',
      captionTitle: '$700K – $1M إمكانية استعادة الأعمال سنوياً',
      captionMeta: 'مع $0 تكلفة رواتب دائمة إضافية',
    },
  ],
};

export function FirmsClient() {
  const { lang, isAr } = useLanguage();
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
      {/* HERO IMAGE SLIDER */}
      <HeroSplitSlider
        slides={FIRM_SLIDES[lang]}
        onSlideAction={handleSlideAction}
        secondaryCta={{
          label: isAr ? 'حاسبة نمو الشركات' : 'Firm Win-Back Calculator',
          href: '#firm-calc-sec',
        }}
        tabs={[
          { idx: 0, label: isAr ? '01 · التحدي' : '01 · The Challenge' },
          { idx: 1, label: isAr ? '02 · الفرص' : '02 · The Pipeline' },
          { idx: 2, label: isAr ? '03 · التوسع' : '03 · The Scale' },
        ]}
      />

      {/* FILM 4 */}
      <section className="py-16 surface-paper hairline-bottom">
        <div className="max-w-5xl mx-auto px-4 space-y-6">
          <div className="text-center space-y-2">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#2E8C77]">
              {isAr ? 'فيلم شركات الاستشارات' : 'PARTNER FIRM FILM'}
            </div>
            <h2 className="serif-brand text-3xl font-bold text-[#0C2E2A]">
              {isAr ? 'انمُ أكثر دون توظيف المزيد' : 'Grow Bigger Without Hiring More'}
            </h2>
          </div>
          <FilmPlayer
            filmNumber={4}
            titleEn="FILM 04 · FOR CONSULTING FIRMS"
            titleAr="فيلم 04 · لشركات الاستشارات"
            duration="1:00"
          />
        </div>
      </section>

      {/* CALCULATOR */}
      <section id="firm-calc-sec" className="py-20 surface-mist hairline-bottom scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#1E6C5D]">
              {isAr ? 'حاسبة استعادة الإيرادات' : 'FIRM WIN-BACK CALCULATOR'}
            </div>
            <h2 className="serif-brand text-3xl sm:text-4xl font-bold text-[#0C2E2A]">
              {isAr ? 'كم من العمل فات شركتك العام الماضي؟' : 'See What Your Firm Could Win Back'}
            </h2>
          </div>
          <FirmCalculator onChange={handleCalcChange} />
        </div>
      </section>

      {/* FIRM REGISTRATION FORM */}
      <section id="firm-req-form" className="py-20 surface-paper scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-[#DFEFEA]/40 rounded-3xl p-8 sm:p-10 border border-[#2E8C77]/40 shadow-lg">
            <h2 className="serif-brand text-3xl font-bold text-[#0C2E2A]">
              {isAr ? 'سجّل شركتك الاستشارية' : 'Register Your Firm'}
            </h2>
            <p className="text-sm text-[#144D43] mt-1 mb-6">
              {isAr ? 'يستغرق دقيقة واحدة تقريباً.' : 'About a minute.'}
            </p>

            <div className="mb-6 p-4 rounded-xl bg-[#0C2E2A] text-[#F4FBF9] text-xs flex flex-wrap justify-between items-center gap-2">
              <span>
                <strong className="text-[#7BD5C2]">
                  {isAr ? 'تقدير استعادة الإيرادات:' : 'Firm Win-Back Estimate:'}
                </strong>{' '}
                <span className="font-bold text-[#7BD5C2]">{winBack}</span>{' '}
                {isAr ? 'إمكانية سنوية' : 'annual potential'}
              </span>
              <span className="text-[#7BD5C2] font-bold">✓ {isAr ? 'مرفق' : 'Attached'}</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firm-name" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'اسم الشركة *' : 'Firm name *'}
                  </label>
                  <input
                    id="firm-name"
                    type="text"
                    required
                    value={firmName}
                    onChange={(e) => setFirmName(e.target.value)}
                    placeholder="Your consulting firm"
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-[#F4FBF9] text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="firm-contact-title" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'اسمك والمسمى الوظيفي *' : 'Your name & title *'}
                  </label>
                  <input
                    id="firm-contact-title"
                    type="text"
                    required
                    value={contactNameTitle}
                    onChange={(e) => setContactNameTitle(e.target.value)}
                    placeholder="Managing Partner / Director"
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-[#F4FBF9] text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firm-work-email" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'البريد الإلكتروني للعمل *' : 'Work email *'}
                  </label>
                  <input
                    id="firm-work-email"
                    type="email"
                    required
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    placeholder="partner@firm.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-[#F4FBF9] text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="firm-phone" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                  </label>
                  <input
                    id="firm-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+971 / +966 / +91 ..."
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-[#F4FBF9] text-sm"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase text-[#0C2E2A] mb-2">
                  {isAr ? 'ما الذي تحتاجه؟ *' : 'What do you need? *'}
                </span>
                <div className="flex flex-wrap gap-2" role="group" aria-label={isAr ? 'ما الذي تحتاجه' : 'What do you need'}>
                  {['New clients', 'Extra capacity', 'Both'].map((need) => (
                    <button
                      key={need}
                      type="button"
                      onClick={() => setNeedType(need)}
                      className={
                        needType === need
                          ? 'px-4 py-2 rounded-full text-xs font-bold bg-[#0C2E2A] text-[#F4FBF9]'
                          : 'px-4 py-2 rounded-full text-xs font-semibold bg-[#F4FBF9] border border-[#2E8C77]/50 text-[#0C2E2A]'
                      }
                    >
                      {need}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firm-primary-domain" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'المجال الرئيسي' : 'Primary domain'}
                  </label>
                  <select
                    id="firm-primary-domain"
                    value={primaryDomain}
                    onChange={(e) => setPrimaryDomain(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-[#F4FBF9] text-sm"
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
                  <label htmlFor="firm-size" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'حجم الشركة' : 'Firm size'}
                  </label>
                  <select
                    id="firm-size"
                    value={firmSize}
                    onChange={(e) => setFirmSize(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-[#F4FBF9] text-sm"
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
                <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-900 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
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
                        ? 'سجّل شركتك'
                        : 'Register Your Firm'}
                  </span>
                </button>
                <span className="text-xs text-[#144D43]">
                  {isAr ? 'مسجّل مسبقاً؟ ' : 'Already registered? '}
                  <a href={MEMBERS_PORTAL_LOGIN_URL} className="text-[#0C2E2A] font-bold underline">
                    {isAr ? 'دخول بوابة الأعضاء' : 'Members Portal Login'}
                  </a>
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
