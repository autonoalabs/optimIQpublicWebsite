'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useProtoUi } from './ProtoContext';
import { ProtoFaq } from './ProtoFaq';
import { SITE_CONFIG } from '@/config/siteConfig';

export function ProtoAbout() {
  const { isAr } = useLanguage();
  const { openFilm } = useProtoUi();

  const values = [
    [
      isAr ? 'موثوق، لا الأكبر حجماً' : 'Trusted, not largest',
      isAr
        ? 'لا نسعى لنكون أكبر شبكة، بل الشبكة التي يثق بها القادة من دون تردد.'
        : 'Not the biggest network. The one people trust without asking twice.',
    ],
    [
      isAr ? 'محلي وعالمي' : 'Local and global',
      isAr
        ? 'فهم حقيقي لسوق الخليج والسعودية، مع وصول مباشر لخبراء عالميين.'
        : 'Genuine GCC and Saudi understanding, with international reach.',
    ],
    [
      isAr ? 'شفاف' : 'Transparent',
      isAr
        ? 'تسعير واضح وخطوات واضحة وتوقعات محددة للطرفين.'
        : 'Clear pricing, clear process and clear expectations, for both sides.',
    ],
  ];

  // 28 Dec 2026 spec: Four role-only leadership cards, NO names.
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

  const doors = [
    [
      isAr ? 'المؤسسات والشركات' : 'Organizations',
      isAr ? 'تعاقد مع خبير موثّق.' : 'Find a verified expert.',
      isAr ? 'ابحث عن خبيرك' : 'Find Your Expert',
      '/for-clients',
    ],
    [
      isAr ? 'المستشارون والخبراء' : 'Consultants & Advisors',
      isAr ? 'دع نتائجك تتحدث أولاً.' : 'Your results speak first.',
      isAr ? 'انضم إلى الشبكة' : 'Join the Network',
      '/for-consultants',
    ],
    [
      isAr ? 'شركات الاستشارات' : 'Consulting Firms',
      isAr ? 'انمُ دون زيادة التوظيف.' : 'Grow without hiring more.',
      isAr ? 'شاركنا النمو' : 'Partner With Us',
      '/for-consulting-firms',
    ],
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
        ? 'ماذا تعني عبارة Global Expertise · Connected Impact · Optimized Results؟'
        : 'What does “Global Expertise · Connected Impact · Optimized Results” mean?',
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
    <>
      <section style={{ background: 'var(--dt)', color: 'var(--pa)', padding: '80px 0 72px' }}>
        <div className="wrap">
          <p className="eye">{isAr ? 'عن OptimIQ Consultus' : 'About OptimIQ Consultus'}</p>
          <h1 style={{ fontSize: 'clamp(38px, 5.4vw, 58px)', marginBottom: 18, maxWidth: '12em' }}>
            {isAr ? 'بُنيت للقرارات التي تصنع الفارق.' : 'Built for Decisions That Matter.'}
          </h1>
          <p style={{ color: 'var(--ms)', fontSize: 20, marginBottom: 30 }}>
            {isAr ? 'الخبير المناسب يصنع شكل المرحلة القادمة.' : 'The right expert shapes what comes next.'}
          </p>
          <a className="btn mint" href="#doors">
            {isAr ? 'اختر مسارك' : 'Find Your Path'}
          </a>
        </div>
      </section>

      <section id="story">
        <div className="wrap">
          <h2 style={{ marginBottom: 24 }}>{isAr ? 'قصتنا.' : 'Our Story.'}</h2>
          <p
            style={{
              fontSize: 'clamp(22px, 2.6vw, 30px)',
              fontWeight: 500,
              lineHeight: 1.35,
              maxWidth: '34em',
              marginBottom: 20,
            }}
          >
            {isAr
              ? 'في الخليج وخارجه، لا تزال قرارات اختيار المستشارين تعتمد على سيرة ذاتية أو توصية أو اجتماع أول مريح.'
              : 'Across the GCC and beyond, consultant decisions still rest on a CV, a referral or a good first meeting.'}
          </p>
          <p style={{ fontSize: 18, color: 'var(--soft)', maxWidth: '44em', marginBottom: 14 }}>
            {isAr
              ? 'يتحمّل العملاء مخاطر حقيقية مع أشخاص بالكاد يعرفونهم، بينما يُتجاهل محترفون أكفاء وشركات متخصصة لغياب اسم شهير.'
              : 'Clients take real risks on people they barely know, while capable professionals and boutique firms are overlooked for lack of a famous name.'}
          </p>
          <p style={{ color: 'var(--acc)', fontWeight: 600, fontSize: 20 }}>
            {isAr
              ? 'بنينا OptimIQ Consultus ليكون الإثبات أولاً — للجميع.'
              : 'We built OptimIQ Consultus so proof comes first, for everyone.'}
          </p>
        </div>
      </section>

      <section id="film" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 style={{ marginBottom: 28 }}>
            {isAr ? 'OptimIQ في 90 ثانية.' : 'OptimIQ in 90 Seconds.'}
          </h2>
          <button
            type="button"
            className="fcard"
            style={{ maxWidth: 900 }}
            onClick={() => openFilm('Corporate Film 1 · Proven, Not Polished · 90 sec', '/prototype/film.mp4')}
            aria-label={isAr ? 'تشغيل الفيلم' : 'Play the film'}
          >
            <img src="/prototype/poster.jpg" alt="" width={1280} height={720} loading="lazy" decoding="async" />
            <div className="play-overlay">
              <span>{isAr ? '▶ تشغيل الفيلم · 1:30' : '▶ Play the film · 1:30'}</span>
            </div>
          </button>
        </div>
      </section>

      <section
        id="purpose"
        style={{ background: 'var(--card)', borderBlock: '1px solid var(--line)' }}
      >
        <div className="wrap">
          <h2 style={{ marginBottom: 36 }}>
            {isAr ? 'نستبدل التخمين بالأدلة.' : 'We Replace Guesswork With Evidence.'}
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 20,
            }}
          >
            {values.map(([h, p]) => (
              <div key={h} style={{ borderTop: '3px solid var(--te)', paddingTop: 20 }}>
                <h3 style={{ fontSize: 22, marginBottom: 8 }}>{h}</h3>
                <p style={{ color: 'var(--soft)', fontSize: 17 }}>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="leadership">
        <div className="wrap">
          <h2 style={{ marginBottom: 14 }}>
            {isAr ? 'الفريق خلف OptimIQ.' : 'The People Behind OptimIQ.'}
          </h2>
          <p style={{ color: 'var(--soft)', fontSize: 17, marginBottom: 32, maxWidth: '42em' }}>
            {isAr
              ? 'أربعة أدوار قيادية متكاملة تقود المعايير والحوكمة وجودة التسليم.'
              : 'Four complementary leadership groups overseeing standards, governance and delivery.'}
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: 20,
            }}
          >
            {leadershipRoles.map((item) => (
              <div
                key={item.code}
                style={{
                  background: 'var(--card)',
                  border: '1px solid var(--line)',
                  borderRadius: 20,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 16,
                    background: 'var(--ms)',
                    color: 'var(--td)',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 22,
                    fontWeight: 700,
                    marginBottom: 4,
                  }}
                >
                  {item.code}
                </div>
                <h3 style={{ fontSize: 20 }}>{isAr ? item.roleAr : item.roleEn}</h3>
                <p style={{ color: 'var(--soft)', fontSize: 15 }}>
                  {isAr ? item.descAr : item.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="presence" style={{ background: 'var(--dt)', color: 'var(--pa)', padding: '72px 0' }}>
        <div className="wrap">
          <h2 style={{ marginBottom: 32 }}>{isAr ? 'أين نعمل.' : 'Where We Work.'}</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {[
              { label: isAr ? 'الهند' : 'India', active: true },
              { label: isAr ? 'الإمارات' : 'UAE', active: true },
              { label: isAr ? 'المملكة العربية السعودية' : 'Saudi Arabia', active: true },
              { label: isAr ? 'رومانيا · قريباً' : 'Romania · coming soon', active: false },
            ].map((loc) => (
              <span
                key={loc.label}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 12,
                  height: 52,
                  borderRadius: 999,
                  padding: '0 22px',
                  fontWeight: 600,
                  fontSize: 18,
                  border: `1.5px ${loc.active ? 'solid' : 'dashed'} var(--ts)`,
                  color: loc.active ? 'var(--pa)' : 'var(--ml)',
                  opacity: loc.active ? 1 : 0.72,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background: loc.active ? 'var(--mi)' : 'var(--ml)',
                    boxShadow: loc.active ? '0 0 0 5px rgba(123,213,194,0.18)' : 'none',
                  }}
                />
                {loc.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="doors">
        <div className="wrap">
          <h2 style={{ marginBottom: 36 }}>{isAr ? 'أين موقعك معنا؟' : 'Where Do You Fit?'}</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
            }}
          >
            {doors.map(([h, p, b, href]) => (
              <div
                key={h}
                style={{
                  background: 'var(--dt)',
                  color: 'var(--pa)',
                  border: '1px solid var(--ts)',
                  borderRadius: 20,
                  padding: 32,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <h3 style={{ fontSize: 24 }}>{h}</h3>
                <p style={{ color: 'var(--ms)', fontSize: 17, flex: 1 }}>{p}</p>
                <Link className="btn mint" href={href} style={{ alignSelf: 'flex-start' }}>
                  {b}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProtoFaq
        title={isAr ? 'أسئلة حول OptimIQ.' : 'Questions About OptimIQ.'}
        items={faqs}
        paddingTop={0}
      />
    </>
  );
}
