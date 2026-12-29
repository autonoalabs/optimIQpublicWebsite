'use client';

import React, { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Loader2 } from 'lucide-react';
import { FirmCalculator } from './Calculators';
import { HeroVideoSection, type HeroTextSlide } from './HeroVideoSection';
import { WorkflowNodeGraph } from './WorkflowNodeGraph';
import {
  FirmChallengeResolution,
  FirmGrowthLoopDiagram,
  FirmTiersLadder,
} from './BlueprintInfographics';
import { FaqSection } from './FaqSection';
import { EditorialReveal } from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';

/** Exact Blueprint Part C — For Consulting Firms 3-slide hero (manual-only). */
const FIRM_SLIDES: Record<'en' | 'ar', HeroTextSlide[]> = {
  en: [
    {
      eyebrow: 'For Consulting Firms',
      headline: 'Better Work. Smaller Logo.',
      headlineItalic: 'Lost Mandate?',
      sub: 'Large firms often win on brand before delivery is even compared.',
      ctaText: 'See How to Change That',
      action: 'next',
    },
    {
      eyebrow: 'Merit Over Marketing',
      headline: 'Let Independent Certification',
      headlineItalic: 'Make Your Case.',
      sub: 'Your practitioners evaluated to the Gold Standard: a credential, not a claim.',
      ctaText: 'Register Your Firm',
      action: 'form',
    },
    {
      eyebrow: 'Capacity on Demand',
      headline: 'Never Turn Down a Mandate',
      headlineItalic: 'for Lack of Bench.',
      sub: "Add OptimIQ's verified Consultants, Advisors and PMs when a project outgrows your team.",
      ctaText: "See What You're Missing",
      action: 'calc',
    },
  ],
  ar: [
    {
      eyebrow: 'لشركات الاستشارات',
      headline: 'عمل أفضل. شعار أصغر. وخسرت المناقصة؟',
      sub: 'غالباً ما تفوز الشركات الكبرى بالعلامة التجارية قبل مقارنة جودة التنفيذ.',
      ctaText: 'اكتشف كيف تغيّر ذلك',
      action: 'next',
    },
    {
      eyebrow: 'الجدارة قبل التسويق',
      headline: 'دع الاعتماد المستقل يتحدث عن كفاءتك.',
      sub: 'خبراؤك مُقيَّمون وفق المعيار الذهبي: شهادة موثّقة لا مجرد ادعاء.',
      ctaText: 'سجّل شركتك الآن',
      action: 'form',
    },
    {
      eyebrow: 'طاقة استيعابية عند الطلب',
      headline: 'لا ترفض مشروعاً لنقص الخبراء.',
      sub: 'أضف مستشارين وخبراء ومديري مشاريع موثّقين عندما يتجاوز المشروع طاقة فريقك.',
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
  const [needType, setNeedType] = useState('New client opportunities');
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
      router.push('/b94e2c71a5d3/thank-you?type=firm');
    } catch {
      setErrorMsg('Network error while submitting. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="fade-enter">
      {/* 1 · HERO */}
      <HeroVideoSection
        slides={FIRM_SLIDES[lang]}
        onSlideAction={handleSlideAction}
        secondaryCta={{
          label: isAr ? 'حاسبة نمو الشركات' : 'Talk to Our Partnerships Team',
          href: '/b94e2c71a5d3/contact',
        }}
        filmNumber={4}
        videoTitleEn="FILM 04 · FOR CONSULTING FIRMS"
        videoTitleAr="فيلم 04 · لشركات الاستشارات"
        duration="1:15"
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      {/* 2 · FILM 4 TAKEAWAYS */}
      <section className="py-12 surface-dark border-b border-[#7BD5C2]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <h2 className="serif-brand text-2xl sm:text-3xl text-[#F5F7F5] font-normal">
            {isAr ? 'ارتقِ بشركتك إلى مدار أعلى.' : 'Grow Into a Higher Orbit.'}
          </h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[13px] text-[#C6DCD5]">
            {[
              isAr ? 'اعتماد مستقل لخبرائك' : 'Independent certification for your practitioners',
              isAr ? 'فرص مؤهلة متوافقة مع تخصصك' : 'Pre-qualified opportunities matched to your specialism',
              isAr ? 'علامتك وعملاؤك وطريقة عملك تبقى لك' : 'Your brand, your clients, your way of working',
            ].map((pt) => (
              <span key={pt} className="inline-flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#7BD5C2] flex-shrink-0" />
                <span>{pt}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3 · CHALLENGE → RESOLUTION */}
      <FirmChallengeResolution />

      {/* 4 · MANDATES LEFT ON THE TABLE CALCULATOR */}
      <section id="firm-calc-sec" className="py-20 lg:py-24 bg-[#E6ECE9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <EditorialReveal className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'حاسبة الفرص الفائتة' : 'Mandates Left on the Table'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.08] font-normal text-[#061A17]">
              {isAr
                ? 'كم من العمل تتركه شركتك على الطاولة؟'
                : 'How Much Work Is Your Firm Leaving on the Table?'}
            </h2>
            <p className="text-[14px] text-[#47615A]">
              {isAr
                ? 'وأنت تحتفظ بعلامتك التجارية، وعملائك، وطريقة عملك.'
                : 'And you keep your brand, your clients and your way of working.'}
            </p>
          </EditorialReveal>
          <FirmCalculator onChange={handleCalcChange} />
        </div>
      </section>

      {/* 5 · LIVE BRANCHING FIRM WORKFLOW */}
      <WorkflowNodeGraph domain="firms" id="firm-workflow" />

      {/* 6 · GROWTH LOOP */}
      <FirmGrowthLoopDiagram />

      {/* 7 · FIRM CERTIFICATION TIERS */}
      <FirmTiersLadder />

      {/* 8 · FIRM ENQUIRY FORM */}
      <section id="firm-req-form" className="py-20 lg:py-28 surface-paper scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <EditorialReveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'تسجيل الشركاء' : 'Firm Enquiry Form'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'أخبرنا بما تحتاج إليه.' : 'Tell Us What You Need.'}
            </h2>
            <p className="text-[15px] text-[#47615A] leading-[1.72]">
              {isAr
                ? 'دقيقة واحدة تقريباً. مشاريع عملاء، خبراء إضافيون، أو كلاهما.'
                : 'About a minute. Client work, extra bench, or both.'}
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
                  {isAr ? 'اسمك والمسمى الوظيفي *' : 'Contact name & title *'}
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
                  {isAr ? 'البريد الإلكتروني *' : 'Email *'}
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
                {isAr ? 'ما الذي يدفعك للانضمام إلى OptimIQ؟ *' : 'What brings you to OptimIQ? *'}
              </span>
              <div
                className="flex flex-wrap gap-x-7 gap-y-2 border-b border-[#B8C8C2]"
                role="group"
                aria-label={isAr ? 'ما الذي تحتاجه' : 'What brings you to OptimIQ'}
              >
                {['New client opportunities', 'Additional bench capacity', 'Not sure yet'].map((need) => (
                  <button
                    key={need}
                    type="button"
                    onClick={() => setNeedType(need)}
                    className={`pb-3 text-[13px] transition-colors border-b-2 -mb-px ${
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
                  {isAr ? 'مجال الممارسة الرئيسي' : 'Primary practice area'}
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

      {/* 9 · FAQ */}
      <FaqSection pageKey="firms" surfaceClass="bg-[#E6ECE9]" />
    </div>
  );
}
