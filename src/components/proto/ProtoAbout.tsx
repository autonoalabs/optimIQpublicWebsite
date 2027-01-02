'use client';

import React from 'react';
import Link from 'next/link';
import { BrandTagline, BrandWordmark, NineArcRiseMark } from '@/components/BrandMark';
import {
  ApertureImage,
  EditorialReveal,
} from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import { SITE_CONFIG } from '@/config/siteConfig';
import { ProtoHeroSlider } from './ProtoHeroSlider';
import { ProtoFilmBand } from './ProtoFilmBand';
import { ProtoFaq } from './ProtoFaq';

export function ProtoAbout() {
  const { isAr } = useLanguage();

  const values = [
    {
      idx: '01',
      en: 'Trusted, not largest',
      ar: 'موثوق، لا الأكبر حجماً',
      subEn: 'Not the biggest network. The one people trust without asking twice.',
      subAr: 'لا نسعى لنكون أكبر شبكة، بل الشبكة التي يثق بها القادة من دون تردد.',
    },
    {
      idx: '02',
      en: 'Local and global',
      ar: 'محلي وعالمي',
      subEn: 'Genuine GCC and Saudi understanding, with international reach.',
      subAr: 'فهم حقيقي لسوق الخليج والسعودية، مع وصول مباشر لخبراء عالميين.',
    },
    {
      idx: '03',
      en: 'Transparent',
      ar: 'شفاف',
      subEn: 'Clear pricing, clear process and clear expectations, for both sides.',
      subAr: 'تسعير واضح وخطوات واضحة وتوقعات محددة للطرفين.',
    },
  ];

  // 28 Dec 2026 spec: Four role-only leadership groups, NO personal names.
  const leadershipRoles = [
    {
      code: 'FL',
      roleEn: 'Founding Leadership',
      roleAr: 'القيادة التأسيسية',
      descEn:
        'Decades of advisory, capability-building and executive hiring leadership across India and the GCC.',
      descAr:
        'عقود من الخبرة في الاستشارات وبناء القدرات واستقطاب القيادات عبر الهند ودول الخليج.',
    },
    {
      code: 'SA',
      roleEn: 'Strategic Advisors',
      roleAr: 'المستشارون الاستراتيجيون',
      descEn:
        'Board-level counsel guiding governance, GCC market growth and institutional partnerships.',
      descAr:
        'توجيه على مستوى مجالس الإدارة لدعم الحوكمة والنمو في الخليج والشراكات المؤسسية.',
    },
    {
      code: 'IV',
      roleEn: 'Industry Veterans',
      roleAr: 'خبراء القطاعات',
      descEn:
        'Sector practitioners who benchmark real capability across our nine core advisory areas.',
      descAr:
        'ممارسون متمرّسون يقيّمون القدرة الفعلية عبر مجالاتنا الاستشارية التسعة.',
    },
    {
      code: 'DL',
      roleEn: 'Delivery Leadership',
      roleAr: 'قيادة التنفيذ',
      descEn:
        'Dedicated engagement directors ensuring every mandate runs smoothly from match to outcome.',
      descAr:
        'مديرو تنفيذ مخصّصون يضمنون سير كل مشروع بسلاسة من المطابقة حتى تحقق النتائج.',
    },
  ];

  const faqs = [
    {
      q: isAr ? 'ماذا يعني شعار Nine Arc Rise؟' : 'What does the Nine Arc Rise logo mean?',
      a: isAr
        ? 'تمثل النقاط التسع مجالات خبرتنا التسعة، وتمثل الأعمدة المتصاعدة التقدّم المبني على نتائج مُثبَتة.'
        : 'The nine dots stand for our nine areas of expertise; the rising bars represent progress built on proven results.',
    },
    {
      q: isAr ? 'أين تعمل OptimIQ Consultus؟' : 'Where does OptimIQ Consultus operate?',
      a: isAr
        ? 'نخدم العملاء في المملكة العربية السعودية والإمارات ودول الخليج، بفرق في الهند والإمارات والسعودية.'
        : 'We work with clients in Saudi Arabia, the UAE and the wider GCC, with teams in India, the UAE and Saudi Arabia.',
    },
    {
      q: isAr
        ? 'ماذا تعني عبارة Global Expertise | Connected Impact | Optimized Results.؟'
        : 'What does “Global Expertise | Connected Impact | Optimized Results.” mean?',
      a: isAr
        ? 'خبراء من أي مكان، متصلون بالمشاريع التي تحتاج إليهم، ويُقيَّمون على النتائج التي يحققونها.'
        : 'Experts from anywhere, connected to the projects that need them, judged on the results they deliver.',
    },
    {
      q: isAr ? 'كيف يمكنني التواصل مع فريق القيادة أو الشراكات؟' : 'How can I reach the leadership or partnerships team?',
      a: isAr
        ? `استخدم صفحة تواصل معنا أو راسلنا عبر ${SITE_CONFIG.clientsEmail}.`
        : `Use the Contact page, or email ${SITE_CONFIG.clientsEmail}.`,
    },
  ];

  return (
    <div className="fade-enter">
      <ProtoHeroSlider
        slides={[
          {
            eye: isAr ? 'عن OptimIQ Consultus' : 'About OptimIQ Consultus',
            h: isAr ? 'بُنيت للقرارات' : 'Built for Decisions',
            hItalic: isAr ? 'التي تصنع الفارق.' : 'That Matter.',
            p: isAr
              ? 'الخبير المناسب يصنع شكل المرحلة القادمة.'
              : 'The right expert shapes what comes next.',
            cta: isAr ? 'اختر مسارك' : 'Find Your Path',
            href: '#about-doors',
          },
        ]}
        filmLabelEn="OPTIMIQ IN 90 SECONDS"
        filmLabelAr="OptimIQ في 90 ثانية"
        filmDuration="1:30"
        filmDialogTitle="Corporate Film 1 · Proven, Not Polished · 90 sec"
        filmSrc="/prototype/film.mp4"
        backgroundImage="/images/hero/hero-4-firms.jpg"
      />

      {/* Our Story & Unframed Architectural Photo */}
      <section className="py-24 lg:py-32 surface-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          <EditorialReveal className="lg:col-span-6 space-y-7">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'قصتنا' : 'Our Story'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[3rem] leading-[1.06] font-normal text-[#061A17]">
              {isAr ? 'قصتنا.' : 'Our'}{' '}
              {!isAr && <em className="italic text-[#1E6C5D]">Story.</em>}
            </h2>
            <div className="space-y-4 text-[16.5px] sm:text-[18px] text-[#47615A] leading-[1.78] max-w-lg">
              <p>
                {isAr
                  ? 'في الخليج وخارجه، لا تزال قرارات اختيار المستشارين تعتمد على سيرة ذاتية أو توصية أو اجتماع أول مريح.'
                  : 'Across the GCC and beyond, consultant decisions still rest on a CV, a referral or a good first meeting.'}
              </p>
              <p>
                {isAr
                  ? 'يتحمّل العملاء مخاطر حقيقية مع أشخاص بالكاد يعرفونهم، بينما يُتجاهل محترفون أكفاء وشركات متخصصة لغياب اسم شهير.'
                  : 'Clients take real risks on people they barely know, while capable professionals and boutique firms are overlooked for lack of a famous name.'}
              </p>
              <p className="text-[#061A17] font-medium">
                {isAr
                  ? 'بنينا OptimIQ Consultus ليكون الإثبات أولاً — للجميع.'
                  : 'We built OptimIQ Consultus so proof comes first, for everyone.'}
              </p>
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

      {/* 3. Standalone Brand Film (90 sec) */}
      <ProtoFilmBand
        id="film"
        layout="wide"
        tone="dark"
        eyebrow={isAr ? 'الفيلم المؤسسي 1 · 1:30' : 'Corporate Film 1 · 1:30'}
        title={isAr ? 'OptimIQ في' : 'OptimIQ in'}
        titleItalic={isAr ? '90 ثانية.' : '90 Seconds.'}
        cardTitle={isAr ? 'مُثبَتٌ بالإنجاز، لا بالمظهر' : 'Proven, Not Polished'}
        duration="1:30"
        dialogTitle="Corporate Film 1 · Proven, Not Polished · 90 sec"
        filmSrc="/prototype/film.mp4"
      />

      {/* Purpose — 3 Open Pillars */}
      <section className="py-20 lg:py-24 bg-[#E6ECE9] border-t border-b border-[#C6D4CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'غايتنا' : 'Our Purpose'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] font-normal text-[#061A17]">
              {isAr ? 'نستبدل التخمين بالأدلة.' : 'We Replace Guesswork With Evidence.'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10 border-t border-[#B8C8C2] pt-10">
            {values.map((p) => (
              <div key={p.idx} className="space-y-2.5">
                <span className="mono-label text-[14px] text-[#2E8C77]">{p.idx}</span>
                <h3 className="serif-brand text-2xl font-normal text-[#061A17]">
                  {isAr ? p.ar : p.en}
                </h3>
                <p className="text-[17.5px] text-[#47615A] leading-relaxed">
                  {isAr ? p.subAr : p.subEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership — 4 Role-Only Groups (NO personal names) */}
      <section id="leadership" className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
                {isAr ? 'القيادة' : 'Leadership'}
              </span>
            </div>
            <h2 className="serif-brand text-3xl sm:text-[2.7rem] font-normal text-[#061A17]">
              {isAr ? 'الفريق خلف OptimIQ.' : 'The People Behind OptimIQ.'}
            </h2>
            <p className="text-[16.5px] text-[#47615A]">
              {isAr
                ? 'أربعة أدوار قيادية متكاملة تقود المعايير والحوكمة وجودة التسليم.'
                : 'Four complementary leadership groups overseeing standards, governance and delivery.'}
            </p>
          </EditorialReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#C6D4CE] pt-10">
            {leadershipRoles.map((item) => (
              <div key={item.code} className="space-y-3">
                <div
                  aria-hidden="true"
                  className="w-12 h-12 rounded-[2px] bg-[#061A17] text-[#7BD5C2] flex items-center justify-center mono-label text-[16px] font-semibold"
                >
                  {item.code}
                </div>
                <h3 className="serif-brand text-2xl font-normal text-[#061A17]">
                  {isAr ? item.roleAr : item.roleEn}
                </h3>
                <p className="text-[17.5px] text-[#47615A] leading-relaxed">
                  {isAr ? item.descAr : item.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Obsidian Brand Manifesto + Where We Work */}
      <section className="surface-dark editorial-grid-dark relative overflow-hidden py-20 lg:py-24">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center gap-4">
              <NineArcRiseMark className="w-14 h-14 flex-shrink-0" />
              <div className="flex flex-col">
                <BrandWordmark className="text-3xl sm:text-4xl leading-[1.08]" />
                <BrandTagline isAr={isAr} className="text-[14.5px] sm:text-[15px] mt-1.5" />
              </div>
            </div>

            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#F4FBF9]">
                <span className="w-5 h-[2px] bg-[#7BD5C2] flex-shrink-0" aria-hidden="true" />
                <span>{isAr ? 'أين نعمل' : 'Where We Work'}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  { label: isAr ? 'الهند' : 'India', active: true },
                  { label: isAr ? 'الإمارات' : 'UAE', active: true },
                  { label: isAr ? 'المملكة العربية السعودية' : 'Saudi Arabia', active: true },
                  { label: isAr ? 'رومانيا · قريباً' : 'Romania · coming soon', active: false },
                ].map((loc) => (
                  <span
                    key={loc.label}
                    className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-[2px] mono-label text-[14.5px] ${
                      loc.active
                        ? 'border border-[#7BD5C2]/40 bg-[#0C2E2A]/80 text-[#F5F7F5]'
                        : 'border border-dashed border-[#7BD5C2]/35 text-[#9FE7D6] opacity-75'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 ${loc.active ? 'bg-[#7BD5C2]' : 'bg-[#9FE7D6]/70'}`}
                    />
                    {loc.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <NineArcRiseMark className="w-40 h-40 sm:w-48 sm:h-48 opacity-20" />
          </div>
        </div>
      </section>

      {/* Three Doors */}
      <section id="about-doors" className="py-20 lg:py-24 surface-paper border-b border-[#C6D4CE] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="inline-flex items-center gap-2.5 text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
            <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
            <span>{isAr ? 'أين موقعك معنا؟' : 'Where Do You Fit?'}</span>
          </div>
          <div className="grid md:grid-cols-3 gap-10 border-t border-[#C6D4CE] pt-10">
            {[
              {
                idx: '01',
                title: isAr ? 'المؤسسات والشركات' : 'Organizations',
                desc: isAr ? 'تعاقد مع خبير موثّق.' : 'Find a verified expert.',
                cta: isAr ? 'ابحث عن خبيرك ←' : 'Find Your Expert →',
                href: '/for-clients',
              },
              {
                idx: '02',
                title: isAr ? 'المستشارون والخبراء' : 'Consultants & Advisors',
                desc: isAr ? 'دع نتائجك تتحدث أولاً.' : 'Your results speak first.',
                cta: isAr ? 'انضم إلى الشبكة ←' : 'Join the Network →',
                href: '/for-consultants',
              },
              {
                idx: '03',
                title: isAr ? 'شركات الاستشارات' : 'Consulting Firms',
                desc: isAr ? 'انمُ دون زيادة التوظيف.' : 'Grow without hiring more.',
                cta: isAr ? 'شاركنا النمو ←' : 'Partner With Us →',
                href: '/for-consulting-firms',
              },
            ].map((door) => (
              <Link key={door.idx} href={door.href} className="group space-y-3 block">
                <span className="mono-label text-[14px] text-[#2E8C77]">{door.idx}</span>
                <h3 className="serif-brand text-2xl sm:text-3xl font-normal text-[#061A17]">
                  {door.title}
                </h3>
                <p className="text-[17.5px] text-[#47615A]">{door.desc}</p>
                <span className="inline-block text-[16px] font-semibold text-[#061A17] border-b border-[#9FB5AD] group-hover:border-[#061A17] group-hover:text-[#1E6C5D] pb-1 transition-colors">
                  {door.cta}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProtoFaq
        title={isAr ? 'أسئلة حول OptimIQ.' : 'Questions About OptimIQ.'}
        items={faqs}
        surfaceClass="bg-[#E6ECE9]"
      />
    </div>
  );
}
