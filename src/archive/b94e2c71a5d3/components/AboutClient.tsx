'use client';

import React from 'react';
import Link from 'next/link';
import { NineArcRiseMark } from './BrandMark';
import { HeroVideoSection } from './HeroVideoSection';
import { FaqSection } from './FaqSection';
import {
  ApertureImage,
  EditorialReveal,
} from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

export function AboutClient() {
  const { isAr } = useLanguage();

  return (
    <div className="fade-enter">
      <HeroVideoSection
        eyebrow={isAr ? 'عن OPTIMIQ CONSULTUS' : 'About OptimIQ Consultus'}
        headline={isAr ? 'صُممت لقرارات' : 'Built for Decisions'}
        headlineItalic={isAr ? 'تصنع الفارق.' : 'That Matter.'}
        sub={
          isAr
            ? 'اختيار الخبرة المناسبة لا يشكّل مشروعاً فحسب، بل يشكّل ما سيأتي بعده.'
            : 'Choosing the right expertise shapes more than a project. It shapes what comes next.'
        }
        primaryCta={{
          label: isAr ? 'اختر مسارك' : 'Find Your Path',
          href: '#about-doors',
        }}
        secondaryCta={{
          label: isAr ? 'تواصل معنا' : 'Contact Us',
          href: '/b94e2c71a5d3/contact',
        }}
        filmNumber={1}
        videoTitleEn="FILM 01 · OPTIMIQ IN 60 SECONDS"
        videoTitleAr="فيلم 01 · OPTIMIQ في 60 ثانية"
        duration="1:00"
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      {/* Our Story & Unframed Blueprint */}
      <section className="py-24 lg:py-32 surface-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          <EditorialReveal className="lg:col-span-6 space-y-7">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'قصتنا' : 'Our Story'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[3rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'الدليل قبل الانطباع،' : 'Proof before presentation,'}{' '}
              {!isAr && <em className="italic text-[#1E6C5D]">for everyone.</em>}
            </h2>
            <div className="space-y-4 text-[15px] sm:text-[16px] text-[#47615A] leading-[1.78] max-w-lg">
              <p>
                {isAr
                  ? 'في الخليج وخارجه، لا تزال قرارات اختيار المستشارين تعتمد على سيرة ذاتية، أو توصية، أو لقاء أول جيد.'
                  : 'Across the GCC and beyond, consultant decisions still rest on a CV, a referral or a good first meeting.'}
              </p>
              <p>
                {isAr
                  ? 'يخاطر العملاء مع أشخاص لا يعرفونهم جيداً، بينما يُغفَل محترفون متميزون وشركات متخصصة بسبب غياب اسم شهير.'
                  : 'Clients take real risks on people they barely know, while capable professionals and boutique firms are overlooked for lack of a famous name.'}
              </p>
              <p className="text-[#061A17] font-medium">
                {isAr
                  ? 'أسسنا OptimIQ Consultus ليكون الدليل قبل العرض، للجميع.'
                  : 'We built OptimIQ Consultus so that proof comes before presentation, for everyone.'}
              </p>
            </div>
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

      {/* Purpose: 3 Pillars (Blueprint p. 32) */}
      <section className="py-20 lg:py-24 bg-[#E6ECE9] border-t border-[#C6D4CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'غايتنا' : 'Our Purpose'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] font-normal text-[#061A17]">
              {isAr ? 'نستبدل التخمين بالدليل.' : 'We Replace Guesswork With Evidence.'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10 border-t border-[#B8C8C2] pt-10">
            {[
              {
                idx: '01',
                en: 'Trusted, not largest',
                ar: 'الأكثر موثوقية لا الأكبر حجماً',
                subEn: 'Not the biggest network. The one people trust without asking twice.',
                subAr: 'ليست الشبكة الأكبر، بل التي يثق بها الناس دون تردد.',
              },
              {
                idx: '02',
                en: 'Glocal by design',
                ar: 'محلي–عالمي بالتصميم',
                subEn: 'Genuine GCC and Saudi understanding, paired with international reach.',
                subAr: 'فهم حقيقي للخليج والسعودية مع امتداد وخبرة دولية.',
              },
              {
                idx: '03',
                en: 'Transparent',
                ar: 'شفافية تامة',
                subEn: 'Clear pricing, clear process and clear expectations, for both sides.',
                subAr: 'تسعير واضح، وعملية واضحة، وتوقعات واضحة لكلا الطرفين.',
              },
            ].map((p) => (
              <div key={p.idx} className="space-y-2.5">
                <span className="mono-label text-[10px] text-[#2E8C77]">{p.idx}</span>
                <h3 className="serif-brand text-2xl font-normal text-[#061A17]">
                  {isAr ? p.ar : p.en}
                </h3>
                <p className="text-[14px] text-[#47615A] leading-relaxed">
                  {isAr ? p.subAr : p.subEn}
                </p>
              </div>
            ))}
          </div>

          <p className="serif-brand italic text-2xl text-[#1E6C5D] pt-2">
            {isAr ? 'ابقَ فضولياً. اطلب الدليل دائماً.' : 'Stay curious. Ask for the evidence.'}
          </p>
        </div>
      </section>

      {/* Open Full-Bleed Obsidian Brand Manifesto Band */}
      <section className="surface-dark editorial-grid-dark relative overflow-hidden py-20 lg:py-24">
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
            <NineArcRiseMark className="w-40 h-40 sm:w-48 sm:h-48 opacity-20" />
          </div>
        </div>
      </section>

      {/* Three Doors routing section (Blueprint p. 33) */}
      <section id="about-doors" className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="mono-label text-[10px] text-[#1E6C5D]">
            {isAr ? 'اختر مسارك' : 'Three Doors'}
          </div>
          <div className="grid md:grid-cols-3 gap-10 border-t border-[#C6D4CE] pt-10">
            {[
              {
                idx: '01',
                title: isAr ? 'المؤسسات' : 'Organizations',
                cta: isAr ? 'ابحث عن خبيرك ←' : 'Find Your Expert →',
                href: '/b94e2c71a5d3/for-clients',
              },
              {
                idx: '02',
                title: isAr ? 'المستشارون والخبراء' : 'Consultants & Advisors',
                cta: isAr ? 'انضم إلى الشبكة ←' : 'Join the Network →',
                href: '/b94e2c71a5d3/for-consultants',
              },
              {
                idx: '03',
                title: isAr ? 'شركات الاستشارات' : 'Consulting Firms',
                cta: isAr ? 'شراكة مع شركتك ←' : 'Partner Your Firm →',
                href: '/b94e2c71a5d3/for-consulting-firms',
              },
            ].map((door) => (
              <Link key={door.idx} href={door.href} className="group space-y-3 block">
                <span className="mono-label text-[10px] text-[#2E8C77]">{door.idx}</span>
                <h3 className="serif-brand text-2xl sm:text-3xl font-normal text-[#061A17]">
                  {door.title}
                </h3>
                <span className="inline-block text-[13px] font-semibold text-[#061A17] border-b border-[#9FB5AD] group-hover:border-[#061A17] group-hover:text-[#1E6C5D] pb-1 transition-colors">
                  {door.cta}
                </span>
              </Link>
            ))}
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
            <Link href="/b94e2c71a5d3/for-clients" className="btn-mint rounded-[2px] px-7 py-3.5 text-[13px]">
              {isAr ? 'للعملاء' : 'For Clients'}
            </Link>
            <Link href="/b94e2c71a5d3/contact" className="btn-outline-mint rounded-[2px] px-7 py-3.5 text-[13px]">
              {isAr ? 'تواصل معنا' : 'Contact Us'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
