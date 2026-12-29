'use client';

import React, { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';
import { SITE_CONFIG } from '@/config/siteConfig';
import { ProtoHeroSlider, type ProtoSlide } from './ProtoHeroSlider';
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
          tab: 'مشاريع مميزة',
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
          h: "Brilliant Work Shouldn't Need a Famous Logo.",
          p: 'Too many capable professionals are overlooked for lack of a big-brand employer or network.',
          cta: 'See How That Changes',
          href: '#film',
        },
        {
          tab: 'One standard',
          eye: 'One Standard for Everyone',
          h: "Be Recognised for What You've Actually Delivered.",
          p: 'Global firm, boutique or independent: the same evaluation applies to all.',
          cta: 'Apply in 2 Minutes',
          href: '#form',
        },
        {
          tab: 'Premium mandates',
          eye: 'Premium Mandates',
          h: 'Stop Chasing Clients. Let the Right Ones Find You.',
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
    <>
      <ProtoHeroSlider slides={slides} />

      {/* 2. Film + takeaways */}
      <section id="film">
        <div className="wrap fl">
          <button
            type="button"
            className="fcard"
            aria-label={isAr ? 'تشغيل الفيلم' : 'Play the film'}
            onClick={() => openFilm('Teaser 3 · Your Results Speak First · 60 sec')}
          >
            <div className="in">
              <span className="t">{isAr ? 'نتائجك تتحدث أولاً' : 'Your Results Speak First'}</span>
              <span className="pl">{isAr ? '▶ تشغيل الفيلم · 1:00' : '▶ Play the film · 1:00'}</span>
            </div>
          </button>
          <div>
            <h2 style={{ marginBottom: 24 }}>{isAr ? 'هل يمكنك إثبات ذلك؟' : 'Can You Prove It?'}</h2>
            <ul className="tk">
              <li>{isAr ? 'نتائجك أهم من اسم جهة عملك' : "Your results count more than your employer's name"}</li>
              <li>{isAr ? 'تصنيف موثّق يدعم أجرك' : 'A verified standing that supports your rate'}</li>
              <li>{isAr ? 'مشاريع غير معلنة للعامة' : 'Mandates that are not advertised publicly'}</li>
            </ul>
            <a className="btn teal" href="#form">
              {isAr ? 'قدّم طلبك في دقيقتين' : 'Apply in 2 Minutes'}
            </a>
          </div>
        </div>
      </section>

      {/* 3. Choose your path */}
      <section id="roles" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 style={{ marginBottom: 36 }}>
            {isAr ? 'أي مسار يصف عملك بشكل أدق؟' : 'Which Best Describes Your Work?'}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {ROLES.map(([name, desc, cta]) => (
              <div
                key={name}
                style={{
                  background: 'var(--card)',
                  border: '1px solid var(--line)',
                  borderRadius: 20,
                  padding: 30,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <h3 style={{ fontSize: 24 }}>{name}</h3>
                <p style={{ color: 'var(--soft)', fontSize: 17, flex: 1 }}>{desc}</p>
                <button
                  type="button"
                  className="btn teal"
                  style={{ alignSelf: 'flex-start' }}
                  onClick={() => {
                    setRoleType(name);
                    document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Five Clear Steps */}
      <section id="how">
        <div className="wrap">
          <h2 style={{ marginBottom: 40 }}>
            {isAr ? 'خمس خطوات واضحة. احفظ وتابع في أي وقت.' : 'Five Clear Steps. Save and Resume Anytime.'}
          </h2>
          <div className="steps s5">
            {[
              [isAr ? 'قدّم' : 'Apply', isAr ? 'دقيقتان' : '2 minutes'],
              [isAr ? 'ابنِ ملفك' : 'Build profile', isAr ? 'بالسرعة التي تناسبك' : 'At your pace'],
              [isAr ? 'تحدث معنا' : 'Talk to us', isAr ? 'مكالمة قصيرة' : 'A short call'],
              [isAr ? 'مراجعة' : 'Review', isAr ? 'فحص من خبراء' : 'Real people check'],
              [isAr ? 'نتيجتك' : 'Your result', isAr ? 'اعرف مستواك' : 'See your level'],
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
            onClick={() => openFilm('Corporate Film 3 · Your Results Speak First · 2 min')}
          >
            {isAr ? '▶ شاهد الشرح في دقيقتين' : '▶ Watch the 2-minute explainer'}
          </button>
        </div>
      </section>

      {/* 5. Calculator + Career Ladder */}
      <section id="calc">
        <div className="wrap">
          <h2 style={{ marginBottom: 8 }}>
            {isAr ? 'إلى أين يمكن أن تأخذك OptimIQ؟' : 'Where Could OptimIQ Take You?'}
          </h2>
          <p style={{ color: 'var(--soft)', fontSize: 18, marginBottom: 36 }}>
            {isAr ? 'أربعة أسئلة. تعرّف على عائدك المحتمل ونقطة البداية.' : 'Four questions. See your upside and where you could start.'}
          </p>
          <ProtoConsultantCalculator
            showLadder
            externalRole={roleType || undefined}
            onChange={handleCalc}
          />
        </div>
      </section>

      {/* 6. Quick Application */}
      <section className="p-form-band" id="form">
        <div className="wrap fw">
          <div>
            <h2 style={{ marginBottom: 14 }}>{isAr ? 'قدّم طلبك في دقيقتين.' : 'Apply in 2 Minutes.'}</h2>
            <p style={{ color: 'var(--ms)', fontSize: 18 }}>
              {isAr
                ? 'نؤكد بريدك الإلكتروني وهاتفك أولاً، ثم تكمل ملفك الكامل داخل البوابة بالسرعة التي تناسبك.'
                : 'We verify your email and phone first. Then you finish your full profile in the portal, at your own pace.'}
            </p>
          </div>
          <form className="p-form" onSubmit={handleSubmit} noValidate>
            <fieldset className="f w">
              <legend>{isAr ? 'أتقدم بصفة *' : "I'm applying as *"}</legend>
              <div className="need">
                {ROLES.map(([name]) => (
                  <React.Fragment key={name}>
                    <input
                      id={`e-frole-${name}`}
                      type="radio"
                      name="frole"
                      checked={roleType === name}
                      onChange={() => setRoleType(name)}
                    />
                    <label htmlFor={`e-frole-${name}`}>{name}</label>
                  </React.Fragment>
                ))}
              </div>
            </fieldset>
            <div className="f">
              <label htmlFor="e-fname">{isAr ? 'الاسم الكامل *' : 'Full name *'}</label>
              <input
                id="e-fname"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
              />
            </div>
            <div className="f">
              <label htmlFor="e-femail">{isAr ? 'البريد الإلكتروني للعمل *' : 'Work email *'}</label>
              <input
                id="e-femail"
                type="email"
                required
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="you@domain.com"
              />
            </div>
            <div className="f">
              <label htmlFor="e-fphone">{isAr ? 'الهاتف / واتساب *' : 'Phone / WhatsApp *'}</label>
              <input
                id="e-fphone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+966 / +971 …"
              />
            </div>
            <div className="f">
              <label htmlFor="e-fyears">{isAr ? 'سنوات الخبرة *' : 'Years of experience *'}</label>
              <select
                id="e-fyears"
                required
                value={experienceYears}
                onChange={(e) => setExperienceYears(e.target.value)}
              >
                <option value="">{isAr ? 'اختر' : 'Choose'}</option>
                <option>5–10 years</option>
                <option>10–15 years</option>
                <option>15–20 years</option>
                <option>20+ years</option>
              </select>
            </div>
            <div className="f w">
              <label htmlFor="e-farea">{isAr ? 'المجال الرئيسي *' : 'Main area *'}</label>
              <select
                id="e-farea"
                required
                value={mainDomain}
                onChange={(e) => setMainDomain(e.target.value)}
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
              <label htmlFor="e-flink">{isAr ? 'رابط LinkedIn' : 'LinkedIn URL'}</label>
              <input
                id="e-flink"
                type="text"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://linkedin.com/in/…"
              />
            </div>
            <div className="f">
              <label htmlFor="e-fcv">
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
              />
              {cvFileName && (
                <span style={{ fontSize: 13, color: 'var(--ml)' }}>
                  {isAr ? `الملف المختار: ${cvFileName}` : `Selected: ${cvFileName}`}
                </span>
              )}
            </div>
            <div className="f w">
              <label className="optin" htmlFor="e-fest">
                <input
                  id="e-fest"
                  type="checkbox"
                  checked={includeEstimate}
                  onChange={(e) => setIncludeEstimate(e.target.checked)}
                />
                <span>
                  {isAr
                    ? 'إرفاق التقدير من الحاسبة مع طلبي'
                    : 'Include my estimate from the calculator with my application'}
                </span>
              </label>
              {includeEstimate && (
                <div className="est-box" dir="ltr">
                  {calcState.role} · {calcState.years} years · {calcState.days} days · ${calcState.rate}/day · estimate: {calcState.range}, {calcState.startLevel}
                </div>
              )}
            </div>
            <div className="hp-field" aria-hidden="true">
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
            {errorMsg && (
              <div className="form-err" role="alert">
                {errorMsg}
              </div>
            )}
            <div className="f w">
              <button className="btn mint" type="submit" disabled={submitting} style={{ justifySelf: 'start' }}>
                {submitStatus === 'uploading'
                  ? isAr ? 'جارٍ رفع السيرة الذاتية...' : 'Uploading CV...'
                  : submitting
                    ? isAr ? 'جارٍ الإرسال...' : 'Submitting...'
                    : isAr ? 'ابدأ طلبي' : 'Start My Application'}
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
              <a href={membersLoginUrl}>{isAr ? 'دخول بوابة الأعضاء' : 'Members Portal Login'}</a>
              {' · '}
              {isAr
                ? 'يبقى ملفك خاصاً حتى مطابقة مشروع.'
                : 'Your profile stays private until a project matches.'}
            </p>
          </form>
        </div>
      </section>

      {/* 7. FAQ */}
      <ProtoFaq
        title={isAr ? 'أسئلة المحترفين الشائعة.' : 'Questions Professionals Ask.'}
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

      {/* 8. Guide */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="gb">
            <div className="doc">PDF</div>
            <div>
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 32px)', marginBottom: 6 }}>
                {isAr ? 'اعرف ما ينتظرك.' : 'Know What to Expect.'}
              </h2>
              <p style={{ color: 'var(--soft)' }}>
                {isAr
                  ? 'كل خطوة، وما يجب تجهيزه، ومستويات المسار المهني.'
                  : 'Each step, what to prepare, and the career levels.'}
              </p>
            </div>
            <button type="button" className="btn teal" onClick={() => openGuide('consultant')}>
              {isAr ? 'افتح الدليل' : 'Download the Guide'}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
