'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { SITE_CONFIG } from '@/config/siteConfig';

export function PrivacyPolicyView() {
  const { isAr } = useLanguage();

  return (
    <section className="py-20 lg:py-28 surface-paper">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-3 pb-6 border-b border-[#061A17]">
          <div className="flex items-center gap-3">
            <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
              {isAr ? 'قانوني · مسودة مبدئية' : 'Legal · Draft Notice'}
            </span>
          </div>
          <h1 className="serif-brand text-4xl sm:text-5xl font-normal text-[#061A17]">
            {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
          </h1>
          <p className="text-[17.5px] text-[#47615A]">
            {isAr
              ? 'هذه الصفحة مسودة تمهيدية لحين اعتماد النص القانوني النهائي من المستشار القانوني لـ OptimIQ Consultus.'
              : 'This page is an interim placeholder pending final approved legal copy from OptimIQ Consultus counsel.'}
          </p>
        </div>

        <div className="divide-y divide-[#C6D4CE] border-b border-[#C6D4CE]">
          <div className="py-6 space-y-2">
            <h2 className="serif-brand text-2xl font-normal text-[#061A17]">
              {isAr ? 'البيانات التي نجمعها' : 'Information we collect'}
            </h2>
            <p className="text-[16.5px] text-[#47615A] leading-relaxed">
              {isAr
                ? 'نجمع فقط المعلومات التي تشاركها طوعاً عند تعبئة نماذج العملاء أو المستشارين أو الشركات أو التواصل، وتُستخدم نتائج حاسبات القيمة داخل النموذج فقط إذا اخترت تضمينها.'
                : 'We collect only the details you choose to submit through our client, consultant, consulting firm or contact forms. Calculator inputs are processed solely to return illustrative ranges and are never linked to a submission unless you tick “Include my estimate”.'}
            </p>
          </div>
          <div className="py-6 space-y-2">
            <h2 className="serif-brand text-2xl font-normal text-[#061A17]">
              {isAr ? 'كيف نستخدم بياناتك' : 'How we use your details'}
            </h2>
            <p className="text-[16.5px] text-[#47615A] leading-relaxed">
              {isAr
                ? 'تُستخدم بياناتك للرد على استفسارك وتقييم طلبك ومطابقته مع الفرص المناسبة فقط، وتبقى ملفات الممارسين خاصة حتى تتوافر فرصة متوافقة.'
                : 'We use your details exclusively to respond to enquiries, coordinate onboarding and evaluate relevant mandates. Practitioner profiles stay private until a specific project matches.'}
            </p>
          </div>
          <div className="py-6 space-y-2">
            <h2 className="serif-brand text-2xl font-normal text-[#061A17]">
              {isAr ? 'تواصل بخصوص الخصوصية' : 'Privacy enquiries'}
            </h2>
            <p className="text-[16.5px] text-[#47615A] leading-relaxed">
              {isAr
                ? 'لأي طلب متعلق ببياناتك الشخصية تواصل معنا عبر '
                : 'For any request regarding your personal data, contact '}
              <a
                href={`mailto:${SITE_CONFIG.clientsEmail}`}
                className="text-[#1E6C5D] font-semibold underline underline-offset-4"
              >
                {SITE_CONFIG.clientsEmail}
              </a>
              .
            </p>
          </div>
        </div>

        <Link className="btn-outline-teal rounded-[2px] px-6 py-3 text-[16px] inline-flex items-center" href="/contact">
          {isAr ? 'العودة إلى صفحة التواصل' : 'Back to Contact'}
        </Link>
      </div>
    </section>
  );
}

export function TermsView() {
  const { isAr } = useLanguage();

  return (
    <section className="py-20 lg:py-28 surface-paper">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-3 pb-6 border-b border-[#061A17]">
          <div className="flex items-center gap-3">
            <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
              {isAr ? 'قانوني · مسودة مبدئية' : 'Legal · Draft Notice'}
            </span>
          </div>
          <h1 className="serif-brand text-4xl sm:text-5xl font-normal text-[#061A17]">
            {isAr ? 'الشروط والأحكام' : 'Terms of Use'}
          </h1>
          <p className="text-[17.5px] text-[#47615A]">
            {isAr
              ? 'هذه الصفحة مسودة تمهيدية لحين اعتماد النص القانوني النهائي من المستشار القانوني لـ OptimIQ Consultus.'
              : 'This page is an interim placeholder pending final approved legal copy from OptimIQ Consultus counsel.'}
          </p>
        </div>

        <div className="divide-y divide-[#C6D4CE] border-b border-[#C6D4CE]">
          <div className="py-6 space-y-2">
            <h2 className="serif-brand text-2xl font-normal text-[#061A17]">
              {isAr ? 'طبيعة الموقع' : 'Website information & calculators'}
            </h2>
            <p className="text-[16.5px] text-[#47615A] leading-relaxed">
              {isAr
                ? 'المحتوى والنطاقات المعروضة في حاسبات القيمة استرشادية فقط ولا تشكّل عرضاً تعاقدياً ملزماً أو ضماناً للنتائج.'
                : 'Website content and Value Calculator ranges are illustrative benchmarks only and do not constitute a binding quote, contract or guarantee.'}
            </p>
          </div>
          <div className="py-6 space-y-2">
            <h2 className="serif-brand text-2xl font-normal text-[#061A17]">
              {isAr ? 'حماية المنهجية' : 'Intellectual property & confidentiality'}
            </h2>
            <p className="text-[16.5px] text-[#47615A] leading-relaxed">
              {isAr
                ? 'تُعد منهجية التقييم ومعايير OptimIQ Certified وعلامتها التجارية ملكية فكرية خاصة بـ OptimIQ Consultus.'
                : 'The OptimIQ Consultus brand, evaluation methodology and OptimIQ Certified standard remain the confidential intellectual property of OptimIQ Consultus.'}
            </p>
          </div>
          <div className="py-6 space-y-2">
            <h2 className="serif-brand text-2xl font-normal text-[#061A17]">
              {isAr ? 'للاستفسار' : 'Contact'}
            </h2>
            <p className="text-[16.5px] text-[#47615A] leading-relaxed">
              <a
                href={`mailto:${SITE_CONFIG.clientsEmail}`}
                className="text-[#1E6C5D] font-semibold underline underline-offset-4"
              >
                {SITE_CONFIG.clientsEmail}
              </a>
            </p>
          </div>
        </div>

        <Link className="btn-outline-teal rounded-[2px] px-6 py-3 text-[16px] inline-flex items-center" href="/">
          {isAr ? 'العودة إلى الرئيسية' : 'Back to Home'}
        </Link>
      </div>
    </section>
  );
}
