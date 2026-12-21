'use client';

import React from 'react';
import Link from 'next/link';
import { NineArcRiseMark } from './BrandMark';
import { HeroVideoSection } from './HeroVideoSection';
import { FaqSection } from './FaqSection';
import { useLanguage } from '@/context/LanguageContext';

export function AboutClient() {
  const { isAr } = useLanguage();

  return (
    <div className="fade-enter">
      <HeroVideoSection
        eyebrow={isAr ? 'عن OPTIMIQ CONSULTUS' : 'ABOUT OPTIMIQ CONSULTUS'}
        headline={
          isAr
            ? 'نبني معياراً جديداً للثقة في الاستشارات العالمية.'
            : 'Building a New Standard of Trust in Global Advisory.'
        }
        sub={
          isAr
            ? 'تأسست OptimIQ Consultus لتجاوز الضجيج التسويقي والسير الذاتية المنمقة، وربط المؤسسات في الخليج والعالم بخبراء أثبتوا نتائجهم فعلياً.'
            : 'OptimIQ Consultus was founded to replace logo-driven guesswork with verified delivery proof — connecting GCC and global organizations directly with proven practitioners.'
        }
        primaryCta={{
          label: isAr ? 'للعملاء' : 'For Clients',
          href: '/for-clients',
        }}
        secondaryCta={{
          label: isAr ? 'تواصل معنا' : 'Contact Us',
          href: '/contact',
        }}
        filmNumber={5}
        videoTitleEn="FILM 05 · ABOUT OPTIMIQ CONSULTUS"
        videoTitleAr="الفيلم 05 · عن OPTIMIQ CONSULTUS"
      />

      <section className="py-20 surface-paper hairline-bottom">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h2 className="serif-brand text-3xl font-bold text-[#0C2E2A]">
              {isAr ? 'شعارنا: Nine Arc Rise' : 'The Nine Arc Rise Identity'}
            </h2>
            <p className="text-sm text-[#144D43] leading-relaxed">
              {isAr
                ? 'تمثل النقاط التسع في شعارنا مجالات الممارسة التسعة، بينما ترمز الأعمدة الخمسة الصاعدة إلى التقدم المستمر القائم على النتائج الموثّقة.'
                : 'Our Nine Arc Rise mark represents the nine core practice domains surrounding five rising bars of verified execution and measurable impact.'}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-3.5 py-1.5 rounded-full bg-[#DFEFEA] text-xs font-bold text-[#0C2E2A]">
                India
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#DFEFEA] text-xs font-bold text-[#0C2E2A]">
                UAE
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#DFEFEA] text-xs font-bold text-[#0C2E2A]">
                Saudi Arabia
              </span>
            </div>
          </div>

          <div className="surface-dark rounded-3xl p-8 border border-[#2E8C77] shadow-2xl space-y-6">
            <div className="flex items-center gap-4">
              <NineArcRiseMark className="w-14 h-14 flex-shrink-0" />
              <div>
                <div className="serif-brand text-2xl font-bold text-[#F4FBF9]">
                  Optim<span className="text-[#7BD5C2]">IQ</span> Consultus
                </div>
                <div className="text-[10px] uppercase tracking-[0.14em] text-[#9FE7D6] mt-1">
                  {isAr
                    ? 'خبرة عالمية | تأثير مترابط | نتائج مُثبتة'
                    : 'Global Expertise | Connected Impact | Optimized Results'}
                </div>
              </div>
            </div>
            <div className="border-t border-[#2E8C77]/40 pt-4 text-xs text-[#DFEFEA] space-y-1.5">
              <div>Solutions@optimiqconsultus.com</div>
              <div>Joinus@optimiqconsultus.com</div>
              <div className="text-[#7BD5C2] font-bold pt-1">optimiqconsultus.com</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection pageKey="about" surfaceClass="surface-mist" />

      <section className="py-16 surface-paper text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-5">
          <h2 className="serif-brand text-3xl font-bold text-[#0C2E2A]">
            {isAr ? 'هل أنت مستعد للبدء؟' : 'Ready to Work With Proven Experts?'}
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/for-clients" className="btn-deep-teal px-7 py-3.5 rounded-xl text-sm">
              {isAr ? 'للعملاء' : 'For Clients'}
            </Link>
            <Link href="/contact" className="btn-outline-teal px-7 py-3.5 rounded-xl text-sm">
              {isAr ? 'تواصل معنا' : 'Contact Us'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
