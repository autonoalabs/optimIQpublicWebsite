'use client';

import React from 'react';
import Link from 'next/link';
import { NineArcRiseMark } from './BrandMark';
import { HeroVideoSection } from './HeroVideoSection';
import { FaqSection } from './FaqSection';
import {
  AmbientSpotlight,
  ApertureImage,
  EditorialReveal,
  NineArcBlueprint,
} from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

export function AboutClient() {
  const { isAr } = useLanguage();

  return (
    <div className="fade-enter">
      <HeroVideoSection
        eyebrow={isAr ? 'عن OPTIMIQ CONSULTUS' : 'About OptimIQ Consultus'}
        headline={
          isAr
            ? 'نبني معياراً جديداً للثقة في الاستشارات العالمية.'
            : 'Building a new standard'
        }
        headlineItalic={!isAr ? 'of advisory trust.' : undefined}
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
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      {/* Open Identity & Unframed Blueprint */}
      <section className="py-24 lg:py-32 surface-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          <EditorialReveal className="lg:col-span-6 space-y-7">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'الهوية المعمارية' : 'Institutional Identity'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[3rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'شعارنا: Nine Arc Rise' : 'The Nine Arc Rise'}{' '}
              {!isAr && <em className="italic text-[#1E6C5D]">mark.</em>}
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#47615A] leading-[1.78] max-w-lg">
              {isAr
                ? 'تمثل النقاط التسع في شعارنا مجالات الممارسة التسعة، بينما ترمز الأعمدة الخمسة الصاعدة إلى التقدم المستمر القائم على النتائج الموثّقة.'
                : 'Our Nine Arc Rise emblem unites nine core advisory domains around five rising bars representing continuous, independently verified execution and measurable impact.'}
            </p>
            <div className="pt-5 border-t border-[#C6D4CE] flex flex-wrap gap-5 mono-label text-[10px] text-[#061A17]">
              <span>{isAr ? 'الهند' : 'India'}</span>
              <span className="text-[#2E8C77]">·</span>
              <span>{isAr ? 'الإمارات' : 'UAE'}</span>
              <span className="text-[#2E8C77]">·</span>
              <span>{isAr ? 'المملكة العربية السعودية' : 'Saudi Arabia'}</span>
            </div>
          </EditorialReveal>

          <div className="lg:col-span-6">
            <ApertureImage
              src="/images/hero/hero-2-clients.jpg"
              alt={isAr ? 'أفق مدينة حديثة يرمز لنطاق أعمالنا العالمية' : 'Global metropolitan skyline at dusk'}
              aspectClass="aspect-[4/3]"
              imgClassName="contrast-[1.08] saturate-[0.52] brightness-[0.8]"
            />
          </div>
        </div>
      </section>

      {/* Open Full-Bleed Obsidian Brand Manifesto Band */}
      <section className="surface-dark editorial-grid-dark relative overflow-hidden py-20 lg:py-24">
        <AmbientSpotlight size={560} color="rgba(123, 213, 194, 0.1)" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-4">
              <NineArcRiseMark className="w-12 h-12 flex-shrink-0" />
              <div>
                <div className="serif-brand text-3xl sm:text-4xl font-normal text-[#F5F7F5]">
                  Optim<span className="text-[#7BD5C2] italic">IQ</span> Consultus
                </div>
                <div className="mono-label text-[9px] text-[#9EB9B0] mt-1">
                  {isAr
                    ? 'خبرة عالمية · تأثير مترابط · نتائج مُثبتة'
                    : 'Global Expertise · Connected Impact · Optimized Results'}
                </div>
              </div>
            </div>
            <div className="border-t border-[#7BD5C2]/20 pt-6 flex flex-wrap gap-10 text-[13px] text-[#C6DCD5]">
              <div className="space-y-1">
                <div className="mono-label text-[9px] text-[#7BD5C2]">
                  {isAr ? 'للعملاء' : 'Client Desk'}
                </div>
                <div dir="ltr">Solutions@optimiqconsultus.com</div>
              </div>
              <div className="space-y-1">
                <div className="mono-label text-[9px] text-[#7BD5C2]">
                  {isAr ? 'للخبراء' : 'Talent Desk'}
                </div>
                <div dir="ltr">Joinus@optimiqconsultus.com</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <NineArcBlueprint className="w-52 h-52 sm:w-60 sm:h-60" />
          </div>
        </div>
      </section>

      <FaqSection pageKey="about" surfaceClass="bg-[#E6ECE9]" />

      <section className="py-24 surface-dark text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <h2 className="serif-brand text-3xl sm:text-5xl font-normal text-[#F5F7F5]">
            {isAr ? 'هل أنت مستعد للبدء؟' : 'Ready to work with'}{' '}
            {!isAr && <em className="italic text-[#9FE7D6]">proven experts?</em>}
          </h2>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/for-clients" className="btn-mint rounded-[2px] px-7 py-3.5 text-[13px]">
              {isAr ? 'للعملاء' : 'For Clients'}
            </Link>
            <Link href="/contact" className="btn-outline-mint rounded-[2px] px-7 py-3.5 text-[13px]">
              {isAr ? 'تواصل معنا' : 'Contact Us'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
