'use client';

import React, { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { SITE_CONFIG } from '@/config/siteConfig';
import { ProtoHeroSlider, type ProtoSlide } from './ProtoHeroSlider';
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
  { key: 'lead', labelEn: 'Project lead', labelAr: 'قائد المشروع', max: 2, def: 1, noteEn: 'One accountable senior lead', noteAr: 'قائد واحد مسؤول' },
  { key: 'advisor', labelEn: 'Strategic advisors', labelAr: 'مستشارون استراتيجيون', max: 4, def: 0, noteEn: 'Board & executive judgement', noteAr: 'حكم استراتيجي وتنفيذي' },
  { key: 'local', labelEn: 'Local experts (on-site)', labelAr: 'خبراء محليون (في الموقع)', max: 8, def: 3, noteEn: 'Language, culture & access', noteAr: 'اللغة والثقافة والقرب' },
  { key: 'global', labelEn: 'Global experts (remote / as needed)', labelAr: 'خبراء دوليون (عن بُعد / عند الحاجة)', max: 4, def: 1, noteEn: 'Deep niche capability', noteAr: 'خبرة تخصصية عميقة' },
] as const;

export function ProtoClients() {
  const { lang, isAr } = useLanguage();
  const router = useRouter();
  const { openFilm, openGuide, openBooking } = useProtoUi();

  // Interactive build-your-team counts (defaults: 1 · 0 · 3 · 1)
  const [counts, setCounts] = useState<Record<string, number>>({
    lead: 1,
    advisor: 0,
    local: 3,
    global: 1,
  });
  const totalExperts = Object.values(counts).reduce((a, b) => a + b, 0);

  // Calculator state (only attached if visitor ticks "Include my estimate")
  const [calcState, setCalcState] = useState<ClientCalcState>({
    budgetSlider: 50,
    who: 'Big-name global firm',
    projectKind: 'Transformation',
    budgetLabel: '$500K',
    range: '$180K – $240K',
  });
  const handleCalc = useCallback((s: ClientCalcState) => setCalcState(s), []);

  // Form state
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
          h: 'Hired on a Great CV. Paid for a Bad Fit?',
          p: 'Referrals and first impressions are expensive ways to choose a consultant.',
          cta: 'See How We Fix It',
          href: '#film',
        },
        {
          tab: 'The OptimIQ way',
          eye: 'The OptimIQ Way',
          h: 'Start With Your Problem, Not a Pile of Résumés.',
          p: 'Tell us what you need. We shortlist pre-evaluated experts who fit it.',
          cta: 'Share Your Requirement',
          href: '#form',
        },
        {
          tab: 'Local + Global',
          eye: 'Local + Global',
          h: 'Global Expertise Without the Global Price Tag.',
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
    <>
      <ProtoHeroSlider slides={slides} />

      {/* 2. Film + takeaways */}
      <section id="film">
        <div className="wrap fl">
          <button
            type="button"
            className="fcard"
            aria-label={isAr ? 'تشغيل الفيلم' : 'Play the film'}
            onClick={() => openFilm('Teaser 2 · Pay for Expertise, Not Overhead · 60 sec')}
          >
            <div className="in">
              <span className="t">
                {isAr ? 'ادفع مقابل الخبرة، لا مقابل النفقات' : 'Pay for Expertise, Not Overhead'}
              </span>
              <span className="pl">{isAr ? '▶ تشغيل الفيلم · 1:00' : '▶ Play the film · 1:00'}</span>
            </div>
          </button>
          <div>
            <h2 style={{ marginBottom: 24 }}>
              {isAr ? 'ماذا لو لم يحتمل مشروعك القادم الفشل؟' : "What If Your Next Project Couldn't Fail?"}
            </h2>
            <ul className="tk">
              <li>{isAr ? 'يتم تقييم كل خبير قبل أن تلتقيه' : 'Every expert is evaluated before you meet them'}</li>
              <li>{isAr ? 'قائد واحد متمرس يمكنه إدارة مشروعك بالكامل' : 'One senior lead can own your whole project'}</li>
              <li>{isAr ? 'عن بُعد أو في الموقع أو هجين، باتفاق مسبق' : 'Remote, on-site or hybrid, agreed upfront'}</li>
            </ul>
            <a className="btn teal" href="#form">
              {isAr ? 'شاركنا متطلبات مشروعك' : 'Share Your Requirement'}
            </a>
          </div>
        </div>
      </section>

      {/* 3. Merged "Pay for Expertise, Not Overhead" + Build-Your-Team tool (28 Dec 2026 spec) */}
      <section id="cost" style={{ background: 'var(--card)', borderBlock: '1px solid var(--line)' }}>
        <div className="wrap">
          <h2 style={{ marginBottom: 10 }}>
            {isAr ? 'ادفع مقابل الخبرة، لا مقابل النفقات الإدارية.' : 'Pay for Expertise, Not Overhead.'}
          </h2>
          <p style={{ color: 'var(--soft)', fontSize: 18, marginBottom: 32, maxWidth: '46em' }}>
            {isAr
              ? 'قارن طبقات الشركات التقليدية مع فريق تصمّمه بنفسك حسب احتياج مشروعك.'
              : 'Compare traditional multi-layer firm billing with a team built strictly around your work.'}
          </p>

          <div className="byt-grid">
            {/* Left: Traditional firm layers (never uses the word "pyramid") */}
            <div
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--line)',
                borderRadius: 22,
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div>
                <h3 style={{ fontSize: 22, marginBottom: 6 }}>
                  {isAr ? 'الشركات العالمية والكبيرة والمتخصصة' : 'Big Four, large and boutique firms'}
                </h3>
                <p style={{ color: 'var(--soft)', fontSize: 15.5 }}>
                  {isAr ? 'تدفع مقابل كل طبقة فوق العمل الفعلي.' : 'You pay for every layer above the work.'}
                </p>
              </div>

              <div style={{ display: 'grid', gap: 8 }}>
                {bigFirmLayers.map(([title, adds, width], idx) => (
                  <div
                    key={title}
                    style={{
                      width,
                      background: idx === 4 ? 'var(--dt)' : '#FFFFFF',
                      color: idx === 4 ? 'var(--pa)' : 'var(--ink)',
                      border: `1px solid ${idx === 4 ? 'var(--dt)' : 'var(--line)'}`,
                      borderRadius: 12,
                      padding: '11px 14px',
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      gap: '4px 12px',
                      fontSize: 14.5,
                    }}
                  >
                    <strong>{title}</strong>
                    <span style={{ color: idx === 4 ? 'var(--mi)' : 'var(--soft)', fontSize: 13.5 }}>
                      {adds}
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  background: '#F7EFEA',
                  border: '1px solid #E5CFC3',
                  borderRadius: 12,
                  padding: '12px 14px',
                  fontSize: 13.5,
                  color: '#6E3E2E',
                }}
              >
                <strong>{isAr ? 'النفقات الإدارية الإضافية: ' : 'Business overheads underneath: '}</strong>
                {isAr
                  ? 'المكاتب، العلامة والتسويق، فرق الدعم، الطيران والفنادق.'
                  : 'offices, brand and marketing, support staff, flights and hotels.'}
              </div>

              <div style={{ marginTop: 'auto', paddingTop: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: 'var(--soft)', marginBottom: 6 }}>
                  <span>{isAr ? 'الفاتورة التقديرية التقليدية' : 'Illustrative bill'}</span>
                  <strong style={{ color: 'var(--alert)' }}>{isAr ? 'مرتفعة' : 'Layers + Overheads'}</strong>
                </div>
                <div style={{ height: 12, borderRadius: 999, background: '#E9DDD7', overflow: 'hidden' }}>
                  <div style={{ width: '100%', height: '100%', background: 'var(--alert)', borderRadius: 999 }} />
                </div>
              </div>
            </div>

            {/* Right: Build-your-team interactive tool */}
            <div
              style={{
                background: 'var(--dt)',
                color: 'var(--pa)',
                borderRadius: 22,
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div>
                <h3 style={{ fontSize: 22, marginBottom: 6 }}>
                  {isAr ? 'OptimIQ: ادفع مقابل الفريق الذي تحتاجه' : 'OptimIQ: You pay for the team you need'}
                </h3>
                <p style={{ color: 'var(--ml)', fontSize: 15.5 }}>
                  {totalExperts === 0
                    ? isAr
                      ? 'ابدأ من الصفر. أضف فقط من تحتاج إليه.'
                      : 'Start with zero. Add only who you need.'
                    : isAr
                      ? `${totalExperts} خبراء يعملون على مشروعك = ${totalExperts} أشخاص على فاتورتك.`
                      : `${totalExperts} ${totalExperts === 1 ? 'expert' : 'experts'} working on your project = ${totalExperts} ${totalExperts === 1 ? 'person' : 'people'} on your bill.`}
                </p>
              </div>

              <div style={{ display: 'grid', gap: 10 }}>
                {TEAM_ROWS.map((row) => {
                  const val = counts[row.key];
                  return (
                    <div
                      key={row.key}
                      style={{
                        background: 'var(--tn)',
                        border: '1px solid var(--ts)',
                        borderRadius: 14,
                        padding: '12px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 15.5 }}>
                          {isAr ? row.labelAr : row.labelEn}
                        </div>
                        <div style={{ fontSize: 13, color: 'var(--ml)' }}>
                          {isAr ? row.noteAr : row.noteEn}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                        <button
                          type="button"
                          aria-label={isAr ? `تقليل ${row.labelAr}` : `Decrease ${row.labelEn}`}
                          onClick={() =>
                            setCounts((c) => ({ ...c, [row.key]: Math.max(0, c[row.key] - 1) }))
                          }
                          disabled={val === 0}
                          style={{
                            width: 44,
                            height: 44,
                            borderRadius: '50%',
                            border: '1.5px solid var(--ts)',
                            background: 'var(--dt)',
                            color: 'var(--pa)',
                            fontSize: 20,
                            cursor: val === 0 ? 'not-allowed' : 'pointer',
                            opacity: val === 0 ? 0.4 : 1,
                          }}
                        >
                          −
                        </button>
                        <span style={{ minWidth: 22, textAlign: 'center', fontWeight: 700, fontSize: 17 }}>
                          {val}
                        </span>
                        <button
                          type="button"
                          aria-label={isAr ? `زيادة ${row.labelAr}` : `Increase ${row.labelEn}`}
                          onClick={() =>
                            setCounts((c) => ({ ...c, [row.key]: Math.min(row.max, c[row.key] + 1) }))
                          }
                          disabled={val >= row.max}
                          style={{
                            width: 44,
                            height: 44,
                            borderRadius: '50%',
                            border: '1.5px solid var(--mi)',
                            background: 'var(--mi)',
                            color: 'var(--dt)',
                            fontSize: 20,
                            cursor: val >= row.max ? 'not-allowed' : 'pointer',
                            opacity: val >= row.max ? 0.4 : 1,
                          }}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Visual people icons */}
              <div style={{ minHeight: 34, display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                {totalExperts === 0 ? (
                  <span style={{ fontSize: 14, color: 'var(--ml)' }}>
                    {isAr ? 'ابدأ من الصفر. أضف فقط من تحتاج إليه.' : 'Start with zero. Add only who you need.'}
                  </span>
                ) : (
                  Array.from({ length: totalExperts }).map((_, idx) => (
                    <span
                      key={idx}
                      aria-hidden="true"
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: 'var(--mi)',
                        color: 'var(--dt)',
                        display: 'inline-grid',
                        placeItems: 'center',
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      ●
                    </span>
                  ))
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
                {[
                  isAr ? 'طبقات القيادة' : 'Leadership layers',
                  isAr ? 'نفقات المكاتب' : 'Office overheads',
                  isAr ? 'سفر غير ضروري' : 'Unneeded trips',
                ].map((label) => (
                  <div
                    key={label}
                    style={{
                      background: 'var(--tn)',
                      border: '1px solid var(--ts)',
                      borderRadius: 10,
                      padding: '8px 10px',
                      textAlign: 'center',
                      fontSize: 12.5,
                      color: 'var(--ml)',
                    }}
                  >
                    <strong style={{ display: 'block', fontSize: 18, color: 'var(--mi)' }}>0</strong>
                    {label}
                  </div>
                ))}
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: 'var(--ml)', marginBottom: 6 }}>
                  <span>{isAr ? 'تنمو الفاتورة فقط مع الخبراء الذين تضيفهم' : 'Bill grows only with the experts you add'}</span>
                  <strong style={{ color: 'var(--mi)' }}>{totalExperts} / 18</strong>
                </div>
                <div
                  role="progressbar"
                  aria-label={isAr ? 'حجم الفريق المختار' : 'Selected team size'}
                  aria-valuenow={totalExperts}
                  aria-valuemin={0}
                  aria-valuemax={18}
                  style={{ height: 12, borderRadius: 999, background: 'var(--tn)', overflow: 'hidden' }}
                >
                  <div
                    style={{
                      width: `${Math.min(100, Math.round((totalExperts / 18) * 100))}%`,
                      height: '100%',
                      background: 'var(--mi)',
                      borderRadius: 999,
                      transition: 'width 0.25s ease',
                    }}
                  />
                </div>
                <p style={{ fontSize: 13, color: 'var(--ms)', marginTop: 10 }}>
                  {isAr
                    ? 'في الشركة الكبرى يأتي نفس الفريق مع 4 طبقات قيادة إضافة إلى المكاتب والعلامة والسفر.'
                    : 'At a big firm, the same team would come with 4 leadership layers plus offices, brand and travel.'}
                </p>
              </div>
            </div>
          </div>

          {/* The OptimIQ advantage */}
          <div style={{ marginTop: 28 }}>
            <h3 style={{ fontSize: 22, marginBottom: 14 }}>
              {isAr ? 'ميزة OptimIQ' : 'The OptimIQ advantage'}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
              {[
                [isAr ? 'ملائم للحاجة' : 'Fit to the need', isAr ? 'تخصصات دقيقة تطابق مشروعك الفعلي.' : 'Only the capabilities your mandate actually requires.'],
                [isAr ? 'ملائم للميزانية' : 'Fit to the budget', isAr ? 'ادفع مقابل الخبراء لا مقابل الطبقات الإدارية.' : 'Direct senior expertise without agency mark-ups.'],
                [isAr ? 'في الموقع أو عن بُعد' : 'On-site or remote', isAr ? 'اتفاق مرن ومسبق يناسب طبيعة العمل.' : 'Local presence on-site, global specialists where needed.'],
              ].map(([h, p]) => (
                <div
                  key={h}
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--line)',
                    borderRadius: 16,
                    padding: 20,
                  }}
                >
                  <b style={{ display: 'block', fontSize: 18, marginBottom: 6 }}>{h}</b>
                  <span style={{ color: 'var(--soft)', fontSize: 15.5 }}>{p}</span>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 16, fontWeight: 600, fontSize: 18, color: 'var(--acc)' }}>
              {isAr ? 'قيمة أفضل. ميزانية أصغر.' : 'Better value. Smaller budget.'}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Calculator */}
      <section id="calc">
        <div className="wrap">
          <h2 style={{ marginBottom: 8 }}>
            {isAr ? 'كم يكلّفك مشروعك القادم فعلياً؟' : 'What Is Your Next Project Really Costing You?'}
          </h2>
          <p style={{ color: 'var(--soft)', fontSize: 18, marginBottom: 36 }}>
            {isAr ? 'ثلاثة أسئلة. رقم واضح واحد.' : 'Three questions. One clear number.'}
          </p>
          <ProtoClientCalculator onChange={handleCalc} />
        </div>
      </section>

      {/* 5. Four Simple Steps */}
      <section id="how" style={{ background: 'var(--card)', borderBlock: '1px solid var(--line)' }}>
        <div className="wrap">
          <h2 style={{ marginBottom: 40 }}>{isAr ? 'أربع خطوات بسيطة.' : 'Four Simple Steps.'}</h2>
          <div className="steps s4">
            {[
              [isAr ? 'شاركنا احتياجك' : 'Share your need', isAr ? 'خلال دقيقتين تقريباً' : 'About 2 minutes'],
              [isAr ? 'التقِ بخبراء موثّقين' : 'Meet verified experts', isAr ? 'قائمة مختصرة متوافقة' : 'A matched shortlist'],
              [isAr ? 'اتفق على الشروط' : 'Agree terms', isAr ? 'مشروع · تعاقد · أجر بالنتيجة' : 'Project · retainer · success fee'],
              [isAr ? 'ابدأ التنفيذ' : 'Deliver', isAr ? 'قائد واحد مسؤول' : 'One accountable lead'],
            ].map(([h, p]) => (
              <div key={h} className="stp">
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="btn out"
            style={{ marginTop: 36 }}
            onClick={() =>
              openFilm('Corporate Film 2 · The Right Expert, Without the Big-Firm Bill · 2 min')
            }
          >
            {isAr ? '▶ شاهد الشرح في دقيقتين' : '▶ Watch the 2-minute explainer'}
          </button>
        </div>
      </section>

      {/* 6. Nine Areas */}
      <section id="areas">
        <div className="wrap">
          <h2 style={{ marginBottom: 10 }}>
            {isAr ? 'تسعة مجالات. نتيجة واضحة واحدة.' : 'Nine Areas. One Clear Result.'}
          </h2>
          <p style={{ color: 'var(--soft)', fontSize: 18, marginBottom: 32 }}>
            {isAr ? 'اختر مجالك وسنضيفه مباشرة إلى نموذج متطلباتك.' : "Pick your area and we'll add it to your requirement."}
          </p>
          <div className="tiles">
            {AREAS.map(([h, p]) => (
              <button
                key={h}
                type="button"
                className="tile"
                aria-pressed={domainArea === h}
                onClick={() => {
                  setDomainArea(h);
                  document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <b>{h}</b>
                <span>{p}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Requirement Form */}
      <section className="p-form-band" id="form">
        <div className="wrap fw">
          <div>
            <h2 style={{ marginBottom: 14 }}>
              {isAr ? 'اختصر رحلة البحث من أسابيع إلى أيام.' : 'Reduce Your Search From Weeks to Days.'}
            </h2>
            <p style={{ color: 'var(--ms)', fontSize: 18 }}>
              {isAr
                ? 'دقيقتان تقريباً. يرد أحد أعضاء فريقنا خلال يوم عمل واحد.'
                : 'About 2 minutes. A member of our team replies within 1 business day.'}
            </p>
          </div>
          <form className="p-form" onSubmit={handleSubmit} noValidate>
            <div className="f">
              <label htmlFor="c-fname">{isAr ? 'الاسم الكامل *' : 'Full name *'}</label>
              <input
                id="c-fname"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Tariq Al-Mansoori"
              />
            </div>
            <div className="f">
              <label htmlFor="c-femail">{isAr ? 'البريد الإلكتروني للعمل *' : 'Work email *'}</label>
              <input
                id="c-femail"
                type="email"
                required
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="name@organization.com"
              />
            </div>
            <div className="f">
              <label htmlFor="c-fphone">{isAr ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}</label>
              <input
                id="c-fphone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+966 / +971 …"
              />
            </div>
            <div className="f">
              <label htmlFor="c-forg">{isAr ? 'المؤسسة *' : 'Organization *'}</label>
              <input
                id="c-forg"
                type="text"
                required
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Company or ministry name"
              />
            </div>
            <fieldset className="f w">
              <legend>{isAr ? 'أحتاج إلى *' : 'I need *'}</legend>
              <div className="need">
                {NEEDS.map((n) => (
                  <React.Fragment key={n}>
                    <input
                      id={`c-need-${n}`}
                      type="radio"
                      name="fneed"
                      checked={needType === n}
                      onChange={() => setNeedType(n)}
                    />
                    <label htmlFor={`c-need-${n}`}>{n}</label>
                  </React.Fragment>
                ))}
              </div>
            </fieldset>
            <div className="f w">
              <label htmlFor="c-farea">{isAr ? 'المجال' : 'Area'}</label>
              <select
                id="c-farea"
                value={domainArea}
                onChange={(e) => setDomainArea(e.target.value)}
              >
                <option value="">{isAr ? 'اختر من المجالات التسعة' : 'Choose one of nine'}</option>
                {AREAS.map(([h]) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>
            <div className="f w">
              <label htmlFor="c-fsolve">{isAr ? 'ما الذي تريد حله؟' : 'What do you want to solve?'}</label>
              <textarea
                id="c-fsolve"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder={isAr ? 'وصف مختصر' : 'A short description'}
              />
            </div>
            <div className="f w">
              <label className="optin" htmlFor="c-fest">
                <input
                  id="c-fest"
                  type="checkbox"
                  checked={includeEstimate}
                  onChange={(e) => setIncludeEstimate(e.target.checked)}
                />
                <span>
                  {isAr
                    ? 'إرفاق التقدير من الحاسبة مع هذا الطلب'
                    : 'Include my estimate from the calculator with this requirement'}
                </span>
              </label>
              {includeEstimate && (
                <div className="est-box" dir="ltr">
                  Budget {calcState.budgetLabel} · usual choice: {calcState.who} · {calcState.projectKind} · estimate: {calcState.range}
                </div>
              )}
            </div>
            <div className="hp-field" aria-hidden="true">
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
            {errorMsg && (
              <div className="form-err" role="alert">
                {errorMsg}
              </div>
            )}
            <div className="f w">
              <button className="btn mint" type="submit" disabled={submitting} style={{ justifySelf: 'start' }}>
                {submitting
                  ? isAr ? 'جارٍ الإرسال...' : 'Submitting...'
                  : isAr ? 'شاركنا متطلبات مشروعك' : 'Share Your Requirement'}
              </button>
            </div>
            <p className="talk f w">
              {isAr ? 'تفضل الحديث أولاً؟ ' : 'Prefer to talk first? '}
              <button
                type="button"
                onClick={openBooking}
                style={{
                  background: 'none',
                  border: 0,
                  padding: 0,
                  color: 'var(--mi)',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  font: 'inherit',
                }}
              >
                {isAr ? 'احجز مكالمة Zoom لمدة 20 دقيقة' : 'Book a 20-minute Zoom call'}
              </button>
              {' · '}
              <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer">
                {isAr ? 'واتساب' : 'WhatsApp'}
              </a>
            </p>
          </form>
        </div>
      </section>

      {/* 8. FAQ */}
      <ProtoFaq
        title={isAr ? 'أسئلة العملاء الشائعة.' : 'Questions Clients Ask.'}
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

      {/* 9. Client Guide */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="gb">
            <div className="doc">PDF</div>
            <div>
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 32px)', marginBottom: 6 }}>
                {isAr ? 'تريد الصورة الكاملة؟' : 'Want the Full Picture?'}
              </h2>
              <p style={{ color: 'var(--soft)' }}>
                {isAr
                  ? 'نماذج التسعير، وكيفية عمل المشاريع، ومثال توضيحي للتكلفة.'
                  : 'Pricing models, how engagements work and a worked cost example.'}
              </p>
            </div>
            <button type="button" className="btn teal" onClick={() => openGuide('client')}>
              {isAr ? 'افتح دليل العملاء' : 'Download the Client Guide'}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
