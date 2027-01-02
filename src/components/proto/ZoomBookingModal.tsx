'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  Loader2,
  Video,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface ZoomSlot {
  id: number;
  slotDate: string; // YYYY-MM-DD
  dayName: string;
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  timezone: string;
  label: string;
  capacity: number;
  bookedCount: number;
  remaining: number;
  isFull: boolean;
}

interface BookingConfirmation {
  id: number;
  slotDate: string;
  startTime: string;
  endTime: string;
  timezone: string;
  provider?: string;
  providerLabel?: string;
  joinUrl: string | null;
  password: string | null;
  zoomMode: string;
  emailSent: boolean;
  icsContent?: string;
  googleCalendarUrl?: string;
}

function downloadIcsFile(icsContent: string, slotDate: string) {
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `optimiq-zoom-call-${slotDate}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEKDAYS_AR = ['أحد', 'إثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'];
const MONTHS_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const MONTHS_AR = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
];

function formatDateReadable(dateIso: string, isAr: boolean): string {
  const [y, m, d] = dateIso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const weekday = isAr ? WEEKDAYS_AR[dt.getUTCDay()] : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dt.getUTCDay()];
  const month = isAr ? MONTHS_AR[m - 1] : MONTHS_EN[m - 1];
  return `${weekday}, ${d} ${month} ${y}`;
}

export function ZoomBookingModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { lang, isAr } = useLanguage();
  const [slots, setSlots] = useState<ZoomSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [provider, setProvider] = useState<'zoom' | 'teams' | 'calendly'>('zoom');
  const [providerLabel, setProviderLabel] = useState('Zoom');
  const [providerConfigured, setProviderConfigured] = useState(false);
  const [calendlyUrl, setCalendlyUrl] = useState<string | null>(null);

  const [viewYear, setViewYear] = useState(() => new Date().getUTCFullYear());
  const [viewMonth, setViewMonth] = useState(() => new Date().getUTCMonth()); // 0..11
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlotId, setSelectedSlotId] = useState<number | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [audience, setAudience] = useState<'Client' | 'Consultant' | 'Firm' | 'Other'>('Client');
  const [topic, setTopic] = useState('');
  const [websiteHp, setWebsiteHp] = useState('');
  const [formLoadedAt, setFormLoadedAt] = useState(() => Date.now());

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  const jumpToSlot = useCallback((slot: ZoomSlot | null) => {
    if (!slot) return;
    const [y, m] = slot.slotDate.split('-').map(Number);
    setViewYear(y);
    setViewMonth(m - 1);
    setSelectedDate(slot.slotDate);
    setSelectedSlotId(slot.id);
    setSubmitError('');
  }, []);

  const fetchSlots = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const res = await fetch('/api/zoom/slots', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setLoadError(
          data.error ||
            (isAr
              ? 'تعذّر تحميل المواعيد المتاحة حالياً.'
              : 'Unable to load available slots right now.')
        );
        return;
      }
      if (data.provider === 'teams' || data.provider === 'calendly' || data.provider === 'zoom') {
        setProvider(data.provider);
      }
      setProviderLabel(typeof data.providerLabel === 'string' ? data.providerLabel : 'Zoom');
      setProviderConfigured(Boolean(data.providerConfigured ?? data.zoomConfigured));
      setCalendlyUrl(typeof data.calendlyUrl === 'string' ? data.calendlyUrl : null);

      const fetched: ZoomSlot[] = Array.isArray(data.slots) ? data.slots : [];
      setSlots(fetched);

      const nextOpen: ZoomSlot | null = data.nextAvailableSlot || fetched.find((s) => !s.isFull) || fetched[0] || null;
      if (nextOpen) {
        const [y, m] = nextOpen.slotDate.split('-').map(Number);
        setViewYear(y);
        setViewMonth(m - 1);
        setSelectedDate((prev) => (prev && fetched.some((s) => s.slotDate === prev) ? prev : nextOpen.slotDate));
        setSelectedSlotId((prev) =>
          prev && fetched.some((s) => s.id === prev && !s.isFull) ? prev : nextOpen.isFull ? null : nextOpen.id
        );
      }
    } catch {
      setLoadError(
        isAr ? 'خطأ في الاتصال بالخادم.' : 'Network error loading available slots.'
      );
    } finally {
      setLoading(false);
    }
  }, [isAr]);

  useEffect(() => {
    if (!open) return;
    setFormLoadedAt(Date.now());
    setSubmitError('');
    setConfirmation(null);
    fetchSlots();
  }, [open, fetchSlots]);

  const slotsByDate = useMemo(() => {
    const map = new Map<string, ZoomSlot[]>();
    for (const s of slots) {
      const list = map.get(s.slotDate) ?? [];
      list.push(s);
      map.set(s.slotDate, list);
    }
    return map;
  }, [slots]);

  const nextAvailableSlot = useMemo(
    () => slots.find((s) => !s.isFull) ?? null,
    [slots]
  );

  const calendarCells = useMemo(() => {
    const firstDow = new Date(Date.UTC(viewYear, viewMonth, 1)).getUTCDay();
    const daysInMonth = new Date(Date.UTC(viewYear, viewMonth + 1, 0)).getUTCDate();
    const cells: Array<{ day: number | null; dateIso?: string }> = [];
    for (let i = 0; i < firstDow; i++) cells.push({ day: null });
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ day: d, dateIso: iso });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const daySlots = selectedDate ? slotsByDate.get(selectedDate) ?? [] : [];
  const activeSlot = slots.find((s) => s.id === selectedSlotId) ?? null;

  const shiftMonth = (delta: number) => {
    const d = new Date(Date.UTC(viewYear, viewMonth + delta, 1));
    setViewYear(d.getUTCFullYear());
    setViewMonth(d.getUTCMonth());
  };

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!activeSlot || activeSlot.isFull) {
      setSubmitError(
        isAr
          ? 'يرجى اختيار موعد متاح أولاً.'
          : 'Please select an available time slot first.'
      );
      return;
    }
    if (fullName.trim().length < 2 || !email.trim().includes('@')) {
      setSubmitError(
        isAr
          ? 'يرجى إدخال الاسم الكامل وبريد إلكتروني صحيح.'
          : 'Please enter your full name and a valid email address.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/zoom/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slotId: activeSlot.id,
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          organization: organization.trim(),
          audience,
          topic: topic.trim(),
          language: lang,
          websiteHp,
          formLoadedAt,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setSubmitError(
          data.error ||
            (isAr ? 'تعذّر إتمام الحجز.' : 'Could not complete your booking.')
        );
        await fetchSlots();
        if (data.nextAvailableSlot && res.status === 409) {
          jumpToSlot(data.nextAvailableSlot);
        }
        return;
      }
      setConfirmation(data.booking as BookingConfirmation);
      await fetchSlots();
    } catch {
      setSubmitError(isAr ? 'خطأ في الاتصال.' : 'Connection error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'احجز مكالمة Zoom' : 'Book a Zoom call'}
      onClick={onClose}
      className="fixed inset-0 z-[85] bg-[#041210]/85 backdrop-blur-sm grid place-items-center p-3 sm:p-5 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-[#061A17] text-[#F5F7F5] border border-[#7BD5C2]/35 rounded-[2px] shadow-[0_32px_90px_rgba(0,0,0,0.7)] overflow-hidden my-auto"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#7BD5C2]/20 flex items-center justify-between gap-4 bg-[#041210]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-8 h-8 rounded-[2px] border border-[#7BD5C2]/40 bg-[#0C2E2A] text-[#7BD5C2] flex items-center justify-center flex-shrink-0">
              <Video className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="serif-brand text-xl sm:text-2xl font-normal text-[#F5F7F5] leading-tight">
                {provider === 'calendly'
                  ? isAr ? 'احجز مكالمة عبر Calendly' : 'Book a Call via Calendly'
                  : isAr ? `احجز مكالمة ${providerLabel}` : `Book a ${providerLabel} Call`}
              </h2>
              <p className="mono-label text-[13.5px] text-[#9FE7D6] leading-snug">
                {provider === 'calendly'
                  ? isAr ? 'اختر الموعد المناسب مباشرة من الجدول' : 'Choose a live time slot directly below'
                  : isAr
                    ? 'مواعيد نهاية الأسبوع · السبت والأحد (توقيت الخليج GST)'
                    : 'Weekend slots · Saturday & Sunday (Asia/Dubai GST)'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق نافذة الحجز' : 'Close booking dialog'}
            className="w-10 h-10 rounded-[2px] border border-[#7BD5C2]/25 text-[#C6DCD5] hover:text-[#F5F7F5] hover:border-[#7BD5C2] flex items-center justify-center transition flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7 max-h-[82vh] overflow-y-auto">
          {confirmation ? (
            <div className="py-6 space-y-6 max-w-xl mx-auto text-center">
              <div className="w-12 h-12 mx-auto rounded-[2px] bg-[#7BD5C2] text-[#061A17] flex items-center justify-center">
                <Check className="w-6 h-6" strokeWidth={2.4} />
              </div>
              <div className="space-y-2">
                <h3 className="serif-brand text-3xl font-normal text-[#F5F7F5]">
                  {isAr
                    ? 'تم تأكيد حجز مكالمتك.'
                    : `Your ${confirmation.providerLabel || providerLabel} Call Is Confirmed.`}
                </h3>
                <p className="text-[16px] text-[#C6DCD5]">
                  {formatDateReadable(confirmation.slotDate, isAr)} ·{' '}
                  <span dir="ltr">
                    {confirmation.startTime} – {confirmation.endTime} ({confirmation.timezone})
                  </span>
                </p>
              </div>

              <div className="border-t border-b border-[#7BD5C2]/20 py-4 space-y-3 text-[16.5px] text-[#DCEAE5]">
                {confirmation.joinUrl ? (
                  <div className="space-y-2">
                    <a
                      href={confirmation.joinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-mint rounded-[2px] px-6 py-3 text-[16px] inline-flex items-center gap-2"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>
                        {isAr
                          ? `افتح رابط اجتماع ${confirmation.providerLabel || providerLabel}`
                          : `Open ${confirmation.providerLabel || providerLabel} Meeting Link`}
                      </span>
                    </a>
                    {confirmation.password && (
                      <div className="mono-label text-[14px] text-[#9FE7D6]" dir="ltr">
                        Passcode: {confirmation.password}
                      </div>
                    )}
                  </div>
                ) : (
                  <p>
                    {isAr
                      ? `تم حجز موعدك بنجاح. سيصلك رابط اجتماع ${confirmation.providerLabel || providerLabel} عبر بريدك الإلكتروني قبل الموعد.`
                      : `Your slot is reserved. Your ${confirmation.providerLabel || providerLabel} meeting link will be emailed to you ahead of the call.`}
                  </p>
                )}
                <p className="text-[15px] text-[#9EB9B0]">
                  {confirmation.emailSent
                    ? isAr
                      ? 'أرسلنا رسالة تأكيد مع ملف دعوة التقويم (.ics) إلى بريدك الإلكتروني.'
                      : 'A confirmation email with the .ics calendar invite has been sent to your inbox.'
                    : isAr
                      ? 'سيتواصل فريقنا معك عبر البريد الإلكتروني لتأكيد رابط Zoom.'
                      : 'Our desk will follow up by email with your Zoom invite.'}
                </p>

                <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                  {confirmation.icsContent && (
                    <button
                      type="button"
                      onClick={() =>
                        downloadIcsFile(confirmation.icsContent!, confirmation.slotDate)
                      }
                      className="btn-outline-mint rounded-[2px] px-4 py-2.5 text-[15px] inline-flex items-center gap-2 min-h-[42px]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>
                        {isAr
                          ? 'تحميل دعوة التقويم (.ics)'
                          : 'Download Calendar Invite (.ics)'}
                      </span>
                    </button>
                  )}
                  {confirmation.googleCalendarUrl && (
                    <a
                      href={confirmation.googleCalendarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-mint rounded-[2px] px-4 py-2.5 text-[15px] inline-flex items-center gap-2 min-h-[42px]"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      <span>
                        {isAr ? 'أضف إلى Google Calendar' : 'Add to Google Calendar'}
                      </span>
                    </a>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="btn-outline-mint rounded-[2px] px-6 py-2.5 text-[15.5px]"
              >
                {isAr ? 'إغلاق' : 'Done'}
              </button>
            </div>
          ) : provider === 'calendly' && calendlyUrl ? (
            <div className="space-y-4">
              <iframe
                title="Calendly Scheduling"
                src={`${calendlyUrl}${calendlyUrl.includes('?') ? '&' : '?'}embed_type=Inline&hide_gdpr_banner=1`}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                className="w-full min-h-[600px] border border-[#7BD5C2]/20 bg-white rounded-[2px]"
              />
              <div className="flex justify-end">
                <a
                  href={calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-mint rounded-[2px] px-4 py-2 text-[15px] inline-flex items-center gap-2"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{isAr ? 'فتح Calendly في نافذة جديدة' : 'Open Calendly in a new tab'}</span>
                </a>
              </div>
            </div>
          ) : loading && slots.length === 0 ? (
            <div className="py-16 flex flex-col items-center gap-3 text-[#9FE7D6]">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span className="mono-label text-[14px]">
                {isAr ? 'جارٍ تحميل المواعيد المتاحة...' : 'Loading available slots...'}
              </span>
            </div>
          ) : loadError ? (
            <div className="py-10 text-center space-y-4">
              <p className="text-[17.5px] text-[#F5CFC9]">{loadError}</p>
              <button
                type="button"
                onClick={fetchSlots}
                className="btn-outline-mint rounded-[2px] px-5 py-2.5 text-[15.5px]"
              >
                {isAr ? 'إعادة المحاولة' : 'Retry'}
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-12 gap-7 md:gap-8">
              {/* Left: Month Calendar */}
              <div className="md:col-span-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => shiftMonth(-1)}
                    aria-label={isAr ? 'الشهر السابق' : 'Previous month'}
                    className="w-9 h-9 rounded-[2px] border border-[#7BD5C2]/25 text-[#C6DCD5] hover:border-[#7BD5C2] flex items-center justify-center transition"
                  >
                    {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                  </button>
                  <div className="serif-brand text-lg text-[#F5F7F5]">
                    {isAr ? MONTHS_AR[viewMonth] : MONTHS_EN[viewMonth]} {viewYear}
                  </div>
                  <button
                    type="button"
                    onClick={() => shiftMonth(1)}
                    aria-label={isAr ? 'الشهر التالي' : 'Next month'}
                    className="w-9 h-9 rounded-[2px] border border-[#7BD5C2]/25 text-[#C6DCD5] hover:border-[#7BD5C2] flex items-center justify-center transition"
                  >
                    {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center">
                  {(isAr ? WEEKDAYS_AR : WEEKDAYS_EN).map((wd) => (
                    <div key={wd} className="mono-label text-[13.5px] text-[#8FB0A6] py-1.5">
                      {wd}
                    </div>
                  ))}
                  {calendarCells.map((cell, i) => {
                    if (!cell.day || !cell.dateIso) {
                      return <div key={`empty-${i}`} className="h-10" />;
                    }
                    const dSlots = slotsByDate.get(cell.dateIso) ?? [];
                    const hasAny = dSlots.length > 0;
                    const openCount = dSlots.filter((s) => !s.isFull).length;
                    const isAllFull = hasAny && openCount === 0;
                    const isSelected = selectedDate === cell.dateIso;

                    return (
                      <button
                        key={cell.dateIso}
                        type="button"
                        disabled={!hasAny}
                        onClick={() => {
                          setSelectedDate(cell.dateIso!);
                          const firstOpen = dSlots.find((s) => !s.isFull);
                          setSelectedSlotId(firstOpen ? firstOpen.id : null);
                          setSubmitError('');
                        }}
                        aria-label={`${formatDateReadable(cell.dateIso, isAr)}${
                          !hasAny
                            ? isAr ? ' — غير متاح' : ' — unavailable'
                            : isAllFull
                              ? isAr ? ' — مكتمل' : ' — full'
                              : isAr ? ` — ${openCount} مواعيد متاحة` : ` — ${openCount} available`
                        }`}
                        className={`relative h-10 rounded-[2px] text-[15.5px] tabular-nums flex flex-col items-center justify-center transition border ${
                          isSelected
                            ? 'bg-[#7BD5C2] text-[#061A17] border-[#7BD5C2] font-bold'
                            : !hasAny
                              ? 'border-transparent text-[#4B665F] cursor-not-allowed'
                              : isAllFull
                                ? 'border-[#7BD5C2]/15 bg-[#0A221E] text-[#6B867F] line-through hover:border-[#7BD5C2]/30'
                                : 'border-[#7BD5C2]/30 bg-[#0C2E2A] text-[#F5F7F5] hover:border-[#7BD5C2]'
                        }`}
                      >
                        <span>{cell.day}</span>
                        {hasAny && !isSelected && (
                          <span
                            aria-hidden="true"
                            className={`absolute bottom-1 w-1 h-1 rounded-full ${
                              isAllFull ? 'bg-[#B4443C]' : 'bg-[#7BD5C2]'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Legend + Next available shortcut */}
                <div className="pt-3 border-t border-[#7BD5C2]/15 flex flex-wrap items-center justify-between gap-3 text-[14.5px] text-[#9EB9B0]">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#7BD5C2]" />
                      {isAr ? 'متاح' : 'Open'}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#B4443C]" />
                      {isAr ? 'مكتمل' : 'Full'}
                    </span>
                  </div>
                  {nextAvailableSlot && (
                    <button
                      type="button"
                      onClick={() => jumpToSlot(nextAvailableSlot)}
                      className="text-[#7BD5C2] hover:text-[#F5F7F5] underline underline-offset-4 font-medium transition"
                    >
                      {isAr ? 'أقرب موعد متاح ←' : 'Next available →'}
                    </button>
                  )}
                </div>
              </div>

              {/* Right: Time Slots & Booking Form */}
              <div className="md:col-span-6 md:border-s md:border-[#7BD5C2]/18 md:ps-7 space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mono-label text-[14px] text-[#7BD5C2] inline-flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      <span>
                        {selectedDate
                          ? formatDateReadable(selectedDate, isAr)
                          : isAr ? 'اختر يوماً' : 'Select a date'}
                      </span>
                    </span>
                    {!providerConfigured && (
                      <span className="mono-label text-[13.5px] text-[#9EB9B0]">
                        {isAr ? 'الرابط عبر البريد' : 'Link via email'}
                      </span>
                    )}
                  </div>

                  {daySlots.length === 0 ? (
                    <p className="text-[16px] text-[#9EB9B0] py-2">
                      {isAr
                        ? 'لا توجد مواعيد في هذا اليوم. اختر يوم سبت أو أحد متاح.'
                        : 'No slots on this date. Select a highlighted Saturday or Sunday.'}
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5">
                      {daySlots.map((slot) => {
                        const selected = selectedSlotId === slot.id && !slot.isFull;
                        return (
                          <button
                            key={slot.id}
                            type="button"
                            disabled={slot.isFull}
                            aria-pressed={selected}
                            onClick={() => {
                              setSelectedSlotId(slot.id);
                              setSubmitError('');
                            }}
                            className={`px-3 py-3 rounded-[2px] border text-start transition space-y-1 ${
                              slot.isFull
                                ? 'border-[#7BD5C2]/15 bg-[#0A221E] text-[#6B867F] cursor-not-allowed'
                                : selected
                                  ? 'border-[#7BD5C2] bg-[#7BD5C2] text-[#061A17]'
                                  : 'border-[#7BD5C2]/30 bg-[#0C2E2A] text-[#F5F7F5] hover:border-[#7BD5C2]'
                            }`}
                          >
                            <div
                              dir="ltr"
                              className={`flex items-center gap-1.5 text-[16px] font-semibold tabular-nums ${
                                slot.isFull ? 'line-through' : ''
                              }`}
                            >
                              <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                              <span>
                                {slot.startTime} – {slot.endTime}
                              </span>
                            </div>
                            <div className={`mono-label text-[13.5px] ${selected ? 'text-[#061A17]/80' : slot.isFull ? 'text-[#D07A70]' : 'text-[#9FE7D6]'}`}>
                              {slot.isFull ? (isAr ? 'مكتمل' : 'Full') : slot.label}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {daySlots.length > 0 && daySlots.every((s) => s.isFull) && nextAvailableSlot && (
                    <button
                      type="button"
                      onClick={() => jumpToSlot(nextAvailableSlot)}
                      className="text-[15px] text-[#7BD5C2] underline underline-offset-4 hover:text-[#F5F7F5]"
                    >
                      {isAr
                        ? `هذا اليوم مكتمل. الانتقال إلى ${nextAvailableSlot.slotDate} الساعة ${nextAvailableSlot.startTime}`
                        : `All slots full on this day. Jump to ${nextAvailableSlot.slotDate} at ${nextAvailableSlot.startTime}`}
                    </button>
                  )}
                </div>

                {/* Booking Form */}
                <form onSubmit={handleBook} className="space-y-4 pt-3 border-t border-[#7BD5C2]/15" noValidate>
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="zb-hp">Company website</label>
                    <input
                      id="zb-hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteHp}
                      onChange={(e) => setWebsiteHp(e.target.value)}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="zb-name" className="block mono-label text-[13.5px] text-[#9FE7D6] mb-1">
                        {isAr ? 'الاسم الكامل *' : 'Full name *'}
                      </label>
                      <input
                        id="zb-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={isAr ? 'اسمك الكامل' : 'Your full name'}
                        className="w-full h-10 bg-transparent border-0 border-b border-[#7BD5C2]/30 text-[16px] text-[#F5F7F5] placeholder-[#6E8A84] focus:outline-none focus:border-[#7BD5C2]"
                      />
                    </div>
                    <div>
                      <label htmlFor="zb-email" className="block mono-label text-[13.5px] text-[#9FE7D6] mb-1">
                        {isAr ? 'البريد الإلكتروني *' : 'Email *'}
                      </label>
                      <input
                        id="zb-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@organization.com"
                        className="w-full h-10 bg-transparent border-0 border-b border-[#7BD5C2]/30 text-[16px] text-[#F5F7F5] placeholder-[#6E8A84] focus:outline-none focus:border-[#7BD5C2]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="zb-phone" className="block mono-label text-[13.5px] text-[#9FE7D6] mb-1">
                        {isAr ? 'الهاتف / واتساب' : 'Phone / WhatsApp'}
                      </label>
                      <input
                        id="zb-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+966 / +971 …"
                        className="w-full h-10 bg-transparent border-0 border-b border-[#7BD5C2]/30 text-[16px] text-[#F5F7F5] placeholder-[#6E8A84] focus:outline-none focus:border-[#7BD5C2]"
                      />
                    </div>
                    <div>
                      <label htmlFor="zb-aud" className="block mono-label text-[13.5px] text-[#9FE7D6] mb-1">
                        {isAr ? 'أنا' : 'I am a'}
                      </label>
                      <select
                        id="zb-aud"
                        value={audience}
                        onChange={(e) =>
                          setAudience(e.target.value as 'Client' | 'Consultant' | 'Firm' | 'Other')
                        }
                        className="w-full h-10 bg-[#061A17] border-0 border-b border-[#7BD5C2]/30 text-[16px] text-[#F5F7F5] focus:outline-none focus:border-[#7BD5C2]"
                      >
                        <option value="Client">Client</option>
                        <option value="Consultant">Consultant</option>
                        <option value="Firm">Firm</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="zb-org" className="block mono-label text-[13.5px] text-[#9FE7D6] mb-1">
                        {isAr ? 'المؤسسة (اختياري)' : 'Organization (optional)'}
                      </label>
                      <input
                        id="zb-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder={isAr ? 'اسم الشركة' : 'Company name'}
                        className="w-full h-10 bg-transparent border-0 border-b border-[#7BD5C2]/30 text-[16px] text-[#F5F7F5] placeholder-[#6E8A84] focus:outline-none focus:border-[#7BD5C2]"
                      />
                    </div>
                    <div>
                      <label htmlFor="zb-topic" className="block mono-label text-[13.5px] text-[#9FE7D6] mb-1">
                        {isAr ? 'موضوع المكالمة' : 'Topic (optional)'}
                      </label>
                      <input
                        id="zb-topic"
                        type="text"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder={isAr ? 'وصف مختصر' : 'Brief note'}
                        className="w-full h-10 bg-transparent border-0 border-b border-[#7BD5C2]/30 text-[16px] text-[#F5F7F5] placeholder-[#6E8A84] focus:outline-none focus:border-[#7BD5C2]"
                      />
                    </div>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="border-s-2 border-[#E07A6B] bg-[#241312] px-3 py-2 text-[15px] text-[#F5CFC9]"
                    >
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || !activeSlot || activeSlot.isFull}
                    className="btn-mint rounded-[2px] w-full py-3.5 text-[16px] min-h-[46px] inline-flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>
                      {submitting
                        ? isAr ? 'جارٍ تأكيد الحجز...' : 'Booking...'
                        : isAr
                          ? `تأكيد حجز مكالمة ${providerLabel}`
                          : `Confirm ${providerLabel} Call`}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
