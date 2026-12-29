'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  CALC_MODEL,
  LEVEL_AR,
  calcClients,
  calcExperts,
  calcFirms,
  fmtCurrency,
  formatRange,
  type ClientFirmType,
  type ClientProjectType,
  type ExpertRoleType,
  type FirmWhyType,
} from '@/archive/b94e2c71a5d3/data/calculators';
import { AnimatedValue, EASE_EDITORIAL } from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

const CLIENT_STORAGE_KEY = 'optimiq_calc_clients';
const EXPERT_STORAGE_KEY = 'optimiq_calc_experts';
const FIRM_STORAGE_KEY = 'optimiq_calc_firms';

function readStored<T>(key: string): Partial<T> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Partial<T>) : null;
  } catch {
    return null;
  }
}

function sliderFillStyle(value: number, min: number, max: number, isAr: boolean): React.CSSProperties {
  const pct = max === min ? 0 : Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  const dir = isAr ? 'to left' : 'to right';
  return {
    background: `linear-gradient(${dir}, #061A17 0%, #061A17 ${pct}%, #B8C8C2 ${pct}%, #B8C8C2 100%)`,
  };
}

function UnderlineControl<T extends string>({
  layoutId,
  value,
  options,
  onChange,
  isAr,
}: {
  layoutId: string;
  value: T;
  options: ReadonlyArray<{ v: T; en: string; ar: string }>;
  onChange: (v: T) => void;
  isAr: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-x-7 gap-y-2 border-b border-[#B8C8C2]">
      {options.map((opt) => {
        const active = value === opt.v;
        return (
          <button
            key={opt.v}
            type="button"
            onClick={() => onChange(opt.v)}
            className={`relative pb-3 text-[13px] sm:text-[14px] whitespace-nowrap transition-colors ${
              active
                ? 'text-[#061A17] font-semibold'
                : 'text-[#47615A] hover:text-[#061A17]'
            }`}
          >
            <span>{isAr ? opt.ar : opt.en}</span>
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

export function ClientCalculator({
  onChange,
}: {
  onChange?: (data: { budget: string; totalKept: string }) => void;
}) {
  const { isAr } = useLanguage();
  const [budget, setBudget] = useState(8);
  const [firm, setFirm] = useState<ClientFirmType>('global');
  const [type, setType] = useState<ClientProjectType>('transformation');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = readStored<{ budget: number; firm: ClientFirmType; type: ClientProjectType }>(
      CLIENT_STORAGE_KEY
    );
    if (saved) {
      if (typeof saved.budget === 'number' && saved.budget >= 0 && saved.budget < CALC_MODEL.clients.budgets.length) {
        setBudget(saved.budget);
      }
      if (saved.firm === 'global' || saved.firm === 'boutique' || saved.firm === 'mix') {
        setFirm(saved.firm);
      }
      if (saved.type === 'strategy' || saved.type === 'transformation' || saved.type === 'delivery') {
        setType(saved.type);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CLIENT_STORAGE_KEY, JSON.stringify({ budget, firm, type }));
    } catch {
      // Ignore storage errors
    }
  }, [budget, firm, type, hydrated]);

  const res = calcClients({ budget, firm, type });
  const budgetText = fmtCurrency(res.budget);
  const totalText = formatRange(res.total);
  const maxIdx = CALC_MODEL.clients.budgets.length - 1;
  const retentionShare = Math.min(100, Math.round(((res.total[0] + res.total[1]) / 2 / Math.max(res.budget, 1)) * 100));

  useEffect(() => {
    onChange?.({ budget: budgetText, totalKept: totalText });
  }, [budgetText, totalText, onChange]);

  return (
    <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Open controls sitting directly on the canvas */}
      <div className="lg:col-span-7 space-y-10 pt-2">
        <div className="space-y-4">
          <div className="flex flex-wrap justify-between items-baseline gap-2">
            <label htmlFor="c-budget" className="mono-label text-[10px] text-[#1E6C5D]">
              {isAr ? '01 · ميزانية المشروع المخططة' : '01 · Planned Project Budget'}
            </label>
            <AnimatedValue
              value={budgetText}
              className="serif-brand text-4xl sm:text-5xl font-normal text-[#061A17]"
            />
          </div>
          <input
            id="c-budget"
            type="range"
            min={0}
            max={maxIdx}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            style={sliderFillStyle(budget, 0, maxIdx, isAr)}
          />
          <div className="flex justify-between mono-label text-[10px] text-[#47615A]" dir="ltr">
            <span>$50K</span>
            <span>$500K</span>
            <span>$5M</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="mono-label text-[10px] text-[#1E6C5D]">
            {isAr ? '02 · البديل التقليدي المقارن' : '02 · Usual Hiring Alternative'}
          </div>
          <UnderlineControl
            layoutId="client-firm-seg"
            value={firm}
            onChange={setFirm}
            isAr={isAr}
            options={[
              { v: 'global', en: 'Global Big Firm', ar: 'شركة عالمية كبرى' },
              { v: 'boutique', en: 'Boutique Firm', ar: 'شركة متخصصة' },
              { v: 'mix', en: 'Mix of Both', ar: 'مزيج من الاثنين' },
            ]}
          />
        </div>

        <div className="space-y-3">
          <div className="mono-label text-[10px] text-[#1E6C5D]">
            {isAr ? '03 · نوع المبادرة' : '03 · Initiative Type'}
          </div>
          <UnderlineControl
            layoutId="client-type-seg"
            value={type}
            onChange={setType}
            isAr={isAr}
            options={[
              { v: 'strategy', en: 'Strategy', ar: 'استراتيجية' },
              { v: 'transformation', en: 'Transformation', ar: 'تحول مؤسسي' },
              { v: 'delivery', en: 'PMO & Delivery', ar: 'إدارة المشاريع' },
            ]}
          />
        </div>
      </div>

      {/* Seamless obsidian typographic output column */}
      <div className="lg:col-span-5 surface-dark p-8 sm:p-11 flex flex-col justify-between space-y-8">
        <div className="space-y-7">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#7BD5C2]/20">
            <span className="mono-label text-[10px] text-[#7BD5C2]">
              {isAr ? 'تقدير القيمة المحتفظ بها' : 'Estimated Value Retained'}
            </span>
            <span className="mono-label text-[10px] text-[#9EB9B0]" dir="ltr">
              ~{retentionShare}%
            </span>
          </div>

          <div className="space-y-4">
            <AnimatedValue
              value={totalText}
              className="serif-brand text-4xl sm:text-[3.3rem] leading-[1.02] font-normal text-[#F5F7F5]"
            />
            <div className="space-y-2 pt-1">
              <div className="h-[2px] w-full bg-[#7BD5C2]/20 overflow-hidden">
                <motion.div
                  className="h-full bg-[#7BD5C2] origin-left rtl:origin-right"
                  animate={{ scaleX: Math.max(0.05, retentionShare / 100) }}
                  transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                />
              </div>
              <div className="flex justify-between mono-label text-[9px] text-[#8FB0A6]">
                <span>{isAr ? 'مقارنة بالميزانية' : 'Share vs Budget'}</span>
                <span dir="ltr">{budgetText}</span>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#7BD5C2]/15 border-t border-b border-[#7BD5C2]/15 text-[13px]">
            <div className="py-4 flex justify-between gap-3">
              <span className="text-[#B8D0C8]">
                {isAr ? 'وفورات النفقات الإدارية للشعارات' : 'Brand overhead avoided'}
              </span>
              <span className="font-semibold text-[#F5F7F5] tabular-nums whitespace-nowrap" dir="ltr">
                {formatRange(res.overhead)}
              </span>
            </div>
            <div className="py-4 flex justify-between gap-3">
              <span className="text-[#B8D0C8]">
                {isAr ? 'تقليل مخاطر إعادة التنفيذ' : 'Delivery risk avoided'}
              </span>
              <span className="font-semibold text-[#F5F7F5] tabular-nums whitespace-nowrap" dir="ltr">
                {formatRange(res.risk)}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <Link
            href="/b94e2c71a5d3/for-clients#client-req-form"
            className="btn-mint rounded-[2px] w-full py-3.5 text-[13px] text-center block"
          >
            {isAr ? 'أرفق التقدير وشارك متطلباتك ←' : 'Attach Benchmark & Share Requirement →'}
          </Link>
          <p className="text-[11px] text-[#8FB0A6] text-center">
            {isAr
              ? 'أرقام إرشادية وليست عرض سعر ملزماً.'
              : 'Indicative benchmark model — not a binding commercial quote.'}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ConsultantCalculator({
  onChange,
}: {
  onChange?: (data: { level: string; upside: string }) => void;
}) {
  const { isAr } = useLanguage();
  const [role, setRole] = useState<ExpertRoleType>('consultant');
  const [years, setYears] = useState(12);
  const [days, setDays] = useState(90);
  const [rate, setRate] = useState(4);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = readStored<{ role: ExpertRoleType; years: number; days: number; rate: number }>(
      EXPERT_STORAGE_KEY
    );
    if (saved) {
      if (saved.role === 'consultant' || saved.role === 'advisor' || saved.role === 'pm') {
        setRole(saved.role);
      }
      if (typeof saved.years === 'number' && saved.years >= 1 && saved.years <= 30) {
        setYears(saved.years);
      }
      if (typeof saved.days === 'number' && saved.days >= 20 && saved.days <= 220) {
        setDays(saved.days);
      }
      if (typeof saved.rate === 'number' && saved.rate >= 0 && saved.rate < CALC_MODEL.experts.rates.length) {
        setRate(saved.rate);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(EXPERT_STORAGE_KEY, JSON.stringify({ role, years, days, rate }));
    } catch {
      // Ignore storage errors
    }
  }, [role, years, days, rate, hydrated]);

  const res = calcExperts({ role, years, days, rate });
  const levelDisplay = isAr ? LEVEL_AR[res.level] || res.level : res.level;
  const earnText = res.earn[1] > 0 ? `+${formatRange(res.earn)}` : '$0';
  const daysUnit = isAr ? 'يوم' : 'days';
  const daysText =
    res.days[1] > 0
      ? res.days[0] === res.days[1]
        ? `${res.days[0]} ${daysUnit}`
        : `${res.days[0]}–${res.days[1]} ${daysUnit}`
      : `0 ${daysUnit}`;
  const maxRateIdx = CALC_MODEL.experts.rates.length - 1;

  useEffect(() => {
    onChange?.({ level: levelDisplay, upside: earnText });
  }, [levelDisplay, earnText, onChange]);

  return (
    <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      <div className="lg:col-span-7 space-y-8 pt-2">
        <div className="space-y-3">
          <div className="mono-label text-[10px] text-[#1E6C5D]">
            {isAr ? '01 · مسارك المهني' : '01 · Practitioner Track'}
          </div>
          <UnderlineControl
            layoutId="expert-role-seg"
            value={role}
            onChange={setRole}
            isAr={isAr}
            options={[
              { v: 'consultant', en: 'Consultant', ar: 'مستشار' },
              { v: 'advisor', en: 'Strategic Advisor', ar: 'مستشار استراتيجي' },
              { v: 'pm', en: 'Project Manager', ar: 'مدير مشاريع' },
            ]}
          />
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex justify-between items-baseline">
            <label htmlFor="e-years" className="mono-label text-[10px] text-[#1E6C5D]">
              {isAr ? '02 · سنوات الخبرة' : '02 · Years of Experience'}
            </label>
            <span className="serif-brand text-3xl font-normal text-[#061A17] tabular-nums">
              {years} {isAr ? 'سنة' : 'yrs'}
            </span>
          </div>
          <input
            id="e-years"
            type="range"
            min={1}
            max={30}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            style={sliderFillStyle(years, 1, 30, isAr)}
          />
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex justify-between items-baseline">
            <label htmlFor="e-days" className="mono-label text-[10px] text-[#1E6C5D]">
              {isAr ? '03 · أيام العمل الحالية سنوياً' : '03 · Current Billable Days / Year'}
            </label>
            <span className="serif-brand text-3xl font-normal text-[#061A17] tabular-nums">
              {days} {daysUnit}
            </span>
          </div>
          <input
            id="e-days"
            type="range"
            min={20}
            max={220}
            step={5}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            style={sliderFillStyle(days, 20, 220, isAr)}
          />
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex justify-between items-baseline">
            <label htmlFor="e-rate" className="mono-label text-[10px] text-[#1E6C5D]">
              {isAr ? '04 · متوسط الأجر اليومي' : '04 · Daily Consulting Rate'}
            </label>
            <span className="serif-brand text-3xl font-normal text-[#061A17] tabular-nums" dir="ltr">
              ${res.rate}/{isAr ? 'يوم' : 'day'}
            </span>
          </div>
          <input
            id="e-rate"
            type="range"
            min={0}
            max={maxRateIdx}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            style={sliderFillStyle(rate, 0, maxRateIdx, isAr)}
          />
        </div>
      </div>

      <div className="lg:col-span-5 surface-dark p-8 sm:p-11 flex flex-col justify-between space-y-8">
        <div className="space-y-7">
          <div className="pb-4 border-b border-[#7BD5C2]/20">
            <span className="mono-label text-[10px] text-[#7BD5C2]">
              {isAr ? 'العائد السنوي الإضافي المتوقع' : 'Projected Annual Upside'}
            </span>
          </div>

          <AnimatedValue
            value={earnText}
            className="serif-brand text-4xl sm:text-[3.3rem] leading-[1.02] font-normal text-[#F5F7F5]"
          />

          <div className="divide-y divide-[#7BD5C2]/15 border-t border-b border-[#7BD5C2]/15 text-[13px]">
            <div className="py-4 flex justify-between gap-3">
              <span className="text-[#B8D0C8]">
                {isAr ? 'مستوى الاعتماد المبدئي' : 'Starting Tier'}
              </span>
              <span className="font-semibold text-[#7BD5C2]">{levelDisplay}</span>
            </div>
            <div className="py-4 flex justify-between gap-3">
              <span className="text-[#B8D0C8]">
                {isAr ? 'أيام مشاريع إضافية' : 'Extra Matched Days'}
              </span>
              <span className="font-semibold text-[#F5F7F5] tabular-nums whitespace-nowrap">
                {daysText}
              </span>
            </div>
          </div>
        </div>

        <Link
          href="/b94e2c71a5d3/for-consultants#consultant-app-form"
          className="btn-mint rounded-[2px] w-full py-3.5 text-[13px] text-center block"
        >
          {isAr ? 'ابدأ طلب الاعتماد ←' : 'Start Application with Profile →'}
        </Link>
      </div>
    </div>
  );
}

export function FirmCalculator({
  onChange,
}: {
  onChange?: (data: { winBack: string }) => void;
}) {
  const { isAr } = useLanguage();
  const [size, setSize] = useState(25);
  const [lost, setLost] = useState(8);
  const [why, setWhy] = useState<FirmWhyType>('both');
  const [value, setValue] = useState(6);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = readStored<{ size: number; lost: number; why: FirmWhyType; value: number }>(
      FIRM_STORAGE_KEY
    );
    if (saved) {
      if (typeof saved.size === 'number' && saved.size >= 3 && saved.size <= 150) {
        setSize(saved.size);
      }
      if (typeof saved.lost === 'number' && saved.lost >= 1 && saved.lost <= 30) {
        setLost(saved.lost);
      }
      if (saved.why === 'brand' || saved.why === 'bench' || saved.why === 'both') {
        setWhy(saved.why);
      }
      if (typeof saved.value === 'number' && saved.value >= 0 && saved.value < CALC_MODEL.firms.values.length) {
        setValue(saved.value);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(FIRM_STORAGE_KEY, JSON.stringify({ size, lost, why, value }));
    } catch {
      // Ignore storage errors
    }
  }, [size, lost, why, value, hydrated]);

  const res = calcFirms({ size, lost, why, value });
  const backText = formatRange(res.back);
  const maxValIdx = CALC_MODEL.firms.values.length - 1;
  const recoveryShare = Math.min(100, Math.round(((res.back[0] + res.back[1]) / 2 / Math.max(res.left, 1)) * 100));

  useEffect(() => {
    onChange?.({ winBack: backText });
  }, [backText, onChange]);

  return (
    <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      <div className="lg:col-span-7 space-y-8 pt-2">
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <label htmlFor="f-size" className="mono-label text-[10px] text-[#1E6C5D]">
              {isAr ? '01 · حجم فريق الاستشارات' : '01 · Core Consulting Team Size'}
            </label>
            <span className="serif-brand text-3xl font-normal text-[#061A17] tabular-nums">
              {size} {isAr ? 'مستشار' : 'people'}
            </span>
          </div>
          <input
            id="f-size"
            type="range"
            min={3}
            max={150}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            style={sliderFillStyle(size, 3, 150, isAr)}
          />
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex justify-between items-baseline">
            <label htmlFor="f-lost" className="mono-label text-[10px] text-[#1E6C5D]">
              {isAr ? '02 · المناقصات الفائتة سنوياً' : '02 · Missed Bids / Year'}
            </label>
            <span className="serif-brand text-3xl font-normal text-[#061A17] tabular-nums">
              {lost} {isAr ? 'مناقصات' : 'bids'}
            </span>
          </div>
          <input
            id="f-lost"
            type="range"
            min={1}
            max={30}
            value={lost}
            onChange={(e) => setLost(Number(e.target.value))}
            style={sliderFillStyle(lost, 1, 30, isAr)}
          />
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex justify-between items-baseline">
            <label htmlFor="f-value" className="mono-label text-[10px] text-[#1E6C5D]">
              {isAr ? '03 · متوسط قيمة المشروع' : '03 · Average Mandate Value'}
            </label>
            <span className="serif-brand text-3xl font-normal text-[#061A17] tabular-nums" dir="ltr">
              {fmtCurrency(CALC_MODEL.firms.values[value])}
            </span>
          </div>
          <input
            id="f-value"
            type="range"
            min={0}
            max={maxValIdx}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            style={sliderFillStyle(value, 0, maxValIdx, isAr)}
          />
        </div>

        <div className="space-y-3 pt-2">
          <div className="mono-label text-[10px] text-[#1E6C5D]">
            {isAr ? '04 · السبب الرئيسي لفقدان الفرص' : '04 · Primary Reason Work Was Missed'}
          </div>
          <UnderlineControl
            layoutId="firm-why-seg"
            value={why}
            onChange={setWhy}
            isAr={isAr}
            options={[
              { v: 'brand', en: 'Lost to Big Brand', ar: 'منافسة العلامات الكبرى' },
              { v: 'bench', en: 'Capacity Full', ar: 'امتلاء طاقة الفريق' },
              { v: 'both', en: 'Both Equally', ar: 'كلاهما معاً' },
            ]}
          />
        </div>
      </div>

      <div className="lg:col-span-5 surface-dark p-8 sm:p-11 flex flex-col justify-between space-y-8">
        <div className="space-y-7">
          <div className="flex items-center justify-between pb-4 border-b border-[#7BD5C2]/20">
            <span className="mono-label text-[10px] text-[#7BD5C2]">
              {isAr ? 'إمكانية استعادة الإيرادات سنوياً' : 'Annual Revenue Win-Back'}
            </span>
            <span className="mono-label text-[10px] text-[#9EB9B0]" dir="ltr">
              ~{recoveryShare}%
            </span>
          </div>

          <div className="space-y-4">
            <AnimatedValue
              value={backText}
              className="serif-brand text-4xl sm:text-[3.3rem] leading-[1.02] font-normal text-[#F5F7F5]"
            />
            <div className="h-[2px] w-full bg-[#7BD5C2]/20 overflow-hidden">
              <motion.div
                className="h-full bg-[#7BD5C2] origin-left rtl:origin-right"
                animate={{ scaleX: Math.max(0.05, recoveryShare / 100) }}
                transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              />
            </div>
          </div>

          <div className="divide-y divide-[#7BD5C2]/15 border-t border-b border-[#7BD5C2]/15 text-[13px]">
            <div className="py-4 flex justify-between gap-3">
              <span className="text-[#B8D0C8]">
                {isAr ? 'إجمالي الفرص الفائتة' : 'Total Revenue Left on Table'}
              </span>
              <span className="font-semibold text-[#F5F7F5] tabular-nums whitespace-nowrap" dir="ltr">
                {fmtCurrency(res.left)}
              </span>
            </div>
            <div className="py-4 flex justify-between gap-3">
              <span className="text-[#B8D0C8]">
                {isAr ? 'مشاريع جديدة مؤهلة' : 'New Mandates Unlocked'}
              </span>
              <span className="font-semibold text-[#7BD5C2] tabular-nums whitespace-nowrap">
                {res.mandates[0]}–{res.mandates[1]} {isAr ? 'مشاريع / سنة' : 'mandates / yr'}
              </span>
            </div>
          </div>
        </div>

        <Link
          href="/b94e2c71a5d3/for-consulting-firms#firm-req-form"
          className="btn-mint rounded-[2px] w-full py-3.5 text-[13px] text-center block"
        >
          {isAr ? 'سجّل شركتك الآن ←' : 'Register Your Firm →'}
        </Link>
      </div>
    </div>
  );
}
