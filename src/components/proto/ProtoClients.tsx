'use client';

import React, { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { EASE_EDITORIAL, EditorialReveal } from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import { SITE_CONFIG } from '@/config/siteConfig';
import { ProtoHeroSlider, type ProtoSlide } from './ProtoHeroSlider';
import { ProtoFilmBand } from './ProtoFilmBand';
import { ProtoClientCalculator, type ClientCalcState } from './ProtoCalculator';
import { ProtoFaq } from './ProtoFaq';
import { useProtoUi } from './ProtoContext';

const AREAS = [
  ['Strategy & Growth', 'Transformation · Go-to-market · Operational excellence'],
  ['Revenue Enhancement', 'Business development · Marketing · Sales'],
  ['Customer & Market Experience', 'Customer journeys · Brand · CX'],
  ['Digital Transformation', 'Cybersecurity · Cloud · Data & analytics'],
  ['AI & Emerging Tech', 'GenAI integration · Automation · Machine learning'],
  ['Supply Chain & ESG', 'Sustainable sourcing · Logistics · ESG compliance'],
  ['Finance & Operations', 'FP&A · Legal compliance · Process improvement'],
  ['Talent & Manpower', 'High-volume sourcing · Mobilisation · Executive search'],
  ['People, L&D & Culture', 'Corporate training · Leadership coaching · Change'],
];

const NEEDS = ['A Consultant', 'A Strategic Advisor', 'A Project Manager', 'Not sure yet'];

const TEAM_ROWS = [
  { key: 'lead', labelEn: 'Project lead', labelAr: 'قائد المشروع', max: 2, noteEn: 'One accountable senior lead', noteAr: 'قائد واحد مسؤول' },
  { key: 'advisor', labelEn: 'Strategic advisors', labelAr: 'مستشارون استراتيجيون', max: 4, noteEn: 'Board & executive judgement', noteAr: 'حكم استراتيجي وتنفيذي' },
  { key: 'local', labelEn: 'Local experts (on-site)', labelAr: 'خبراء محليون (في الموقع)', max: 8, noteEn: 'Language, culture & access', noteAr: 'اللغة والثقافة والقرب' },
  { key: 'global', labelEn: 'Global experts (remote / as needed)', labelAr: 'خبراء دوليون (عن بُعد / عند الحاجة)', max: 4, noteEn: 'Deep niche capability', noteAr: 'خبرة تخصصية عميقة' },
] as const;

export function ProtoClients() {
  const { lang, isAr } = useLanguage();
  const router = useRouter();
  const { openFilm, openGuide, openBooking } = useProtoUi();

  const [counts, setCounts] = useState<Record<string, number>>({
    lead: 1,
    advisor: 0,
    local: 3,
    global: 1,
  });
  const totalExperts = Object.values(counts).reduce((a, b) => a + b, 0);

  const [calcState, setCalcState] = useState<ClientCalcState>({
    budgetSlider: 50,
    who: 'Big-name global firm',
    projectKind: 'Transformation',
    budgetLabel: '$500K',
    range: '$180K – $240K',
  });
  const handleCalc = useCallback((s: ClientCalcState) => setCalcState(s), []);

  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [needType, setNeedType] = useState('');
  const [domainArea, setDomainArea] = useState('');
  const [summary, setSummary] = useState('');
  const [includeEstimate, setIncludeEstimate] = useState(false);
  const [websiteHp, setWebsiteHp] = useState('');
  const [formLoadedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const slides: ProtoSlide[] = isAr
    ? [
        {
          tab: 'المشكلة',
          eye: 'للمؤسسات',
          h: 'وظّفت على سيرة ذاتية ممتازة. ودفعت ثمن سوء الاختيار؟',
          p: 'التوصيات والانطباعات الأولى طرق مكلفة لاختيار مستشار.',
          cta: 'اكتشف كيف نعالج ذلك',
          href: '#film',
        },
        {
          tab: 'منهجية OptimIQ',
          eye: 'منهجية OptimIQ',
          h: 'ابدأ بمشكلتك، لا بكومة من السير الذاتية.',
          p: 'أخبرنا بما تحتاج إليه. نرشّح لك خبراء مُقيَّمين يناسبون تحديك.',
          cta: 'شاركنا متطلبات مشروعك',
          href: '#form',
        },
        {
          tab: 'محلي + عالمي',
          eye: 'محلي + عالمي',
          h: 'خبرة عالمية دون التكلفة العالمية.',
          p: 'مستشارون محليون مع خبراء دوليين فقط حيث يحتاج مشروعك إليهم.',
          cta: 'احسب ما يمكنك توفيره',
          href: '#calc',
        },
      ]
    : [
        {
          tab: 'The problem',
          eye: 'For Organizations',
          h: 'Hired on a Great CV.',
          hItalic: 'Paid for a Bad Fit?',
          p: 'Referrals and first impressions are expensive ways to choose a consultant.',
          cta: 'See How We Fix It',
          href: '#film',
        },
        {
          tab: 'The OptimIQ way',
          eye: 'The OptimIQ Way',
          h: 'Start With Your Problem,',
          hItalic: 'Not a Pile of Résumés.',
          p: 'Tell us what you need. We shortlist pre-evaluated experts who fit it.',
          cta: 'Share Your Requirement',
          href: '#form',
        },
        {
          tab: 'Local + Global',
          eye: 'Local + Global',
          h: 'Global Expertise Without',
          hItalic: 'the Global Price Tag.',
          p: 'Local consultants plus international specialists, only where your project needs them.',
          cta: 'See What You Could Save',
          href: '#calc',
        },
      ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!fullName.trim() || !workEmail.trim() || !phone.trim() || !organization.trim() || !needType) {
      setErrorMsg(isAr ? 'يرجى تعبئة جميع الحقول المطلوبة (*).' : 'Please complete all required fields (*).');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'client',
          fullName: fullName.trim(),
          workEmail: workEmail.trim(),
          phone: phone.trim(),
          organization: organization.trim(),
          needType,
          domainArea: domainArea || 'Strategy & Growth',
          summary: summary.trim(),
          plannedBudget: includeEstimate ? calcState.budgetLabel : '',
          estimatedValueKept: includeEstimate ? calcState.range : '',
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
      router.push('/thank-you-client');
    } catch {
      setErrorMsg('Network error while submitting. Please try again.');
      setSubmitting(false);
    }
  };

  const bigFirmLayers = [
    [isAr ? 'الشريك' : 'Partner', isAr ? 'أتعاب القيادة العليا' : 'leadership fees', '100%'],
    [isAr ? 'المدير التنفيذي' : 'Director / Principal', isAr ? 'وقت الإشراف' : 'oversight time', '92%'],
    [isAr ? 'المدير الأول' : 'Senior Manager', isAr ? 'طبقة المراجعة' : 'review layer', '84%'],
    [isAr ? 'المدير' : 'Manager', isAr ? 'التنسيق' : 'coordination', '76%'],
    [isAr ? 'المستشارون والمحللون' : 'Consultants and analysts', isAr ? 'العمل الفعلي' : 'the actual work', '68%'],
  ];

  return (
    <div className="fade-enter">
      {/* 1. Hero */}
      <ProtoHeroSlider
        slides={slides}
        filmLabelEn="TEASER 2 · PAY FOR EXPERTISE, NOT OVERHEAD"
        filmLabelAr="فيلم 2 · ادفع مقابل الخبرة، لا مقابل النفقات"
        filmDuration="1:00"
        filmDialogTitle="Teaser 2 · Pay for Expertise, Not Overhead · 60 sec"
        backgroundImage="/images/hero/hero-2-clients.jpg"
      />

      {/* 2. Standalone Film + Takeaways */}
      <ProtoFilmBand
        id="film"
        layout="split"
        tone="dark"
        eyebrow={isAr ? 'فيلم 2 · 60 ثانية' : 'Teaser 2 · 60 sec'}
        title={isAr ? 'ماذا لو لم يحتمل مشروعك القادم الفشل؟' : "What If Your Next Project Couldn't"}
        titleItalic={isAr ? undefined : 'Fail?'}
        cardTitle={isAr ? 'ادفع مقابل الخبرة، لا مقابل النفقات' : 'Pay for Expertise, Not Overhead'}
        duration="1:00"
        dialogTitle="Teaser 2 · Pay for Expertise, Not Overhead · 60 sec"
        takeaways={[
          isAr ? 'يتم تقييم كل خبير قبل أن تلتقيه' : 'Every expert is evaluated before you meet them',
          isAr ? 'قائد واحد متمرس يمكنه إدارة مشروعك بالكامل' : 'One senior lead can own your whole project',
          isAr ? 'عن بُعد أو في الموقع أو هجين، باتفاق مسبق' : 'Remote, on-site or hybrid, agreed upfront',
        ]}
        ctaLabel={isAr ? 'شاركنا متطلبات مشروعك' : 'Share Your Requirement'}
        ctaHref="#form"
      />

      {/* 3. Merged "Pay for Expertise, Not Overhead" + Build-Your-Team */}
      <section id="cost" className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'لماذا التكلفة أقل' : 'Why It Costs Less'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.08] font-normal text-[#061A17]">
              {isAr ? 'ادفع مقابل الخبرة،' : 'Pay for Expertise,'}{' '}
              <em className="italic text-[#1E6C5D]">
                {isAr ? 'لا مقابل النفقات الإدارية.' : 'Not Overhead.'}
              </em>
            </h2>
            <p className="text-[16.5px] text-[#47615A]">
              {isAr
                ? 'قارن طبقات الشركات التقليدية مع فريق تصمّمه بنفسك حسب احتياج مشروعك.'
                : 'Compare traditional multi-layer firm billing with a team built strictly around your work.'}
            </p>
          </EditorialReveal>

          <div className="grid lg:grid-cols-12 border border-[#C6D4CE] items-stretch">
            {/* Left: Multi-layer billing */}
            <div className="lg:col-span-5 bg-[#F5F7F5] p-7 sm:p-9 flex flex-col gap-5">
              <div>
                <h3 className="serif-brand text-2xl font-normal text-[#061A17] mb-1">
                  {isAr ? 'الشركات العالمية والكبيرة والمتخصصة' : 'Big Four, large and boutique firms'}
                </h3>
                <p className="text-[17.5px] text-[#47615A]">
                  {isAr ? 'تدفع مقابل كل طبقة فوق العمل الفعلي.' : 'You pay for every layer above the work.'}
                </p>
              </div>

              <div className="grid gap-1.5">
                {bigFirmLayers.map(([title, adds, width], idx) => (
                  <div
                    key={title}
                    style={{ width }}
                    className={`px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[16.5px] border ${
                      idx === 4
                        ? 'bg-[#061A17] text-[#F5F7F5] border-[#061A17]'
                        : 'bg-white text-[#061A17] border-[#C6D4CE]'
                    }`}
                  >
                    <strong>{title}</strong>
                    <span className={`mono-label text-[13.5px] ${idx === 4 ? 'text-[#7BD5C2]' : 'text-[#5B7069]'}`}>
                      {adds}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-s-2 border-[#B4443C] bg-[#F7EFEA] px-3.5 py-3 text-[16px] text-[#6E3E2E]">
                <strong>{isAr ? 'النفقات الإدارية الإضافية: ' : 'Business overheads underneath: '}</strong>
                {isAr
                  ? 'المكاتب، العلامة والتسويق، فرق الدعم، الطيران والفنادق.'
                  : 'offices, brand and marketing, support staff, flights and hotels.'}
              </div>

              <div className="mt-auto pt-3 space-y-2">
                <div className="flex justify-between mono-label text-[14px] text-[#47615A]">
                  <span>{isAr ? 'الفاتورة التقديرية التقليدية' : 'Illustrative bill'}</span>
                  <span className="text-[#B4443C] font-semibold">{isAr ? 'مرتفعة' : 'Layers + Overheads'}</span>
                </div>
                <div className="h-[4px] bg-[#E9DDD7]">
                  <div className="h-full w-full bg-[#B4443C]" />
                </div>
              </div>
            </div>

            {/* Right: Build-Your-Team */}
            <div className="lg:col-span-7 surface-dark p-7 sm:p-9 flex flex-col gap-5 border-t lg:border-t-0 lg:border-s border-[#7BD5C2]/20">
              <div>
                <h3 className="serif-brand text-2xl font-normal text-[#F5F7F5] mb-1">
                  {isAr ? 'OptimIQ: ادفع مقابل الفريق الذي تحتاجه' : 'OptimIQ: You pay for the team you need'}
                </h3>
                <p className="text-[17.5px] text-[#9FE7D6]">
                  {totalExperts === 0
                    ? isAr
                      ? 'ابدأ من الصفر. أضف فقط من تحتاج إليه.'
                      : 'Start with zero. Add only who you need.'
                    : isAr
                      ? `${totalExperts} خبراء يعملون على مشروعك = ${totalExperts} أشخاص على فاتورتك.`
                      : `${totalExperts} ${totalExperts === 1 ? 'expert' : 'experts'} working on your project = ${totalExperts} ${totalExperts === 1 ? 'person' : 'people'} on your bill.`}
                </p>
              </div>

              <div className="divide-y divide-[#7BD5C2]/20 border-t border-b border-[#7BD5C2]/20">
                {TEAM_ROWS.map((row) => {
                  const val = counts[row.key];
                  return (
                    <div key={row.key} className="py-3.5 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-[16px] font-semibold text-[#F5F7F5]">
                          {isAr ? row.labelAr : row.labelEn}
                        </div>
                        <div className="text-[15.5px] text-[#9EB9B0]">
                          {isAr ? row.noteAr : row.noteEn}
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 flex-shrink-0">
                        <button
                          type="button"
                          aria-label={isAr ? `تقليل ${row.labelAr}` : `Decrease ${row.labelEn}`}
                          onClick={() =>
                            setCounts((c) => ({ ...c, [row.key]: Math.max(0, c[row.key] - 1) }))
                          }
                          disabled={val === 0}
                          className="w-11 h-11 rounded-[2px] border border-[#7BD5C2]/30 bg-[#0C2E2A] text-[#F5F7F5] text-lg flex items-center justify-center disabled:opacity-35 hover:border-[#7BD5C2] transition"
                        >
                          −
                        </button>
                        <span className="min-w-[24px] text-center font-semibold text-[18px] tabular-nums">
                          {val}
                        </span>
                        <button
                          type="button"
                          aria-label={isAr ? `زيادة ${row.labelAr}` : `Increase ${row.labelEn}`}
                          onClick={() =>
                            setCounts((c) => ({ ...c, [row.key]: Math.min(row.max, c[row.key] + 1) }))
                          }
                          disabled={val >= row.max}
                          className="w-11 h-11 rounded-[2px] border border-[#7BD5C2] bg-[#7BD5C2] text-[#061A17] text-lg font-semibold flex items-center justify-center disabled:opacity-35 hover:bg-[#9FE7D6] transition"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="min-h-[26px] flex flex-wrap gap-1.5 items-center">
                {totalExperts === 0 ? (
                  <span className="text-[16px] text-[#9FE7D6]">
                    {isAr ? 'ابدأ من الصفر. أضف فقط من تحتاج إليه.' : 'Start with zero. Add only who you need.'}
                  </span>
                ) : (
                  Array.from({ length: totalExperts }).map((_, idx) => (
                    <span
                      key={idx}
                      aria-hidden="true"
                      className="w-5 h-5 rounded-[2px] bg-[#7BD5C2] text-[#061A17] inline-grid place-items-center text-[13.5px] font-bold"
                    >
                      ■
                    </span>
                  ))
                )}
              </div>

              <div className="grid grid-cols-3 divide-x rtl:divide-x-reverse divide-[#7BD5C2]/20 border border-[#7BD5C2]/20">
                {[
                  isAr ? 'طبقات القيادة' : 'Leadership layers',
                  isAr ? 'نفقات المكاتب' : 'Office overheads',
                  isAr ? 'سفر غير ضروري' : 'Unneeded trips',
                ].map((label) => (
                  <div key={label} className="p-3 text-center">
                    <div className="serif-brand text-2xl text-[#7BD5C2] leading-none">0</div>
                    <div className="text-[14.5px] text-[#9EB9B0] mt-1">{label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between mono-label text-[14px] text-[#9EB9B0]">
                  <span>{isAr ? 'تنمو الفاتورة فقط مع الخبراء الذين تضيفهم' : 'Bill grows only with the experts you add'}</span>
                  <span className="text-[#7BD5C2]">{totalExperts} / 18</span>
                </div>
                <div
                  role="progressbar"
                  aria-label={isAr ? 'حجم الفريق المختار' : 'Selected team size'}
                  aria-valuenow={totalExperts}
                  aria-valuemin={0}
                  aria-valuemax={18}
                  className="h-[4px] bg-[#7BD5C2]/20 overflow-hidden"
                >
                  <div
                    className="h-full bg-[#7BD5C2] transition-[width] duration-200"
                    style={{ width: `${Math.min(100, Math.round((totalExperts / 18) * 100))}%` }}
                  />
                </div>
                <p className="text-[15.5px] text-[#C6DCD5] pt-1">
                  {isAr
                    ? 'في الشركة الكبرى يأتي نفس الفريق مع 4 طبقات قيادة إضافة إلى المكاتب والعلامة والسفر.'
                    : 'At a big firm, the same team would come with 4 leadership layers plus offices, brand and travel.'}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="inline-flex items-center gap-2.5 text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span>{isAr ? 'ميزة OptimIQ' : 'The OptimIQ advantage'}</span>
            </div>
            <div className="grid md:grid-cols-3 gap-10 border-t border-[#C6D4CE] pt-7">
              {[
                ['01', isAr ? 'ملائم للحاجة' : 'Fit to the need', isAr ? 'تخصصات دقيقة تطابق مشروعك الفعلي.' : 'Only the capabilities your mandate actually requires.'],
                ['02', isAr ? 'ملائم للميزانية' : 'Fit to the budget', isAr ? 'ادفع مقابل الخبراء لا مقابل الطبقات الإدارية.' : 'Direct senior expertise without agency mark-ups.'],
                ['03', isAr ? 'في الموقع أو عن بُعد' : 'On-site or remote', isAr ? 'اتفاق مرن ومسبق يناسب طبيعة العمل.' : 'Local presence on-site, global specialists where needed.'],
              ].map(([n, h, p]) => (
                <div key={n} className="space-y-2">
                  <span className="mono-label text-[14px] text-[#2E8C77]">{n}</span>
                  <h3 className="serif-brand text-2xl font-normal text-[#061A17]">{h}</h3>
                  <p className="text-[17.5px] text-[#47615A]">{p}</p>
                </div>
              ))}
            </div>
            <p className="serif-brand italic text-2xl text-[#1E6C5D] pt-2">
              {isAr ? 'قيمة أفضل. ميزانية أصغر.' : 'Better value. Smaller budget.'}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Value Calculator */}
      <section id="calc" className="py-20 lg:py-24 bg-[#E6ECE9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <EditorialReveal className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'حاسبة القيمة' : 'Value Calculator'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] leading-[1.08] font-normal text-[#061A17]">
              {isAr ? 'كم يكلّفك مشروعك القادم فعلياً؟' : 'What Is Your Next Project Really Costing You?'}
            </h2>
            <p className="text-[16.5px] text-[#47615A]">
              {isAr ? 'ثلاثة أسئلة. رقم واضح واحد.' : 'Three questions. One clear number.'}
            </p>
          </EditorialReveal>
          <ProtoClientCalculator onChange={handleCalc} />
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
                ['01', isAr ? 'شاركنا احتياجك' : 'Share your need', isAr ? 'خلال دقيقتين تقريباً' : 'About 2 minutes'],
                ['02', isAr ? 'التقِ بخبراء موثّقين' : 'Meet verified experts', isAr ? 'قائمة مختصرة متوافقة' : 'A matched shortlist'],
                ['03', isAr ? 'اتفق على الشروط' : 'Agree terms', isAr ? 'مشروع · تعاقد · أجر بالنتيجة' : 'Project · retainer · success fee'],
                ['04', isAr ? 'ابدأ التنفيذ' : 'Deliver', isAr ? 'قائد واحد مسؤول' : 'One accountable lead'],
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
            onClick={() => openFilm('Corporate Film 2 · The Right Expert, Without the Big-Firm Bill · 2 min')}
            className="btn-outline-teal rounded-[2px] px-6 py-3 text-[16px] min-h-[44px]"
          >
            {isAr ? '▶ شاهد الشرح في دقيقتين' : '▶ Watch the 2-minute explainer'}
          </button>
        </div>
      </section>

      {/* 6. Nine Areas — Exact open hairline 3x3 matrix */}
      <section id="areas" className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                  {isAr ? 'تسعة مجالات' : 'Nine Areas'}
                </span>
              </div>
              <h2 className="serif-brand text-3xl sm:text-[2.6rem] font-normal text-[#061A17]">
                {isAr ? 'تسعة مجالات.' : 'Nine Areas.'}{' '}
                {!isAr && <em className="italic text-[#1E6C5D]">One Clear Result.</em>}
                {isAr && ' نتيجة واضحة واحدة.'}
              </h2>
            </div>
            <span className="mono-label text-[14px] text-[#47615A]">
              {isAr ? 'اختر مجالك وسنضيفه للنموذج' : "Pick your area and we'll add it to your requirement"}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t border-[#C6D4CE]">
            {AREAS.map(([h, p], idx) => {
              const active = domainArea === h;
              return (
                <button
                  key={h}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setDomainArea(h);
                    document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`group text-start py-6 border-b transition-colors space-y-1.5 ${
                    active ? 'border-[#061A17] text-[#061A17]' : 'border-[#C6D4CE] hover:border-[#061A17] text-[#061A17]'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="mono-label text-[14px] text-[#2E8C77]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className={`serif-brand text-[20px] ${active ? 'font-medium' : 'font-normal'}`}>
                      {h} {active && '✓'}
                    </span>
                  </div>
                  <p className="ps-7 text-[15px] text-[#5B7069] leading-relaxed">{p}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Open Underline Requirement Form on Mist */}
      <section id="form" className="py-20 lg:py-28 bg-[#E6ECE9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <EditorialReveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'نموذج المتطلبات' : 'Requirement Form'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.6rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr
                ? 'اختصر رحلة البحث من أسابيع إلى أيام.'
                : 'Reduce Your Search From Weeks to Days.'}
            </h2>
            <p className="text-[16.5px] text-[#47615A] leading-[1.72]">
              {isAr
                ? 'دقيقتان تقريباً. يرد أحد أعضاء فريقنا خلال يوم عمل واحد.'
                : 'About 2 minutes. A member of our team replies within 1 business day.'}
            </p>
          </EditorialReveal>

          <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-8" noValidate>
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="c-hp">Company website</label>
              <input
                id="c-hp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteHp}
                onChange={(e) => setWebsiteHp(e.target.value)}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="c-fname" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'الاسم الكامل *' : 'Full name *'}
                </label>
                <input
                  id="c-fname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Tariq Al-Mansoori"
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="c-femail" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'البريد الإلكتروني للعمل *' : 'Work email *'}
                </label>
                <input
                  id="c-femail"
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
                <label htmlFor="c-fphone" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                </label>
                <input
                  id="c-fphone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+966 / +971 …"
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="c-forg" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'المؤسسة *' : 'Organization *'}
                </label>
                <input
                  id="c-forg"
                  type="text"
                  required
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Company or ministry name"
                  className="editorial-input"
                />
              </div>
            </div>

            <fieldset className="space-y-2.5 border-0 p-0 m-0">
              <legend className="block mono-label text-[14px] text-[#1E6C5D]">
                {isAr ? 'أحتاج إلى *' : 'I need *'}
              </legend>
              <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-[#B8C8C2]">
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

            <div>
              <label htmlFor="c-farea" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                {isAr ? 'المجال' : 'Area'}
              </label>
              <select
                id="c-farea"
                value={domainArea}
                onChange={(e) => setDomainArea(e.target.value)}
                className="editorial-input"
              >
                <option value="">{isAr ? 'اختر من المجالات التسعة' : 'Choose one of nine'}</option>
                {AREAS.map(([h]) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="c-fsolve" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                {isAr ? 'ما الذي تريد حله؟' : 'What do you want to solve?'}
              </label>
              <textarea
                id="c-fsolve"
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder={isAr ? 'وصف مختصر' : 'A short description'}
                className="editorial-input"
              />
            </div>

            <div className="space-y-2.5">
              <label htmlFor="c-fest" className="flex items-start gap-3 cursor-pointer text-[17.5px] text-[#0C2E2A]">
                <input
                  id="c-fest"
                  type="checkbox"
                  checked={includeEstimate}
                  onChange={(e) => setIncludeEstimate(e.target.checked)}
                  className="w-5 h-5 mt-0.5 accent-[#061A17] flex-shrink-0"
                />
                <span>
                  {isAr
                    ? 'إرفاق التقدير من الحاسبة مع هذا الطلب'
                    : 'Include my estimate from the calculator with this requirement'}
                </span>
              </label>
              {includeEstimate && (
                <div className="border-s-2 border-[#1E6C5D] ps-3 py-1 text-[16px] text-[#0C2E2A]" dir="ltr">
                  Budget {calcState.budgetLabel} · usual choice: {calcState.who} · {calcState.projectKind} · estimate: {calcState.range}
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
                    : isAr ? 'شاركنا متطلبات مشروعك' : 'Share Your Requirement'}
                </span>
              </button>
              <span className="text-[16px] text-[#47615A] flex flex-wrap items-center gap-2">
                <span>{isAr ? 'تفضل الحديث أولاً؟' : 'Prefer to talk first?'}</span>
                <button
                  type="button"
                  onClick={openBooking}
                  className="text-[#061A17] font-semibold underline underline-offset-4"
                >
                  {isAr ? 'احجز مكالمة Zoom لمدة 20 دقيقة' : 'Book a 20-minute Zoom call'}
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
              </span>
            </div>
          </form>
        </div>
      </section>

      {/* 8. FAQ */}
      <ProtoFaq
        title={isAr ? 'أسئلة العملاء الشائعة.' : 'Questions Clients Ask.'}
        surfaceClass="surface-paper"
        items={
          isAr
            ? [
                { q: 'كيف تتحققون من كفاءة الخبراء؟', a: 'على أساس الخبرة الفعلية والنتائج المؤكدة مع العملاء السابقين. اطّلع على صفحة اعتماد OptimIQ.' },
                { q: 'كم سرعة البدء في المشروع؟', a: 'تستلم قائمة مختصرة خلال أيام قليلة من مشاركة متطلباتك.' },
                { q: 'كيف يتم التسعير؟', a: 'بنظام المشروع أو العقد الشهري المستمر أو أجر مرتبط بالنتيجة، باتفاق مسبق.' },
                { q: 'هل يمكن للخبراء العمل في الموقع في السعودية أو الإمارات؟', a: 'نعم. عن بُعد أو في الموقع أو هجين، باتفاق قبل بدء العمل.' },
                { q: 'هل تبقى معلوماتنا سرية؟', a: 'نعم. تتم مشاركة تفاصيل المشروع بسرية تامة مع الخبراء الموثّقين والمرشّحين فقط.' },
              ]
            : [
                { q: 'How do you check your experts?', a: 'On real experience and results, confirmed with past clients. See OptimIQ Certified.' },
                { q: 'How quickly can we start?', a: 'You receive a matched shortlist within days of sharing your confirmed need.' },
                { q: 'How do you charge?', a: 'By project, monthly retainer or success fee, agreed upfront.' },
                { q: 'Can experts work on-site in Saudi Arabia or the UAE?', a: 'Yes. Remote, on-site or hybrid, agreed before work starts.' },
                { q: 'Is our information kept private?', a: 'Yes. Project details are shared strictly under confidentiality with shortlisted verified specialists.' },
              ]
        }
      />

      {/* 9. Client Guide Strip */}
      <section className="py-12 surface-paper border-t border-[#C6D4CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="serif-brand text-2xl sm:text-3xl font-normal text-[#061A17]">
              {isAr ? 'تريد الصورة الكاملة؟' : 'Want the Full Picture?'}
            </h2>
            <p className="text-[16px] text-[#47615A]">
              {isAr
                ? 'نماذج التسعير، وكيفية عمل المشاريع، ومثال توضيحي للتكلفة.'
                : 'Pricing models, how engagements work and a worked cost example.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openGuide('client')}
            className="btn-deep-teal rounded-[2px] px-6 py-3 text-[16px] min-h-[48px]"
          >
            {isAr ? 'افتح دليل العملاء' : 'Download the Client Guide'}
          </button>
        </div>
      </section>
    </div>
  );
}
