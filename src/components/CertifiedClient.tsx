'use client';

import React from 'react';
import Link from 'next/link';
import { NineArcRiseMark } from './BrandMark';
import { FilmPlayer } from './FilmPlayer';
import { useLanguage } from '@/context/LanguageContext';

export function CertifiedClient() {
  const { isAr } = useLanguage();

  return (
    <div className="fade-enter">
      <section className="surface-dark py-16 lg:py-24 hairline-bottom">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#7BD5C2]">
              {isAr ? 'اعتماد OPTIMIQ · المعيار التنفيذي' : 'OPTIMIQ CERTIFIED · THE STANDARD'}
            </div>
            <h1 className="serif-brand text-4xl sm:text-5xl font-bold text-[#F4FBF9]">
              {isAr ? 'يُكتسَب بالإنجاز، ولا يُدَّعى.' : 'Earned, Not Claimed.'}
            </h1>
            <p className="text-base sm:text-lg text-[#DFEFEA] max-w-xl leading-relaxed">
              {isAr
                ? 'لا يمكن شراؤه ولا يمكن تزييفه. يتم منح اعتماد OptimIQ فقط بعد اجتياز التقييم المستقل للمعرفة والسلوك ونتائج العملاء السابقين.'
                : 'It cannot be bought or faked. OptimIQ Certified is awarded only after independent validation of domain mastery, executive behaviour, and direct client outcome confirmation.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/for-consultants#consultant-app-form" className="btn-mint px-7 py-3.5 rounded-xl text-sm">
                {isAr ? 'تقدّم للاعتماد' : 'Apply for Certification'}
              </Link>
              <Link href="/for-clients" className="btn-outline-mint px-6 py-3.5 rounded-xl text-sm">
                {isAr ? 'وظّف خبيراً معتمداً' : 'Hire Certified Experts'}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-64 h-64 rounded-full bg-[#123B34] border-2 border-[#7BD5C2] flex flex-col items-center justify-center p-8 text-center shadow-2xl relative">
              <div className="w-24 h-24 mb-3">
                <NineArcRiseMark className="w-full h-full" />
              </div>
              <div className="serif-brand text-xl font-bold text-[#F4FBF9]">OptimIQ Certified</div>
              <div className="text-[10px] uppercase tracking-[0.14em] text-[#7BD5C2] mt-1 leading-snug">
                {isAr
                  ? 'خبرة عالمية | تأثير مترابط | نتائج مُثبتة'
                  : 'Global Expertise | Connected Impact | Optimized Results'}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 surface-paper hairline-bottom">
        <div className="max-w-5xl mx-auto px-4 space-y-6">
          <div className="text-center space-y-2">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#2E8C77]">
              {isAr ? 'فيلم الاعتماد' : 'CERTIFICATION FILM'}
            </div>
            <h2 className="serif-brand text-3xl font-bold text-[#0C2E2A]">
              {isAr ? 'لا يحصل الجميع على هذا الاعتماد' : 'Not Everyone Gets This'}
            </h2>
          </div>
          <FilmPlayer
            filmNumber={5}
            titleEn="FILM 05 · OPTIMIQ CERTIFIED"
            titleAr="فيلم 05 · اعتماد OPTIMIQ"
            duration="0:45"
          />
        </div>
      </section>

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
    </div>
  );
}
