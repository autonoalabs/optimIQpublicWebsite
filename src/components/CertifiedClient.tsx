'use client';

import React from 'react';
import { HeroVideoSection } from './HeroVideoSection';
import { FaqSection } from './FaqSection';
import { useLanguage } from '@/context/LanguageContext';

export function CertifiedClient() {
  const { isAr } = useLanguage();

  return (
    <div className="fade-enter">
      <HeroVideoSection
        eyebrow={isAr ? 'اعتماد OPTIMIQ · المعيار التنفيذي' : 'OPTIMIQ CERTIFIED · THE STANDARD'}
        headline={isAr ? 'يُكتسَب بالإنجاز، ولا يُدَّعى.' : 'Earned, Not Claimed.'}
        sub={
          isAr
            ? 'لا يمكن شراؤه ولا يمكن تزييفه. يتم منح اعتماد OptimIQ فقط بعد اجتياز التقييم المستقل للمعرفة والسلوك ونتائج العملاء السابقين.'
            : 'It cannot be bought or faked. OptimIQ Certified is awarded only after independent validation of domain mastery, executive behaviour, and direct client outcome confirmation.'
        }
        primaryCta={{
          label: isAr ? 'تقدّم للاعتماد' : 'Apply for Certification',
          href: '/for-consultants#consultant-app-form',
        }}
        secondaryCta={{
          label: isAr ? 'وظّف خبيراً معتمداً' : 'Hire Certified Experts',
          href: '/for-clients',
        }}
        filmNumber={5}
        videoTitleEn="FILM 05 · OPTIMIQ CERTIFIED"
        videoTitleAr="فيلم 05 · اعتماد OPTIMIQ"
        duration="0:45"
      />

      <section className="py-20 surface-mist">
        <div className="max-w-6xl mx-auto px-4 space-y-10">
          <h2 className="serif-brand text-3xl font-bold text-[#0C2E2A] text-center">
            {isAr ? 'مستويات الاعتماد الأربعة' : 'Four Certified Practitioner Tiers'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                tier: 'Associate',
                yrs: '0–5 Years',
                desc: isAr ? 'ممارس صاعد بسجل مشاريع موثّق.' : 'Rising specialist with verified delivery.',
              },
              {
                tier: 'Professional',
                yrs: '5–10 Years',
                desc: isAr ? 'قائد مسار مستقل في المشاريع المؤسسية.' : 'Independent workstream lead on enterprise mandates.',
              },
              {
                tier: 'Senior Practitioner',
                yrs: '10–15 Years',
                desc: isAr ? 'خبير قيادي في التحول وبرامج PMO.' : 'Seasoned lead across transformation & PMO delivery.',
              },
              {
                tier: 'Principal',
                yrs: '15+ Years',
                desc: isAr ? 'مستشار مجالس إدارة واستراتيجيات وطنية.' : 'Board-level & national programme executive advisor.',
              },
            ].map((t) => (
              <div key={t.tier} className="bg-[#F4FBF9] p-6 rounded-3xl border border-[#2E8C77]/40 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2E8C77]">{t.yrs}</div>
                <h3 className="serif-brand text-xl font-bold text-[#0C2E2A]">{t.tier}</h3>
                <p className="text-xs text-[#144D43] leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection pageKey="certified" surfaceClass="surface-paper" />
    </div>
  );
}
