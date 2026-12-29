'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { SITE_CONFIG } from '@/config/siteConfig';

export function PrivacyPolicyView() {
  const { isAr } = useLanguage();

  return (
    <section style={{ padding: '72px 0 96px' }}>
      <div className="wrap" style={{ maxWidth: 820, display: 'grid', gap: 24 }}>
        <div>
          <p style={{ color: 'var(--acc)', fontWeight: 600, fontSize: 15, marginBottom: 10 }}>
            {isAr ? 'قانوني · مسودة مبدئية' : 'Legal · Draft Notice'}
          </p>
          <h1 style={{ fontSize: 'clamp(32px, 4vw, 44px)', marginBottom: 12 }}>
            {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
          </h1>
          <p style={{ color: 'var(--soft)', fontSize: 17 }}>
            {isAr
              ? 'هذه الصفحة مسودة تمهيدية لحين اعتماد النص القانوني النهائي من المستشار القانوني لـ OptimIQ Consultus.'
              : 'This page is an interim placeholder pending final approved legal copy from OptimIQ Consultus counsel.'}
          </p>
        </div>

        <div
          style={{
            background: 'var(--card)',
            border: '1px solid var(--line)',
            borderRadius: 20,
            padding: 32,
            display: 'grid',
            gap: 20,
            lineHeight: 1.65,
          }}
        >
          <div>
            <h2 style={{ fontSize: 21, marginBottom: 8 }}>
              {isAr ? 'البيانات التي نجمعها' : 'Information we collect'}
            </h2>
            <p style={{ color: 'var(--soft)' }}>
              {isAr
                ? 'نجمع فقط المعلومات التي تشاركها طوعاً عند تعبئة نماذج العملاء أو المستشارين أو الشركات أو التواصل، وتُستخدم نتائج حاسبات القيمة داخل النموذج فقط إذا اخترت تضمينها.'
                : 'We collect only the details you choose to submit through our client, consultant, consulting firm or contact forms. Calculator inputs are processed solely to return illustrative ranges and are never linked to a submission unless you tick “Include my estimate”.'}
            </p>
          </div>
          <div>
            <h2 style={{ fontSize: 21, marginBottom: 8 }}>
              {isAr ? 'كيف نستخدم بياناتك' : 'How we use your details'}
            </h2>
            <p style={{ color: 'var(--soft)' }}>
              {isAr
                ? 'تُستخدم بياناتك للرد على استفسارك وتقييم طلبك ومطابقته مع الفرص المناسبة فقط، وتبقى ملفات الممارسين خاصة حتى تتوافر فرصة متوافقة.'
                : 'We use your details exclusively to respond to enquiries, coordinate onboarding and evaluate relevant mandates. Practitioner profiles stay private until a specific project matches.'}
            </p>
          </div>
          <div>
            <h2 style={{ fontSize: 21, marginBottom: 8 }}>
              {isAr ? 'تواصل بخصوص الخصوصية' : 'Privacy enquiries'}
            </h2>
            <p style={{ color: 'var(--soft)' }}>
              {isAr
                ? `لأي طلب متعلق ببياناتك الشخصية تواصل معنا عبر `
                : 'For any request regarding your personal data, contact '}
              <a href={`mailto:${SITE_CONFIG.clientsEmail}`} style={{ color: 'var(--acc)', fontWeight: 600 }}>
                {SITE_CONFIG.clientsEmail}
              </a>
              .
            </p>
          </div>
        </div>

        <div>
          <Link className="btn out" href="/contact">
            {isAr ? 'العودة إلى صفحة التواصل' : 'Back to Contact'}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function TermsView() {
  const { isAr } = useLanguage();

  return (
    <section style={{ padding: '72px 0 96px' }}>
      <div className="wrap" style={{ maxWidth: 820, display: 'grid', gap: 24 }}>
        <div>
          <p style={{ color: 'var(--acc)', fontWeight: 600, fontSize: 15, marginBottom: 10 }}>
            {isAr ? 'قانوني · مسودة مبدئية' : 'Legal · Draft Notice'}
          </p>
          <h1 style={{ fontSize: 'clamp(32px, 4vw, 44px)', marginBottom: 12 }}>
            {isAr ? 'الشروط والأحكام' : 'Terms of Use'}
          </h1>
          <p style={{ color: 'var(--soft)', fontSize: 17 }}>
            {isAr
              ? 'هذه الصفحة مسودة تمهيدية لحين اعتماد النص القانوني النهائي من المستشار القانوني لـ OptimIQ Consultus.'
              : 'This page is an interim placeholder pending final approved legal copy from OptimIQ Consultus counsel.'}
          </p>
        </div>

        <div
          style={{
            background: 'var(--card)',
            border: '1px solid var(--line)',
            borderRadius: 20,
            padding: 32,
            display: 'grid',
            gap: 20,
            lineHeight: 1.65,
          }}
        >
          <div>
            <h2 style={{ fontSize: 21, marginBottom: 8 }}>
              {isAr ? 'طبيعة الموقع' : 'Website information & calculators'}
            </h2>
            <p style={{ color: 'var(--soft)' }}>
              {isAr
                ? 'المحتوى والنطاقات المعروضة في حاسبات القيمة استرشادية فقط ولا تشكّل عرضاً تعاقدياً ملزماً أو ضماناً للنتائج.'
                : 'Website content and Value Calculator ranges are illustrative benchmarks only and do not constitute a binding quote, contract or guarantee.'}
            </p>
          </div>
          <div>
            <h2 style={{ fontSize: 21, marginBottom: 8 }}>
              {isAr ? 'حماية المنهجية' : 'Intellectual property & confidentiality'}
            </h2>
            <p style={{ color: 'var(--soft)' }}>
              {isAr
                ? 'تُعد منهجية التقييم ومعايير OptimIQ Certified وعلامتها التجارية ملكية فكرية خاصة بـ OptimIQ Consultus.'
                : 'The OptimIQ Consultus brand, evaluation methodology and OptimIQ Certified standard remain the confidential intellectual property of OptimIQ Consultus.'}
            </p>
          </div>
          <div>
            <h2 style={{ fontSize: 21, marginBottom: 8 }}>
              {isAr ? 'للاستفسار' : 'Contact'}
            </h2>
            <p style={{ color: 'var(--soft)' }}>
              <a href={`mailto:${SITE_CONFIG.clientsEmail}`} style={{ color: 'var(--acc)', fontWeight: 600 }}>
                {SITE_CONFIG.clientsEmail}
              </a>
            </p>
          </div>
        </div>

        <div>
          <Link className="btn out" href="/">
            {isAr ? 'العودة إلى الرئيسية' : 'Back to Home'}
          </Link>
        </div>
      </div>
    </section>
  );
}
