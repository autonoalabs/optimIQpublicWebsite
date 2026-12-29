'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { EASE_EDITORIAL } from './motion/MotionPrimitives';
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

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  const tabs: ReadonlyArray<{ id: ConceptKind; en: string; ar: string }> = [
    { id: 'clients', en: 'For Clients', ar: 'للعملاء' },
    { id: 'experts', en: 'For Practitioners', ar: 'للمستشارين والخبراء' },
    { id: 'firms', en: 'For Consulting Firms', ar: 'لشركات الاستشارات' },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#041210]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'المذكرات المفاهيمية وأدلة التنفيذ' : 'Executive Concept Notes & Guides'}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
            className="bg-[#F5F7F5] text-[#061A17] max-w-4xl w-full rounded-[2px] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.65)] border border-[#7BD5C2]/35 overflow-hidden my-8"
          >
            {/* Header */}
            <div className="surface-dark px-6 sm:px-8 py-6 flex items-start justify-between gap-4 border-b border-[#7BD5C2]/20">
              <div className="space-y-1.5">
                <div className="mono-label text-[10px] text-[#7BD5C2]">
                  {isAr ? 'مكتبة المعرفة التنفيذية' : 'Executive Documentation'}
                </div>
                <h2 className="serif-brand text-2xl sm:text-3xl font-normal text-[#F5F7F5]">
                  {isAr ? 'المذكرات المفاهيمية وأدلة التنفيذ' : 'Concept Notes & Practice Guides'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="w-9 h-9 rounded-[2px] border border-[#7BD5C2]/30 text-[#C6DCD5] hover:border-[#7BD5C2] hover:text-[#F5F7F5] transition flex items-center justify-center flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Underline tab switcher */}
            <div className="bg-[#E6ECE9] px-6 sm:px-8 flex flex-wrap gap-6 border-b border-[#C6D4CE]">
              {tabs.map((tab) => {
                const active = kind === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectKind(tab.id)}
                    className={`relative py-3.5 text-[12px] sm:text-[13px] transition-colors ${
                      active
                        ? 'text-[#061A17] font-semibold'
                        : 'text-[#47615A] hover:text-[#061A17]'
                    }`}
                  >
                    <span>{isAr ? tab.ar : tab.en}</span>
                    {active && (
                      <motion.span
                        layoutId="concept-tab-rule"
                        transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                        className="absolute bottom-0 inset-x-0 h-[2px] bg-[#061A17]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 max-h-[68vh] overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={kind}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                  className="space-y-6 text-sm leading-relaxed text-[#144D43]"
                >
                  {kind === 'clients' && (
                    <>
                      <div className="surface-dark p-7 sm:p-8 border border-[#7BD5C2]/20 space-y-3">
                        <div className="flex flex-wrap justify-between items-center gap-2 mono-label text-[10px] text-[#7BD5C2]">
                          <span>{isAr ? 'للعملاء · OPTIMIQ CONSULTUS' : 'For Clients · OptimIQ Consultus'}</span>
                          <span className="text-[#9EB9B0]">{isAr ? 'إصدار 03' : 'Edition 03'}</span>
                        </div>
                        <h3 className="serif-brand text-3xl sm:text-4xl font-normal text-[#F5F7F5] leading-[1.1]">
                          {isAr
                            ? 'الخبير المناسب. دون فاتورة الشركات الكبرى.'
                            : 'The right expert.'}{' '}
                          {!isAr && (
                            <em className="italic text-[#9FE7D6]">Without the big-firm bill.</em>
                          )}
                        </h3>
                        <p className="text-[14px] text-[#C6DCD5] max-w-2xl leading-[1.7]">
                          {isAr
                            ? 'مستشارون وخبراء استراتيجيون ومديرو مشاريع متمرسون، تم التحقق من نتائجهم الفعلية. مخاطر أقل، ودون النفقات الإدارية للشركات الكبرى.'
                            : 'Seasoned consultants, strategic advisors, and project managers verified on delivered outcomes — with lower engagement risk and zero legacy overhead.'}
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-3 gap-6 border-t border-b border-[#C6D4CE] py-6">
                        {[
                          {
                            idx: '01',
                            title: isAr ? 'المعرفة التخصصية' : 'Knowledge Verified',
                            body: isAr
                              ? 'تأكيد الخبرة القطاعية والمنهجية الفعلية بعيداً عن الصياغة الورقية.'
                              : 'Domain and methodology depth confirmed beyond paper credentials.',
                          },
                          {
                            idx: '02',
                            title: isAr ? 'السلوك تحت الضغط' : 'Behaviour Tested',
                            body: isAr
                              ? 'تقييم كيفية تعامل الخبير مع أصحاب المصلحة والتحديات التنفيذية.'
                              : 'How the specialist leads stakeholders and handles delivery pressure.',
                          },
                          {
                            idx: '03',
                            title: isAr ? 'مراجعة العملاء السابقين' : 'Clients Called Directly',
                            body: isAr
                              ? 'التحقق المباشر مع قادة المؤسسات الذين عمل معهم الخبير سابقاً.'
                              : 'Direct confirmation with past client sponsors on actual project outcomes.',
                          },
                        ].map((item) => (
                          <div key={item.idx} className="space-y-1.5">
                            <div className="mono-label text-[10px] text-[#2E8C77]">{item.idx}</div>
                            <div className="serif-brand text-lg font-medium text-[#061A17]">
                              {item.title}
                            </div>
                            <p className="text-[12px] text-[#47615A] leading-[1.6]">{item.body}</p>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => go('/b94e2c71a5d3/for-clients#client-req-form')}
                          className="btn-deep-teal rounded-[2px] px-6 py-3 text-[12px]"
                        >
                          {isAr ? 'شاركنا متطلبات مشروعك ←' : 'Share Your Requirement →'}
                        </button>
                        <button
                          type="button"
                          onClick={() => go('/b94e2c71a5d3/for-clients#client-calc-sec')}
                          className="btn-outline-teal rounded-[2px] px-6 py-3 text-[12px]"
                        >
                          {isAr ? 'افتح حاسبة توفير العملاء' : 'Open Client Value Calculator'}
                        </button>
                      </div>
                    </>
                  )}

                  {kind === 'experts' && (
                    <>
                      <div className="surface-dark p-7 sm:p-8 border border-[#7BD5C2]/20 space-y-3">
                        <div className="flex flex-wrap justify-between items-center gap-2 mono-label text-[10px] text-[#7BD5C2]">
                          <span>{isAr ? 'للممارسين · OPTIMIQ CONSULTUS' : 'For Practitioners · OptimIQ Consultus'}</span>
                          <span className="text-[#9EB9B0]">{isAr ? 'إصدار 03' : 'Edition 03'}</span>
                        </div>
                        <h3 className="serif-brand text-3xl sm:text-4xl font-normal text-[#F5F7F5] leading-[1.1]">
                          {isAr ? 'نتائجك تتحدث أولاً.' : 'Your results'}{' '}
                          {!isAr && <em className="italic text-[#9FE7D6]">speak first.</em>}
                        </h3>
                        <p className="text-[14px] text-[#C6DCD5] max-w-2xl leading-[1.7]">
                          {isAr
                            ? 'معيار اعتماد واحد لجميع المستشارين والخبراء الاستراتيجيين ومديري المشاريع، يفتح لك مشاريع عالمية ومسار ترقٍ واضح.'
                            : 'One meritocratic standard for consultants, strategic advisors, and project managers — connecting proven results with global mandates.'}
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-4 gap-6 border-t border-b border-[#C6D4CE] py-6">
                        {[
                          { idx: 'I', tier: 'Associate', desc: isAr ? 'جاهز لأعمال العملاء الموثوقة' : 'Ready for trusted client work' },
                          { idx: 'II', tier: 'Professional', desc: isAr ? 'يقود مسارات عمل محددة' : 'Leads defined workstreams' },
                          { idx: 'III', tier: 'Senior Practitioner', desc: isAr ? 'مشاريع معقدة وعالية الأهمية' : 'Complex, high-stakes mandates' },
                          { idx: 'IV', tier: 'Principal', desc: isAr ? 'أعلى مستوى من الثقة' : 'Highest level of trust' },
                        ].map((t) => (
                          <div key={t.tier} className="space-y-1">
                            <div className="mono-label text-[10px] text-[#2E8C77]">Tier {t.idx}</div>
                            <div className="serif-brand text-lg font-medium text-[#061A17]">{t.tier}</div>
                            <p className="text-[12px] text-[#47615A]">{t.desc}</p>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => go('/b94e2c71a5d3/for-consultants#consultant-app-form')}
                          className="btn-deep-teal rounded-[2px] px-6 py-3 text-[12px]"
                        >
                          {isAr ? 'ابدأ طلب الانضمام ←' : 'Start My Application →'}
                        </button>
                        <button
                          type="button"
                          onClick={() => go('/b94e2c71a5d3/for-consultants#expert-calc-sec')}
                          className="btn-outline-teal rounded-[2px] px-6 py-3 text-[12px]"
                        >
                          {isAr ? 'احسب دخلك المحتمل' : 'Open Earnings Calculator'}
                        </button>
                      </div>
                    </>
                  )}

                  {kind === 'firms' && (
                    <>
                      <div className="surface-dark p-7 sm:p-8 border border-[#7BD5C2]/20 space-y-3">
                        <div className="flex flex-wrap justify-between items-center gap-2 mono-label text-[10px] text-[#7BD5C2]">
                          <span>{isAr ? 'لشركات الاستشارات · OPTIMIQ CONSULTUS' : 'For Firms · OptimIQ Consultus'}</span>
                          <span className="text-[#9EB9B0]">{isAr ? 'إصدار 03' : 'Edition 03'}</span>
                        </div>
                        <h3 className="serif-brand text-3xl sm:text-4xl font-normal text-[#F5F7F5] leading-[1.1]">
                          {isAr ? 'انمُ أكثر. دون توظيف المزيد.' : 'Grow bigger.'}{' '}
                          {!isAr && <em className="italic text-[#9FE7D6]">Without hiring more.</em>}
                        </h3>
                        <p className="text-[14px] text-[#C6DCD5] max-w-2xl leading-[1.7]">
                          {isAr
                            ? 'احصل على فرص مشاريع متوافقة مع تخصصك، وأضف خبراء معتمدين عند الحاجة دون رواتب ثابتة إضافية.'
                            : 'Win qualified client mandates and plug in verified specialists on demand — scaling delivery without permanent payroll.'}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => go('/b94e2c71a5d3/for-consulting-firms#firm-req-form')}
                          className="btn-deep-teal rounded-[2px] px-6 py-3 text-[12px]"
                        >
                          {isAr ? 'سجّل شركتك ←' : 'Register Your Firm →'}
                        </button>
                        <button
                          type="button"
                          onClick={() => go('/b94e2c71a5d3/for-consulting-firms#firm-calc-sec')}
                          className="btn-outline-teal rounded-[2px] px-6 py-3 text-[12px]"
                        >
                          {isAr ? 'احسب الفرص الفائتة' : 'Open Firm Win-Back Calculator'}
                        </button>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
