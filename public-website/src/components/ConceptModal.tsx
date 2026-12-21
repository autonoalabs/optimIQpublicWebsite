'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';

export type ConceptKind = 'clients' | 'experts' | 'firms';

interface ConceptModalProps {
  open: boolean;
  kind: ConceptKind;
  onSelectKind: (kind: ConceptKind) => void;
  onClose: () => void;
}

export function ConceptModal({ open, kind, onSelectKind, onClose }: ConceptModalProps) {
  const { isAr } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0C2E2A]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'المذكرات المفاهيمية وأدلة التنفيذ' : 'Executive Concept Notes & Guides'}
    >
      <div className="bg-[#F4FBF9] text-[#0C2E2A] max-w-4xl w-full rounded-3xl shadow-2xl border border-[#2E8C77] overflow-hidden my-8">
        <div className="bg-[#0C2E2A] text-[#F4FBF9] px-6 sm:px-8 py-5 flex items-center justify-between border-b border-[#2E8C77]/40">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7BD5C2]">
              {isAr ? 'مكتبة المعرفة التنفيذية' : 'EXECUTIVE DOCUMENTATION'}
            </div>
            <h2 className="serif-brand text-2xl font-bold mt-0.5">
              {isAr ? 'المذكرات المفاهيمية وأدلة التنفيذ' : 'OptimIQ Consultus Concept Notes & Guides'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-lg bg-[#123B34] border border-[#2E8C77] text-xs font-bold text-[#9FE7D6] hover:text-white transition"
          >
            {isAr ? 'إغلاق ✕' : 'Close ✕'}
          </button>
        </div>

        <div className="bg-[#DFEFEA] px-6 sm:px-8 py-3 flex flex-wrap gap-2 border-b border-[#2E8C77]/30">
          {(
            [
              { id: 'clients', en: 'For Clients (Organizations)', ar: 'للعملاء (المؤسسات)' },
              { id: 'experts', en: 'For Consultants & Advisors', ar: 'للمستشارين والخبراء' },
              { id: 'firms', en: 'For Consulting Firms', ar: 'لشركات الاستشارات' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectKind(tab.id)}
              className={
                kind === tab.id
                  ? 'px-4 py-2 rounded-xl text-xs font-bold bg-[#0C2E2A] text-[#F4FBF9]'
                  : 'px-4 py-2 rounded-xl text-xs font-semibold bg-[#F4FBF9] text-[#0C2E2A] border border-[#2E8C77]/40 hover:border-[#0C2E2A]'
              }
            >
              {isAr ? tab.ar : tab.en}
            </button>
          ))}
        </div>

        <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto space-y-6 text-sm leading-relaxed text-[#123B34]">
          {kind === 'clients' && (
            <>
              <div className="surface-dark p-7 rounded-2xl space-y-2 border border-[#2E8C77]">
                <div className="flex justify-between items-center text-xs text-[#7BD5C2] font-bold uppercase tracking-widest">
                  <span>{isAr ? 'للعملاء · OPTIMIQ CONSULTUS' : 'FOR CLIENTS · OPTIMIQ CONSULTUS'}</span>
                  <span className="px-2.5 py-0.5 rounded-full border border-[#2E8C77]">
                    {isAr ? 'مذكرة مفاهيمية · v3' : 'Concept note · v3'}
                  </span>
                </div>
                <h3 className="serif-brand text-3xl font-bold text-[#F4FBF9]">
                  {isAr ? 'الخبير المناسب. دون فاتورة الشركات الكبرى.' : 'The right expert. Without the big-firm bill.'}
                </h3>
                <p className="text-sm text-[#DFEFEA]">
                  {isAr
                    ? 'مستشارون وخبراء استراتيجيون ومديرو مشاريع متمرسون، تم التحقق من نتائجهم الفعلية. مخاطر أقل، ودون النفقات الإدارية للشركات الكبرى.'
                    : 'Seasoned consultants, strategic advisors and project managers, verified on real results. Less risk. No big-firm overhead.'}
                </p>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-[#DFEFEA]/50 p-5 rounded-xl border border-[#2E8C77]/35">
                  <div className="font-bold text-sm text-[#0C2E2A] mb-1">
                    {isAr ? '1. المعرفة التخصصية' : '1. Knowledge Verified'}
                  </div>
                  <p className="text-xs text-[#144D43]">
                    {isAr
                      ? 'تأكيد الخبرة القطاعية والمنهجية الفعلية بعيداً عن الصياغة الورقية.'
                      : 'Domain and methodology depth confirmed beyond paper credentials.'}
                  </p>
                </div>
                <div className="bg-[#DFEFEA]/50 p-5 rounded-xl border border-[#2E8C77]/35">
                  <div className="font-bold text-sm text-[#0C2E2A] mb-1">
                    {isAr ? '2. السلوك تحت الضغط' : '2. Behaviour Tested'}
                  </div>
                  <p className="text-xs text-[#144D43]">
                    {isAr
                      ? 'تقييم كيفية تعامل الخبير مع أصحاب المصلحة والتحديات التنفيذية.'
                      : 'How the specialist leads stakeholders and handles delivery pressure.'}
                  </p>
                </div>
                <div className="bg-[#DFEFEA]/50 p-5 rounded-xl border border-[#2E8C77]/35">
                  <div className="font-bold text-sm text-[#0C2E2A] mb-1">
                    {isAr ? '3. مراجعة العملاء السابقين' : '3. Clients Called Directly'}
                  </div>
                  <p className="text-xs text-[#144D43]">
                    {isAr
                      ? 'التحقق المباشر مع قادة المؤسسات الذين عمل معهم الخبير سابقاً.'
                      : 'Direct confirmation with past client sponsors on actual project outcomes.'}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => go('/for-clients#client-req-form')}
                  className="btn-deep-teal px-6 py-3 rounded-xl text-xs"
                >
                  {isAr ? 'شاركنا متطلبات مشروعك ←' : 'Share Your Requirement →'}
                </button>
                <button
                  type="button"
                  onClick={() => go('/for-clients#client-calc-sec')}
                  className="btn-outline-teal px-6 py-3 rounded-xl text-xs"
                >
                  {isAr ? 'افتح حاسبة توفير العملاء' : 'Open Client Value Calculator'}
                </button>
              </div>
            </>
          )}

          {kind === 'experts' && (
            <>
              <div className="surface-dark p-7 rounded-2xl space-y-2 border border-[#2E8C77]">
                <div className="flex justify-between items-center text-xs text-[#7BD5C2] font-bold uppercase tracking-widest">
                  <span>{isAr ? 'للممارسين · OPTIMIQ CONSULTUS' : 'FOR EXPERTS · OPTIMIQ CONSULTUS'}</span>
                  <span className="px-2.5 py-0.5 rounded-full border border-[#2E8C77]">
                    {isAr ? 'دليل الممارس · v3' : 'Practitioner Guide · v3'}
                  </span>
                </div>
                <h3 className="serif-brand text-3xl font-bold text-[#F4FBF9]">
                  {isAr ? 'نتائجك تتحدث أولاً.' : 'Your results speak first.'}
                </h3>
                <p className="text-sm text-[#DFEFEA]">
                  {isAr
                    ? 'معيار اعتماد واحد لجميع المستشارين والخبراء الاستراتيجيين ومديري المشاريع، يفتح لك مشاريع عالمية ومسار ترقٍ واضح.'
                    : 'One meritocratic standard for consultants, strategic advisors, and project managers — connecting proven results with global mandates.'}
                </p>
              </div>
              <div className="grid sm:grid-cols-4 gap-3">
                {[
                  { tier: 'Associate', desc: isAr ? '0–5 سنوات خبرة' : '0–5 yrs proven delivery' },
                  { tier: 'Professional', desc: isAr ? '5–10 سنوات خبرة' : '5–10 yrs independent lead' },
                  { tier: 'Senior Practitioner', desc: isAr ? '10–15 سنة خبرة' : '10–15 yrs enterprise scope' },
                  { tier: 'Principal', desc: isAr ? '+15 سنة قيادة استراتيجية' : '15+ yrs board advisory' },
                ].map((t) => (
                  <div key={t.tier} className="bg-[#DFEFEA]/50 p-4 rounded-xl border border-[#2E8C77]/35">
                    <div className="font-bold text-xs text-[#0C2E2A]">{t.tier}</div>
                    <p className="text-[11px] text-[#144D43] mt-1">{t.desc}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => go('/for-consultants#consultant-app-form')}
                  className="btn-deep-teal px-6 py-3 rounded-xl text-xs"
                >
                  {isAr ? 'ابدأ طلب الانضمام ←' : 'Start My Application →'}
                </button>
                <button
                  type="button"
                  onClick={() => go('/for-consultants#expert-calc-sec')}
                  className="btn-outline-teal px-6 py-3 rounded-xl text-xs"
                >
                  {isAr ? 'احسب دخلك المحتمل' : 'Open Earnings Calculator'}
                </button>
              </div>
            </>
          )}

          {kind === 'firms' && (
            <>
              <div className="surface-dark p-7 rounded-2xl space-y-2 border border-[#2E8C77]">
                <div className="flex justify-between items-center text-xs text-[#7BD5C2] font-bold uppercase tracking-widest">
                  <span>{isAr ? 'لشركات الاستشارات · OPTIMIQ CONSULTUS' : 'FOR FIRMS · OPTIMIQ CONSULTUS'}</span>
                  <span className="px-2.5 py-0.5 rounded-full border border-[#2E8C77]">
                    {isAr ? 'دليل الشراكة · v3' : 'Firm Partnership Guide · v3'}
                  </span>
                </div>
                <h3 className="serif-brand text-3xl font-bold text-[#F4FBF9]">
                  {isAr ? 'انمُ أكثر. دون توظيف المزيد.' : 'Grow bigger. Without hiring more.'}
                </h3>
                <p className="text-sm text-[#DFEFEA]">
                  {isAr
                    ? 'احصل على فرص مشاريع متوافقة مع تخصصك، وأضف خبراء معتمدين عند الحاجة دون رواتب ثابتة إضافية.'
                    : 'Win qualified client mandates and plug in verified specialists on demand — scaling delivery without permanent payroll.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => go('/for-consulting-firms#firm-req-form')}
                  className="btn-deep-teal px-6 py-3 rounded-xl text-xs"
                >
                  {isAr ? 'سجّل شركتك ←' : 'Register Your Firm →'}
                </button>
                <button
                  type="button"
                  onClick={() => go('/for-consulting-firms#firm-calc-sec')}
                  className="btn-outline-teal px-6 py-3 rounded-xl text-xs"
                >
                  {isAr ? 'احسب الفرص الفائتة' : 'Open Firm Win-Back Calculator'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
