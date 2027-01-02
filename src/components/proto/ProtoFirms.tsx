'use client';

import React, { useCallback, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { EASE_EDITORIAL, EditorialReveal } from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';
import { SITE_CONFIG } from '@/config/siteConfig';
import { ProtoHeroSlider, type ProtoSlide } from './ProtoHeroSlider';
import { ProtoFilmBand } from './ProtoFilmBand';
import { ProtoFirmCalculator, type FirmCalcState } from './ProtoCalculator';
import { ProtoFaq } from './ProtoFaq';
import { useProtoUi } from './ProtoContext';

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

const NEEDS = ['New clients', 'Extra capacity', 'Both'];

export function ProtoFirms() {
  const { lang, isAr } = useLanguage();
  const membersLoginUrl = useMembersPortalLoginUrl();
  const router = useRouter();
  const { openFilm, openGuide, openBooking } = useProtoUi();

  const [calcState, setCalcState] = useState<FirmCalcState>({
    practitioners: 25,
    lost: 8,
    why: 'A mix of both',
    valueSlider: 50,
    typicalLabel: '$250K',
    missedLabel: '$2M',
    range: '$700K – $1M',
    extraProjects: '2–4',
  });
  const handleCalc = useCallback((s: FirmCalcState) => setCalcState(s), []);

  const [firmName, setFirmName] = useState('');
  const [contactNameTitle, setContactNameTitle] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [needType, setNeedType] = useState('');
  const [primaryDomain, setPrimaryDomain] = useState('');
  const [firmSize, setFirmSize] = useState('');
  const [notes, setNotes] = useState('');
  const [includeEstimate, setIncludeEstimate] = useState(false);
  const [websiteHp, setWebsiteHp] = useState('');
  const [formLoadedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const slides: ProtoSlide[] = isAr
    ? [
        {
          tab: 'المشكلة',
          eye: 'لشركات الاستشارات',
          h: 'عمل أفضل. شعار أصغر. ومناقصة ضاعت؟',
          p: 'غالباً ما تفوز الشركات الكبرى بالعلامة التجارية قبل مقارنة جودة التنفيذ.',
          cta: 'اكتشف كيف تغيّر ذلك',
          href: '#film',
        },
        {
          tab: 'الجدارة قبل التسويق',
          eye: 'الجدارة قبل التسويق',
          h: 'دع الاعتماد المستقل يتحدث عن كفاءتك.',
          p: 'خبراؤك مُقيَّمون وفق معيار OptimIQ: اعتماد موثّق لا مجرد ادعاء.',
          cta: 'سجّل شركتك',
          href: '#form',
        },
        {
          tab: 'طاقة عند الطلب',
          eye: 'طاقة عند الطلب',
          h: 'لا ترفض مشروعاً لنقص الخبراء.',
          p: 'أضف مستشارين وخبراء ومديري مشاريع موثّقين عندما يتجاوز المشروع طاقة فريقك.',
          cta: 'اكتشف ما يفوتك',
          href: '#calc',
        },
      ]
    : [
        {
          tab: 'The problem',
          eye: 'For Consulting Firms',
          h: 'Better Work. Smaller Logo.',
          hItalic: 'Lost Mandate?',
          p: 'Large firms often win on brand before delivery is even compared.',
          cta: 'See How to Change That',
          href: '#film',
        },
        {
          tab: 'Merit over marketing',
          eye: 'Merit Over Marketing',
          h: 'Let Independent Certification',
          hItalic: 'Make Your Case.',
          p: 'Your practitioners evaluated to the OptimIQ standard: a credential, not a claim.',
          cta: 'Register Your Firm',
          href: '#form',
        },
        {
          tab: 'Capacity on demand',
          eye: 'Capacity on Demand',
          h: 'Never Turn Down a Mandate',
          hItalic: 'for Lack of Bench.',
          p: 'Add verified Consultants, Advisors and PMs when a project outgrows your team.',
          cta: "See What You're Missing",
          href: '#calc',
        },
      ];

  const roadblocks = isAr
    ? [
        ['الظهور', 'العلامات الكبرى تفوز قبل مقارنة التنفيذ', 'تقييم مستقل: الجدارة قبل التسويق'],
        ['الوصول', 'أفضل المشاريع لا تُطرح علناً أبداً', 'مطابقة مع مشاريع منتقاة ومؤهلة مسبقاً'],
        ['الطاقة', 'المشروع يكبر فجأة عن طاقة فريقك', 'استعن بمجموعة خبراء OptimIQ الموثّقين'],
        ['الهوية', 'تخشى أن تفقد هويتك عند الشراكة', 'تحتفظ بعلامتك التجارية وعملائك'],
      ]
    : [
        ['Visibility', 'Big brands win before delivery is compared', 'Independent evaluation: merit over marketing'],
        ['Access', 'The best mandates are never openly advertised', 'Matched to selected, pre-qualified mandates'],
        ['Capacity', 'A mandate outgrows your bench overnight', "Draw on OptimIQ's verified pool"],
        ['Identity', 'Partnership feels like losing your identity', 'You keep your brand and your clients'],
      ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!firmName.trim() || !contactNameTitle.trim() || !workEmail.trim() || !phone.trim() || !needType) {
      setErrorMsg(isAr ? 'يرجى تعبئة جميع الحقول المطلوبة (*).' : 'Please complete all required fields (*).');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'firm',
          firmName: firmName.trim(),
          contactNameTitle: contactNameTitle.trim(),
          workEmail: workEmail.trim(),
          phone: phone.trim(),
          needType,
          primaryDomain: primaryDomain || 'Strategy & Growth',
          firmSize: firmSize || '11–50',
          estimatedWinback: includeEstimate ? calcState.range : '',
          language: lang,
          websiteHp,
          formLoadedAt,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Unable to submit right now. Please try again.');
        setSubmitting(false);
        return;
      }
      router.push('/thank-you-firm');
    } catch {
      setErrorMsg('Network error while submitting. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="fade-enter">
      {/* 1. Hero */}
      <ProtoHeroSlider
        slides={slides}
        filmLabelEn="TEASER 4 · GROW BIGGER, WITHOUT HIRING MORE"
        filmLabelAr="فيلم 4 · انمُ أكثر دون توظيف المزيد"
        filmDuration="1:00"
        filmDialogTitle="Teaser 4 · Grow Bigger, Without Hiring More · 60 sec"
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      {/* 2. Standalone Film + Takeaways */}
      <ProtoFilmBand
        id="film"
        layout="split"
        tone="dark"
        eyebrow={isAr ? 'فيلم 4 · 60 ثانية' : 'Teaser 4 · 60 sec'}
        title={isAr ? 'انمُ أكثر. دون توظيف المزيد.' : 'Grow Bigger. Without'}
        titleItalic={isAr ? undefined : 'Hiring More.'}
        cardTitle={isAr ? 'انمُ أكثر دون توظيف المزيد' : 'Grow Bigger, Without Hiring More'}
        duration="1:00"
        dialogTitle="Teaser 4 · Grow Bigger, Without Hiring More · 60 sec"
        takeaways={[
          isAr ? 'فرص مؤهلة متوافقة مع تخصصك' : 'Pre-qualified opportunities matched to your specialism',
          isAr ? 'خبراء موثّقون عندما يتجاوز المشروع طاقة فريقك' : 'Verified experts when a mandate outgrows your team',
          isAr ? 'علامتك التجارية وعملاؤك وطريقة عملك تبقى لك' : 'Your brand, your clients, your way of working',
        ]}
        ctaLabel={isAr ? 'سجّل شركتك' : 'Register Your Firm'}
        ctaHref="#form"
      />

      {/* 3. Challenge → Resolution (Open Hairline Rows) */}
      <section id="chal" className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'التحدي ← الحل' : 'Challenge → Resolution'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.6rem] font-normal text-[#061A17]">
              {isAr ? 'أين تتعثر الشركات.' : 'Where Firms Get Stuck.'}{' '}
              {!isAr && <em className="italic text-[#1E6C5D]">How OptimIQ Clears the Way.</em>}
            </h2>
          </div>

          <div className="divide-y divide-[#C6D4CE] border-t border-b border-[#C6D4CE]">
            {roadblocks.map(([tag, stuck, clear], i) => (
              <motion.div
                key={tag}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.06, ease: EASE_EDITORIAL }}
                className="py-6 grid md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-2 mono-label text-[14px] text-[#1E6C5D] font-semibold">
                  {tag}
                </div>
                <div className="md:col-span-4 text-[16.5px] text-[#64736E]">{stuck}</div>
                <div className="hidden md:flex md:col-span-1 justify-center text-[#2E8C77]">
                  {isAr ? '←' : '→'}
                </div>
                <div className="md:col-span-5 text-[16.5px] font-semibold text-[#061A17]">{clear}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Value Calculator */}
      <section id="calc" className="py-20 lg:py-24 bg-[#E6ECE9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <EditorialReveal className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'حاسبة الفرص الفائتة' : 'Missed Work Calculator'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.08] font-normal text-[#061A17]">
              {isAr ? 'كم من العمل فات شركتك العام الماضي؟' : 'How Much Work Did Your Firm Miss Last Year?'}
            </h2>
            <p className="text-[16.5px] text-[#47615A]">
              {isAr
                ? 'أربعة أسئلة. تعرّف على ما يمكنك استعادته مع بقاء علامتك وعملائك لك.'
                : 'Four questions. See what you could win back. Your brand, clients and way of working stay yours.'}
            </p>
          </EditorialReveal>
          <ProtoFirmCalculator onChange={handleCalc} />
        </div>
      </section>

      {/* 5. Four Simple Steps */}
      <section id="how" className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <h2 className="serif-brand text-3xl sm:text-[2.6rem] font-normal text-[#061A17]">
            {isAr ? 'أربع خطوات بسيطة.' : 'Four Simple Steps.'}
          </h2>
          <div className="relative">
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
              className="hidden md:block absolute top-[14px] inset-x-0 h-px bg-[#061A17]/30 origin-left rtl:origin-right"
            />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[
                ['01', isAr ? 'سجّل' : 'Register', isAr ? 'شركتك وفريقك' : 'Your firm and team'],
                ['02', isAr ? 'اعتمد' : 'Certify', isAr ? 'خبراؤك' : 'Your practitioners'],
                ['03', isAr ? 'مطابقة' : 'Get matched', isAr ? 'مشاريع عملاء' : 'Client projects'],
                ['04', isAr ? 'نفّذ وانمُ' : 'Deliver & grow', isAr ? 'ابنِ مكانتك' : 'Build your standing'],
              ].map(([idx, h, p], i) => (
                <div key={idx} className="space-y-3">
                  <span
                    className={`inline-flex w-7 h-7 rounded-full items-center justify-center mono-label text-[14px] ${
                      i === 3 ? 'bg-[#7BD5C2] text-[#061A17] font-semibold' : 'bg-[#061A17] text-[#F5F7F5]'
                    }`}
                  >
                    {idx}
                  </span>
                  <div className="serif-brand text-xl text-[#061A17] font-normal">{h}</div>
                  <p className="text-[16px] text-[#47615A]">{p}</p>
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => openFilm('Corporate Film 1 · Proven, Not Polished · 90 sec', '/prototype/film.mp4')}
            className="btn-outline-teal rounded-[2px] px-6 py-3 text-[16px] min-h-[44px]"
          >
            {isAr ? '▶ شاهد النظرة العامة (90 ثانية)' : '▶ Watch the 90-second overview'}
          </button>
        </div>
      </section>

      {/* 6. EXACT Archived 2-Column Growth Loop */}
      <section id="grow" className="py-20 lg:py-24 surface-dark vertical-hairlines-dark scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#7BD5C2] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#F4FBF9]">
                {isAr ? 'حلقة النمو' : 'The Growth Loop'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.8rem] leading-[1.06] font-normal text-[#F5F7F5]">
              {isAr ? 'عملاء أكثر. طاقة أكبر.' : 'More Clients. More Capacity.'}{' '}
              <em className="italic text-[#9FE7D6]">
                {isAr ? 'نمو متصاعد.' : 'More Growth.'}
              </em>
            </h2>
            <p className="text-[16.5px] text-[#C6DCD5] leading-[1.72]">
              {isAr
                ? 'إيرادات أكبر. تنفيذ أدق. مكانة أقوى.'
                : 'More revenue. Sharper delivery. A stronger position.'}
            </p>
          </div>

          <div className="lg:col-span-7 flex justify-center">
            <div className="relative w-full max-w-[540px] py-6 flex flex-col items-center">
              <div className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-square flex items-center justify-center">
                <svg viewBox="0 0 360 360" className="w-full h-full" aria-hidden="true">
                  <g transform="translate(180 180)">
                    <motion.circle
                      cx="0"
                      cy="0"
                      r="118"
                      fill="none"
                      stroke="rgba(123,213,194,0.45)"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    />
                  </g>
                </svg>

                <div className="absolute top-1 inset-x-0 flex justify-center">
                  <div className="bg-[#0C2E2A] border border-[#7BD5C2]/40 px-4 py-2.5 text-center shadow-lg">
                    <div className="text-[16px] font-semibold text-[#F5F7F5]">
                      {isAr ? 'طلب أكبر' : 'More demand'}
                    </div>
                    <div className="mono-label text-[13.5px] text-[#9EB9B0]">
                      {isAr ? 'مشاريع عملاء منتقاة' : 'Selected client mandates'}
                    </div>
                  </div>
                </div>

                <div className="absolute serif-brand text-xl sm:text-2xl text-[#7BD5C2] text-center max-w-[170px] leading-tight pointer-events-none">
                  {isAr ? 'نمو متصاعد ومستدام' : 'Compounding Growth'}
                </div>
              </div>

              <div className="relative z-10 -mt-10 sm:-mt-12 w-full grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-10">
                <div className="bg-[#0C2E2A] border border-[#7BD5C2]/40 px-4 py-3 text-center shadow-lg">
                  <div className="text-[16px] font-semibold text-[#F5F7F5]">
                    {isAr ? 'برامج أكبر' : 'Bigger programmes'}
                  </div>
                  <div className="mono-label text-[13.5px] text-[#9EB9B0]">
                    {isAr ? 'مشاريع أكبر ومتعددة السنوات' : 'Larger, multi-year mandates'}
                  </div>
                </div>
                <div className="bg-[#0C2E2A] border border-[#7BD5C2]/40 px-4 py-3 text-center shadow-lg">
                  <div className="text-[16px] font-semibold text-[#F5F7F5]">
                    {isAr ? 'طاقة معتمدة' : 'Certified capacity'}
                  </div>
                  <div className="mono-label text-[13.5px] text-[#9EB9B0]">
                    {isAr ? 'فريقك + خبراء OptimIQ' : "Your team + OptimIQ's bench"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Open Underline Firm Registration Form */}
      <section id="form" className="py-20 lg:py-28 surface-paper scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <EditorialReveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'تسجيل الشركاء' : 'Firm Enquiry Form'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'سجّل شركتك.' : 'Register Your Firm.'}
            </h2>
            <p className="text-[16.5px] text-[#47615A] leading-[1.72]">
              {isAr
                ? 'دقيقة واحدة تقريباً. عملاء جدد، فريق إضافي، أو كلاهما.'
                : 'About a minute. New clients, extra bench, or both.'}
            </p>
          </EditorialReveal>

          <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-8" noValidate>
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="f-hp">Company website</label>
              <input
                id="f-hp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteHp}
                onChange={(e) => setWebsiteHp(e.target.value)}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="f-ffirm" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'اسم الشركة *' : 'Firm name *'}
                </label>
                <input
                  id="f-ffirm"
                  type="text"
                  required
                  value={firmName}
                  onChange={(e) => setFirmName(e.target.value)}
                  placeholder="Your consulting firm"
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="f-fname" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'اسمك والمسمى الوظيفي *' : 'Your name & title *'}
                </label>
                <input
                  id="f-fname"
                  type="text"
                  required
                  value={contactNameTitle}
                  onChange={(e) => setContactNameTitle(e.target.value)}
                  placeholder="e.g. Managing Partner"
                  className="editorial-input"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="f-femail" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'البريد الإلكتروني *' : 'Email *'}
                </label>
                <input
                  id="f-femail"
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="partner@firm.com"
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="f-fphone" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                </label>
                <input
                  id="f-fphone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+971 / +966 …"
                  className="editorial-input"
                />
              </div>
            </div>

            <fieldset className="space-y-2.5 border-0 p-0 m-0">
              <legend className="block mono-label text-[14px] text-[#1E6C5D]">
                {isAr ? 'ما الذي تحتاجه؟ *' : 'What do you need? *'}
              </legend>
              <div className="flex flex-wrap gap-x-7 gap-y-2 border-b border-[#B8C8C2]">
                {NEEDS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setNeedType(n)}
                    className={`pb-3 text-[16px] transition-colors border-b-2 -mb-px ${
                      needType === n
                        ? 'border-[#061A17] text-[#061A17] font-semibold'
                        : 'border-transparent text-[#47615A] hover:text-[#061A17]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="f-farea" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'المجال الرئيسي' : 'Main area'}
                </label>
                <select
                  id="f-farea"
                  value={primaryDomain}
                  onChange={(e) => setPrimaryDomain(e.target.value)}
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
              <div>
                <label htmlFor="f-fsize" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'حجم الشركة' : 'Firm size'}
                </label>
                <select
                  id="f-fsize"
                  value={firmSize}
                  onChange={(e) => setFirmSize(e.target.value)}
                  className="editorial-input"
                >
                  <option value="">{isAr ? 'اختر' : 'Choose'}</option>
                  <option>1–10</option>
                  <option>11–50</option>
                  <option>51–100</option>
                  <option>101–200</option>
                  <option>200+</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="f-fmore" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                {isAr ? 'أي تفاصيل أخرى؟' : 'Anything else?'}
              </label>
              <textarea
                id="f-fmore"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={isAr ? 'وصف مختصر' : 'A short description'}
                className="editorial-input"
              />
            </div>

            <div className="space-y-2.5">
              <label htmlFor="f-fest" className="flex items-start gap-3 cursor-pointer text-[17.5px] text-[#0C2E2A]">
                <input
                  id="f-fest"
                  type="checkbox"
                  checked={includeEstimate}
                  onChange={(e) => setIncludeEstimate(e.target.checked)}
                  className="w-5 h-5 mt-0.5 accent-[#061A17] flex-shrink-0"
                />
                <span>
                  {isAr
                    ? 'إرفاق التقدير من الحاسبة مع هذا الطلب'
                    : 'Include my estimate from the calculator with this enquiry'}
                </span>
              </label>
              {includeEstimate && (
                <div className="border-s-2 border-[#1E6C5D] ps-3 py-1 text-[16px] text-[#0C2E2A]" dir="ltr">
                  {calcState.practitioners} practitioners · {calcState.lost} projects missed · {calcState.why} · typical {calcState.typicalLabel} · win-back: {calcState.range}
                </div>
              )}
            </div>

            {errorMsg && (
              <div role="alert" className="py-3 border-b border-red-400 text-red-900 text-[14.5px] font-semibold">
                {errorMsg}
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="btn-deep-teal rounded-[2px] px-8 py-4 text-[16px] disabled:opacity-60 inline-flex items-center gap-2 min-h-[48px]"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>
                  {submitting
                    ? isAr ? 'جارٍ الإرسال...' : 'Submitting...'
                    : isAr ? 'سجّل شركتك' : 'Register Your Firm'}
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
                <Link href="/contact" className="text-[#061A17] font-semibold underline underline-offset-4">
                  {isAr ? 'فريق الشراكات' : 'Partnerships'}
                </Link>
                <span>·</span>
                <a href={membersLoginUrl} className="text-[#061A17] font-semibold underline underline-offset-4">
                  {isAr ? 'دخول الأعضاء' : 'Members Login'}
                </a>
              </span>
            </div>
          </form>
        </div>
      </section>

      {/* 8. FAQ */}
      <ProtoFaq
        title={isAr ? 'أسئلة الشركات الشائعة.' : 'Questions Firms Ask.'}
        surfaceClass="bg-[#E6ECE9]"
        items={
          isAr
            ? [
                { q: 'هل نحتفظ بعلامتنا التجارية وعلاقاتنا مع العملاء؟', a: 'نعم. تحتفظ باسمك وعملائك وطريقة عملك.' },
                { q: 'كيف تتم مطابقة المشاريع مع شركتنا؟', a: 'بحسب تخصصك وطاقتك الاستيعابية واحتياج العميل.' },
                { q: 'هل يمكن اعتماد مستشاري شركتنا كأفراد؟', a: 'يمكن مناقشة اعتماد فريقك ضمن مكالمة فريق الشراكات ودليل شراكة الشركات.' },
                { q: 'هل توجد رسوم للشراكة؟', a: 'تُوضَّح المبادئ التجارية في دليل شراكة الشركات وخلال مكالمة التعارف.' },
              ]
            : [
                { q: 'Do we keep our brand and client relationships?', a: 'Yes. You keep your name, your clients and your way of working.' },
                { q: 'How are mandates matched to our firm?', a: "By your specialism, your capacity and the client's need." },
                { q: 'Can our individual consultants be certified too?', a: 'Team certification options are covered in the Firm Partnership Guide and on your partnerships call.' },
                { q: 'Is there a fee to partner?', a: 'Commercial terms are shared in the Firm Partnership Guide and during your partnerships call.' },
              ]
        }
      />

      {/* 9. Firm Guide Strip */}
      <section className="py-12 surface-paper border-t border-[#C6D4CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="serif-brand text-2xl sm:text-3xl font-normal text-[#061A17]">
              {isAr ? 'اطّلع على نموذج الشراكة الكامل.' : 'See the Full Partnership Model.'}
            </h2>
            <p className="text-[16px] text-[#47615A]">
              {isAr
                ? 'المستويات، وآلية مشاركة الخبراء، وكيف نعمل معاً.'
                : 'Levels, shared experts and how we work together.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openGuide('firm')}
            className="btn-deep-teal rounded-[2px] px-6 py-3 text-[16px] min-h-[48px]"
          >
            {isAr ? 'افتح دليل الشركات' : 'Download the Firm Guide'}
          </button>
        </div>
      </section>
    </div>
  );
}
