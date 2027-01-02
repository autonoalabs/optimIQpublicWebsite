'use client';

import React, { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { EASE_EDITORIAL, EditorialReveal } from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';
import { SITE_CONFIG } from '@/config/siteConfig';
import { ProtoHeroSlider, type ProtoSlide } from './ProtoHeroSlider';
import { ProtoFilmBand } from './ProtoFilmBand';
import { ProtoConsultantCalculator, type ConsultantCalcState } from './ProtoCalculator';
import { ProtoFaq } from './ProtoFaq';
import { useProtoUi } from './ProtoContext';

const ROLES: Array<[ConsultantCalcState['role'], string, string]> = [
  ['Consultant', 'Solve real problems for clients who value evidence.', 'Apply as a Consultant'],
  ['Strategic Advisor', 'Bring senior judgement to high-stakes decisions.', 'Apply as an Advisor'],
  ['Project Manager', 'Lead complex work and own its delivery.', 'Apply as a PM'],
];

const AREAS = [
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

export function ProtoConsultants() {
  const { lang, isAr } = useLanguage();
  const membersLoginUrl = useMembersPortalLoginUrl();
  const router = useRouter();
  const { openFilm, openGuide, openBooking } = useProtoUi();

  const [roleType, setRoleType] = useState<ConsultantCalcState['role'] | ''>('');
  const [calcState, setCalcState] = useState<ConsultantCalcState>({
    role: 'Consultant',
    years: 12,
    days: 90,
    rate: 750,
    range: '+$30K – $40K',
    startLevel: 'Senior Practitioner',
    levelIndex: 2,
  });
  const handleCalc = useCallback((s: ConsultantCalcState) => setCalcState(s), []);

  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experienceYears, setExperienceYears] = useState('');
  const [mainDomain, setMainDomain] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvFileName, setCvFileName] = useState('');
  const [includeEstimate, setIncludeEstimate] = useState(false);
  const [websiteHp, setWebsiteHp] = useState('');
  const [formLoadedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'uploading' | 'submitting'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const slides: ProtoSlide[] = isAr
    ? [
        {
          tab: 'المشكلة',
          eye: 'للمستشارين والخبراء ومديري المشاريع',
          h: 'العمل المتميز لا يحتاج إلى شعار شهير.',
          p: 'كثير من المحترفين الأكفاء يُغفَلون لغياب جهة عمل كبرى أو شبكة معارف.',
          cta: 'اكتشف كيف يتغير ذلك',
          href: '#film',
        },
        {
          tab: 'معيار واحد',
          eye: 'معيار واحد للجميع',
          h: 'احصل على التقدير بناءً على ما أنجزته فعلياً.',
          p: 'شركة عالمية أو متخصصة أو مستقل: نفس التقييم ينطبق على الجميع.',
          cta: 'قدّم طلبك في دقيقتين',
          href: '#form',
        },
        {
          tab: 'مشاريع منتقاة',
          eye: 'مشاريع منتقاة',
          h: 'توقّف عن ملاحقة العملاء. دع العملاء المناسبين يجدونك.',
          p: 'مشاريع عبر الخليج وأوروبا وآسيا والمحيط الهادئ، بعضها غير معلن للعامة.',
          cta: 'اكتشف إلى أين يمكن أن تصل',
          href: '#calc',
        },
      ]
    : [
        {
          tab: 'The problem',
          eye: 'For Consultants, Advisors & PMs',
          h: "Brilliant Work Shouldn't Need",
          hItalic: 'a Famous Logo.',
          p: 'Too many capable professionals are overlooked for lack of a big-brand employer or network.',
          cta: 'See How That Changes',
          href: '#film',
        },
        {
          tab: 'One standard',
          eye: 'One Standard for Everyone',
          h: 'Be Recognised for What',
          hItalic: "You've Actually Delivered.",
          p: 'Global firm, boutique or independent: the same evaluation applies to all.',
          cta: 'Apply in 2 Minutes',
          href: '#form',
        },
        {
          tab: 'Premium mandates',
          eye: 'Premium Mandates',
          h: 'Stop Chasing Clients.',
          hItalic: 'Let the Right Ones Find You.',
          p: 'Engagements across the GCC, Europe and Asia-Pacific, some never advertised publicly.',
          cta: 'See Where OptimIQ Could Take You',
          href: '#calc',
        },
      ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!roleType || !fullName.trim() || !workEmail.trim() || !phone.trim() || !experienceYears || !mainDomain) {
      setErrorMsg(isAr ? 'يرجى تعبئة جميع الحقول المطلوبة (*).' : 'Please complete all required fields (*).');
      return;
    }
    if (!linkedinUrl.trim() && !cvFile) {
      setErrorMsg(isAr ? 'أضف رابط LinkedIn أو أرفق سيرتك الذاتية.' : 'Add a LinkedIn URL or attach your CV.');
      return;
    }
    setSubmitting(true);
    try {
      let uploadedRef = '';
      if (cvFile) {
        setSubmitStatus('uploading');
        const fd = new FormData();
        fd.append('file', cvFile);
        const upRes = await fetch('/api/uploads/cv', {
          method: 'POST',
          body: fd,
        });
        const upData = await upRes.json().catch(() => ({}));
        if (!upRes.ok || !upData.ok || !upData.fileRef) {
          setErrorMsg(
            upData.error ||
              (isAr
                ? 'تعذّر رفع السيرة الذاتية. يرجى المحاولة مجدداً أو إضافة رابط LinkedIn.'
                : 'Unable to upload your CV. Please try again or add a LinkedIn URL.')
          );
          setSubmitting(false);
          setSubmitStatus('idle');
          return;
        }
        uploadedRef = String(upData.fileRef);
      }

      setSubmitStatus('submitting');
      const profileValue = linkedinUrl.trim() || uploadedRef;
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'consultant',
          roleType,
          fullName: fullName.trim(),
          workEmail: workEmail.trim(),
          phone: phone.trim(),
          experienceYears,
          mainDomain,
          profileUrl: profileValue,
          startingTier: includeEstimate ? calcState.startLevel : '',
          estimatedUpside: includeEstimate ? calcState.range : '',
          language: lang,
          websiteHp,
          formLoadedAt,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Unable to submit right now. Please try again.');
        setSubmitting(false);
        setSubmitStatus('idle');
        return;
      }
      router.push('/thank-you-consultant');
    } catch {
      setErrorMsg('Network error while submitting. Please try again.');
      setSubmitting(false);
      setSubmitStatus('idle');
    }
  };

  return (
    <div className="fade-enter">
      {/* 1. Hero */}
      <ProtoHeroSlider
        slides={slides}
        filmLabelEn="TEASER 3 · YOUR RESULTS SPEAK FIRST"
        filmLabelAr="فيلم 3 · نتائجك تتحدث أولاً"
        filmDuration="1:00"
        filmDialogTitle="Teaser 3 · Your Results Speak First · 60 sec"
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      {/* 2. Standalone Film + Takeaways */}
      <ProtoFilmBand
        id="film"
        layout="split"
        tone="dark"
        eyebrow={isAr ? 'فيلم 3 · 60 ثانية' : 'Teaser 3 · 60 sec'}
        title={isAr ? 'هل يمكنك إثبات ذلك؟' : 'Can You Prove'}
        titleItalic={isAr ? undefined : 'It?'}
        cardTitle={isAr ? 'نتائجك تتحدث أولاً' : 'Your Results Speak First'}
        duration="1:00"
        dialogTitle="Teaser 3 · Your Results Speak First · 60 sec"
        takeaways={[
          isAr ? 'نتائجك أهم من اسم جهة عملك' : "Your results count more than your employer's name",
          isAr ? 'تصنيف موثّق يدعم أجرك' : 'A verified standing that supports your rate',
          isAr ? 'مشاريع غير معلنة للعامة' : 'Mandates that are not advertised publicly',
        ]}
        ctaLabel={isAr ? 'قدّم طلبك في دقيقتين' : 'Apply in 2 Minutes'}
        ctaHref="#form"
      />

      {/* 3. Choose Your Path — 3 Open Hairline Roles */}
      <section id="roles" className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'اختر مسارك' : 'Choose Your Path'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.6rem] leading-[1.08] font-normal text-[#061A17]">
              {isAr ? 'أي مسار يصف عملك بشكل أدق؟' : 'Which Best Describes Your Work?'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10 border-t border-[#C6D4CE] pt-10">
            {ROLES.map(([name, desc, cta], i) => (
              <EditorialReveal key={name} delay={i * 0.08} className="group flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="mono-label text-[14px] text-[#2E8C77]">0{i + 1}</span>
                  <h3 className="serif-brand text-2xl sm:text-[1.9rem] font-normal text-[#061A17]">
                    {name}
                  </h3>
                  <p className="text-[17.5px] sm:text-[16.5px] text-[#47615A] leading-[1.7]">{desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setRoleType(name);
                    document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-start pt-3 border-t border-[#C6D4CE] group-hover:border-[#061A17] text-[16px] font-semibold text-[#061A17] group-hover:text-[#1E6C5D] transition-colors"
                >
                  {cta} {isAr ? '←' : '→'}
                </button>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Five Clear Steps Rail */}
      <section id="how" className="py-20 lg:py-24 bg-[#E6ECE9] border-b border-[#C6D4CE] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'رحلة الانضمام' : 'Your Journey'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.6rem] leading-[1.08] font-normal text-[#061A17]">
              {isAr ? 'خمس خطوات واضحة. احفظ وتابع في أي وقت.' : 'Five Clear Steps.'}{' '}
              {!isAr && <em className="italic text-[#1E6C5D]">Save and Resume Anytime.</em>}
            </h2>
          </div>

          <div className="relative">
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.0, ease: EASE_EDITORIAL }}
              className="hidden md:block absolute top-[14px] inset-x-0 h-px bg-[#061A17]/30 origin-left rtl:origin-right"
            />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
              {[
                ['01', isAr ? 'قدّم' : 'Apply', isAr ? 'دقيقتان' : '2 minutes'],
                ['02', isAr ? 'ابنِ ملفك' : 'Build profile', isAr ? 'بالسرعة التي تناسبك' : 'At your pace'],
                ['03', isAr ? 'تحدث معنا' : 'Talk to us', isAr ? 'مكالمة قصيرة' : 'A short call'],
                ['04', isAr ? 'مراجعة' : 'Review', isAr ? 'فحص من خبراء' : 'Real people check'],
                ['05', isAr ? 'نتيجتك' : 'Your result', isAr ? 'اعرف مستواك' : 'See your level'],
              ].map(([idx, h, p], i) => (
                <div key={idx} className="space-y-3">
                  <span
                    className={`inline-flex w-7 h-7 rounded-full items-center justify-center mono-label text-[14px] ${
                      i === 4 ? 'bg-[#7BD5C2] text-[#061A17] font-semibold' : 'bg-[#061A17] text-[#F5F7F5]'
                    }`}
                  >
                    {idx}
                  </span>
                  <div className="serif-brand text-xl text-[#061A17] font-normal">{h}</div>
                  <div className="text-[15.5px] text-[#47615A]">{p}</div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => openFilm('Corporate Film 3 · Your Results Speak First · 2 min')}
            className="btn-outline-teal rounded-[2px] px-6 py-3 text-[16px] min-h-[44px]"
          >
            {isAr ? '▶ شاهد الشرح في دقيقتين' : '▶ Watch the 2-minute explainer'}
          </button>
        </div>
      </section>

      {/* 5. Calculator + Career Ladder */}
      <section id="calc" className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <EditorialReveal className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'مسار العوائد' : 'Earnings Pathway'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.08] font-normal text-[#061A17]">
              {isAr ? 'إلى أين يمكن أن تأخذك OptimIQ؟' : 'Where Could OptimIQ Take You?'}
            </h2>
            <p className="text-[16.5px] text-[#47615A]">
              {isAr
                ? 'أربعة أسئلة. تعرّف على عائدك المحتمل ونقطة البداية.'
                : 'Four questions. See your upside and where you could start.'}
            </p>
          </EditorialReveal>
          <ProtoConsultantCalculator
            showLadder
            externalRole={roleType || undefined}
            onChange={handleCalc}
          />
        </div>
      </section>

      {/* 6. Open Underline Application Form + S3 CV Upload */}
      <section id="form" className="py-20 lg:py-28 bg-[#E6ECE9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <EditorialReveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'التقديم السريع' : 'Quick Application'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'قدّم طلبك في دقيقتين.' : 'Apply in 2 Minutes.'}
            </h2>
            <p className="text-[16.5px] text-[#47615A] leading-[1.72]">
              {isAr
                ? 'نؤكد بريدك الإلكتروني وهاتفك أولاً، ثم تكمل ملفك الكامل داخل البوابة بالسرعة التي تناسبك.'
                : 'We verify your email and phone first. Then you finish your full profile in the portal, at your own pace.'}
            </p>
          </EditorialReveal>

          <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-8" noValidate>
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="e-hp">Company website</label>
              <input
                id="e-hp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteHp}
                onChange={(e) => setWebsiteHp(e.target.value)}
              />
            </div>

            <fieldset className="space-y-2.5 border-0 p-0 m-0">
              <legend className="block mono-label text-[14px] text-[#1E6C5D]">
                {isAr ? 'أتقدم بصفة *' : "I'm applying as *"}
              </legend>
              <div className="flex flex-wrap gap-x-7 gap-y-2 border-b border-[#B8C8C2]">
                {ROLES.map(([name]) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={roleType === name}
                    onClick={() => setRoleType(name)}
                    className={`pb-3 text-[16px] sm:text-[17.5px] transition-colors border-b-2 -mb-px min-h-[40px] ${
                      roleType === name
                        ? 'border-[#061A17] text-[#061A17] font-semibold'
                        : 'border-transparent text-[#47615A] hover:text-[#061A17]'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
              {!roleType && (
                <p className="text-[15px] text-[#5B7069]">
                  {isAr ? 'اختر أحد المسارات أعلاه للمتابعة.' : 'Select one role above to continue.'}
                </p>
              )}
            </fieldset>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="e-fname" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'الاسم الكامل *' : 'Full name *'}
                </label>
                <input
                  id="e-fname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="e-femail" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'البريد الإلكتروني للعمل *' : 'Work email *'}
                </label>
                <input
                  id="e-femail"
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
                <label htmlFor="e-fphone" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                </label>
                <input
                  id="e-fphone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+966 / +971 …"
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="e-fyears" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'سنوات الخبرة *' : 'Years of experience *'}
                </label>
                <select
                  id="e-fyears"
                  required
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(e.target.value)}
                  className="editorial-input"
                >
                  <option value="">{isAr ? 'اختر' : 'Choose'}</option>
                  <option>5–10 years</option>
                  <option>10–15 years</option>
                  <option>15–20 years</option>
                  <option>20+ years</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="e-farea" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                {isAr ? 'المجال الرئيسي *' : 'Main area *'}
              </label>
              <select
                id="e-farea"
                required
                value={mainDomain}
                onChange={(e) => setMainDomain(e.target.value)}
                className="editorial-input"
              >
                <option value="">{isAr ? 'اختر من المجالات التسعة' : 'Choose one of nine'}</option>
                {AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
                <div>
                  <label htmlFor="e-flink" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                    {isAr ? 'رابط LinkedIn' : 'LinkedIn URL'}
                  </label>
                  <input
                    id="e-flink"
                    type="text"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/…"
                    className="editorial-input"
                  />
                </div>
                <div>
                  <label htmlFor="e-fcv" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                    {isAr ? 'أو أرفق السيرة الذاتية (PDF أو Word، بحد أقصى 5 ميجابايت)' : 'Or attach your CV (PDF or Word, max 5 MB)'}
                  </label>
                  <input
                    id="e-fcv"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      if (file && file.size > 5 * 1024 * 1024) {
                        setErrorMsg(
                          isAr
                            ? 'حجم السيرة الذاتية يجب ألا يتجاوز 5 ميجابايت.'
                            : 'CV file must be 5 MB or smaller.'
                        );
                        e.target.value = '';
                        setCvFile(null);
                        setCvFileName('');
                        return;
                      }
                      setErrorMsg('');
                      setCvFile(file);
                      setCvFileName(file?.name || '');
                    }}
                    className="block w-full text-[16px] text-[#061A17] pt-2 file:me-3 file:rounded-[2px] file:border-0 file:bg-[#061A17] file:text-[#7BD5C2] file:px-3.5 file:py-2 file:text-[15px] file:font-semibold file:cursor-pointer"
                  />
                  {cvFileName && (
                    <span className="block text-[15px] text-[#1E6C5D] mt-1">
                      {isAr ? `الملف المختار: ${cvFileName}` : `Selected: ${cvFileName}`}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-[15px] text-[#5B7069]">
                {isAr
                  ? '* أدخل رابط LinkedIn أو أرفق سيرتك الذاتية (أحدهما مطلوب).'
                  : '* Provide either your LinkedIn URL or attach your CV (at least one is required).'}
              </p>
            </div>

            <div className="space-y-2.5">
              <label htmlFor="e-fest" className="flex items-start gap-3 cursor-pointer text-[17.5px] text-[#0C2E2A]">
                <input
                  id="e-fest"
                  type="checkbox"
                  checked={includeEstimate}
                  onChange={(e) => setIncludeEstimate(e.target.checked)}
                  className="w-5 h-5 mt-0.5 accent-[#061A17] flex-shrink-0"
                />
                <span>
                  {isAr
                    ? 'إرفاق التقدير من الحاسبة مع طلبي'
                    : 'Include my estimate from the calculator with my application'}
                </span>
              </label>
              {includeEstimate && (
                <div className="border-s-2 border-[#1E6C5D] ps-3 py-1 text-[16px] text-[#0C2E2A]" dir="ltr">
                  {calcState.role} · {calcState.years} years · {calcState.days} days · ${calcState.rate}/day · estimate: {calcState.range}, {calcState.startLevel}
                </div>
              )}
            </div>

            {errorMsg && (
              <div role="alert" className="py-3 border-b border-red-400 text-red-900 text-[14.5px] font-semibold">
                {errorMsg}
              </div>
            )}

            <div className="pt-2 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className="btn-deep-teal rounded-[2px] px-8 py-4 text-[16px] disabled:opacity-60 inline-flex items-center gap-2 min-h-[48px]"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>
                    {submitStatus === 'uploading'
                      ? isAr ? 'جارٍ رفع السيرة الذاتية...' : 'Uploading CV...'
                      : submitting
                        ? isAr ? 'جارٍ الإرسال...' : 'Submitting...'
                        : isAr ? 'ابدأ طلبي' : 'Start My Application'}
                  </span>
                </button>
                <span className="text-[16px] text-[#47615A] flex flex-wrap items-center gap-2">
                  <span>{isAr ? 'تفضل الحديث أولاً؟' : 'Prefer to talk first?'}</span>
                  <button
                    type="button"
                    onClick={openBooking}
                    className="text-[#061A17] font-semibold underline underline-offset-4"
                  >
                    {isAr ? 'احجز مكالمة Zoom' : 'Book a Zoom call'}
                  </button>
                  <span>·</span>
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#061A17] font-semibold underline underline-offset-4"
                  >
                    {isAr ? 'واتساب' : 'WhatsApp'}
                  </a>
                  <span>·</span>
                  <a href={membersLoginUrl} className="text-[#061A17] font-semibold underline underline-offset-4">
                    {isAr ? 'دخول بوابة الأعضاء' : 'Members Portal Login'}
                  </a>
                </span>
              </div>
              <p className="text-[15px] text-[#47615A]">
                {isAr
                  ? 'يبقى ملفك خاصاً حتى مطابقة مشروع.'
                  : 'Your profile stays private until a project matches.'}
              </p>
            </div>
          </form>
        </div>
      </section>

      {/* 7. FAQ */}
      <ProtoFaq
        title={isAr ? 'أسئلة المحترفين الشائعة.' : 'Questions Professionals Ask.'}
        surfaceClass="surface-paper"
        items={
          isAr
            ? [
                { q: 'هل يمكنني التقديم إذا لم أعمل في شركة استشارات كبرى؟', a: 'نعم. يُطبَّق نفس المعيار سواء كنت من شركة عالمية أو متخصصة أو من مسار مستقل.' },
                { q: 'كم تستغرق المراجعة؟', a: 'تبدأ المراجعة بعد استكمال ملفك وتوثيقه، وتُحدَّث حالتك داخل البوابة.' },
                { q: 'هل يجب العمل حصرياً مع OptimIQ؟', a: 'لا يُشترط العمل الحصري. يمكنك إدارة أعمالك الخاصة بالتوازي مع مشاريع OptimIQ.' },
                { q: 'كيف أحصل على مستحقاتي؟', a: 'بنظام المشروع أو العقد المستمر أو أجر مرتبط بالنتيجة، باتفاق قبل بدء كل مشروع.' },
                { q: 'هل توجد رسوم للتقديم أو الاعتماد؟', a: 'اطّلع على دليل الممارس المهني للاطلاع على معايير التقديم والعضوية الحالية.' },
                { q: 'كيف يفيدني الاعتماد؟', a: 'تصنيف موثّق يثق به العملاء ويفتح لك مشاريع أعلى أهمية.' },
              ]
            : [
                { q: "Can I apply if I don't come from a large consulting firm?", a: 'Yes. The same standard applies whether you come from a global firm, a boutique practice or an independent career.' },
                { q: 'How long does the review take?', a: 'Review begins once your profile is complete and verified, with progress updates inside the Members Portal.' },
                { q: 'Do I have to work only with OptimIQ?', a: 'No exclusivity is required. You can continue your independent practice alongside OptimIQ engagements.' },
                { q: 'How do I get paid?', a: 'By project, retainer or success fee, agreed before each engagement.' },
                { q: 'Is there a fee to apply or get certified?', a: "See the Professional's Guide for current membership and application standards." },
                { q: 'How does certification help me?', a: 'A verified standing that clients trust, and access to higher-stakes mandates. See OptimIQ Certified.' },
              ]
        }
      />

      {/* 8. Guide Strip */}
      <section className="py-12 surface-paper border-t border-[#C6D4CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="serif-brand text-2xl sm:text-3xl font-normal text-[#061A17]">
              {isAr ? 'اعرف ما ينتظرك.' : 'Know What to Expect.'}
            </h2>
            <p className="text-[16px] text-[#47615A]">
              {isAr
                ? 'كل خطوة، وما يجب تجهيزه، ومستويات المسار المهني.'
                : 'Each step, what to prepare, and the career levels.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openGuide('consultant')}
            className="btn-deep-teal rounded-[2px] px-6 py-3 text-[16px] min-h-[48px]"
          >
            {isAr ? 'افتح الدليل' : 'Download the Guide'}
          </button>
        </div>
      </section>
    </div>
  );
}
