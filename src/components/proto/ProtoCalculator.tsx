'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useProtoUi } from './ProtoContext';

export interface ClientCalcState {
  budgetSlider: number;
  who: 'Big-name global firm' | 'Boutique firm' | 'Mix of both';
  projectKind: 'Strategy' | 'Transformation' | 'PMO & delivery';
  budgetLabel: string;
  range: string;
}

export interface ConsultantCalcState {
  role: 'Consultant' | 'Strategic Advisor' | 'Project Manager';
  years: number;
  days: number;
  rate: number;
  range: string;
  startLevel: string;
  levelIndex: number;
}

export interface FirmCalcState {
  practitioners: number;
  lost: number;
  why: 'Lost to a big brand' | 'Team was full' | 'A mix of both';
  valueSlider: number;
  typicalLabel: string;
  missedLabel: string;
  range: string;
  extraProjects: string;
}

const fmtSliderBudget = (pos: number) => {
  const v = Math.round((50000 * Math.pow(100, pos / 100)) / 10000) * 10000;
  return v >= 1e6 ? `$${(v / 1e6).toFixed(v % 1e6 ? 1 : 0)}M` : `$${Math.round(v / 1e3)}K`;
};

const fmtSliderValue = (pos: number) => {
  const v = Math.round((25000 * Math.pow(100, pos / 100)) / 5000) * 5000;
  return v >= 1e6
    ? `$${(v / 1e6).toFixed(Math.round(v / 1e5) % 10 ? 1 : 0)}M`
    : `$${Math.round(v / 1e3)}K`;
};

export function ConceptNoteGate({ kind }: { kind: 'Clients' | 'Consultants' | 'Firms' }) {
  const { lang, isAr } = useLanguage();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');
  const [loadedAt] = useState(() => Date.now());

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setStatus('err');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'contact',
          fullName: `${kind} Concept Note Request`,
          email: email.trim(),
          phone: '',
          senderRole: kind === 'Clients' ? 'Client' : kind === 'Consultants' ? 'Consultant' : 'Firm',
          message: `Requested the ${kind} Concept Note from the Value Calculators page.`,
          language: lang,
          websiteHp: '',
          formLoadedAt: loadedAt,
        }),
      });
      if (!res.ok) {
        setStatus('err');
        return;
      }
      setStatus('ok');
      setEmail('');
    } catch {
      setStatus('err');
    }
  };

  return (
    <form
      onSubmit={submit}
      noValidate
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 10,
        alignItems: 'center',
        marginTop: 20,
        padding: '20px 24px',
        border: '1px dashed var(--line)',
        borderRadius: 18,
      }}
    >
      <label htmlFor={`cn-${kind}`} style={{ fontWeight: 600, flex: '1 1 220px' }}>
        {isAr ? 'احصل على المذكرة المفاهيمية بالبريد الإلكتروني' : 'Get the concept note by email'}
      </label>
      <input
        id={`cn-${kind}`}
        type="email"
        required
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (status !== 'idle') setStatus('idle');
        }}
        placeholder={isAr ? 'البريد الإلكتروني للعمل' : 'Work email'}
        style={{
          flex: '1 1 220px',
          minHeight: 48,
          borderRadius: 12,
          border: '1.5px solid var(--line)',
          padding: '10px 14px',
          background: 'var(--card)',
          color: 'var(--ink)',
          font: 'inherit',
        }}
      />
      <button className="btn teal" type="submit" disabled={status === 'sending'}>
        {status === 'sending'
          ? isAr ? 'جارٍ الإرسال...' : 'Sending...'
          : isAr ? 'أرسل لي المذكرة' : 'Send Me the Note'}
      </button>
      {status === 'ok' && (
        <p role="status" style={{ flexBasis: '100%', color: 'var(--acc)', fontWeight: 600 }}>
          {isAr
            ? 'شكراً لك. تم تسجيل طلبك وسيصلك التواصل خلال يوم عمل واحد.'
            : 'Thank you. Your request has been recorded and our team will follow up within 1 business day.'}
        </p>
      )}
      {status === 'err' && (
        <p role="alert" style={{ flexBasis: '100%', color: 'var(--alert)', fontWeight: 600 }}>
          {isAr ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid work email address.'}
        </p>
      )}
    </form>
  );
}

export function ProtoClientCalculator({
  ctaHref = '#form',
  showConceptGate = false,
  onChange,
}: {
  ctaHref?: string;
  showConceptGate?: boolean;
  onChange?: (state: ClientCalcState) => void;
}) {
  const { isAr } = useLanguage();
  const { openGuide } = useProtoUi();
  const [budgetSlider, setBudgetSlider] = useState(50);
  const [who, setWho] = useState<ClientCalcState['who']>('Big-name global firm');
  const [projectKind, setProjectKind] = useState<ClientCalcState['projectKind']>('Transformation');
  const [budgetLabel, setBudgetLabel] = useState('$500K');
  const [range, setRange] = useState('$180K – $240K');
  const [loading, setLoading] = useState(false);
  const firstClientMount = useRef(true);

  useEffect(() => {
    if (firstClientMount.current) {
      firstClientMount.current = false;
      return;
    }
    const controller = new AbortController();
    setBudgetLabel(fmtSliderBudget(budgetSlider));
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/calculators', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            kind: 'clients',
            budgetSlider,
            who,
            projectKind,
          }),
        });
        if (!res.ok) return;
        const data = await res.json();
        if (data.ok) {
          setBudgetLabel(data.budgetLabel);
          setRange(data.range);
          onChange?.({
            budgetSlider,
            who,
            projectKind,
            budgetLabel: data.budgetLabel,
            range: data.range,
          });
        }
      } catch {
        // Ignore aborted requests
      } finally {
        setLoading(false);
      }
    }, 120);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [budgetSlider, who, projectKind, onChange]);

  return (
    <div>
      <div className="cg">
        <div className="qs">
          <div className="q">
            <div className="bv">
              <label htmlFor="c-budget">{isAr ? 'الميزانية المخططة للمشروع' : 'Planned consulting budget'}</label>
              <output dir="ltr">{budgetLabel}</output>
            </div>
            <input
              id="c-budget"
              className="p-range"
              type="range"
              min={0}
              max={100}
              step={1}
              value={budgetSlider}
              onChange={(e) => setBudgetSlider(Number(e.target.value))}
            />
            <div className="ends" dir="ltr">
              <span>$50K</span>
              <span>$5M</span>
            </div>
          </div>

          <fieldset className="q">
            <legend>{isAr ? 'من تتعاقد معه عادةً؟' : 'Who would you normally hire?'}</legend>
            <div className="seg">
              {(['Big-name global firm', 'Boutique firm', 'Mix of both'] as const).map((opt) => (
                <React.Fragment key={opt}>
                  <input
                    id={`c-who-${opt}`}
                    type="radio"
                    name="c-who"
                    checked={who === opt}
                    onChange={() => setWho(opt)}
                  />
                  <label htmlFor={`c-who-${opt}`}>{opt}</label>
                </React.Fragment>
              ))}
            </div>
          </fieldset>

          <fieldset className="q">
            <legend>{isAr ? 'ما نوع المشروع؟' : 'What kind of project?'}</legend>
            <div className="seg">
              {(['Strategy', 'Transformation', 'PMO & delivery'] as const).map((opt) => (
                <React.Fragment key={opt}>
                  <input
                    id={`c-kind-${opt}`}
                    type="radio"
                    name="c-kind"
                    checked={projectKind === opt}
                    onChange={() => setProjectKind(opt)}
                  />
                  <label htmlFor={`c-kind-${opt}`}>{opt}</label>
                </React.Fragment>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="res" aria-live="polite">
          <p className="ctx">
            {isAr
              ? `في مشروع ${projectKind} بميزانية ${budgetLabel} مع ${who}:`
              : `On a ${budgetLabel} ${projectKind.toLowerCase()} project with a ${who.toLowerCase()}:`}
          </p>
          <p className="big" dir="ltr" style={{ opacity: loading ? 0.65 : 1 }}>
            {range}
          </p>
          <p>{isAr ? 'قيمة يمكنك الاحتفاظ بها في هذا المشروع' : 'value you could keep on this project'}</p>
          <div className="btns">
            <Link className="btn mint" href={ctaHref}>
              {isAr ? 'شاركنا متطلبات مشروعك' : 'Share Your Requirement'}
            </Link>
            {!showConceptGate && (
              <button type="button" className="btn line" onClick={() => openGuide('client')}>
                {isAr ? 'احصل على المذكرة المفاهيمية' : 'Get the Concept Note'}
              </button>
            )}
          </div>
          <p className="fine">
            {isAr
              ? 'نطاق استرشادي من نموذج المقارنة المرجعية لـ OptimIQ. ليس عرض سعر أو ضماناً.'
              : "Illustrative range from OptimIQ's benchmark model. Not a quote or guarantee."}
          </p>
        </div>
      </div>
      {showConceptGate && <ConceptNoteGate kind="Clients" />}
    </div>
  );
}

export function ProtoConsultantCalculator({
  ctaHref = '#form',
  showConceptGate = false,
  showLadder = false,
  externalRole,
  onChange,
}: {
  ctaHref?: string;
  showConceptGate?: boolean;
  showLadder?: boolean;
  externalRole?: ConsultantCalcState['role'];
  onChange?: (state: ConsultantCalcState) => void;
}) {
  const { isAr } = useLanguage();
  const { openGuide } = useProtoUi();
  const [role, setRole] = useState<ConsultantCalcState['role']>('Consultant');
  const [years, setYears] = useState(12);
  const [days, setDays] = useState(90);
  const [rate, setRate] = useState(750);
  const [range, setRange] = useState('+$30K – $40K');
  const [startLevel, setStartLevel] = useState('Senior Practitioner');
  const [levelIndex, setLevelIndex] = useState(2);
  const [loading, setLoading] = useState(false);
  const firstConsultantMount = useRef(true);

  useEffect(() => {
    if (externalRole) setRole(externalRole);
  }, [externalRole]);

  useEffect(() => {
    if (firstConsultantMount.current) {
      firstConsultantMount.current = false;
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/calculators', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({ kind: 'consultants', role, years, days, rate }),
        });
        if (!res.ok) return;
        const data = await res.json();
        if (data.ok) {
          setRange(data.range);
          setStartLevel(data.startLevel);
          setLevelIndex(data.levelIndex);
          onChange?.({
            role,
            years,
            days,
            rate,
            range: data.range,
            startLevel: data.startLevel,
            levelIndex: data.levelIndex,
          });
        }
      } catch {
        // Ignore abort
      } finally {
        setLoading(false);
      }
    }, 120);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [role, years, days, rate, onChange]);

  const levels = [
    [isAr ? 'مشارك' : 'Associate', isAr ? 'أعمال عملاء موثوقة' : 'Trusted client work'],
    [isAr ? 'محترف' : 'Professional', isAr ? 'يقود مسارات العمل' : 'Leads workstreams'],
    [isAr ? 'ممارس أول' : 'Senior Practitioner', isAr ? 'مشاريع عالية الأهمية' : 'High-stakes projects'],
    [isAr ? 'مستشار رئيسي' : 'Principal', isAr ? 'أعلى مستوى من الثقة' : 'Highest trust'],
  ];

  return (
    <div>
      <div className="cg">
        <div className="qs">
          <fieldset className="q">
            <legend>{isAr ? 'ما دورك المهني؟' : 'What do you do?'}</legend>
            <div className="seg">
              {(['Consultant', 'Strategic Advisor', 'Project Manager'] as const).map((opt) => (
                <React.Fragment key={opt}>
                  <input
                    id={`e-role-${opt}`}
                    type="radio"
                    name="e-role"
                    checked={role === opt}
                    onChange={() => setRole(opt)}
                  />
                  <label htmlFor={`e-role-${opt}`}>{opt}</label>
                </React.Fragment>
              ))}
            </div>
          </fieldset>

          <div className="q">
            <div className="bv">
              <label htmlFor="e-yrs">{isAr ? 'سنوات الخبرة' : 'Years of experience'}</label>
              <output dir="ltr">{years}</output>
            </div>
            <input
              id="e-yrs"
              className="p-range"
              type="range"
              min={3}
              max={35}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
            />
            <div className="ends" dir="ltr">
              <span>3</span>
              <span>35</span>
            </div>
          </div>

          <div className="q">
            <div className="bv">
              <label htmlFor="e-days">{isAr ? 'الأيام المفوترة العام الماضي' : 'Days billed last year'}</label>
              <output dir="ltr">{days}</output>
            </div>
            <input
              id="e-days"
              className="p-range"
              type="range"
              min={0}
              max={220}
              step={5}
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
            />
            <div className="ends" dir="ltr">
              <span>0</span>
              <span>220</span>
            </div>
          </div>

          <div className="q">
            <div className="bv">
              <label htmlFor="e-rate">{isAr ? 'أجرك اليومي' : 'Your day rate'}</label>
              <output dir="ltr">${rate.toLocaleString('en-US')}</output>
            </div>
            <input
              id="e-rate"
              className="p-range"
              type="range"
              min={200}
              max={3000}
              step={50}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
            />
            <div className="ends" dir="ltr">
              <span>$200</span>
              <span>$3,000</span>
            </div>
          </div>
        </div>

        <div className="res" aria-live="polite">
          <p className="ctx">
            {isAr ? `بناءً على ${days} يوماً مفوتراً العام الماضي:` : `With ${days} billed days last year:`}
          </p>
          <p className="big" dir="ltr" style={{ opacity: loading ? 0.65 : 1 }}>
            {range}
          </p>
          <p>
            {isAr
              ? `سنوياً كعائد إضافي محتمل · مستوى البداية: ${startLevel}`
              : `a year you could add · start level: ${startLevel}`}
          </p>
          <div className="btns">
            <Link className="btn mint" href={ctaHref}>
              {isAr ? 'قدّم طلبك في دقيقتين' : 'Apply in 2 Minutes'}
            </Link>
            {!showConceptGate && (
              <button type="button" className="btn line" onClick={() => openGuide('consultant')}>
                {isAr ? 'احصل على المذكرة المفاهيمية' : 'Get the Concept Note'}
              </button>
            )}
          </div>
          <p className="fine">
            {isAr
              ? 'نطاق استرشادي من نموذج المقارنة المرجعية لـ OptimIQ. ليس عرض سعر أو ضماناً.'
              : "Illustrative range from OptimIQ's benchmark model. Not a quote or guarantee."}
          </p>
        </div>
      </div>

      {showLadder && (
        <div style={{ marginTop: 32 }}>
          <div className="lad">
            {levels.map(([name, desc], i) => (
              <div
                key={name}
                className={`lv${levelIndex === i ? ' on' : ''}`}
                style={{ height: 92 + i * 36 }}
              >
                <b>{name}</b>
                <span>{desc}</span>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 12, color: 'var(--soft)', fontSize: 15 }}>
            {isAr
              ? 'مستويات المسار المهني · النتائج المسلَّمة ترتقي بمستواك'
              : 'Career levels · Delivered results move you up'}
          </p>
        </div>
      )}

      {showConceptGate && <ConceptNoteGate kind="Consultants" />}
    </div>
  );
}

export function ProtoFirmCalculator({
  ctaHref = '#form',
  showConceptGate = false,
  onChange,
}: {
  ctaHref?: string;
  showConceptGate?: boolean;
  onChange?: (state: FirmCalcState) => void;
}) {
  const { isAr } = useLanguage();
  const { openGuide } = useProtoUi();
  const [practitioners, setPractitioners] = useState(25);
  const [lost, setLost] = useState(8);
  const [why, setWhy] = useState<FirmCalcState['why']>('A mix of both');
  const [valueSlider, setValueSlider] = useState(50);
  const [typicalLabel, setTypicalLabel] = useState('$250K');
  const [missedLabel, setMissedLabel] = useState('$2M');
  const [range, setRange] = useState('$700K – $1M');
  const [extraProjects, setExtraProjects] = useState('2–4');
  const [loading, setLoading] = useState(false);
  const firstFirmMount = useRef(true);

  useEffect(() => {
    if (firstFirmMount.current) {
      firstFirmMount.current = false;
      return;
    }
    const controller = new AbortController();
    setTypicalLabel(fmtSliderValue(valueSlider));
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/calculators', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            kind: 'firms',
            practitioners,
            lost,
            why,
            valueSlider,
          }),
        });
        if (!res.ok) return;
        const data = await res.json();
        if (data.ok) {
          setTypicalLabel(data.typicalLabel);
          setMissedLabel(data.missedLabel);
          setRange(data.range);
          setExtraProjects(data.extraProjects);
          onChange?.({
            practitioners,
            lost,
            why,
            valueSlider,
            typicalLabel: data.typicalLabel,
            missedLabel: data.missedLabel,
            range: data.range,
            extraProjects: data.extraProjects,
          });
        }
      } catch {
        // Ignore abort
      } finally {
        setLoading(false);
      }
    }, 120);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [practitioners, lost, why, valueSlider, onChange]);

  return (
    <div>
      <div className="cg">
        <div className="qs">
          <div className="q">
            <div className="bv">
              <label htmlFor="f-ppl">{isAr ? 'عدد الممارسين في شركتك' : 'Practitioners in your firm'}</label>
              <output dir="ltr">{practitioners}</output>
            </div>
            <input
              id="f-ppl"
              className="p-range"
              type="range"
              min={2}
              max={200}
              value={practitioners}
              onChange={(e) => setPractitioners(Number(e.target.value))}
            />
            <div className="ends" dir="ltr">
              <span>2</span>
              <span>200</span>
            </div>
          </div>

          <div className="q">
            <div className="bv">
              <label htmlFor="f-lost">{isAr ? 'مشاريع خسرتها أو اعتذرت عنها العام الماضي' : 'Projects lost or turned down last year'}</label>
              <output dir="ltr">{lost}</output>
            </div>
            <input
              id="f-lost"
              className="p-range"
              type="range"
              min={0}
              max={40}
              value={lost}
              onChange={(e) => setLost(Number(e.target.value))}
            />
            <div className="ends" dir="ltr">
              <span>0</span>
              <span>40</span>
            </div>
          </div>

          <fieldset className="q">
            <legend>{isAr ? 'لماذا فاتتك تلك المشاريع؟' : 'Why they slipped away'}</legend>
            <div className="seg">
              {(['Lost to a big brand', 'Team was full', 'A mix of both'] as const).map((opt) => (
                <React.Fragment key={opt}>
                  <input
                    id={`f-why-${opt}`}
                    type="radio"
                    name="f-why"
                    checked={why === opt}
                    onChange={() => setWhy(opt)}
                  />
                  <label htmlFor={`f-why-${opt}`}>{opt}</label>
                </React.Fragment>
              ))}
            </div>
          </fieldset>

          <div className="q">
            <div className="bv">
              <label htmlFor="f-val">{isAr ? 'متوسط قيمة المشروع' : 'Typical project value'}</label>
              <output dir="ltr">{typicalLabel}</output>
            </div>
            <input
              id="f-val"
              className="p-range"
              type="range"
              min={0}
              max={100}
              value={valueSlider}
              onChange={(e) => setValueSlider(Number(e.target.value))}
            />
            <div className="ends" dir="ltr">
              <span>$25K</span>
              <span>$2.5M</span>
            </div>
          </div>
        </div>

        <div className="res" aria-live="polite">
          <p className="ctx">
            {isAr
              ? `فات شركتك العام الماضي نحو ${missedLabel} من الأعمال.`
              : `Last year your firm missed about ${missedLabel} of work.`}
          </p>
          <p className="big" dir="ltr" style={{ opacity: loading ? 0.65 : 1 }}>
            {range}
          </p>
          <p>
            {isAr
              ? `سنوياً يمكن استعادتها · ${extraProjects} مشاريع إضافية · $0 تكلفة رواتب إضافية`
              : `a year you could win back · ${extraProjects} extra projects · $0 extra salary cost`}
          </p>
          <div className="btns">
            <Link className="btn mint" href={ctaHref}>
              {isAr ? 'سجّل شركتك' : 'Register Your Firm'}
            </Link>
            {!showConceptGate && (
              <button type="button" className="btn line" onClick={() => openGuide('firm')}>
                {isAr ? 'احصل على المذكرة المفاهيمية' : 'Get the Concept Note'}
              </button>
            )}
          </div>
          <p className="fine">
            {isAr
              ? 'نطاق استرشادي من نموذج المقارنة المرجعية لـ OptimIQ. ليس عرض سعر أو ضماناً.'
              : "Illustrative range from OptimIQ's benchmark model. Not a quote or guarantee."}
          </p>
        </div>
      </div>
      {showConceptGate && <ConceptNoteGate kind="Firms" />}
    </div>
  );
}
