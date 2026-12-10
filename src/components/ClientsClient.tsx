'use client';

import React, { useCallback, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { FilmPlayer } from './FilmPlayer';
import { ClientCalculator } from './Calculators';
import { HeroSplitSlider, type HeroSlideItem } from './HeroSplitSlider';
import { useLanguage } from '@/context/LanguageContext';

const CLIENT_SLIDES: Record<'en' | 'ar', HeroSlideItem[]> = {
  en: [
    {
      eyebrow: 'FOR ORGANIZATIONS · THE PROBLEM',
      headline: 'Great CV. Wrong Fit?',
      sub: 'Anyone can write a great CV. Results are harder to fake.',
      ctaText: 'See How We Fix It',
      action: 'next',
      image: '/images/hero/hero-1-proven.jpg',
      imageAlt: 'Executive in tailored suit in a modern glass building representing verified leadership',
      badge: 'BEYOND PAPER CREDENTIALS',
      captionTitle: '3 Shortlisted Specialists Verified on Outcomes',
      captionMeta: 'Replacing 40 unverified CVs with proven past delivery',
    },
    {
      eyebrow: 'FOR ORGANIZATIONS · THE FIX',
      headline: 'Proven Before You Meet Them.',
      sub: "Every expert is checked on what they've actually delivered.",
      ctaText: 'Share Your Requirement',
      action: 'form',
      image: '/images/hero/hero-3-consultants.jpg',
      imageAlt: 'Modern dark-teal glass advisory suite representing rigorous three-stage evaluation',
      badge: 'THREE-STAGE EVALUATION',
      captionTitle: 'Knowledge · Behaviour · Direct Client Calls',
      captionMeta: 'Independent vetting before your first interview',
    },
    {
      eyebrow: 'FOR ORGANIZATIONS · THE PROOF',
      headline: 'Pay for Expertise, Not the Logo.',
      sub: 'Senior talent without big-firm overhead.',
      ctaText: 'See What You Could Keep',
      action: 'calc',
      image: '/images/hero/hero-2-clients.jpg',
      imageAlt: 'GCC financial district skyline at dusk representing high-value enterprise transformation',
      badge: 'ON A $500K MANDATE',
      captionTitle: '$180K – $240K Avg. Value Retained',
      captionMeta: 'Eliminating brand overhead and delivery risk',
    },
  ],
  ar: [
    {
      eyebrow: 'للمؤسسات · المشكلة',
      headline: 'سيرة ذاتية رائعة.. واختيار غير مناسب؟',
      sub: 'يمكن لأي شخص كتابة سيرة ذاتية متقنة، لكن النتائج الفعلية يصعب تزييفها.',
      ctaText: 'اكتشف كيف نعالج ذلك',
      action: 'next',
      image: '/images/hero/hero-1-proven.jpg',
      imageAlt: 'مستشار تنفيذي في مكتب زجاجي حديث يرمز إلى الكفاءة المُثبتة بالإنجاز',
      badge: 'ما وراء السير الذاتية الورقية',
      captionTitle: 'قائمة مختصرة من 3 خبراء موثّقين بالنتائج',
      captionMeta: 'بدلاً من فرز عشرات السير الذاتية غير الموثّقة',
    },
    {
      eyebrow: 'للمؤسسات · الحل',
      headline: 'مُثبَتون قبل أن تلتقيهم.',
      sub: 'يتم تقييم كل خبير بناءً على ما أنجزه فعلياً على أرض الواقع.',
      ctaText: 'شاركنا متطلبات مشروعك',
      action: 'form',
      image: '/images/hero/hero-3-consultants.jpg',
      imageAlt: 'مكتب استشاري زجاجي حديث يرمز إلى التقييم المهني الدقيق',
      badge: 'تقييم دقيق من ثلاث مراحل',
      captionTitle: 'المعرفة · السلوك · التواصل مع العملاء السابقين',
      captionMeta: 'تحقق مستقل وشامل قبل الاجتماع الأول',
    },
    {
      eyebrow: 'للمؤسسات · الإثبات',
      headline: 'ادفع مقابل الخبرة، لا مقابل الشعار.',
      sub: 'كفاءات قيادية متمرسة دون النفقات الإدارية الباهظة للشركات الكبرى.',
      ctaText: 'احسب ما يمكنك توفيره',
      action: 'calc',
      image: '/images/hero/hero-2-clients.jpg',
      imageAlt: 'أفق الحي المالي في الخليج وقت الغسق يرمز إلى مشاريع التحول المؤسسي',
      badge: 'في مشروع تحول بقيمة $500K',
      captionTitle: '$180K – $240K متوسط القيمة الموفّرة',
      captionMeta: 'توفير نفقات العلامات الكبرى وتقليل مخاطر التنفيذ',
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
      {/* HERO IMAGE SLIDER */}
      <HeroSplitSlider
        slides={CLIENT_SLIDES[lang]}
        onSlideAction={handleSlideAction}
        secondaryCta={{
          label: isAr ? 'حاسبة التوفير' : 'Value Calculator',
          href: '#client-calc-sec',
        }}
        tabs={[
          { idx: 0, label: isAr ? '01 · المشكلة' : '01 · The Problem' },
          { idx: 1, label: isAr ? '02 · الحل' : '02 · The Fix' },
          { idx: 2, label: isAr ? '03 · الإثبات' : '03 · The Proof' },
        ]}
      />

      {/* FILM 2 */}
      <section className="py-16 surface-paper hairline-bottom">
        <div className="max-w-5xl mx-auto px-4 space-y-6">
          <div className="text-center space-y-2">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#2E8C77]">
              {isAr ? 'فيلم العملاء' : 'CLIENT BRIEFING FILM'}
            </div>
            <h2 className="serif-brand text-3xl font-bold text-[#0C2E2A]">
              {isAr ? 'المشروع الذي لا يحتمل الفشل' : "The Project That Can't Fail"}
            </h2>
          </div>
          <FilmPlayer
            filmNumber={2}
            titleEn="FILM 02 · FOR ORGANIZATIONS"
            titleAr="فيلم 02 · للمؤسسات"
            duration="1:00"
          />
        </div>
      </section>

      {/* CALCULATOR */}
      <section id="client-calc-sec" className="py-20 surface-mist hairline-bottom scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#1E6C5D]">
              {isAr ? 'حاسبة قيمة العميل' : 'CLIENT VALUE CALCULATOR'}
            </div>
            <h2 className="serif-brand text-3xl sm:text-4xl font-bold text-[#0C2E2A]">
              {isAr ? 'ادفع مقابل الخبرة، لا مقابل النفقات الإدارية' : 'Pay for Expertise, Not Overhead'}
            </h2>
          </div>
          <ClientCalculator onChange={handleCalcChange} />
        </div>
      </section>

      {/* NINE AREAS */}
      <section className="py-16 surface-paper hairline-bottom">
        <div className="max-w-6xl mx-auto px-4 space-y-6">
          <h2 className="serif-brand text-2xl sm:text-3xl font-bold text-[#0C2E2A]">
            {isAr ? 'تسعة مجالات تخصصية — اختر مجالك' : 'Nine Practice Areas — Select Your Domain'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DOMAINS.map((area) => (
              <button
                key={area}
                type="button"
                onClick={() => {
                  setDomainArea(area);
                  document.getElementById('client-req-form')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-start p-5 rounded-2xl bg-[#DFEFEA]/45 border border-[#2E8C77]/35 hover:border-[#0C2E2A] hover:bg-[#DFEFEA] transition flex items-center justify-between"
              >
                <span className="font-bold text-sm text-[#0C2E2A]">{area}</span>
                <span className="text-[#2E8C77] font-bold">{isAr ? '←' : '→'}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT REQUIREMENT FORM */}
      <section id="client-req-form" className="py-20 surface-mist hairline-bottom scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-[#F4FBF9] rounded-3xl p-8 sm:p-10 border border-[#2E8C77]/40 shadow-lg">
            <h2 className="serif-brand text-3xl font-bold text-[#0C2E2A]">
              {isAr ? 'شاركنا متطلبات مشروعك' : 'Share Your Requirement'}
            </h2>
            <p className="text-sm text-[#144D43] mt-1 mb-6">
              {isAr ? 'يستغرق دقيقتين تقريباً. نرد خلال يوم عمل واحد.' : 'About 2 minutes. We reply within 1 business day.'}
            </p>

            <div className="mb-6 p-4 rounded-xl bg-[#0C2E2A] text-[#F4FBF9] text-xs flex flex-wrap items-center justify-between gap-2">
              <span>
                <strong className="text-[#7BD5C2]">
                  {isAr ? 'التقدير المرفق:' : 'Attached Benchmark:'}
                </strong>{' '}
                {isAr ? 'الميزانية المخططة' : 'Planned Budget'} {benchmark.budget} ·{' '}
                {isAr ? 'القيمة المحتفظ بها' : 'Value Kept'} {benchmark.totalKept}
              </span>
              <span className="text-[#7BD5C2] font-bold">✓ {isAr ? 'مرتبط' : 'Linked'}</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="client-full-name" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'الاسم الكامل *' : 'Full name *'}
                  </label>
                  <input
                    id="client-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Tariq Al-Mansoori"
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-[#F4FBF9] text-sm focus:outline-none focus:border-[#0C2E2A]"
                  />
                </div>
                <div>
                  <label htmlFor="client-work-email" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'البريد الإلكتروني للعمل *' : 'Work email *'}
                  </label>
                  <input
                    id="client-work-email"
                    type="email"
                    required
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    placeholder="name@organization.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-[#F4FBF9] text-sm focus:outline-none focus:border-[#0C2E2A]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="client-phone" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                  </label>
                  <input
                    id="client-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+966 / +971 ..."
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-[#F4FBF9] text-sm focus:outline-none focus:border-[#0C2E2A]"
                  />
                </div>
                <div>
                  <label htmlFor="client-organization" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'المؤسسة *' : 'Organization *'}
                  </label>
                  <input
                    id="client-organization"
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Enterprise or Ministry Name"
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-[#F4FBF9] text-sm focus:outline-none focus:border-[#0C2E2A]"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase text-[#0C2E2A] mb-2">
                  {isAr ? 'أحتاج إلى *' : 'I need *'}
                </span>
                <div className="flex flex-wrap gap-2" role="group" aria-label={isAr ? 'أحتاج إلى' : 'I need'}>
                  {['A Consultant', 'A Strategic Advisor', 'A Project Manager', 'Not sure yet'].map((need) => (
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

              <div>
                <label htmlFor="client-domain-area" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                  {isAr ? 'المجال التخصصي' : 'Domain Area'}
                </label>
                <select
                  id="client-domain-area"
                  value={domainArea}
                  onChange={(e) => setDomainArea(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-[#F4FBF9] text-sm"
                >
                  {DOMAINS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="client-summary" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                  {isAr ? 'ما الذي ترغب في حله أو إنجازه؟' : 'What do you want to solve?'}
                </label>
                <textarea
                  id="client-summary"
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Brief summary of outcomes and timeline..."
                  className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-[#F4FBF9] text-sm"
                />
              </div>

              {errorMsg && (
                <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-900 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              <div className="pt-3 flex flex-wrap items-center justify-between gap-4">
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
                        ? 'شاركنا متطلبات مشروعك'
                        : 'Share Your Requirement'}
                  </span>
                </button>
                <span className="text-xs text-[#144D43]">
                  {isAr ? 'هل تفضل محادثة مباشرة؟ ' : 'Prefer a direct conversation? '}
                  <Link href="/contact" className="text-[#0C2E2A] font-bold underline">
                    {isAr ? 'احجز مكالمة لمدة 20 دقيقة' : 'Book a 20-minute call'}
                  </Link>
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 surface-paper">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="serif-brand text-2xl font-bold text-[#0C2E2A]">
            {isAr ? 'الأسئلة الشائعة للعملاء' : 'Frequently Asked Questions'}
          </h2>
          <div className="divide-y divide-[#2E8C77]/30 border border-[#2E8C77]/40 rounded-2xl overflow-hidden bg-[#DFEFEA]/25">
            <details className="p-6" open>
              <summary className="font-bold text-sm text-[#0C2E2A] cursor-pointer">
                {isAr
                  ? 'كيف تتحقق OptimIQ من كفاءة الخبراء قبل الترشيح؟'
                  : 'How does OptimIQ verify experts before shortlisting?'}
              </summary>
              <p className="text-xs text-[#144D43] mt-2 leading-relaxed">
                {isAr
                  ? 'يمر كل ممارس بثلاث مراحل مستقلة: تأكيد المعرفة التخصصية، اختبار السلوك المهني، والتواصل المباشر مع العملاء السابقين.'
                  : 'Every practitioner passes three independent checks: domain knowledge validation, behavioural & judgement evaluation, and direct verification calls with past client sponsors.'}
              </p>
            </details>
            <details className="p-6">
              <summary className="font-bold text-sm text-[#0C2E2A] cursor-pointer">
                {isAr ? 'كم يستغرق الحصول على قائمة مختصرة؟' : 'How fast can we receive a shortlist?'}
              </summary>
              <p className="text-xs text-[#144D43] mt-2 leading-relaxed">
                {isAr
                  ? 'نتواصل معك خلال يوم عمل واحد، ونقدّم قائمة مختصرة من 3 خبراء موثّقين خلال أيام قليلة.'
                  : 'We respond within 1 business day and deliver a curated shortlist of pre-evaluated specialists within days.'}
              </p>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
}
