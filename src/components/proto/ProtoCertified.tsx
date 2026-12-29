'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useProtoUi } from './ProtoContext';
import { ProtoFaq } from './ProtoFaq';

interface LevelInfo {
  nameEn: string;
  nameAr: string;
  shortEn: string;
  shortAr: string;
  descEn: string;
  descAr: string;
  experienceEn: string;
  experienceAr: string;
  consultingEn: string;
  consultingAr: string;
  projectsEn: string;
  projectsAr: string;
  internationalEn: string;
  internationalAr: string;
  roleEn: string;
  roleAr: string;
}

const LEVELS: LevelInfo[] = [
  {
    nameEn: 'Associate',
    nameAr: 'مشارك',
    shortEn: 'Trusted client work',
    shortAr: 'أعمال عملاء موثوقة',
    descEn: 'Trusted to deliver structured client work within a team.',
    descAr: 'موثوق لتنفيذ أعمال العملاء ضمن فريق استشاري.',
    experienceEn: '3–6 years total',
    experienceAr: '3–6 سنوات إجمالاً',
    consultingEn: '1–3 years consulting',
    consultingAr: '1–3 سنوات استشارات',
    projectsEn: '2+ delivered engagements',
    projectsAr: 'مشروعان منفّذان فأكثر',
    internationalEn: 'Regional or home market',
    internationalAr: 'سوق محلي أو إقليمي',
    roleEn: 'Workstream contributor / analyst',
    roleAr: 'مساهم في مسار عمل / محلل',
  },
  {
    nameEn: 'Professional',
    nameAr: 'محترف',
    shortEn: 'Leads workstreams',
    shortAr: 'يقود مسارات العمل',
    descEn: 'Leads workstreams and owns clear parts of a client project.',
    descAr: 'يقود مسارات عمل ويتحمّل مسؤولية أجزاء واضحة من المشروع.',
    experienceEn: '6–12 years total',
    experienceAr: '6–12 سنة إجمالاً',
    consultingEn: '3–7 years consulting',
    consultingAr: '3–7 سنوات استشارات',
    projectsEn: '5+ delivered engagements',
    projectsAr: '5 مشاريع منفّذة فأكثر',
    internationalEn: 'Multi-market exposure preferred',
    internationalAr: 'خبرة متعددة الأسواق مفضّلة',
    roleEn: 'Workstream or module lead',
    roleAr: 'قائد مسار عمل أو وحدة',
  },
  {
    nameEn: 'Senior Practitioner',
    nameAr: 'ممارس أول',
    shortEn: 'High-stakes projects',
    shortAr: 'مشاريع عالية الأهمية',
    descEn: 'Trusted to own complex, high-stakes mandates end to end.',
    descAr: 'موثوق لقيادة مشاريع معقدة وعالية الأهمية من البداية للنهاية.',
    experienceEn: '12–20 years total',
    experienceAr: '12–20 سنة إجمالاً',
    consultingEn: '7+ years consulting',
    consultingAr: '7 سنوات استشارات فأكثر',
    projectsEn: '10+ high-impact mandates',
    projectsAr: '10 مشاريع عالية الأثر فأكثر',
    internationalEn: 'Cross-border GCC / global delivery',
    internationalAr: 'تسليم عابر للحدود في الخليج والعالم',
    roleEn: 'Engagement lead / senior advisor',
    roleAr: 'قائد مشروع / مستشار أول',
  },
  {
    nameEn: 'Principal',
    nameAr: 'مستشار رئيسي',
    shortEn: 'Highest trust',
    shortAr: 'أعلى مستوى من الثقة',
    descEn: 'The highest level of client trust, for board-level and flagship work.',
    descAr: 'أعلى مستوى من ثقة العملاء، لأعمال مجالس الإدارة والمبادرات الكبرى.',
    experienceEn: '18+ years total',
    experienceAr: '18 سنة إجمالاً فأكثر',
    consultingEn: '12+ years senior advisory',
    consultingAr: '12 سنة استشارات عليا فأكثر',
    projectsEn: 'Flagship transformations & boards',
    projectsAr: 'تحوّلات كبرى وأعمال مجالس إدارة',
    internationalEn: 'Proven multi-region track record',
    internationalAr: 'سجل مثبت في عدة أقاليم',
    roleEn: 'Board advisor / programme director',
    roleAr: 'مستشار مجلس إدارة / مدير برنامج',
  },
];

export function ProtoCertified() {
  const { isAr } = useLanguage();
  const { openFilm } = useProtoUi();
  const [activeIdx, setActiveIdx] = useState(2);

  const foundations = [
    [
      isAr ? 'المؤهلات والاعتمادات' : 'Credentials',
      isAr
        ? 'الشهادات المهنية والأكاديمية والخلفيات الوظيفية التي يتم التحقق منها.'
        : 'Education, certifications and career history checked directly against records.',
    ],
    [
      isAr ? 'الخبرة التخصصية' : 'Expertise',
      isAr
        ? 'إتقان عملي حقيقي في التخصص وسلوك منضبط تحت ضغط العمل.'
        : 'Real, practical mastery of the discipline and sound judgement under pressure.',
    ],
    [
      isAr ? 'الخبرة العملية' : 'Experience',
      isAr
        ? 'عمق الممارسة القطاعية والاستشارية وتوجيه أصحاب المصلحة.'
        : 'Depth of sector and consulting experience, plus stakeholder navigation.',
    ],
    [
      isAr ? 'النتائج المسلَّمة' : 'Delivered results',
      isAr
        ? 'أثر ملموس تؤكده شهادات العملاء السابقين وإنجاز الأعمال فعلياً.'
        : 'Tangible outcomes confirmed directly with past clients and real delivery.',
    ],
  ];

  const stages = [
    [isAr ? 'أثبت ملاءمتك' : 'Prove your fit', isAr ? 'التحقق من المؤهلات' : 'Credentials checked'],
    [isAr ? 'اعرض أعمالك' : 'Show your work', isAr ? 'أدلة من مشاريع حقيقية' : 'Real case evidence'],
    [isAr ? 'تأكيد الأثر' : 'Confirm the impact', isAr ? 'نتحدث مع عملائك السابقين' : 'We speak to past clients'],
    [isAr ? 'نيل مستواك' : 'Earn your level', isAr ? 'مراجعة لجنة التقييم' : 'Panel review'],
  ];

  const elig = [
    [
      isAr ? 'من يمكنه التقديم' : 'Who can apply',
      isAr
        ? 'المستشارون والخبراء الاستراتيجيون ومديرو المشاريع ذوو الخبرة العملية الفعلية.'
        : 'Consultants, Advisors and PMs with real experience in the role.',
    ],
    [
      isAr ? 'ما نطلبه منك' : 'What we ask for',
      isAr
        ? 'ملف مكتمل وسيرة ذاتية محدّثة ومقدمة مختصرة عن أبرز أعمالك.'
        : 'A complete profile, a current CV and a short introduction.',
    ],
    [
      isAr ? 'الخطوات التالية' : 'What happens next',
      isAr
        ? 'مراجعة الملف ومحادثة قصيرة ثم إعلان النتيجة والمستوى المعتمد.'
        : 'Profile review, a short conversation, then your result.',
    ],
    [
      isAr ? 'الحفاظ على الاعتماد' : 'Staying certified',
      isAr
        ? 'تحديث دوري يستند إلى آراء العملاء والأعمال الجديدة المنفّذة.'
        : 'Reviewed over time through client feedback and continued work.',
    ],
  ];

  const faqs = [
    {
      q: isAr ? 'هل يمكن شراء اعتماد OptimIQ؟' : 'Can OptimIQ Certified status be bought?',
      a: isAr
        ? 'لا. لا يمكن شراؤه أو اختصار مراحله. يُكتسب الاعتماد من خلال أعمال حقيقية ويُؤكّد عبر العملاء السابقين.'
        : 'No. It cannot be bought or fast-tracked. It is earned on real work and confirmed by past clients.',
    },
    {
      q: isAr ? 'ما المستويات الأربعة للاعتماد؟' : 'What are the four levels?',
      a: isAr
        ? 'مشارك ومحترف وممارس أول ومستشار رئيسي. يعكس كل مستوى حجم المشاريع وأهميتها والنتائج المسلَّمة.'
        : 'Associate, Professional, Senior Practitioner and Principal. Each reflects the scale and stakes of the work you have delivered.',
    },
    {
      q: isAr ? 'ماذا يشمل التقييم؟' : 'What does the evaluation include?',
      a: isAr
        ? 'أربع مراحل واضحة: التحقق من المؤهلات، وأدلة المشاريع، ومحادثات مع عملاء سابقين، ومراجعة لجنة متخصصة.'
        : 'Four stages: credentials, case evidence, conversations with past clients and a panel review.',
    },
    {
      q: isAr ? 'هل يمكنني الترقّي إلى مستوى أعلى؟' : 'Can I move up a level?',
      a: isAr
        ? 'نعم. تتم مراجعة تقييمات العملاء والمشاريع الجديدة مع الوقت، والأداء القوي يرفع مستواك.'
        : 'Yes. Client feedback and new work are reviewed over time, and strong delivery moves you up.',
    },
    {
      q: isAr ? 'كيف يتحقق العميل من اعتماد الممارس؟' : "How can clients check a practitioner's certification?",
      a: isAr
        ? 'يعرض كل ملف معتمد مستواه الحالي ومعرّف تحقق مستقل يمكن للعميل التأكد منه مباشرة.'
        : 'Each certified profile displays its current level alongside a verification link or ID.',
    },
  ];

  const active = LEVELS[activeIdx];

  return (
    <>
      <section className="hero" aria-label={isAr ? 'مقدمة OptimIQ Certified' : 'Introduction'}>
        <div className="wrap hg">
          <div>
            <p className="eye">
              {isAr ? 'اعتماد OptimIQ · المعيار' : 'OptimIQ Certified · The Standard'}
            </p>
            <div className="slide" style={{ padding: 0 }}>
              <h1>
                {isAr
                  ? 'اعتماد OptimIQ. يُكتسب ولا يُدّعى.'
                  : 'OptimIQ Certified. Earned, Not Claimed.'}
              </h1>
              <p>
                {isAr
                  ? 'اعتماد مبني على مشاريع حقيقية ونتائج فعلية وتقييمات موثّقة من العملاء.'
                  : 'A certification built on real projects, real results and real client feedback.'}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link className="btn mint" href="/for-consultants#form">
                  {isAr ? 'ابدأ رحلة الاعتماد' : 'Begin Your Certification'}
                </Link>
                <Link className="btn line" href="/for-clients">
                  {isAr ? 'تعاقد مع خبراء معتمدين' : 'Hire Certified Talent'}
                </Link>
              </div>
            </div>
          </div>
          <div className="reel">
            <video src="/prototype/loop.mp4" poster="/prototype/poster.jpg" preload="metadata" autoPlay muted loop playsInline aria-hidden="true" />
            <img className="still" src="/prototype/poster.jpg" alt="" width={1280} height={720} decoding="async" />
          </div>
        </div>
      </section>

      <section id="film">
        <div className="wrap">
          <h2 style={{ marginBottom: 28 }}>
            {isAr ? 'ليس كل من يتقدّم يحصل عليه.' : 'Not Everyone Gets This.'}
          </h2>
          <button
            type="button"
            className="fcard"
            style={{ maxWidth: 900 }}
            onClick={() => openFilm('Teaser 5 · Earned, Not Claimed · 45 sec')}
            aria-label={isAr ? 'تشغيل الفيلم' : 'Play the film'}
          >
            <div className="in">
              <span className="t">{isAr ? 'يُكتسب ولا يُدّعى' : 'Earned, Not Claimed'}</span>
              <span className="pl">{isAr ? '▶ تشغيل الفيلم · 0:45' : '▶ Play the film · 0:45'}</span>
            </div>
          </button>
        </div>
      </section>

      <section
        id="examine"
        style={{ background: 'var(--card)', borderBlock: '1px solid var(--line)' }}
      >
        <div className="wrap">
          <h2 style={{ marginBottom: 14 }}>
            {isAr ? 'أربع ركائز نفحصها بدقة.' : 'Four Foundations We Examine.'}
          </h2>
          <p style={{ color: 'var(--soft)', fontSize: 18, maxWidth: '48em', marginBottom: 34 }}>
            {isAr
              ? 'يُقيّم كل محور بصورة موضوعية وتقديرية: نظامنا ينظّم الأدلة، ومراجعون متمرّسون يتخذون القرار النهائي.'
              : 'Each foundation is assessed objectively and subjectively: our system organises the evidence, and experienced reviewers make the final call.'}
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 18,
            }}
          >
            {foundations.map(([h, p]) => (
              <div
                key={h}
                style={{
                  borderRadius: 18,
                  padding: 26,
                  background: 'var(--bg)',
                  border: '1px solid var(--line)',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    display: 'block',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    border: '3px solid var(--te)',
                    marginBottom: 18,
                    position: 'relative',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      inset: 7,
                      borderRadius: '50%',
                      background: 'var(--mi)',
                    }}
                  />
                </span>
                <h3 style={{ fontSize: 20, marginBottom: 8 }}>{h}</h3>
                <p style={{ color: 'var(--soft)' }}>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <h2 style={{ marginBottom: 40 }}>
            {isAr ? 'أربع مراحل. دون اختصارات.' : 'Four Stages. No Shortcuts.'}
          </h2>
          <div className="steps s4">
            {stages.map(([h, p]) => (
              <div key={h} className="stp">
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="levels"
        style={{ background: 'var(--card)', borderBlock: '1px solid var(--line)' }}
      >
        <div className="wrap">
          <h2 style={{ marginBottom: 12 }}>
            {isAr ? 'أربعة مستويات. تُكتسب بالترتيب.' : 'Four Levels. Earned in Order.'}
          </h2>
          <p style={{ color: 'var(--soft)', fontSize: 17, marginBottom: 30 }}>
            {isAr
              ? 'اختر أي مستوى لاستعراض معايير التأهل الاسترشادية (قابلة للتأكيد النهائي).'
              : 'Select any level to view indicative “Who qualifies” ranges (subject to final confirmation).'}
          </p>

          <div className="lad">
            {LEVELS.map((lv, i) => (
              <button
                key={lv.nameEn}
                type="button"
                className="lv"
                aria-pressed={activeIdx === i}
                style={{ height: 108 + i * 34 }}
                onClick={() => setActiveIdx(i)}
              >
                <b>{isAr ? lv.nameAr : lv.nameEn}</b>
                <span>{isAr ? lv.shortAr : lv.shortEn}</span>
              </button>
            ))}
          </div>

          <div
            aria-live="polite"
            style={{
              marginTop: 24,
              background: 'var(--dt)',
              color: 'var(--pa)',
              borderRadius: 18,
              padding: '28px 30px',
              display: 'grid',
              gap: 20,
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px 32px',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <b style={{ color: 'var(--mi)', fontSize: 22, display: 'block', marginBottom: 4 }}>
                  {isAr ? active.nameAr : active.nameEn}
                </b>
                <p style={{ color: 'var(--ms)', fontSize: 17 }}>
                  {isAr ? active.descAr : active.descEn}
                </p>
              </div>
              <Link className="btn mint" href="/for-consultants#form">
                {isAr ? 'ابدأ رحلة الاعتماد' : 'Begin Your Certification'}
              </Link>
            </div>

            <div
              style={{
                borderTop: '1px solid var(--ts)',
                paddingTop: 18,
                display: 'grid',
                gap: 12,
              }}
            >
              <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ml)' }}>
                {isAr
                  ? 'من يتأهل؟ (نطاقات استرشادية قيد التأكيد النهائي)'
                  : 'Who qualifies (indicative ranges — subject to confirmation)'}
              </span>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                  gap: 14,
                }}
              >
                {[
                  [isAr ? 'الخبرة الإجمالية' : 'Experience', isAr ? active.experienceAr : active.experienceEn],
                  [isAr ? 'الخبرة الاستشارية' : 'Consulting', isAr ? active.consultingAr : active.consultingEn],
                  [isAr ? 'المشاريع' : 'Projects', isAr ? active.projectsAr : active.projectsEn],
                  [isAr ? 'الخبرة الدولية' : 'International', isAr ? active.internationalAr : active.internationalEn],
                  [isAr ? 'الدور المعتاد' : 'Role', isAr ? active.roleAr : active.roleEn],
                ].map(([label, val]) => (
                  <div
                    key={label}
                    style={{
                      background: 'var(--tn)',
                      border: '1px solid var(--ts)',
                      borderRadius: 12,
                      padding: '12px 14px',
                    }}
                  >
                    <div style={{ fontSize: 13, color: 'var(--ml)', marginBottom: 2 }}>{label}</div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--pa)' }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p style={{ marginTop: 16, color: 'var(--soft)' }}>
            {isAr
              ? 'آراء العملاء والأعمال الجديدة تبقي اعتمادك محدّثاً. صارم، عادل، ودون اختصارات.'
              : 'Client feedback and new work keep it current. Strict. Fair. No shortcuts.'}
          </p>
        </div>
      </section>

      <section style={{ background: 'var(--dt)', color: 'var(--pa)', padding: '72px 0' }}>
        <div
          className="wrap"
          style={{
            display: 'grid',
            gridTemplateColumns: 'auto minmax(0, 1fr)',
            gap: 28,
            alignItems: 'center',
            maxWidth: 980,
          }}
        >
          <svg
            viewBox="0 0 72 72"
            width={72}
            height={72}
            aria-hidden="true"
            fill="none"
          >
            <rect x="14" y="32" width="44" height="32" rx="8" stroke="#7BD5C2" strokeWidth="3" />
            <path d="M24 32v-8a12 12 0 0 1 24 0v8" stroke="#7BD5C2" strokeWidth="3" />
            <circle cx="36" cy="48" r="4" fill="#7BD5C2" />
          </svg>
          <div>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 32px)', marginBottom: 10 }}>
              {isAr ? 'لماذا تبقى المنهجية سرية؟' : 'Why the Method Stays Confidential.'}
            </h2>
            <p style={{ color: 'var(--ms)', fontSize: 18 }}>
              {isAr
                ? 'المعيار صارم وليس مصمماً ليكون سهلاً. نحتفظ بتفاصيل المنهجية سرية لضمان عدالتها ومصداقيتها للجميع.'
                : 'The OptimIQ standard is rigorous and not designed to be easy. We keep the exact method confidential so it stays fair and trusted.'}
            </p>
          </div>
        </div>
      </section>

      <section id="eligibility">
        <div className="wrap">
          <h2 style={{ marginBottom: 32 }}>
            {isAr ? 'قبل أن تبدأ.' : 'Before You Begin.'}
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 18,
            }}
          >
            {elig.map(([h, p]) => (
              <div
                key={h}
                style={{ borderTop: '3px solid var(--te)', paddingTop: 18 }}
              >
                <h3 style={{ fontSize: 19, marginBottom: 8 }}>{h}</h3>
                <p style={{ color: 'var(--soft)' }}>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProtoFaq
        title={isAr ? 'أسئلة حول اعتماد OptimIQ.' : 'Questions About OptimIQ Certified.'}
        items={faqs}
        paddingTop={0}
      />

      <section style={{ background: 'var(--dt)', color: 'var(--pa)', textAlign: 'center' }}>
        <div className="wrap">
          <h2 style={{ maxWidth: '18em', margin: '0 auto 32px' }}>
            {isAr ? 'هل أنت مستعد لإثبات ما تستطيع تقديمه؟' : 'Ready to Prove What You Can Do?'}
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
            <Link className="btn mint" href="/for-consultants#form">
              {isAr ? 'ابدأ رحلة الاعتماد' : 'Begin Your Certification'}
            </Link>
            <Link className="btn line" href="/contact">
              {isAr ? 'تحدث إلى فريقنا' : 'Talk to Our Team'}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
