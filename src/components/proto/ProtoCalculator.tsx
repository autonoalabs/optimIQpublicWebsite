'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { AnimatedValue, EASE_EDITORIAL } from '@/components/motion/MotionPrimitives';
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

function sliderFillStyle(value: number, min: number, max: number, isAr: boolean): React.CSSProperties {
  const pct = max === min ? 0 : Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  const dir = isAr ? 'to left' : 'to right';
  return {
    background: `linear-gradient(${dir}, #061A17 0%, #061A17 ${pct}%, #B8C8C2 ${pct}%, #B8C8C2 100%)`,
  };
}

function CalcStepLabel({
  num,
  text,
  htmlFor,
  asLegend = false,
}: {
  num: string;
  text: string;
  htmlFor?: string;
  asLegend?: boolean;
}) {
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="inline-flex items-center justify-center w-6 h-6 rounded-[2px] bg-[#061A17] text-[#7BD5C2] font-mono text-[14px] font-semibold tabular-nums flex-shrink-0"
      >
        {num}
      </span>
      <span className="text-[16.5px] sm:text-[18px] font-semibold tracking-[-0.015em] text-[#061A17] leading-snug">
        {text}
      </span>
    </>
  );

  if (asLegend) {
    return <legend className="flex items-center gap-2.5 mb-3">{inner}</legend>;
  }
  return (
    <label htmlFor={htmlFor} className="inline-flex items-center gap-2.5 cursor-pointer">
      {inner}
    </label>
  );
}

function UnderlineControl<T extends string>({
  layoutId,
  value,
  options,
  onChange,
}: {
  layoutId: string;
  value: T;
  options: ReadonlyArray<T>;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-x-7 gap-y-2 border-b border-[#B8C8C2]">
      {options.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`relative pb-3 text-[16px] sm:text-[17.5px] whitespace-nowrap transition-colors ${
              active
                ? 'text-[#061A17] font-semibold'
                : 'text-[#47615A] hover:text-[#061A17]'
            }`}
          >
            <span>{opt}</span>
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                className="absolute bottom-[-1px] inset-x-0 h-[2px] bg-[#061A17]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

export function ConceptNoteGate({ kind }: { kind: 'Clients' | 'Consultants' | 'Firms' }) {
  const { lang, isAr } = useLanguage();
  const [email, setEmail] = useState('');
  const [websiteHp, setWebsiteHp] = useState('');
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
          kind: 'concept_note',
          email: email.trim(),
          audience: kind,
          language: lang,
          websiteHp,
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
      className="mt-10 pt-8 border-t border-[#B8C8C2] flex flex-wrap items-end gap-x-8 gap-y-4"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`cn-hp-${kind}`}>Company website</label>
        <input
          id={`cn-hp-${kind}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHp}
          onChange={(e) => setWebsiteHp(e.target.value)}
        />
      </div>
      <div className="flex-1 min-w-[240px] space-y-2">
        <label
          htmlFor={`cn-${kind}`}
          className="inline-flex items-center gap-2.5 text-[16.5px] sm:text-[18px] font-semibold tracking-[-0.015em] text-[#061A17] cursor-pointer"
        >
          <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
          <span>
            {isAr ? 'احصل على المذكرة المفاهيمية بالبريد الإلكتروني' : 'Get the concept note by email'}
          </span>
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
          className="editorial-input"
        />
      </div>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-deep-teal rounded-[2px] px-7 py-3.5 text-[16px] min-h-[48px] disabled:opacity-60"
      >
        {status === 'sending'
          ? isAr ? 'جارٍ الإرسال...' : 'Sending...'
          : isAr ? 'أرسل لي المذكرة' : 'Send Me the Note'}
      </button>
      {status === 'ok' && (
        <p role="status" className="w-full text-[16.5px] text-[#1E6C5D] font-semibold">
          {isAr
            ? 'شكراً لك. تم تسجيل طلبك وسيصلك التواصل خلال يوم عمل واحد.'
            : 'Thank you. Your request has been recorded and our team will follow up within 1 business day.'}
        </p>
      )}
      {status === 'err' && (
        <p role="alert" className="w-full text-[16.5px] text-[#7A3530] font-semibold">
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
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-7 space-y-10 pt-2">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
              <CalcStepLabel
                num="01"
                htmlFor="c-budget"
                text={isAr ? 'الميزانية المخططة للمشروع' : 'Planned consulting budget'}
              />
              <AnimatedValue
                value={budgetLabel}
                className="serif-brand text-4xl sm:text-5xl font-normal text-[#061A17]"
              />
            </div>
            <input
              id="c-budget"
              type="range"
              min={0}
              max={100}
              step={1}
              value={budgetSlider}
              onChange={(e) => setBudgetSlider(Number(e.target.value))}
              style={sliderFillStyle(budgetSlider, 0, 100, isAr)}
            />
            <div className="flex justify-between mono-label text-[14px] text-[#47615A]" dir="ltr">
              <span>$50K</span>
              <span>$5M</span>
            </div>
          </div>

          <fieldset className="space-y-3 border-0 p-0 m-0">
            <CalcStepLabel
              asLegend
              num="02"
              text={isAr ? 'من تتعاقد معه عادةً؟' : 'Who would you normally hire?'}
            />
            <UnderlineControl
              layoutId="proto-client-who"
              value={who}
              options={['Big-name global firm', 'Boutique firm', 'Mix of both'] as const}
              onChange={setWho}
            />
          </fieldset>

          <fieldset className="space-y-3 border-0 p-0 m-0">
            <CalcStepLabel
              asLegend
              num="03"
              text={isAr ? 'ما نوع المشروع؟' : 'What kind of project?'}
            />
            <UnderlineControl
              layoutId="proto-client-kind"
              value={projectKind}
              options={['Strategy', 'Transformation', 'PMO & delivery'] as const}
              onChange={setProjectKind}
            />
          </fieldset>
        </div>

        <div className="lg:col-span-5 surface-dark p-8 sm:p-11 flex flex-col justify-between space-y-8" aria-live="polite">
          <div className="space-y-6">
            <div className="pb-4 border-b border-[#7BD5C2]/20">
              <span className="mono-label text-[14px] text-[#7BD5C2]">
                {isAr
                  ? `في مشروع ${projectKind} بميزانية ${budgetLabel} مع ${who}:`
                  : `On a ${budgetLabel} ${projectKind.toLowerCase()} project with a ${who.toLowerCase()}:`}
              </span>
            </div>

            <div style={{ opacity: loading ? 0.6 : 1 }} className="space-y-3">
              <div dir="ltr">
                <AnimatedValue
                  value={range}
                  className="serif-brand text-4xl sm:text-[3.3rem] leading-[1.02] font-normal text-[#F5F7F5]"
                />
              </div>
              <p className="text-[16px] text-[#C6DCD5]">
                {isAr ? 'قيمة يمكنك الاحتفاظ بها في هذا المشروع' : 'value you could keep on this project'}
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#7BD5C2]/15">
            <Link
              href={ctaHref}
              className="btn-mint rounded-[2px] w-full py-3.5 text-[16px] text-center block min-h-[48px]"
            >
              {isAr ? 'شاركنا متطلبات مشروعك' : 'Share Your Requirement'}
            </Link>
            {!showConceptGate && (
              <button
                type="button"
                onClick={() => openGuide('client')}
                className="btn-outline-mint rounded-[2px] w-full py-3 text-[15.5px] min-h-[44px]"
              >
                {isAr ? 'احصل على المذكرة المفاهيمية' : 'Get the Concept Note'}
              </button>
            )}
            <p className="text-[14.5px] text-[#8FB0A6] text-center">
              {isAr
                ? 'نطاق استرشادي من نموذج المقارنة المرجعية لـ OptimIQ. ليس عرض سعر أو ضماناً.'
                : "Illustrative range from OptimIQ's benchmark model. Not a quote or guarantee."}
            </p>
          </div>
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
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-7 space-y-8 pt-2">
          <fieldset className="space-y-3 border-0 p-0 m-0">
            <CalcStepLabel
              asLegend
              num="01"
              text={isAr ? 'ما دورك المهني؟' : 'What do you do?'}
            />
            <UnderlineControl
              layoutId="proto-cons-role"
              value={role}
              options={['Consultant', 'Strategic Advisor', 'Project Manager'] as const}
              onChange={setRole}
            />
          </fieldset>

          <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center gap-2">
              <CalcStepLabel
                num="02"
                htmlFor="e-yrs"
                text={isAr ? 'سنوات الخبرة' : 'Years of experience'}
              />
              <span className="serif-brand text-3xl font-normal text-[#061A17] tabular-nums" dir="ltr">
                {years}
              </span>
            </div>
            <input
              id="e-yrs"
              type="range"
              min={3}
              max={35}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              style={sliderFillStyle(years, 3, 35, isAr)}
            />
            <div className="flex justify-between mono-label text-[14px] text-[#47615A]" dir="ltr">
              <span>3</span>
              <span>35</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center gap-2">
              <CalcStepLabel
                num="03"
                htmlFor="e-days"
                text={isAr ? 'الأيام المفوترة العام الماضي' : 'Days billed last year'}
              />
              <span className="serif-brand text-3xl font-normal text-[#061A17] tabular-nums" dir="ltr">
                {days}
              </span>
            </div>
            <input
              id="e-days"
              type="range"
              min={0}
              max={220}
              step={5}
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              style={sliderFillStyle(days, 0, 220, isAr)}
            />
            <div className="flex justify-between mono-label text-[14px] text-[#47615A]" dir="ltr">
              <span>0</span>
              <span>220</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center gap-2">
              <CalcStepLabel
                num="04"
                htmlFor="e-rate"
                text={isAr ? 'أجرك اليومي' : 'Your day rate'}
              />
              <span className="serif-brand text-3xl font-normal text-[#061A17] tabular-nums" dir="ltr">
                ${rate.toLocaleString('en-US')}
              </span>
            </div>
            <input
              id="e-rate"
              type="range"
              min={200}
              max={3000}
              step={50}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              style={sliderFillStyle(rate, 200, 3000, isAr)}
            />
            <div className="flex justify-between mono-label text-[14px] text-[#47615A]" dir="ltr">
              <span>$200</span>
              <span>$3,000</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 surface-dark p-8 sm:p-11 flex flex-col justify-between space-y-8" aria-live="polite">
          <div className="space-y-6">
            <div className="pb-4 border-b border-[#7BD5C2]/20">
              <span className="mono-label text-[14px] text-[#7BD5C2]">
                {isAr ? `بناءً على ${days} يوماً مفوتراً العام الماضي` : `With ${days} billed days last year`}
              </span>
            </div>

            <div style={{ opacity: loading ? 0.6 : 1 }} className="space-y-3">
              <div dir="ltr">
                <AnimatedValue
                  value={range}
                  className="serif-brand text-4xl sm:text-[3.3rem] leading-[1.02] font-normal text-[#F5F7F5]"
                />
              </div>
              <p className="text-[16px] text-[#C6DCD5]">
                {isAr ? 'سنوياً كعائد إضافي محتمل' : 'a year you could add'}
              </p>
            </div>

            <div className="border-t border-[#7BD5C2]/15 pt-4 flex justify-between text-[16px]">
              <span className="text-[#B8D0C8]">{isAr ? 'مستوى البداية' : 'Start level'}</span>
              <span className="font-semibold text-[#7BD5C2]">{startLevel}</span>
            </div>
          </div>

          <div className="space-y-3">
            <Link
              href={ctaHref}
              className="btn-mint rounded-[2px] w-full py-3.5 text-[16px] text-center block min-h-[48px]"
            >
              {isAr ? 'قدّم طلبك في دقيقتين' : 'Apply in 2 Minutes'}
            </Link>
            {!showConceptGate && (
              <button
                type="button"
                onClick={() => openGuide('consultant')}
                className="btn-outline-mint rounded-[2px] w-full py-3 text-[15.5px] min-h-[44px]"
              >
                {isAr ? 'احصل على المذكرة المفاهيمية' : 'Get the Concept Note'}
              </button>
            )}
            <p className="text-[14.5px] text-[#8FB0A6] text-center">
              {isAr
                ? 'نطاق استرشادي من نموذج المقارنة المرجعية لـ OptimIQ. ليس عرض سعر أو ضماناً.'
                : "Illustrative range from OptimIQ's benchmark model. Not a quote or guarantee."}
            </p>
          </div>
        </div>
      </div>

      {showLadder && (
        <div className="mt-14 pt-10 border-t border-[#B8C8C2]">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {levels.map(([name, desc], i) => (
              <div key={name} className="space-y-2.5">
                <div
                  className={`h-[3px] w-full transition-colors duration-300 ${
                    levelIndex === i ? 'bg-[#061A17]' : levelIndex > i ? 'bg-[#2E8C77]' : 'bg-[#B8C8C2]'
                  }`}
                />
                <div className="mono-label text-[14px] text-[#1E6C5D]">0{i + 1}</div>
                <div className={`serif-brand text-2xl font-normal ${levelIndex === i ? 'text-[#061A17] font-medium' : 'text-[#47615A]'}`}>
                  {name}
                </div>
                <p className="text-[16px] text-[#47615A]">{desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 mono-label text-[14px] text-[#47615A]">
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
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-7 space-y-8 pt-2">
          <div className="space-y-3">
            <div className="flex justify-between items-center gap-2">
              <CalcStepLabel
                num="01"
                htmlFor="f-ppl"
                text={isAr ? 'عدد الممارسين في شركتك' : 'Practitioners in your firm'}
              />
              <span className="serif-brand text-3xl font-normal text-[#061A17] tabular-nums" dir="ltr">
                {practitioners}
              </span>
            </div>
            <input
              id="f-ppl"
              type="range"
              min={2}
              max={200}
              value={practitioners}
              onChange={(e) => setPractitioners(Number(e.target.value))}
              style={sliderFillStyle(practitioners, 2, 200, isAr)}
            />
            <div className="flex justify-between mono-label text-[14px] text-[#47615A]" dir="ltr">
              <span>2</span>
              <span>200</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center gap-2">
              <CalcStepLabel
                num="02"
                htmlFor="f-lost"
                text={isAr ? 'مشاريع خسرتها أو اعتذرت عنها العام الماضي' : 'Projects lost or turned down last year'}
              />
              <span className="serif-brand text-3xl font-normal text-[#061A17] tabular-nums" dir="ltr">
                {lost}
              </span>
            </div>
            <input
              id="f-lost"
              type="range"
              min={0}
              max={40}
              value={lost}
              onChange={(e) => setLost(Number(e.target.value))}
              style={sliderFillStyle(lost, 0, 40, isAr)}
            />
            <div className="flex justify-between mono-label text-[14px] text-[#47615A]" dir="ltr">
              <span>0</span>
              <span>40</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center gap-2">
              <CalcStepLabel
                num="03"
                htmlFor="f-val"
                text={isAr ? 'متوسط قيمة المشروع' : 'Typical project value'}
              />
              <span className="serif-brand text-3xl font-normal text-[#061A17] tabular-nums" dir="ltr">
                {typicalLabel}
              </span>
            </div>
            <input
              id="f-val"
              type="range"
              min={0}
              max={100}
              value={valueSlider}
              onChange={(e) => setValueSlider(Number(e.target.value))}
              style={sliderFillStyle(valueSlider, 0, 100, isAr)}
            />
            <div className="flex justify-between mono-label text-[14px] text-[#47615A]" dir="ltr">
              <span>$25K</span>
              <span>$2.5M</span>
            </div>
          </div>

          <fieldset className="space-y-3 pt-2 border-0 p-0 m-0">
            <CalcStepLabel
              asLegend
              num="04"
              text={isAr ? 'لماذا فاتتك تلك المشاريع؟' : 'Why they slipped away'}
            />
            <UnderlineControl
              layoutId="proto-firm-why"
              value={why}
              options={['Lost to a big brand', 'Team was full', 'A mix of both'] as const}
              onChange={setWhy}
            />
          </fieldset>
        </div>

        <div className="lg:col-span-5 surface-dark p-8 sm:p-11 flex flex-col justify-between space-y-8" aria-live="polite">
          <div className="space-y-6">
            <div className="pb-4 border-b border-[#7BD5C2]/20">
              <span className="mono-label text-[14px] text-[#7BD5C2]">
                {isAr
                  ? `فات شركتك العام الماضي نحو ${missedLabel} من الأعمال.`
                  : `Last year your firm missed about ${missedLabel} of work.`}
              </span>
            </div>

            <div style={{ opacity: loading ? 0.6 : 1 }} className="space-y-3">
              <div dir="ltr">
                <AnimatedValue
                  value={range}
                  className="serif-brand text-4xl sm:text-[3.3rem] leading-[1.02] font-normal text-[#F5F7F5]"
                />
              </div>
              <p className="text-[16px] text-[#C6DCD5]">
                {isAr ? 'سنوياً يمكن استعادتها · $0 تكلفة رواتب إضافية' : 'a year you could win back · $0 extra salary cost'}
              </p>
            </div>

            <div className="border-t border-[#7BD5C2]/15 pt-4 flex justify-between text-[16px]">
              <span className="text-[#B8D0C8]">{isAr ? 'مشاريع إضافية' : 'Extra projects'}</span>
              <span className="font-semibold text-[#7BD5C2] tabular-nums" dir="ltr">
                {extraProjects}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <Link
              href={ctaHref}
              className="btn-mint rounded-[2px] w-full py-3.5 text-[16px] text-center block min-h-[48px]"
            >
              {isAr ? 'سجّل شركتك' : 'Register Your Firm'}
            </Link>
            {!showConceptGate && (
              <button
                type="button"
                onClick={() => openGuide('firm')}
                className="btn-outline-mint rounded-[2px] w-full py-3 text-[15.5px] min-h-[44px]"
              >
                {isAr ? 'احصل على المذكرة المفاهيمية' : 'Get the Concept Note'}
              </button>
            )}
            <p className="text-[14.5px] text-[#8FB0A6] text-center">
              {isAr
                ? 'نطاق استرشادي من نموذج المقارنة المرجعية لـ OptimIQ. ليس عرض سعر أو ضماناً.'
                : "Illustrative range from OptimIQ's benchmark model. Not a quote or guarantee."}
            </p>
          </div>
        </div>
      </div>
      {showConceptGate && <ConceptNoteGate kind="Firms" />}
    </div>
  );
}
