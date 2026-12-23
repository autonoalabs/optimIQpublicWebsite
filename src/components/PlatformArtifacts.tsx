'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Check, CheckCircle2, FileText, PhoneCall, RotateCcw, ShieldCheck, Terminal } from 'lucide-react';
import { EASE_EDITORIAL } from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

/**
 * Attio-style scroll-exploding 4-layer spatial workspace showcase.
 * Central mandate dashboard separates smoothly while Slack-style brief,
 * sponsor-call transcript, and obsidian verification CLI peel outward.
 */
export function WorkspaceShowcase() {
  const { isAr } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Subtle GPU-only spatial separation tied to scroll (bounded clear of central table)
  const leftX = useTransform(scrollYProgress, [0.1, 0.55], [0, -14]);
  const leftY = useTransform(scrollYProgress, [0.1, 0.55], [14, -18]);
  const rightX = useTransform(scrollYProgress, [0.1, 0.55], [0, 14]);
  const rightY = useTransform(scrollYProgress, [0.1, 0.55], [16, -14]);
  const cliY = useTransform(scrollYProgress, [0.12, 0.55], [22, -6]);
  const cliX = useTransform(scrollYProgress, [0.12, 0.55], [0, -10]);
  const centerScale = useTransform(scrollYProgress, [0.05, 0.45, 0.85], [0.96, 1, 0.99]);

  return (
    <section
      ref={sectionRef}
      id="workspace"
      className="py-24 lg:py-32 surface-paper vertical-hairlines-light overflow-hidden scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
            <span className="mono-label text-[10px] text-[#1E6C5D]">
              {isAr ? 'بيئة عمل متكاملة · نموذج توضيحي' : 'Platform Preview · Illustrative View'}
            </span>
          </div>
          <h2 className="text-[1.95rem] sm:text-[2.75rem] leading-[1.13] tracking-[-0.025em] font-normal text-[#061A17]">
            <span className="serif-brand font-medium">
              {isAr ? 'كل إشارة تحقق في مكان واحد.' : 'One living record for every mandate.'}
            </span>{' '}
            <span className="text-[#5B7069]">
              {isAr
                ? 'من موجز المشروع ومكالمات العملاء السابقين حتى القائمة المختصرة المعتمدة.'
                : 'Briefs, sponsor calls, scoring checks, and live shortlist readiness connected in a single view.'}
            </span>
          </h2>
        </div>

        {/* Spatial 4-layer composition (desktop — satellites anchored in outer margins, zero occlusion!) */}
        <div className="hidden lg:block relative py-12">
          <div className="relative max-w-[1220px] mx-auto" style={{ height: 486 }}>
            {/* Layer 1: Top-start Brief card floating completely clear in start margin */}
            <motion.div
              style={prefersReduced ? undefined : { x: leftX, y: leftY }}
              className="absolute top-4 start-0 w-[248px] z-20 rounded-[10px] bg-white border border-[#D3DDD9] shadow-[0_24px_50px_-20px_rgba(6,26,23,0.2)] p-4 space-y-2.5 will-change-transform"
            >
              <div className="flex items-center justify-between mono-label text-[9px] text-[#1E6C5D]">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="w-3 h-3" />
                  <span>{isAr ? 'موجز المشروع' : '# mandate-brief'}</span>
                </span>
                <span className="text-[#8A9D96]">09:14</span>
              </div>
              <p className="text-[12px] text-[#061A17] leading-relaxed">
                {isAr
                  ? 'نحتاج خبيراً قيادياً لإعادة هيكلة العمليات في الخليج خلال الربع القادم.'
                  : 'Need a Principal advisor for GCC operating-model transformation ahead of Q3.'}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2 py-0.5 rounded bg-[#E6ECE9] text-[#061A17] mono-label text-[9px]">
                  Strategy
                </span>
                <span className="px-2 py-0.5 rounded bg-[#DCF5EC] text-[#0D6A4E] mono-label text-[9px]">
                  Tier IV
                </span>
              </div>
            </motion.div>

            {/* Layer 2: Center Main Mandate Workspace Window (clear 270px side margins!) */}
            <motion.div
              style={prefersReduced ? undefined : { scale: centerScale }}
              className="relative z-10 mx-auto max-w-[680px] rounded-[12px] bg-white border border-[#CBD7D2] shadow-[0_38px_90px_-30px_rgba(6,26,23,0.28)] overflow-hidden will-change-transform"
            >
              {/* macOS-style minimal top bar */}
              <div className="px-4 py-3 border-b border-[#E3ECE8] bg-[#FAFBFB] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DCE4E1]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DCE4E1]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DCE4E1]" />
                  <span className="ms-3 mono-label text-[9px] text-[#5B7069]">
                    OptimIQ Consultus · Mandate #GCC-409
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E2F8EE] px-2.5 py-0.5 text-[10px] font-medium text-[#0D6A4E]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#149A6E]" />
                  <span>{isAr ? 'جاهز للاجتماع' : 'Shortlist Ready'}</span>
                </span>
              </div>

              <div className="grid grid-cols-12 min-h-[340px]">
                {/* Left mini rail */}
                <div className="col-span-3 border-e border-[#E8EFEC] bg-[#F7F9F8] p-4 space-y-2 text-[11px] text-[#5B7069]">
                  <div className="mono-label text-[9px] text-[#1E6C5D] pb-2">
                    {isAr ? 'الأقسام' : 'Workspace'}
                  </div>
                  {[
                    { en: 'Mandate Brief', ar: 'موجز الطلب', active: false },
                    { en: '3-Check Vetting', ar: 'الفحص الثلاثي', active: true },
                    { en: 'Sponsor Notes', ar: 'مكالمات العملاء', active: false },
                    { en: 'Shortlist (3)', ar: 'القائمة (3)', active: false },
                    { en: 'Benchmark ROI', ar: 'حاسبة العائد', active: false },
                  ].map((item) => (
                    <div
                      key={item.en}
                      className={`px-2.5 py-1.5 rounded-[5px] ${
                        item.active
                          ? 'bg-[#061A17] text-[#F5F7F5] font-medium'
                          : 'hover:bg-[#E6ECE9]'
                      }`}
                    >
                      {isAr ? item.ar : item.en}
                    </div>
                  ))}
                </div>

                {/* Right mini table */}
                <div className="col-span-9 p-5 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E8EFEC]">
                    <div>
                      <div className="text-[13px] font-semibold text-[#061A17]">
                        {isAr ? 'المرشحون المُتحقق منهم' : 'Verified Candidate Matches'}
                      </div>
                      <div className="text-[11px] text-[#5B7069]">
                        {isAr ? 'نموذج توضيحي لعرض طريقة المطابقة' : 'Illustrative sample shortlist · Filtered from 42 profiles'}
                      </div>
                    </div>
                    <span className="mono-label text-[10px] text-[#1E6C5D]">03 / 42</span>
                  </div>

                  <div className="divide-y divide-[#EEF3F1] text-[12px]">
                    {[
                      { code: 'P-014', role: 'Principal · Strategy', domain: 'GCC Ops', score: 'Verified', checks: '3 / 3' },
                      { code: 'P-029', role: 'Senior · Transformation', domain: 'Supply Chain', score: 'Verified', checks: '3 / 3' },
                      { code: 'P-041', role: 'Principal · PMO Lead', domain: 'Public Sector', score: 'Reviewed', checks: '3 / 3' },
                    ].map((row) => (
                      <div key={row.code} className="py-3 grid grid-cols-12 items-center gap-2">
                        <span className="col-span-2 mono-label text-[10px] text-[#5B7069] whitespace-nowrap">{row.code}</span>
                        <span className="col-span-4 font-medium text-[#061A17] truncate">{row.role}</span>
                        <span className="col-span-2 text-[11px] text-[#5B7069] truncate">{row.domain}</span>
                        <span className="col-span-2 mono-label text-[9px] text-[#0D6A4E] text-end whitespace-nowrap">{row.checks}</span>
                        <span className="col-span-2 text-end">
                          <span className="inline-flex items-center justify-center rounded-full bg-[#DCF5EC] text-[#0D6A4E] px-2.5 py-0.5 mono-label text-[10px] font-semibold whitespace-nowrap">
                            {row.score}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Layer 3: End-side Sponsor Call Transcript card in outer end margin (zero score overlap!) */}
            <motion.div
              style={prefersReduced ? undefined : { x: rightX, y: rightY }}
              className="absolute top-28 end-0 w-[248px] z-20 rounded-[10px] bg-white border border-[#D3DDD9] shadow-[0_24px_50px_-20px_rgba(6,26,23,0.2)] p-4 space-y-2.5 will-change-transform"
            >
              <div className="flex items-center justify-between mono-label text-[9px] text-[#1E6C5D]">
                <span className="inline-flex items-center gap-1.5">
                  <PhoneCall className="w-3 h-3" />
                  <span>{isAr ? 'مكالمة عميل سابق' : 'Sponsor Call Log'}</span>
                </span>
                <span className="text-[#0D6A4E]">✓ Verified</span>
              </div>
              <p className="text-[11px] text-[#47615A] leading-relaxed italic">
                {isAr
                  ? '«سلّم الفريق المرحلة الأولى قبل الموعد وخفّض التكاليف التشغيلية بنسبة ملموسة.»'
                  : '“Delivered phase one ahead of schedule and aligned the executive committee directly.”'}
              </p>
              <div className="text-[10px] text-[#8A9D96] mono-label">
                {isAr ? 'مراجعة مباشرة · راعي المشروع' : 'Direct call · Past executive sponsor'}
              </div>
            </motion.div>

            {/* Layer 4: Bottom-start Obsidian Verification CLI */}
            <motion.div
              style={prefersReduced ? undefined : { x: cliX, y: cliY }}
              className="absolute bottom-6 start-2 w-[300px] z-30 rounded-[10px] bg-[#061A17] border border-[#7BD5C2]/30 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.55)] p-4 space-y-2 font-mono text-[10px] text-[#C6DCD5] will-change-transform"
              dir="ltr"
            >
              <div className="flex items-center gap-2 text-[#7BD5C2] pb-1.5 border-b border-[#7BD5C2]/15">
                <Terminal className="w-3 h-3" />
                <span>optimiq-verify-engine</span>
              </div>
              <div className="text-[#9EB9B0]">&gt; verify --mandate GCC-409 --checks 3</div>
              <div className="text-[#F5F7F5]">● Audited 42 candidate dossiers</div>
              <div className="text-[#7BD5C2]">✓ 3 verified matches ready (1.2s)</div>
            </motion.div>
          </div>
        </div>

        {/* Mobile/Tablet clean stacked preview */}
        <div className="lg:hidden space-y-4">
          <div className="rounded-[10px] bg-white border border-[#CBD7D2] p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8EFEC]">
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'نموذج القائمة المختصرة' : 'Sample Shortlist · 03 / 42'}
              </span>
              <span className="rounded-full bg-[#DCF5EC] text-[#0D6A4E] px-2.5 py-0.5 text-[10px] font-medium">
                3/3 Checks
              </span>
            </div>
            {[
              { code: 'P-014', role: 'Principal · Strategy', score: 'Verified' },
              { code: 'P-029', role: 'Senior · Transformation', score: 'Verified' },
              { code: 'P-041', role: 'Principal · PMO Lead', score: 'Reviewed' },
            ].map((row) => (
              <div key={row.code} className="flex items-center justify-between text-[13px] py-1.5 border-b border-[#EEF3F1] last:border-0">
                <div>
                  <span className="mono-label text-[10px] text-[#5B7069] me-2">{row.code}</span>
                  <span className="font-medium text-[#061A17]">{row.role}</span>
                </div>
                <span className="rounded-full bg-[#DCF5EC] text-[#0D6A4E] px-2 py-0.5 mono-label text-[10px] font-semibold">
                  {row.score}
                </span>
              </div>
            ))}
          </div>
          <div className="rounded-[10px] bg-[#061A17] border border-[#7BD5C2]/25 p-4 font-mono text-[10px] text-[#7BD5C2]" dir="ltr">
            ✓ 3 verified matches ready · sponsor calls logged (1.2s)
          </div>
        </div>
      </div>
    </section>
  );
}

/** Attio-style self-building verified record (skeleton bars hydrate into live dossier). */
export function ExpertDossierArtifact() {
  const { isAr } = useLanguage();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const [hydrated, setHydrated] = useState(Boolean(prefersReduced));
  const [tab, setTab] = useState<'checks' | 'outcomes' | 'domains'>('checks');

  useEffect(() => {
    if (!inView || prefersReduced) return;
    const t = window.setTimeout(() => setHydrated(true), 650);
    return () => window.clearTimeout(t);
  }, [inView, prefersReduced]);

  const replay = () => {
    setHydrated(false);
    window.setTimeout(() => setHydrated(true), 650);
  };

  return (
    <div
      ref={ref}
      className="rounded-[12px] bg-[#F7F9F8] text-[#061A17] border border-[#7BD5C2]/25 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.65)] overflow-hidden"
    >
      <div className="px-5 py-3.5 bg-white border-b border-[#DCE5E1] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-7 h-7 rounded-full bg-[#061A17] text-[#7BD5C2] flex items-center justify-center mono-label text-[10px] font-semibold flex-shrink-0">
            P
          </span>
          <div className="min-w-0">
            <div className="text-[13px] font-semibold text-[#061A17] truncate">
              {isAr ? 'ملف خبير معتمد (نموذج توضيحي)' : 'Practitioner P-014 (Sample)'}
            </div>
            <div className="mono-label text-[9px] text-[#5B7069]">
              Tier IV · Principal
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={replay}
          className="inline-flex items-center gap-1.5 mono-label text-[9px] text-[#1E6C5D] hover:text-[#061A17] transition flex-shrink-0"
        >
          <RotateCcw className="w-3 h-3" />
          <span>{isAr ? 'إعادة' : 'Replay'}</span>
        </button>
      </div>

      {/* Badge-counted tabs */}
      <div className="px-5 bg-white border-b border-[#DCE5E1] flex items-center gap-5 text-[12px]">
        {(
          [
            { id: 'checks', en: 'Checks', ar: 'الفحوصات', count: 3 },
            { id: 'outcomes', en: 'Quadrants', ar: 'المحاور', count: 4 },
            { id: 'domains', en: 'Domains', ar: 'المجالات', count: 2 },
          ] as const
        ).map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`relative py-3 inline-flex items-center gap-1.5 transition-colors ${
                active ? 'text-[#061A17] font-semibold' : 'text-[#5B7069] hover:text-[#061A17]'
              }`}
            >
              <span>{isAr ? t.ar : t.en}</span>
              <span className="mono-label text-[9px] px-1.5 py-0.5 rounded bg-[#E6ECE9] text-[#144D43]">
                {t.count}
              </span>
              {active && (
                <motion.span
                  layoutId="dossier-tab-line"
                  transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                  className="absolute bottom-0 inset-x-0 h-[2px] bg-[#061A17]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Skeleton -> Hydrated content */}
      <div className="p-5 space-y-3 min-h-[196px]">
        <AnimatePresence mode="wait">
          {!hydrated ? (
            <motion.div
              key="skel"
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3 pt-1"
            >
              <div className="h-4 w-2/3 rounded skeleton-bar" />
              <div className="h-3 w-full rounded skeleton-bar" />
              <div className="h-3 w-5/6 rounded skeleton-bar" />
              <div className="h-8 w-full rounded skeleton-bar mt-2" />
            </motion.div>
          ) : (
            <motion.div
              key={`data-${tab}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="space-y-2.5 text-[12px]"
            >
              {tab === 'checks' && (
                <>
                  {[
                    { en: 'Knowledge · Confirmed, not assumed', ar: 'المعرفة · مؤكدة، وليست مفترضة', score: 'Confirmed' },
                    { en: 'Behavior · How they actually work with clients', ar: 'السلوك · كيف يعملون فعلياً مع العملاء', score: 'Reviewed' },
                    { en: 'Judgment · Tested, not claimed', ar: 'الحكم المهني · مُختبَر، وليس مُدَّعى', score: 'Verified' },
                  ].map((item) => (
                    <div
                      key={item.en}
                      className="flex items-center justify-between py-2.5 border-b border-[#DCE5E1] last:border-0"
                    >
                      <span className="inline-flex items-center gap-2 text-[#061A17] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#149A6E] flex-shrink-0" />
                        <span>{isAr ? item.ar : item.en}</span>
                      </span>
                      <span dir="ltr" className="mono-label text-[9px] px-2 py-0.5 rounded-full bg-[#DCF5EC] text-[#0D6A4E]">
                        {item.score}
                      </span>
                    </div>
                  ))}
                </>
              )}
              {tab === 'outcomes' && (
                <div className="space-y-2 text-[#47615A] leading-relaxed">
                  {[
                    isAr ? 'القدرة التخصصية — معرفة عملية حقيقية في المجال' : 'Domain capability — Real, practical knowledge of the subject',
                    isAr ? 'السلوك تحت الضغط — التعامل المهني مع المواقف الصعبة' : 'Behavior under pressure — How they handle difficult moments',
                    isAr ? 'إدارة أصحاب المصلحة — بناء العلاقات وحل الخلافات' : 'Stakeholder navigation — Relationships and disagreement',
                    isAr ? 'ملكية النتيجة — إنجاز العمل حتى تحقيق نتيجة فعلية' : 'Outcome ownership — Seeing work through to a real result',
                  ].map((line) => (
                    <div key={line} className="flex items-center gap-2 py-1 border-b border-[#E3ECE8] last:border-0">
                      <Check className="w-3.5 h-3.5 text-[#1E6C5D] flex-shrink-0" />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              )}
              {tab === 'domains' && (
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#061A17] text-[#7BD5C2] mono-label text-[10px]">
                    <ShieldCheck className="w-3 h-3" />
                    Strategy &amp; Growth
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#DCF5EC] text-[#0D6A4E] mono-label text-[10px]">
                    Finance &amp; Operations
                  </span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Attio-style sticky chapter anchor bar tracking section scroll position on Homepage. */
export function StickyChapterNav() {
  const { isAr } = useLanguage();
  const chapters = [
    { id: 'workspace', en: 'Platform', ar: 'المنصة' },
    { id: 'workflow', en: 'Workflow Engine', ar: 'سير العمل' },
    { id: 'selection-gap', en: 'The Problem', ar: 'المشكلة' },
    { id: 'thesis', en: 'Dossier', ar: 'ملف التحقق' },
    { id: 'doors', en: 'Three Doors', ar: 'اختر مسارك' },
  ];
  const [active, setActive] = useState('workspace');

  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + 220;
      for (let i = chapters.length - 1; i >= 0; i--) {
        const el = document.getElementById(chapters[i].id);
        if (el && el.offsetTop <= marker) {
          setActive(chapters[i].id);
          return;
        }
      }
      setActive('workspace');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav
      aria-label={isAr ? 'أقسام الصفحة' : 'Page chapters'}
      className="hidden md:block sticky top-[64px] z-30 bg-[#F5F7F5]/95 backdrop-blur-md border-b border-[#C6D4CE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-5 divide-x rtl:divide-x-reverse divide-[#DCE5E1]">
        {chapters.map((ch) => {
          const isCurrent = active === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className={`relative py-3 text-center text-[12px] whitespace-nowrap transition-colors ${
                isCurrent
                  ? 'text-[#061A17] font-semibold bg-[#E6ECE9]/55'
                  : 'text-[#5B7069] hover:text-[#061A17]'
              }`}
            >
              <span>{isAr ? ch.ar : ch.en}</span>
              {isCurrent && (
                <motion.span
                  layoutId="chapter-active-bar"
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className="absolute bottom-0 inset-x-0 h-[2px] bg-[#061A17]"
                />
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
