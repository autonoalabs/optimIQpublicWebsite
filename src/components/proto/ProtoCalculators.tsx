'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import {
  ProtoClientCalculator,
  ProtoConsultantCalculator,
  ProtoFirmCalculator,
} from './ProtoCalculator';
import { ProtoFaq } from './ProtoFaq';

type CalcTab = 'clients' | 'consultants' | 'firms';

const TABS: { key: CalcTab; labelEn: string; labelAr: string }[] = [
  { key: 'clients', labelEn: 'For Clients', labelAr: 'للعملاء' },
  { key: 'consultants', labelEn: 'For Consultants', labelAr: 'للمستشارين' },
  { key: 'firms', labelEn: 'For Firms', labelAr: 'للشركات' },
];

export function ProtoCalculators() {
  const { isAr } = useLanguage();
  const [tab, setTab] = useState<CalcTab>('clients');

  useEffect(() => {
    const syncFromHash = () => {
      const h = (window.location.hash || '#clients').slice(1);
      if (h === 'clients' || h === 'consultants' || h === 'firms') {
        setTab(h);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const selectTab = (key: CalcTab) => {
    setTab(key);
    window.history.replaceState(null, '', `#${key}`);
    const el = document.getElementById('calc');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const faqs = [
    {
      q: isAr ? 'هل هذه النتائج عروض أسعار مضمونة؟' : 'Are the results guaranteed quotes?',
      a: isAr
        ? 'لا. هي نطاقات استرشادية من نموذج المقارنة المرجعية لـ OptimIQ، ويُتفق على الشروط النهائية بعد فهم احتياجك بدقة.'
        : "No. They are illustrative ranges from OptimIQ's benchmark model. Final terms are agreed after we understand your exact need.",
    },
    {
      q: isAr ? 'ماذا تُظهر الحاسبات الثلاث؟' : 'What do the three calculators show?',
      a: isAr
        ? 'ما يمكن للعميل الاحتفاظ به في مشروعه، وما يمكن للممارس إضافته إلى دخله السنوي، وما يمكن للشركة استعادته من المشاريع الفائتة.'
        : 'What a client could keep on a project, what a professional could add to their yearly earnings, and what a firm could win back from missed work.',
    },
    {
      q: isAr ? 'هل تُحفظ إجاباتي أو تُرسل لكم؟' : 'Are my answers saved or sent to you?',
      a: isAr
        ? 'تُستخدم إجاباتك فقط لحساب النطاق على الخادم ولا ترتبط بهويتك. لا تصل لفريقنا إلا إذا وضعت علامة على خيار “تضمين تقديري” عند إرسال النموذج.'
        : 'Your answers are used only to work out your range and are not linked to you. They reach our team with your details only if you tick “Include my estimate” when you submit a form.',
    },
    {
      q: isAr ? 'هل يمكنني الحصول على رقم خاص بمشروعي؟' : 'Can I get a figure for my own project?',
      a: isAr
        ? 'نعم. بعد مشاركة تفاصيل مشروعك نعدّ لك عرضاً مخصّصاً يتضمن النطاق المقترح والتوفير الممكن.'
        : 'Yes. Share your project brief and we will prepare a customised proposal showing the tailored scope and possible savings.',
    },
  ];

  return (
    <>
      <section style={{ background: 'var(--dt)', color: 'var(--pa)', padding: '64px 0 56px' }}>
        <div className="wrap">
          <p className="eye">{isAr ? 'حاسبات القيمة' : 'Value Calculators'}</p>
          <h1 style={{ fontSize: 'clamp(36px, 5vw, 54px)', marginBottom: 16, maxWidth: '14em' }}>
            {isAr
              ? 'اكتشف ما يمكن أن تعنيه OptimIQ لك.'
              : 'See What OptimIQ Could Mean for You.'}
          </h1>
          <p style={{ color: 'var(--ms)', fontSize: 19, maxWidth: '36em' }}>
            {isAr
              ? 'ثلاث حاسبات سريعة: ما يمكن لمشروعك الاحتفاظ به، وما يمكن لخبرتك تحقيقه، وما يمكن لشركتك استعادته.'
              : 'Three quick calculators: what your project could keep, what your experience could earn, and what your firm could win back.'}
          </p>
          <nav
            aria-label={isAr ? 'الحاسبات' : 'Calculators'}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 36 }}
          >
            {TABS.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => selectTab(t.key)}
                  aria-current={active ? 'true' : undefined}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: 52,
                    padding: '0 22px',
                    borderRadius: 999,
                    border: `1.5px solid ${active ? 'var(--mi)' : 'var(--ts)'}`,
                    background: active ? 'var(--mi)' : 'transparent',
                    color: active ? 'var(--dt)' : 'var(--ml)',
                    fontWeight: 600,
                    fontSize: 16,
                    cursor: 'pointer',
                  }}
                >
                  {isAr ? t.labelAr : t.labelEn}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      <section id="calc" style={{ paddingTop: 64 }}>
        <div className="wrap">
          {tab === 'clients' && (
            <div role="region" aria-label="Client value calculator">
              <h2 style={{ marginBottom: 8 }}>
                {isAr
                  ? 'كم يكلّفك مشروعك القادم فعلياً؟'
                  : 'What Is Your Next Project Really Costing You?'}
              </h2>
              <p style={{ color: 'var(--soft)', fontSize: 18, marginBottom: 34 }}>
                {isAr ? 'ثلاثة أسئلة. نطاق واحد واضح.' : 'Three questions. One clear range.'}
              </p>
              <ProtoClientCalculator ctaHref="/for-clients#form" showConceptGate />
            </div>
          )}

          {tab === 'consultants' && (
            <div role="region" aria-label="Consultant value calculator">
              <h2 style={{ marginBottom: 8 }}>
                {isAr
                  ? 'ماذا يمكن أن تحقق لك خبرتك؟'
                  : 'What Could Your Experience Earn You?'}
              </h2>
              <p style={{ color: 'var(--soft)', fontSize: 18, marginBottom: 34 }}>
                {isAr
                  ? 'أربعة أسئلة. اطّلع على فرصتك الإضافية ومستوى البداية.'
                  : 'Four questions. See your upside and where you could start.'}
              </p>
              <ProtoConsultantCalculator ctaHref="/for-consultants#form" showConceptGate />
            </div>
          )}

          {tab === 'firms' && (
            <div role="region" aria-label="Consulting firm value calculator">
              <h2 style={{ marginBottom: 8 }}>
                {isAr
                  ? 'كم من الأعمال فاتت شركتك العام الماضي؟'
                  : 'How Much Work Did Your Firm Miss Last Year?'}
              </h2>
              <p style={{ color: 'var(--soft)', fontSize: 18, marginBottom: 34 }}>
                {isAr
                  ? 'أربعة أسئلة. اكتشف ما يمكنك استعادته.'
                  : 'Four questions. See what you could win back.'}
              </p>
              <ProtoFirmCalculator ctaHref="/for-consulting-firms#form" showConceptGate />
            </div>
          )}
        </div>
      </section>

      <ProtoFaq
        title={isAr ? 'أسئلة حول الحاسبات.' : 'Questions About the Calculators.'}
        items={faqs}
        paddingTop={0}
      />

      <section style={{ background: 'var(--dt)', color: 'var(--pa)', textAlign: 'center' }}>
        <div className="wrap">
          <h2 style={{ maxWidth: '18em', margin: '0 auto 32px' }}>
            {isAr ? 'غير متأكد أي مسار يناسبك؟' : 'Not Sure Which Fits You?'}
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
            <Link className="btn mint" href="/for-clients#form">
              {isAr ? 'ابحث عن خبير' : 'Find an Expert'}
            </Link>
            <Link className="btn line" href="/for-consultants#form">
              {isAr ? 'قدّم كمستشار' : 'Apply as a Consultant'}
            </Link>
            <Link className="btn line" href="/for-consulting-firms#form">
              {isAr ? 'سجّل شركتك' : 'Register Your Firm'}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
