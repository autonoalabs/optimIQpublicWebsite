'use client';

import React, { useCallback, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';
import { SITE_CONFIG } from '@/config/siteConfig';
import { ProtoHeroSlider, type ProtoSlide } from './ProtoHeroSlider';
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
          h: 'Better Work. Smaller Logo. Lost Mandate?',
          p: 'Large firms often win on brand before delivery is even compared.',
          cta: 'See How to Change That',
          href: '#film',
        },
        {
          tab: 'Merit over marketing',
          eye: 'Merit Over Marketing',
          h: 'Let Independent Certification Make Your Case.',
          p: 'Your practitioners evaluated to the OptimIQ standard: a credential, not a claim.',
          cta: 'Register Your Firm',
          href: '#form',
        },
        {
          tab: 'Capacity on demand',
          eye: 'Capacity on Demand',
          h: 'Never Turn Down a Mandate for Lack of Bench.',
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
    <>
      <ProtoHeroSlider slides={slides} />

      {/* 2. Film + takeaways */}
      <section id="film">
        <div className="wrap fl">
          <button
            type="button"
            className="fcard"
            aria-label={isAr ? 'تشغيل الفيلم' : 'Play the film'}
            onClick={() => openFilm('Teaser 4 · Grow Bigger, Without Hiring More · 60 sec')}
          >
            <div className="in">
              <span className="t">
                {isAr ? 'انمُ أكثر دون توظيف المزيد' : 'Grow Bigger, Without Hiring More'}
              </span>
              <span className="pl">{isAr ? '▶ تشغيل الفيلم · 1:00' : '▶ Play the film · 1:00'}</span>
            </div>
          </button>
          <div>
            <h2 style={{ marginBottom: 24 }}>
              {isAr ? 'انمُ أكثر. دون توظيف المزيد.' : 'Grow Bigger. Without Hiring More.'}
            </h2>
            <ul className="tk">
              <li>{isAr ? 'فرص مؤهلة متوافقة مع تخصصك' : 'Pre-qualified opportunities matched to your specialism'}</li>
              <li>{isAr ? 'خبراء موثّقون عندما يتجاوز المشروع طاقة فريقك' : 'Verified experts when a mandate outgrows your team'}</li>
              <li>{isAr ? 'علامتك التجارية وعملاؤك وطريقة عملك تبقى لك' : 'Your brand, your clients, your way of working'}</li>
            </ul>
            <a className="btn teal" href="#form">
              {isAr ? 'سجّل شركتك' : 'Register Your Firm'}
            </a>
          </div>
        </div>
      </section>

      {/* 3. Roadblock cards (28 Dec 2026 spec: Visibility · Access · Capacity · Identity) */}
      <section id="chal" style={{ background: 'var(--card)', borderBlock: '1px solid var(--line)' }}>
        <div className="wrap">
          <h2 style={{ marginBottom: 36, maxWidth: '20em' }}>
            {isAr
              ? 'أين تتعثر الشركات. وكيف يزيل OptimIQ العقبات.'
              : 'Where Firms Get Stuck. How OptimIQ Clears the Way.'}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
            {roadblocks.map(([tag, stuck, clear]) => (
              <div
                key={tag}
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--line)',
                  borderRadius: 20,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <span
                  style={{
                    alignSelf: 'flex-start',
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--acc)',
                    background: 'var(--ms)',
                    borderRadius: 999,
                    padding: '4px 12px',
                  }}
                >
                  {tag}
                </span>
                <p style={{ color: 'var(--soft)', fontSize: 16 }}>{stuck}</p>
                <div
                  style={{
                    marginTop: 'auto',
                    background: 'var(--dt)',
                    color: 'var(--pa)',
                    borderRadius: 12,
                    padding: '12px 14px',
                    fontSize: 15,
                  }}
                >
                  <strong style={{ display: 'block', color: 'var(--mi)', fontSize: 13, marginBottom: 2 }}>
                    {isAr ? 'OptimIQ يزيل العقبة' : 'OptimIQ clears it'}
                  </strong>
                  {clear}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Calculator */}
      <section id="calc">
        <div className="wrap">
          <h2 style={{ marginBottom: 8 }}>
            {isAr ? 'كم من العمل فات شركتك العام الماضي؟' : 'How Much Work Did Your Firm Miss Last Year?'}
          </h2>
          <p style={{ color: 'var(--soft)', fontSize: 18, marginBottom: 36 }}>
            {isAr
              ? 'أربعة أسئلة. تعرّف على ما يمكنك استعادته مع بقاء علامتك وعملائك لك.'
              : 'Four questions. See what you could win back. Your brand, clients and way of working stay yours.'}
          </p>
          <ProtoFirmCalculator onChange={handleCalc} />
        </div>
      </section>

      {/* 5. Four Simple Steps */}
      <section id="how">
        <div className="wrap">
          <h2 style={{ marginBottom: 40 }}>{isAr ? 'أربع خطوات بسيطة.' : 'Four Simple Steps.'}</h2>
          <div className="steps s4">
            {[
              [isAr ? 'سجّل' : 'Register', isAr ? 'شركتك وفريقك' : 'Your firm and team'],
              [isAr ? 'اعتمد' : 'Certify', isAr ? 'خبراؤك' : 'Your practitioners'],
              [isAr ? 'مطابقة' : 'Get matched', isAr ? 'مشاريع عملاء' : 'Client projects'],
              [isAr ? 'نفّذ وانمُ' : 'Deliver & grow', isAr ? 'ابنِ مكانتك' : 'Build your standing'],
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
            onClick={() => openFilm('Corporate Film 1 · Proven, Not Polished · 90 sec', '/prototype/film.mp4')}
          >
            {isAr ? '▶ شاهد النظرة العامة (90 ثانية)' : '▶ Watch the 90-second overview'}
          </button>
        </div>
      </section>

      {/* 6. Circular Growth Loop */}
      <section id="grow" style={{ background: 'var(--dt)', color: 'var(--pa)' }}>
        <div className="wrap">
          <h2 style={{ marginBottom: 44, textAlign: 'center' }}>
            {isAr ? 'عملاء أكثر. طاقة أكبر. نمو متصاعد.' : 'More Clients. More Capacity. More Growth.'}
          </h2>
          <div
            style={{
              maxWidth: 680,
              margin: '0 auto',
              display: 'grid',
              gap: 20,
              justifyItems: 'center',
            }}
          >
            <div
              style={{
                background: 'var(--tn)',
                border: '1.5px solid var(--mi)',
                borderRadius: 999,
                padding: '16px 28px',
                textAlign: 'center',
              }}
            >
              <b style={{ display: 'block', fontSize: 19 }}>{isAr ? 'طلب أكبر' : 'More demand'}</b>
              <span style={{ color: 'var(--ml)', fontSize: 14.5 }}>
                {isAr ? 'مشاريع عملاء منتقاة' : 'Selected client mandates'}
              </span>
            </div>

            <div
              style={{
                position: 'relative',
                width: 'min(340px, 84vw)',
                aspectRatio: '1',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <svg
                viewBox="0 0 320 320"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                aria-hidden="true"
                fill="none"
              >
                <circle
                  cx="160"
                  cy="160"
                  r="138"
                  stroke="#7BD5C2"
                  strokeWidth="2.5"
                  strokeDasharray="10 10"
                  opacity="0.7"
                />
                <circle cx="160" cy="22" r="7" fill="#7BD5C2" />
                <circle cx="280" cy="228" r="7" fill="#7BD5C2" />
                <circle cx="40" cy="228" r="7" fill="#7BD5C2" />
              </svg>
              <p
                style={{
                  textAlign: 'center',
                  fontWeight: 600,
                  fontSize: 20,
                  lineHeight: 1.5,
                  color: 'var(--mi)',
                  padding: '0 28px',
                }}
              >
                {isAr ? (
                  <>
                    إيرادات أكبر.
                    <br />
                    تنفيذ أدق.
                    <br />
                    مكانة أقوى.
                  </>
                ) : (
                  <>
                    More revenue.
                    <br />
                    Sharper delivery.
                    <br />
                    A stronger position.
                  </>
                )}
              </p>
            </div>

            <div
              style={{
                width: '100%',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: 16,
              }}
            >
              <div
                style={{
                  background: 'var(--tn)',
                  border: '1px solid var(--ts)',
                  borderRadius: 999,
                  padding: '16px 24px',
                  textAlign: 'center',
                }}
              >
                <b style={{ display: 'block', fontSize: 18 }}>{isAr ? 'برامج أكبر' : 'Bigger programmes'}</b>
                <span style={{ color: 'var(--ml)', fontSize: 14 }}>
                  {isAr ? 'مشاريع أكبر ومتعددة السنوات' : 'Larger, multi-year mandates'}
                </span>
              </div>
              <div
                style={{
                  background: 'var(--tn)',
                  border: '1px solid var(--ts)',
                  borderRadius: 999,
                  padding: '16px 24px',
                  textAlign: 'center',
                }}
              >
                <b style={{ display: 'block', fontSize: 18 }}>{isAr ? 'طاقة معتمدة' : 'Certified capacity'}</b>
                <span style={{ color: 'var(--ml)', fontSize: 14 }}>
                  {isAr ? 'فريقك + خبراء OptimIQ' : "Your team + OptimIQ's bench"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Firm Enquiry Form */}
      <section className="p-form-band" id="form" style={{ borderTop: '1px solid var(--ts)' }}>
        <div className="wrap fw">
          <div>
            <h2 style={{ marginBottom: 14 }}>{isAr ? 'سجّل شركتك.' : 'Register Your Firm.'}</h2>
            <p style={{ color: 'var(--ms)', fontSize: 18 }}>
              {isAr
                ? 'دقيقة واحدة تقريباً. عملاء جدد، فريق إضافي، أو كلاهما.'
                : 'About a minute. New clients, extra bench, or both.'}
            </p>
          </div>
          <form className="p-form" onSubmit={handleSubmit} noValidate>
            <div className="f">
              <label htmlFor="f-ffirm">{isAr ? 'اسم الشركة *' : 'Firm name *'}</label>
              <input
                id="f-ffirm"
                type="text"
                required
                value={firmName}
                onChange={(e) => setFirmName(e.target.value)}
                placeholder="Your consulting firm"
              />
            </div>
            <div className="f">
              <label htmlFor="f-fname">{isAr ? 'اسمك والمسمى الوظيفي *' : 'Your name & title *'}</label>
              <input
                id="f-fname"
                type="text"
                required
                value={contactNameTitle}
                onChange={(e) => setContactNameTitle(e.target.value)}
                placeholder="e.g. Managing Partner"
              />
            </div>
            <div className="f">
              <label htmlFor="f-femail">{isAr ? 'البريد الإلكتروني *' : 'Email *'}</label>
              <input
                id="f-femail"
                type="email"
                required
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="partner@firm.com"
              />
            </div>
            <div className="f">
              <label htmlFor="f-fphone">{isAr ? 'الهاتف / واتساب *' : 'Phone / WhatsApp *'}</label>
              <input
                id="f-fphone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+971 / +966 …"
              />
            </div>
            <fieldset className="f w">
              <legend>{isAr ? 'ما الذي تحتاجه؟ *' : 'What do you need? *'}</legend>
              <div className="need">
                {NEEDS.map((n) => (
                  <React.Fragment key={n}>
                    <input
                      id={`f-need-${n}`}
                      type="radio"
                      name="fneed"
                      checked={needType === n}
                      onChange={() => setNeedType(n)}
                    />
                    <label htmlFor={`f-need-${n}`}>{n}</label>
                  </React.Fragment>
                ))}
              </div>
            </fieldset>
            <div className="f">
              <label htmlFor="f-farea">{isAr ? 'المجال الرئيسي' : 'Main area'}</label>
              <select
                id="f-farea"
                value={primaryDomain}
                onChange={(e) => setPrimaryDomain(e.target.value)}
              >
                <option value="">{isAr ? 'اختر من المجالات التسعة' : 'Choose one of nine'}</option>
                {AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
            <div className="f">
              <label htmlFor="f-fsize">{isAr ? 'حجم الشركة' : 'Firm size'}</label>
              <select
                id="f-fsize"
                value={firmSize}
                onChange={(e) => setFirmSize(e.target.value)}
              >
                <option value="">{isAr ? 'اختر' : 'Choose'}</option>
                <option>1–10</option>
                <option>11–50</option>
                <option>51–100</option>
                <option>101–200</option>
                <option>200+</option>
              </select>
            </div>
            <div className="f w">
              <label htmlFor="f-fmore">{isAr ? 'أي تفاصيل أخرى؟' : 'Anything else?'}</label>
              <textarea
                id="f-fmore"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={isAr ? 'وصف مختصر' : 'A short description'}
              />
            </div>
            <div className="f w">
              <label className="optin" htmlFor="f-fest">
                <input
                  id="f-fest"
                  type="checkbox"
                  checked={includeEstimate}
                  onChange={(e) => setIncludeEstimate(e.target.checked)}
                />
                <span>
                  {isAr
                    ? 'إرفاق التقدير من الحاسبة مع هذا الطلب'
                    : 'Include my estimate from the calculator with this enquiry'}
                </span>
              </label>
              {includeEstimate && (
                <div className="est-box" dir="ltr">
                  {calcState.practitioners} practitioners · {calcState.lost} projects missed · {calcState.why} · typical {calcState.typicalLabel} · win-back: {calcState.range}
                </div>
              )}
            </div>
            <div className="hp-field" aria-hidden="true">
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
            {errorMsg && (
              <div className="form-err" role="alert">
                {errorMsg}
              </div>
            )}
            <div className="f w">
              <button className="btn mint" type="submit" disabled={submitting} style={{ justifySelf: 'start' }}>
                {submitting
                  ? isAr ? 'جارٍ الإرسال...' : 'Submitting...'
                  : isAr ? 'سجّل شركتك' : 'Register Your Firm'}
              </button>
            </div>
            <p className="talk f w">
              {isAr ? 'تفضل الحديث أولاً؟ ' : 'Prefer to talk first? '}
              <button
                type="button"
                onClick={openBooking}
                style={{ background: 'none', border: 0, padding: 0, color: 'var(--mi)', textDecoration: 'underline', cursor: 'pointer', font: 'inherit' }}
              >
                {isAr ? 'احجز مكالمة Zoom' : 'Book a Zoom call'}
              </button>
              {' · '}
              <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer">
                {isAr ? 'واتساب' : 'WhatsApp'}
              </a>
              {' · '}
              <Link href="/contact">{isAr ? 'تواصل مع فريق الشراكات' : 'Contact our partnerships team'}</Link>
              {' · '}
              <a href={membersLoginUrl}>{isAr ? 'دخول بوابة الأعضاء' : 'Members Portal Login'}</a>
            </p>
          </form>
        </div>
      </section>

      {/* 8. FAQ */}
      <ProtoFaq
        title={isAr ? 'أسئلة الشركات الشائعة.' : 'Questions Firms Ask.'}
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

      {/* 9. Firm Guide */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="gb">
            <div className="doc">PDF</div>
            <div>
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 32px)', marginBottom: 6 }}>
                {isAr ? 'اطّلع على نموذج الشراكة الكامل.' : 'See the Full Partnership Model.'}
              </h2>
              <p style={{ color: 'var(--soft)' }}>
                {isAr
                  ? 'المستويات، وآلية مشاركة الخبراء، وكيف نعمل معاً.'
                  : 'Levels, shared experts and how we work together.'}
              </p>
            </div>
            <button type="button" className="btn teal" onClick={() => openGuide('firm')}>
              {isAr ? 'افتح دليل الشركات' : 'Download the Firm Guide'}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
