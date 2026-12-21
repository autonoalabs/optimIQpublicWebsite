'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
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
} from '@/data/calculators';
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

  useEffect(() => {
    onChange?.({ budget: budgetText, totalKept: totalText });
  }, [budgetText, totalText, onChange]);

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-7 bg-[#DFEFEA]/50 border border-[#2E8C77]/40 rounded-3xl p-7 sm:p-8 space-y-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="c-budget" className="text-xs font-bold uppercase tracking-wider text-[#0C2E2A]">
              {isAr ? 'ميزانية المشروع المخططة' : 'Planned Project Budget'}
            </label>
            <span className="serif-brand text-2xl font-bold text-[#0C2E2A]">{budgetText}</span>
          </div>
          <input
            id="c-budget"
            type="range"
            min={0}
            max={CALC_MODEL.clients.budgets.length - 1}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
          />
          <div className="flex justify-between text-[11px] text-[#144D43] mt-1">
            <span>$50K</span>
            <span>$500K</span>
            <span>$5M</span>
          </div>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#0C2E2A] mb-2.5">
            {isAr ? 'البديل التقليدي المقارن' : 'Usual Hiring Alternative'}
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { v: 'global', en: 'Global Big Firm', ar: 'شركة استشارات عالمية كبرى' },
                { v: 'boutique', en: 'Boutique Firm', ar: 'شركة متخصصة' },
                { v: 'mix', en: 'Mix of Both', ar: 'مزيج من الاثنين' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.v}
                type="button"
                onClick={() => setFirm(opt.v)}
                className={
                  firm === opt.v
                    ? 'px-4 py-2 rounded-full text-xs font-bold bg-[#0C2E2A] text-[#F4FBF9]'
                    : 'px-4 py-2 rounded-full text-xs font-semibold bg-[#F4FBF9] border border-[#2E8C77]/50 text-[#0C2E2A]'
                }
              >
                {isAr ? opt.ar : opt.en}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#0C2E2A] mb-2.5">
            {isAr ? 'نوع المبادرة' : 'Project Type'}
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { v: 'strategy', en: 'Strategy', ar: 'استراتيجية' },
                { v: 'transformation', en: 'Transformation', ar: 'تحول مؤسسي' },
                { v: 'delivery', en: 'PMO & Delivery', ar: 'إدارة المشاريع والتنفيذ' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.v}
                type="button"
                onClick={() => setType(opt.v)}
                className={
                  type === opt.v
                    ? 'px-4 py-2 rounded-full text-xs font-bold bg-[#0C2E2A] text-[#F4FBF9]'
                    : 'px-4 py-2 rounded-full text-xs font-semibold bg-[#F4FBF9] border border-[#2E8C77]/50 text-[#0C2E2A]'
                }
              >
                {isAr ? opt.ar : opt.en}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 surface-dark rounded-3xl p-7 sm:p-8 flex flex-col justify-between border border-[#2E8C77] shadow-xl">
        <div className="space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7BD5C2]">
            {isAr ? 'تقدير القيمة المحتفظ بها' : 'ESTIMATED VALUE RETAINED'}
          </div>
          <div className="serif-brand text-4xl sm:text-5xl font-bold text-[#F4FBF9]">{totalText}</div>
          <div className="space-y-2.5 pt-3 border-t border-[#2E8C77]/40 text-xs">
            <div className="flex justify-between gap-3">
              <span className="text-[#9FE7D6]">
                {isAr ? 'وفورات النفقات الإدارية للشعارات:' : 'Brand overhead avoided:'}
              </span>
              <span className="font-bold text-[#F4FBF9] whitespace-nowrap">{formatRange(res.overhead)}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#9FE7D6]">
                {isAr ? 'تقليل مخاطر إعادة التنفيذ:' : 'Delivery risk avoided:'}
              </span>
              <span className="font-bold text-[#F4FBF9] whitespace-nowrap">{formatRange(res.risk)}</span>
            </div>
          </div>
        </div>
        <div className="pt-6">
          <Link
            href="/for-clients#client-req-form"
            className="btn-mint w-full py-3.5 rounded-xl text-xs text-center block"
          >
            {isAr ? 'أرفق التقدير وشارك متطلباتك ←' : 'Attach Benchmark & Share Requirement →'}
          </Link>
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

  useEffect(() => {
    onChange?.({ level: levelDisplay, upside: earnText });
  }, [levelDisplay, earnText, onChange]);

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-7 bg-[#DFEFEA]/50 border border-[#2E8C77]/40 rounded-3xl p-7 sm:p-8 space-y-5">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#0C2E2A] mb-2">
            {isAr ? 'مسارك المهني' : 'Your Role'}
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { v: 'consultant', en: 'Consultant', ar: 'مستشار' },
                { v: 'advisor', en: 'Strategic Advisor', ar: 'مستشار استراتيجي' },
                { v: 'pm', en: 'Project Manager', ar: 'مدير مشاريع' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.v}
                type="button"
                onClick={() => setRole(opt.v)}
                className={
                  role === opt.v
                    ? 'px-4 py-2 rounded-full text-xs font-bold bg-[#0C2E2A] text-[#F4FBF9]'
                    : 'px-4 py-2 rounded-full text-xs font-semibold bg-[#F4FBF9] border border-[#2E8C77]/50 text-[#0C2E2A]'
                }
              >
                {isAr ? opt.ar : opt.en}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label htmlFor="e-years" className="text-xs font-bold uppercase tracking-wider text-[#0C2E2A]">
              {isAr ? 'سنوات الخبرة' : 'Years of Experience'}
            </label>
            <span className="serif-brand text-xl font-bold text-[#0C2E2A]">
              {years} {isAr ? 'سنة' : 'yrs'}
            </span>
          </div>
          <input id="e-years" type="range" min={1} max={30} value={years} onChange={(e) => setYears(Number(e.target.value))} />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label htmlFor="e-days" className="text-xs font-bold uppercase tracking-wider text-[#0C2E2A]">
              {isAr ? 'أيام العمل الحالية سنوياً' : 'Current Billable Days / Year'}
            </label>
            <span className="serif-brand text-xl font-bold text-[#0C2E2A]">
              {days} {daysUnit}
            </span>
          </div>
          <input id="e-days" type="range" min={20} max={220} step={5} value={days} onChange={(e) => setDays(Number(e.target.value))} />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label htmlFor="e-rate" className="text-xs font-bold uppercase tracking-wider text-[#0C2E2A]">
              {isAr ? 'متوسط الأجر اليومي' : 'Daily Consulting Rate'}
            </label>
            <span className="serif-brand text-xl font-bold text-[#0C2E2A]">
              ${res.rate}/{isAr ? 'يوم' : 'day'}
            </span>
          </div>
          <input
            id="e-rate"
            type="range"
            min={0}
            max={CALC_MODEL.experts.rates.length - 1}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="lg:col-span-5 surface-dark rounded-3xl p-7 sm:p-8 flex flex-col justify-between border border-[#2E8C77] shadow-xl">
        <div className="space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7BD5C2]">
            {isAr ? 'العائد السنوي الإضافي المتوقع' : 'PROJECTED ANNUAL UPSIDE'}
          </div>
          <div className="serif-brand text-4xl sm:text-5xl font-bold text-[#F4FBF9]">{earnText}</div>
          <div className="space-y-2.5 pt-3 border-t border-[#2E8C77]/40 text-xs">
            <div className="flex justify-between gap-3">
              <span className="text-[#9FE7D6]">{isAr ? 'مستوى الاعتماد المبدئي:' : 'Starting Tier:'}</span>
              <span className="font-bold text-[#7BD5C2]">{levelDisplay}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#9FE7D6]">{isAr ? 'أيام مشاريع إضافية:' : 'Extra Matched Days:'}</span>
              <span className="font-bold text-[#F4FBF9] whitespace-nowrap">{daysText}</span>
            </div>
          </div>
        </div>
        <div className="pt-6">
          <Link
            href="/for-consultants#consultant-app-form"
            className="btn-mint w-full py-3.5 rounded-xl text-xs text-center block"
          >
            {isAr ? 'ابدأ طلب الاعتماد ←' : 'Start Application with Profile →'}
          </Link>
        </div>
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

  useEffect(() => {
    onChange?.({ winBack: backText });
  }, [backText, onChange]);

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-7 bg-[#DFEFEA]/50 border border-[#2E8C77]/40 rounded-3xl p-7 sm:p-8 space-y-5">
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label htmlFor="f-size" className="text-xs font-bold uppercase tracking-wider text-[#0C2E2A]">
              {isAr ? 'حجم فريق الاستشارات' : 'Core Consulting Team Size'}
            </label>
            <span className="serif-brand text-xl font-bold text-[#0C2E2A]">
              {size} {isAr ? 'مستشار' : 'people'}
            </span>
          </div>
          <input id="f-size" type="range" min={3} max={150} value={size} onChange={(e) => setSize(Number(e.target.value))} />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label htmlFor="f-lost" className="text-xs font-bold uppercase tracking-wider text-[#0C2E2A]">
              {isAr ? 'المناقصات أو المشاريع الفائتة سنوياً' : 'Missed Bids / Declined Projects per Year'}
            </label>
            <span className="serif-brand text-xl font-bold text-[#0C2E2A]">
              {lost} {isAr ? 'مناقصات' : 'bids'}
            </span>
          </div>
          <input id="f-lost" type="range" min={1} max={30} value={lost} onChange={(e) => setLost(Number(e.target.value))} />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label htmlFor="f-value" className="text-xs font-bold uppercase tracking-wider text-[#0C2E2A]">
              {isAr ? 'متوسط قيمة المشروع' : 'Average Mandate Value'}
            </label>
            <span className="serif-brand text-xl font-bold text-[#0C2E2A]">
              {fmtCurrency(CALC_MODEL.firms.values[value])}
            </span>
          </div>
          <input
            id="f-value"
            type="range"
            min={0}
            max={CALC_MODEL.firms.values.length - 1}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
          />
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#0C2E2A] mb-2">
            {isAr ? 'السبب الرئيسي لفقدان الفرص' : 'Primary Reason Work Was Missed'}
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { v: 'brand', en: 'Lost to Big Brand', ar: 'منافسة العلامات الكبرى' },
                { v: 'bench', en: 'Team Capacity Full', ar: 'امتلاء طاقة الفريق' },
                { v: 'both', en: 'Both Equally', ar: 'كلاهما معاً' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.v}
                type="button"
                onClick={() => setWhy(opt.v)}
                className={
                  why === opt.v
                    ? 'px-4 py-2 rounded-full text-xs font-bold bg-[#0C2E2A] text-[#F4FBF9]'
                    : 'px-4 py-2 rounded-full text-xs font-semibold bg-[#F4FBF9] border border-[#2E8C77]/50 text-[#0C2E2A]'
                }
              >
                {isAr ? opt.ar : opt.en}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 surface-dark rounded-3xl p-7 sm:p-8 flex flex-col justify-between border border-[#2E8C77] shadow-xl">
        <div className="space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7BD5C2]">
            {isAr ? 'إمكانية استعادة الإيرادات سنوياً' : 'ANNUAL REVENUE WIN-BACK POTENTIAL'}
          </div>
          <div className="serif-brand text-4xl sm:text-5xl font-bold text-[#F4FBF9]">{backText}</div>
          <div className="space-y-2.5 pt-3 border-t border-[#2E8C77]/40 text-xs">
            <div className="flex justify-between gap-3">
              <span className="text-[#9FE7D6]">{isAr ? 'إجمالي الفرص الفائتة:' : 'Total Revenue Left on Table:'}</span>
              <span className="font-bold text-[#F4FBF9] whitespace-nowrap">{fmtCurrency(res.left)}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#9FE7D6]">{isAr ? 'مشاريع جديدة مؤهلة:' : 'New Mandates Unlocked:'}</span>
              <span className="font-bold text-[#7BD5C2] whitespace-nowrap">
                {res.mandates[0]}–{res.mandates[1]} {isAr ? 'مشاريع / سنة' : 'mandates / yr'}
              </span>
            </div>
          </div>
        </div>
        <div className="pt-6">
          <Link
            href="/for-consulting-firms#firm-req-form"
            className="btn-mint w-full py-3.5 rounded-xl text-xs text-center block"
          >
            {isAr ? 'سجّل شركتك الآن ←' : 'Register Your Firm →'}
          </Link>
        </div>
      </div>
    </div>
  );
}
