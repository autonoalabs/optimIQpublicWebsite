'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { ProtoHeroSlider, type ProtoSlide } from './ProtoHeroSlider';
import { useProtoUi } from './ProtoContext';

const AREAS_EN = [
  'Strategy & Growth',
  'Revenue Enhancement',
  'Customer & Market Experience',
  'Digital Transformation',
  'AI & Emerging Tech',
  'Supply Chain & ESG',
  'Finance & Operations',
  'Talent & Manpower',
  'People, L&D & Culture',
];

const AREAS_AR = [
  'الاستراتيجية والنمو',
  'تعزيز الإيرادات',
  'تجربة العملاء والسوق',
  'التحول الرقمي',
  'الذكاء الاصطناعي والتقنيات الناشئة',
  'سلاسل الإمداد والاستدامة',
  'المالية والعمليات',
  'المواهب والقوى العاملة',
  'الموارد البشرية والتدريب والثقافة',
];

export function ProtoHome() {
  const { isAr } = useLanguage();
  const { openFilm } = useProtoUi();
  const areas = isAr ? AREAS_AR : AREAS_EN;

  const slides: ProtoSlide[] = isAr
    ? [
        {
          tab: 'الجميع',
          eye: 'OptimIQ',
          h: 'مُثبَتٌ بالإنجاز، لا بالمظهر.',
          p: 'النتائج الحقيقية تتفوق على السيرة الذاتية المنمقة. في كل مرة.',
          cta: 'شاهد الفيلم',
          onCtaClick: () => openFilm('OptimIQ Consultus · 60 sec', '/prototype/film.mp4'),
        },
        {
          tab: 'المؤسسات',
          eye: 'للمؤسسات',
          h: 'الخبير المناسب. خلال أيام لا أشهر.',
          p: 'تجاوز التخمين في السير الذاتية والتقِ بخبراء مُقيَّمين ومطابقين لتحديك الفعلي.',
          cta: 'ابحث عن خبيرك',
          href: '/for-clients',
        },
        {
          tab: 'المستشارون',
          eye: 'للمستشارين والخبراء ومديري المشاريع',
          h: 'عملك يتحدث عنك. ونحن نضمن سماعه.',
          p: 'يتم تقييمك على نتائجك الفعلية لا اسم جهة عملك. اصل إلى مشاريع غير معلنة.',
          cta: 'قدّم طلبك في دقيقتين',
          href: '/for-consultants#form',
        },
        {
          tab: 'شركات الاستشارات',
          eye: 'لشركات الاستشارات',
          h: 'نافس بالجدارة. واربح مشاريع أكبر.',
          p: 'خبراء موثّقون وطاقة استيعابية مرنة عند الطلب، وتبقى علامتك التجارية لك.',
          cta: 'سجّل شركتك',
          href: '/for-consulting-firms#form',
        },
      ]
    : [
        {
          tab: 'Everyone',
          eye: 'OptimIQ',
          h: 'Proven, Not Polished.',
          p: 'Real results beat a nice-looking CV. Every time.',
          cta: 'Watch the Film',
          onCtaClick: () => openFilm('OptimIQ Consultus · 60 sec', '/prototype/film.mp4'),
        },
        {
          tab: 'Organizations',
          eye: 'For Organizations',
          h: 'The Right Expert. In Days, Not Months.',
          p: 'Skip the CV guesswork. Meet pre-evaluated experts matched to your actual problem.',
          cta: 'Find Your Expert',
          href: '/for-clients',
        },
        {
          tab: 'Consultants',
          eye: 'For Consultants, Advisors & PMs',
          h: "Your Work Speaks. We Make Sure It's Heard.",
          p: "Judged on real results, not your employer's name. Reach mandates never advertised.",
          cta: 'Apply in 2 Minutes',
          href: '/for-consultants#form',
        },
        {
          tab: 'Consulting Firms',
          eye: 'For Consulting Firms',
          h: 'Compete on Merit. Win Bigger Mandates.',
          p: 'Verified experts, extra bench on demand, and your brand stays yours.',
          cta: 'Register Your Firm',
          href: '/for-consulting-firms#form',
        },
      ];

  const cmp = isAr
    ? [
        ['توصية صديق', 'مؤهلات وخبرة مُتحقّق منها'],
        ['سيرة ذاتية منمقة', 'خبرة مثبتة في أعمال فعلية'],
        ['لقاء واحد جيد', 'نتائج مشاريع مؤكدة من العملاء'],
        ['اختيار غير مناسب ومكلف', 'اختيار واثق'],
      ]
    : [
        ["A friend's referral", 'Checked credentials and experience'],
        ['A nice-looking CV', 'Proven expertise in real work'],
        ['One good meeting', 'Confirmed project results'],
        ['Costly mismatch', 'Confident hire'],
      ];

  const foundations = isAr
    ? [
        ['المؤهلات', 'مراجعة موضوعية للخلفيات والشهادات.'],
        ['الخبرة التخصصية', 'معرفة عملية مثبتة في مجال العمل.'],
        ['الخبرة العملية', 'في القطاع وفي العمل الاستشاري الفعلي.'],
        ['النتائج المسلَّمة', 'مؤكدة مباشرة من العملاء السابقين.'],
      ]
    : [
        ['Credentials', 'Objective review of background and qualifications.'],
        ['Expertise', 'Proven practical capability in the subject.'],
        ['Experience', 'Sector and consulting experience in real mandates.'],
        ['Delivered results', 'Confirmed directly by past clients.'],
      ];

  const doors = isAr
    ? [
        ['المؤسسات', 'خبراء موثّقون دون نفقات الشركات الكبرى.', 'ابحث عن خبيرك', '/for-clients'],
        ['المستشارون والخبراء', 'مشاريع أفضل ومسار واضح للارتقاء.', 'انضم إلى الشبكة', '/for-consultants'],
        ['شركات الاستشارات', 'عملاء أكثر وخبراء إضافيون عند الحاجة.', 'كن شريكاً معنا', '/for-consulting-firms'],
      ]
    : [
        ['Organizations', 'Proven experts, without big-firm overhead.', 'Find Your Expert', '/for-clients'],
        ['Consultants & Advisors', 'Better projects. A clear path up.', 'Join the Network', '/for-consultants'],
        ['Consulting Firms', 'More clients. Extra experts when needed.', 'Partner With Us', '/for-consulting-firms'],
      ];

  return (
    <>
      {/* 1. Hero Slider + Ambient Loop */}
      <ProtoHeroSlider slides={slides} />

      {/* 2. Expertise Marquee Strip */}
      <div className="strip" aria-label={isAr ? 'مجالات الخبرة التسعة' : 'Nine areas of expertise'}>
        <div className="mq">
          {[...areas, ...areas].map((a, idx) => (
            <span key={`${a}-${idx}`}>{a}</span>
          ))}
        </div>
      </div>

      {/* 3. The Problem */}
      <section id="problem">
        <div className="wrap">
          <h2 style={{ maxWidth: '16em', marginBottom: 40 }}>
            {isAr
              ? 'معظم الخبراء يُختارون بناءً على أدلة محدودة جداً.'
              : 'Most Experts Are Chosen on Too Little Proof.'}
          </h2>
          <div className="cmp">
            <div className="hd2">{isAr ? 'اليوم' : 'Today'}</div>
            <div />
            <div className="hd2">{isAr ? 'مع OptimIQ' : 'With OptimIQ'}</div>
            {cmp.map(([a, b], i) => (
              <React.Fragment key={a}>
                <div className={`a${i === 3 ? ' bad' : ''}`}>{a}</div>
                <div className="ar">{isAr ? '←' : '→'}</div>
                <div className="b">{b}</div>
              </React.Fragment>
            ))}
          </div>
          <p style={{ marginTop: 32, fontSize: 18, color: 'var(--soft)', maxWidth: '40em' }}>
            {isAr
              ? 'OptimIQ ليست منصة وظائف ولا وكالة توظيف ولا قاعدة بيانات للسير الذاتية.'
              : 'OptimIQ is not a job board, a staffing agency or a CV database.'}
          </p>
        </div>
      </section>

      {/* 4. Four Foundations (28 Dec 2026 spec) */}
      <section id="verify" style={{ background: 'var(--card)', borderBlock: '1px solid var(--line)' }}>
        <div className="wrap">
          <h2 style={{ marginBottom: 40 }}>
            {isAr ? 'كل خبير يُثبَت على أربع ركائز.' : 'Every Expert Is Proven on Four Things.'}
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 20,
            }}
          >
            {foundations.map(([h, p], i) => (
              <div
                key={h}
                style={{
                  borderRadius: 18,
                  padding: 28,
                  background: 'var(--bg)',
                  border: '1px solid var(--line)',
                }}
              >
                <i
                  aria-hidden="true"
                  style={{
                    display: 'grid',
                    placeItems: 'center',
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: 'var(--dt)',
                    color: 'var(--mi)',
                    fontStyle: 'normal',
                    fontWeight: 700,
                    fontSize: 20,
                    marginBottom: 18,
                  }}
                >
                  {i + 1}
                </i>
                <h3 style={{ fontSize: 22, marginBottom: 8 }}>{h}</h3>
                <p style={{ color: 'var(--soft)', fontSize: 16.5 }}>{p}</p>
              </div>
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px 32px',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: 32,
            }}
          >
            <p style={{ fontSize: 18, fontWeight: 500, maxWidth: '42em' }}>
              {isAr
                ? 'تقييم موضوعي وذاتي معاً: نظامنا ينظّم الأدلة، والخبراء المتمرسون يتخذون القرار النهائي.'
                : 'Assessed objectively and subjectively: our system organises the evidence, experienced people make the final call.'}
            </p>
            <Link
              href="/certified"
              style={{ color: 'var(--acc)', fontWeight: 600, textDecoration: 'none' }}
            >
              {isAr ? 'كيف يعمل الاعتماد ←' : 'How certification works →'}
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Home Film */}
      <section id="film">
        <div className="wrap">
          <h2 style={{ marginBottom: 12 }}>
            {isAr ? 'لماذا تتفوق النتائج على السير الذاتية الجميلة.' : 'Why Results Beat Nice CVs.'}
          </h2>
          <p style={{ color: 'var(--soft)', fontSize: 18, marginBottom: 32 }}>
            {isAr ? 'OptimIQ Consultus في 60 ثانية.' : 'OptimIQ Consultus in 60 seconds. Captions on.'}
          </p>
          <button
            type="button"
            className="fcard"
            aria-label={isAr ? 'تشغيل فيلم OptimIQ لمدة 60 ثانية' : 'Play the 60-second film'}
            onClick={() => openFilm('OptimIQ Consultus · 60 sec', '/prototype/film.mp4')}
          >
            <img src="/prototype/poster.jpg" alt="" width={1280} height={720} loading="lazy" decoding="async" />
            <div className="play-overlay">
              <span>{isAr ? '▶ تشغيل الفيلم · 1:00' : '▶ Play the film · 1:00'}</span>
            </div>
          </button>
        </div>
      </section>

      {/* 6. Proof placeholder */}
      <section id="proof" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div
            style={{
              border: '2px dashed var(--line)',
              borderRadius: 22,
              padding: 36,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 28,
              alignItems: 'center',
            }}
          >
            <div>
              <h2 style={{ fontSize: 'clamp(26px, 3vw, 36px)' }}>
                {isAr ? 'مُثبَتٌ في الميدان.' : 'Proven in the Field.'}
              </h2>
              <p style={{ color: 'var(--soft)', marginTop: 12, fontSize: 17 }}>
                {isAr
                  ? 'الشبكة التأسيسية تتشكّل الآن عبر منطقة الخليج.'
                  : 'Founding network now forming across the GCC.'}
              </p>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: 14,
              }}
            >
              {[
                ['9', isAr ? 'مجالات تخصص' : 'Areas of expertise'],
                ['4', isAr ? 'ركائز تقييم' : 'Evaluation foundations'],
                ['3', isAr ? 'مكاتب إقليمية' : 'Core markets'],
              ].map(([val, lbl]) => (
                <div
                  key={lbl}
                  style={{
                    background: 'var(--card)',
                    borderRadius: 16,
                    padding: 20,
                    border: '1px solid var(--line)',
                  }}
                >
                  <b style={{ display: 'block', fontSize: 32, color: 'var(--acc)', fontWeight: 700 }}>
                    {val}
                  </b>
                  <span style={{ color: 'var(--soft)', fontSize: 14.5 }}>{lbl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Three Doors */}
      <section id="doors" style={{ background: 'var(--dt)', color: 'var(--pa)' }}>
        <div className="wrap">
          <h2 style={{ marginBottom: 40 }}>{isAr ? 'أين مكانك؟' : 'Where Do You Fit?'}</h2>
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
                  background: 'var(--tn)',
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

      {/* 8. Closing Band */}
      <section style={{ background: 'var(--bg)', textAlign: 'center' }}>
        <div className="wrap">
          <h2 style={{ maxWidth: '18em', margin: '0 auto 32px' }}>
            {isAr ? 'نحن نتحقق من الكفاءة. وأنت تحصل على النتيجة.' : 'We Verify the Talent. You Get the Result.'}
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
            <Link className="btn teal" href="/for-clients#form">
              {isAr ? 'ابحث عن خبير' : 'Find an Expert'}
            </Link>
            <Link className="btn out" href="/for-consultants#form">
              {isAr ? 'تقدّم كمستشار' : 'Apply as a Consultant'}
            </Link>
            <Link className="btn out" href="/for-consulting-firms#form">
              {isAr ? 'سجّل شركتك' : 'Register Your Firm'}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
