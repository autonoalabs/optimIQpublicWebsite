'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { AmbientSpotlight, EASE_EDITORIAL, WordReveal } from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

export type BenefitDomain = 'clients' | 'consultants' | 'firms';

interface FlowStep {
  idx: string;
  shortEn: string;
  shortAr: string;
  titleEn: string;
  titleItalicEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  pointsEn: [string, string, string];
  pointsAr: [string, string, string];
  shiftLabelEn: string;
  shiftLabelAr: string;
  shiftFromEn: string;
  shiftFromAr: string;
  shiftToEn: string;
  shiftToAr: string;
  metricEn: string;
  metricAr: string;
  metricNoteEn: string;
  metricNoteAr: string;
}

interface DomainFlowConfig {
  labelEn: string;
  labelAr: string;
  eyebrowEn: string;
  eyebrowAr: string;
  headingEn: string;
  headingItalicEn: string;
  headingAr: string;
  ctaEn: string;
  ctaAr: string;
  ctaHref: string;
  steps: [FlowStep, FlowStep, FlowStep, FlowStep];
}

const DOMAIN_FLOWS: Record<BenefitDomain, DomainFlowConfig> = {
  clients: {
    labelEn: 'For Clients',
    labelAr: 'للعملاء والمؤسسات',
    eyebrowEn: 'Client Value Flow · End to End',
    eyebrowAr: 'رحلة القيمة للعملاء · من الطلب إلى الأثر',
    headingEn: 'How OptimIQ turns a mandate into',
    headingItalicEn: 'verified delivery.',
    headingAr: 'كيف تحوّل OptimIQ متطلباتك إلى نتائج مُثبتة.',
    ctaEn: 'Share Your Requirement',
    ctaAr: 'شاركنا متطلبات مشروعك',
    ctaHref: '/b94e2c71a5d3/for-clients#client-req-form',
    steps: [
      {
        idx: '01',
        shortEn: 'Define Brief',
        shortAr: 'تحديد النطاق',
        titleEn: 'Frame the mandate in',
        titleItalicEn: 'two minutes.',
        titleAr: 'حدد نطاق المشروع في دقيقتين.',
        descEn:
          'Select your practice area, project scope, and target outcomes — linked directly to your indicative value retention benchmark without weeks of RFP drafting.',
        descAr:
          'اختر المجال التخصصي ونطاق المشروع والأهداف المرجوة مع إرفاق تقدير التوفير مباشرة دون أسابيع من إعداد كراسات الشروط.',
        pointsEn: [
          'Covers all 9 core advisory domains',
          'Benchmarks attached automatically',
          'Confidential intake from day one',
        ],
        pointsAr: [
          'تغطية كاملة لـ 9 مجالات استشارية رئيسية',
          'إرفاق تلقائي لتقدير القيمة المحتفظ بها',
          'سرية تامة للمعلومات منذ اليوم الأول',
        ],
        shiftLabelEn: 'Commissioning speed',
        shiftLabelAr: 'سرعة الانطلاق',
        shiftFromEn: 'Weeks of RFPs & cold outreach',
        shiftFromAr: 'أسابيع من الطرح والتواصل العشوائي',
        shiftToEn: 'Structured brief in 2 minutes',
        shiftToAr: 'موجز احترافي منظم خلال دقيقتين',
        metricEn: '1 Day',
        metricAr: 'يوم عمل',
        metricNoteEn: 'Desk response SLA',
        metricNoteAr: 'الرد الأولي على الطلب',
      },
      {
        idx: '02',
        shortEn: '3-Check Filter',
        shortAr: 'الفحص الثلاثي',
        titleEn: 'Every candidate clears',
        titleItalicEn: 'three independent checks.',
        titleAr: 'كل مرشح يجتاز ثلاثة فحوصات مستقلة.',
        descEn:
          'Before a single profile reaches your desk, we validate domain mastery, test executive judgment under pressure, and speak directly with past client sponsors.',
        descAr:
          'قبل وصول أي ملف إليك، نتحقق من العمق التخصصي والسلوك القيادي تحت الضغط ونراجع رعاة المشاريع السابقين مباشرة.',
        pointsEn: [
          'Technical & sector case evaluation',
          'Stakeholder & pressure behavior check',
          'Direct sponsor outcome verification',
        ],
        pointsAr: [
          'تقييم تقني ومنهجي في حالات واقعية',
          'اختبار القيادة وإدارة أصحاب المصلحة',
          'مكالمات مباشرة لتأكيد النتائج الفعلية',
        ],
        shiftLabelEn: 'Evaluation rigour',
        shiftLabelAr: 'دقة التقييم',
        shiftFromEn: 'Polished CV & informal referrals',
        shiftFromAr: 'سيرة ذاتية منمّقة وتوصيات عامة',
        shiftToEn: 'Evidence confirmed before meeting',
        shiftToAr: 'أدلة وإنجازات مؤكدة قبل اللقاء',
        metricEn: '03',
        metricAr: '03',
        metricNoteEn: 'Independent vetting gates',
        metricNoteAr: 'بوابات تحقق مستقلة',
      },
      {
        idx: '03',
        shortEn: 'Precision Shortlist',
        shortAr: 'القائمة المختصرة',
        titleEn: 'Compare a curated shortlist,',
        titleItalicEn: 'not fifty resumes.',
        titleAr: 'قارن نخبة مختارة لا عشرات السير الذاتية.',
        descEn:
          'Receive a tightly matched shortlist of verified practitioners or partner firms calibrated to your sector, complexity tier, and executive timeline.',
        descAr:
          'احصل على قائمة مركّزة من الخبراء أو الشركات المعتمدة المتوافقة مع قطاعك ومستوى التعقيد والجدول الزمني المطلوب.',
        pointsEn: [
          'Matched to tier: Associate to Principal',
          'Transparent daily or mandate alignment',
          'Single advisor or full PMO squad',
        ],
        pointsAr: [
          'مطابقة دقيقة مع مستوى الاعتماد المهني',
          'مواءمة واضحة مع الميزانية والنطاق',
          'خبير واحد أو فريق تنفيذ متكامل',
        ],
        shiftLabelEn: 'Noise removed',
        shiftLabelAr: 'جودة الاختيار',
        shiftFromEn: 'Endless interviews with mismatched talent',
        shiftFromAr: 'مقابلات مطوّلة مع مرشحين غير ملائمين',
        shiftToEn: 'Focused decision on proven fits',
        shiftToAr: 'قرار واثق بين خبراء مُثبَتين',
        metricEn: '04',
        metricAr: '04',
        metricNoteEn: 'Calibrated seniority tiers',
        metricNoteAr: 'مستويات خبرة معتمدة',
      },
      {
        idx: '04',
        shortEn: 'Value Retained',
        shortAr: 'تعظيم العائد',
        titleEn: 'Pay for senior expertise,',
        titleItalicEn: 'never the logo markup.',
        titleAr: 'ادفع مقابل الخبرة الفعلية لا مقابل الشعار.',
        descEn:
          'Commission accountable execution directly — cutting legacy brand overhead while reducing costly rework risk from mismatched advisory teams.',
        descAr:
          'اعتمد على تنفيذ مسؤول ومباشر يقلّص النفقات الإدارية للشركات الكبرى ويحدّ من مخاطر إعادة العمل والتأخير.',
        pointsEn: [
          'Zero legacy partner-pyramid overhead',
          'Lower mis-hire & delivery rework risk',
          'Repeatable benchmark across mandates',
        ],
        pointsAr: [
          'توفير مباشر في تكاليف الشعارات الكبرى',
          'خفض مخاطر الخطأ في التعاقد وإعادة التنفيذ',
          'نموذج قابل للتكرار عبر جميع المبادرات',
        ],
        shiftLabelEn: 'Commercial impact',
        shiftLabelAr: 'الأثر المالي',
        shiftFromEn: 'High big-firm fees & junior staffing',
        shiftFromAr: 'أتعاب مرتفعة وتنفيذ بفرق مبتدئة',
        shiftToEn: 'Senior execution · value retained',
        shiftToAr: 'خبرة قيادية مباشرة وعائد أعلى',
        metricEn: 'ROI+',
        metricAr: 'عائد أعلى',
        metricNoteEn: 'Expertise over overhead',
        metricNoteAr: 'الخبرة قبل المظهر',
      },
    ],
  },
  consultants: {
    labelEn: 'For Consultants',
    labelAr: 'للمستشارين والخبراء',
    eyebrowEn: 'Practitioner Value Flow · Merit First',
    eyebrowAr: 'رحلة القيمة للمستشارين · الجدارة أولاً',
    headingEn: 'How OptimIQ elevates your track record into',
    headingItalicEn: 'global mandates.',
    headingAr: 'كيف تحوّل OptimIQ إنجازاتك إلى مشاريع عالمية.',
    ctaEn: 'Apply in 2 Minutes',
    ctaAr: 'قدّم طلبك في دقيقتين',
    ctaHref: '/b94e2c71a5d3/for-consultants#consultant-app-form',
    steps: [
      {
        idx: '01',
        shortEn: 'Quick Intake',
        shortAr: 'التقديم المبدئي',
        titleEn: 'Start confidentially in',
        titleItalicEn: 'two minutes.',
        titleAr: 'ابدأ تقديمك بسرية تامة خلال دقيقتين.',
        descEn:
          'Submit your primary practice area, seniority track, and profile link — and complete your full profile inside the Members Portal at your own pace.',
        descAr:
          'شاركنا تخصصك الأساسي ومستوى خبرتك ورابط ملفك، ثم أكمل ملفك التفصيلي داخل بوابة الأعضاء بالسرعة التي تناسبك.',
        pointsEn: [
          'Open to independent & boutique leaders',
          'Profile remains strictly confidential',
          'Save & resume inside Members Portal',
        ],
        pointsAr: [
          'مفتوح للمستقلين وقادة الشركات المتخصصة',
          'سرية كاملة لملفك حتى مطابقة مشروع',
          'حفظ ومتابعة مرنة عبر بوابة الأعضاء',
        ],
        shiftLabelEn: 'Access barrier',
        shiftLabelAr: 'سهولة الانضمام',
        shiftFromEn: 'Closed networks & legacy brand bias',
        shiftFromAr: 'شبكات مغلقة وتحيز للشعارات الكبرى',
        shiftToEn: 'Open meritocratic entry',
        shiftToAr: 'دخول عادل قائم على الإنجاز',
        metricEn: '2 min',
        metricAr: 'دقيقتان',
        metricNoteEn: 'Initial intake time',
        metricNoteAr: 'مدة التقديم المبدئي',
      },
      {
        idx: '02',
        shortEn: 'Merit Review',
        shortAr: 'تقييم الجدارة',
        titleEn: 'Be evaluated on results,',
        titleItalicEn: 'not employer logos.',
        titleAr: 'يتم تقييمك بناءً على نتائجك لا اسم شركتك.',
        descEn:
          'One unified standard applies across independent advisors, boutique specialists, and ex-MBB leaders — testing what you actually delivered.',
        descAr:
          'معيار موحد يطبق على المستشارين المستقلين وخبراء الشركات المتخصصة والعالمية لقياس الأثر الفعلي فقط.',
        pointsEn: [
          'Applied domain knowledge verification',
          'Real-world executive judgement scenarios',
          'Past sponsor confirmation calls',
        ],
        pointsAr: [
          'تحقق عميق من المعرفة التطبيقية',
          'مقابلات مواقف قيادية وتنفيذية',
          'تأكيد مباشر من العملاء السابقين',
        ],
        shiftLabelEn: 'Evaluation basis',
        shiftLabelAr: 'معيار التقييم',
        shiftFromEn: 'Judged by firm pedigree alone',
        shiftFromAr: 'الحكم عبر شعار الشركة فقط',
        shiftToEn: 'Judged by verified delivery proof',
        shiftToAr: 'الحكم عبر سجل النتائج الموثّق',
        metricEn: '01',
        metricAr: '01',
        metricNoteEn: 'Unified merit standard',
        metricNoteAr: 'معيار اعتماد موحّد',
      },
      {
        idx: '03',
        shortEn: 'Tier Earned',
        shortAr: 'منح الاعتماد',
        titleEn: 'Earn a transparent tier',
        titleItalicEn: 'that grows with you.',
        titleAr: 'احصل على تصنيف مهني شفاف يتطور معك.',
        descEn:
          'Certification cannot be bought. Once verified, you receive an earned tier — Associate, Professional, Senior Practitioner, or Principal — with a clear path upward.',
        descAr:
          'لا يمكن شراء الاعتماد. بعد اجتياز التقييم تُمنح مستوى واضحاً يبدأ من Associate وحتى Principal مع مسار ترقٍ شفاف.',
        pointsEn: [
          'Cannot be purchased or faked',
          'Signals immediate credibility to boards',
          'Clear upgrade criteria over time',
        ],
        pointsAr: [
          'اعتماد موثق غير قابل للشراء',
          'يعزز مصداقيتك أمام مجالس الإدارة',
          'معايير واضحة للترقي المهني',
        ],
        shiftLabelEn: 'Career positioning',
        shiftLabelAr: 'المكانة المهنية',
        shiftFromEn: 'Constantly re-proving yourself in pitches',
        shiftFromAr: 'إعادة إثبات نفسك مع كل عميل جديد',
        shiftToEn: 'Pre-validated authority from day one',
        shiftToAr: 'موثوقية معتمدة قبل الاجتماع الأول',
        metricEn: 'I–IV',
        metricAr: 'I–IV',
        metricNoteEn: 'Certified progression path',
        metricNoteAr: 'سلم اعتماد واضح',
      },
      {
        idx: '04',
        shortEn: 'Global Mandates',
        shortAr: 'مشاريع عالمية',
        titleEn: 'Spend less time chasing,',
        titleItalicEn: 'more time delivering.',
        titleAr: 'وقت أقل في البحث ووقت أكثر في الإنجاز.',
        descEn:
          'Connect directly with serious GCC and global commissions matched to your tier and domain — increasing billable utilization and international collaboration.',
        descAr:
          'احصل على فرص مشاريع جادة في الخليج والعالم متوافقة مع مستواك وتخصصك لرفع أيام عملك الفعلية وتعاونك الدولي.',
        pointsEn: [
          'Higher-calibre enterprise & board work',
          'Reduced unpaid business-development drag',
          'Cross-border teams across India, UAE & KSA',
        ],
        pointsAr: [
          'مشاريع استراتيجية عالية القيمة',
          'تقليل الجهد المهدر في التسويق الفردي',
          'فرق دولية عبر الهند والإمارات والسعودية',
        ],
        shiftLabelEn: 'Utilization focus',
        shiftLabelAr: 'كفاءة العائد',
        shiftFromEn: 'Feast-or-famine referral pipeline',
        shiftFromAr: 'اعتماد غير مستقر على العلاقات الشخصية',
        shiftToEn: 'Structured global mandate flow',
        shiftToAr: 'تدفق منتظم لفرص مشاريع عالمية',
        metricEn: '9 Areas',
        metricAr: '9 مجالات',
        metricNoteEn: 'Cross-border opportunities',
        metricNoteAr: 'فرص إقليمية وعالمية',
      },
    ],
  },
  firms: {
    labelEn: 'For Firms',
    labelAr: 'لشركات الاستشارات',
    eyebrowEn: 'Firm Partnership Flow · Elastic Scale',
    eyebrowAr: 'رحلة القيمة للشركات · نمو مرن دون أعباء',
    headingEn: 'How OptimIQ helps boutique firms',
    headingItalicEn: 'win bigger bids.',
    headingAr: 'كيف تساعد OptimIQ شركتك على الفوز بمناقصات أكبر.',
    ctaEn: 'Register Your Firm',
    ctaAr: 'سجّل شركتك الآن',
    ctaHref: '/b94e2c71a5d3/for-consulting-firms#firm-req-form',
    steps: [
      {
        idx: '01',
        shortEn: 'Register Firm',
        shortAr: 'تسجيل الشركة',
        titleEn: 'Position your practice in',
        titleItalicEn: 'one minute.',
        titleAr: 'عرّف بممارسة شركتك خلال دقيقة واحدة.',
        descEn:
          'Share your firm size, core sector strengths, and whether you seek qualified client leads, certified bench capacity, or both simultaneously.',
        descAr:
          'شاركنا حجم فريقك ومجالات قوتك، وما إذا كنت تبحث عن عملاء جدد أو خبراء معتمدين عند الطلب أو كليهما معاً.',
        pointsEn: [
          'Designed for boutique & mid-size firms',
          'Dual toggle: leads, bench, or both',
          'Win-back benchmark linked automatically',
        ],
        pointsAr: [
          'مصمّم للشركات المتخصصة والمتوسطة',
          'خيار مرن: فرص مشاريع أو خبراء أو كلاهما',
          'إرفاق تقدير الإيرادات القابلة للاستعادة',
        ],
        shiftLabelEn: 'Partnership setup',
        shiftLabelAr: 'انطلاقة الشراكة',
        shiftFromEn: 'Growth capped by headcount & brand size',
        shiftFromAr: 'نمو مقيّد بحجم الفريق واسم العلامة',
        shiftToEn: 'Elastic network leverage',
        shiftToAr: 'توسّع مرن عبر شبكة معتمدة',
        metricEn: '1 min',
        metricAr: 'دقيقة',
        metricNoteEn: 'Onboarding brief',
        metricNoteAr: 'تسجيل أولي سريع',
      },
      {
        idx: '02',
        shortEn: 'Matched Bids',
        shortAr: 'فرص متوافقة',
        titleEn: 'Compete on delivery proof,',
        titleItalicEn: 'not ad spend.',
        titleAr: 'نافس بجودة التنفيذ لا بحجم الإنفاق التسويقي.',
        descEn:
          'Gain access to serious enterprise mandates aligned precisely to your core domains — helping clients compare actual outcomes rather than defaulting to big logos.',
        descAr:
          'اصل إلى مناقصات ومشاريع مؤسسية متوافقة مع تخصصك الدقيق لمنافسة الشركات الكبرى بالنتائج المثبتة.',
        pointsEn: [
          'Mandates matched to proven capabilities',
          'Levels the field against giant logos',
          'Higher conversion on qualified scope',
        ],
        pointsAr: [
          'مطابقة الفرص مع قدراتك الفعلية',
          'منافسة عادلة أمام العلامات العالمية',
          'رفع كفاءة التحويل في المناقصات',
        ],
        shiftLabelEn: 'Win dynamics',
        shiftLabelAr: 'فرص الفوز',
        shiftFromEn: 'Losing bids purely to bigger logos',
        shiftFromAr: 'خسارة المناقصات لصالح أسماء أكبر',
        shiftToEn: 'Evaluated on verified capability',
        shiftToAr: 'التقييم وفق القدرة التنفيذية المثبتة',
        metricEn: 'Fit+',
        metricAr: 'توافق أدق',
        metricNoteEn: 'Aligned mandate pipeline',
        metricNoteAr: 'فرص مطابقة للتخصص',
      },
      {
        idx: '03',
        shortEn: 'Certified Bench',
        shortAr: 'خبراء عند الطلب',
        titleEn: 'Plug in verified specialists',
        titleItalicEn: 'whenever you need.',
        titleAr: 'أضف خبراء معتمدين متى احتجت إليهم.',
        descEn:
          'Never decline a multi-disciplinary mandate because a single skill is missing or your core team is booked. Add pre-vetted experts seamlessly.',
        descAr:
          'لا ترفض مشروعاً مهماً لنقص تخصص محدد أو امتلاء طاقة فريقك؛ عزّز فريقك بخبراء مجتازين للفحص الثلاثي فوراً.',
        pointsEn: [
          'Fills niche capability gaps rapidly',
          'Every bench expert is pre-verified',
          'Zero permanent payroll commitment',
        ],
        pointsAr: [
          'سد فجوات التخصصات النادرة بسرعة',
          'جميع الخبراء اجتازوا الفحص المستقل',
          'دون التزامات رواتب ثابتة إضافية',
        ],
        shiftLabelEn: 'Delivery capacity',
        shiftLabelAr: 'الطاقة الاستيعابية',
        shiftFromEn: 'Turning away work when team is full',
        shiftFromAr: 'رفض مشاريع عند امتلاء الفريق',
        shiftToEn: 'Say yes with on-demand specialists',
        shiftToAr: 'قبول المشاريع بخبراء معتمدين عند الطلب',
        metricEn: '0%',
        metricAr: '0%',
        metricNoteEn: 'Extra fixed bench payroll',
        metricNoteAr: 'تكاليف رواتب ثابتة إضافية',
      },
      {
        idx: '04',
        shortEn: 'Scale Revenue',
        shortAr: 'مضاعفة الإيرادات',
        titleEn: 'Recover missed mandates',
        titleItalicEn: 'and protect margins.',
        titleAr: 'استعد الفرص الفائتة وحافظ على هوامشك.',
        descEn:
          'Combine qualified deal flow with flexible senior execution to expand annual revenue without inflating overhead during quieter quarters.',
        descAr:
          'اجمع بين تدفق المشاريع الملائمة والمرونة التنفيذية لرفع إيراداتك السنوية وحماية ربحيتك في مختلف دورات السوق.',
        pointsEn: [
          'Convert previously declined RFPs',
          'Keep core utilization consistently high',
          'Scale up or down cleanly per mandate',
        ],
        pointsAr: [
          'تحويل الفرص المرفوضة سابقاً إلى عقود',
          'الحفاظ على كفاءة تشغيل فريقك الأساسي',
          'مرونة التوسع والتقليص حسب كل مشروع',
        ],
        shiftLabelEn: 'Margin structure',
        shiftLabelAr: 'هيكلة الربحية',
        shiftFromEn: 'Heavy idle cost between large wins',
        shiftFromAr: 'أعباء ثابتة مرتفعة بين المشاريع',
        shiftToEn: 'Elastic scale · protected margins',
        shiftToAr: 'نمو مرن وهوامش ربح محمية',
        metricEn: 'Scale',
        metricAr: 'نمو مرن',
        metricNoteEn: 'Revenue without headcount bloat',
        metricNoteAr: 'إيرادات أعلى دون تضخم',
      },
    ],
  },
};

/** Bespoke animated SVG architectural schematic morphing smoothly per flow stage (01 → 04). */
function BenefitStageGraphic({ stepIndex }: { stepIndex: 0 | 1 | 2 | 3 }) {
  return (
    <div className="relative w-full max-w-[320px] aspect-square mx-auto flex items-center justify-center">
      <AnimatePresence mode="wait">
        {stepIndex === 0 && (
          <motion.svg
            key="flow-gfx-0"
            viewBox="0 0 280 280"
            className="w-full h-full"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
            aria-hidden="true"
          >
            <line x1="140" y1="16" x2="140" y2="264" stroke="rgba(123,213,194,0.14)" strokeWidth="1" strokeDasharray="3 5" />
            <line x1="16" y1="140" x2="264" y2="140" stroke="rgba(123,213,194,0.14)" strokeWidth="1" strokeDasharray="3 5" />
            {[36, 70, 104].map((r, i) => (
              <motion.circle
                key={r}
                cx="140"
                cy="140"
                r={r}
                fill="none"
                stroke={i === 0 ? '#7BD5C2' : 'rgba(123,213,194,0.28)'}
                strokeWidth={i === 0 ? '1.5' : '1'}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.75, delay: i * 0.1, ease: EASE_EDITORIAL }}
              />
            ))}
            {[0, 90, 180, 270].map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const x2 = 140 + Math.cos(rad) * 104;
              const y2 = 140 + Math.sin(rad) * 104;
              return (
                <motion.circle
                  key={deg}
                  cx={x2}
                  cy={y2}
                  r="4"
                  fill="#061A17"
                  stroke="#7BD5C2"
                  strokeWidth="1.5"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.25 + idx * 0.08, ease: EASE_EDITORIAL }}
                  style={{ transformOrigin: `${x2}px ${y2}px` }}
                />
              );
            })}
            <motion.circle
              cx="140"
              cy="140"
              r="14"
              fill="#7BD5C2"
              initial={{ scale: 0.6 }}
              animate={{ scale: [1, 1.14, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '140px 140px' }}
            />
          </motion.svg>
        )}

        {stepIndex === 1 && (
          <motion.svg
            key="flow-gfx-1"
            viewBox="0 0 280 280"
            className="w-full h-full"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
            aria-hidden="true"
          >
            {/* Three converging verification streams through 3 gates */}
            {[64, 140, 216].map((y, i) => (
              <React.Fragment key={y}>
                <motion.path
                  d={`M 24 ${y} C 92 ${y}, 116 140, 188 140 L 256 140`}
                  fill="none"
                  stroke={i === 1 ? '#7BD5C2' : 'rgba(123,213,194,0.42)'}
                  strokeWidth={i === 1 ? '1.8' : '1.2'}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: i * 0.1, ease: EASE_EDITORIAL }}
                />
                <motion.circle
                  cx="24"
                  cy={y}
                  r="5"
                  fill="#061A17"
                  stroke="#7BD5C2"
                  strokeWidth="1.5"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.35, delay: i * 0.08 }}
                  style={{ transformOrigin: `24px ${y}px` }}
                />
              </React.Fragment>
            ))}
            {[102, 148, 194].map((x, idx) => (
              <motion.line
                key={x}
                x1={x}
                y1="44"
                x2={x}
                y2="236"
                stroke="rgba(245,247,245,0.22)"
                strokeWidth="1"
                strokeDasharray="3 5"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.55, delay: 0.15 + idx * 0.1, ease: EASE_EDITORIAL }}
                style={{ transformOrigin: `${x}px 140px` }}
              />
            ))}
            <motion.circle
              cx="256"
              cy="140"
              r="8"
              fill="#7BD5C2"
              initial={{ scale: 0 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: 0.6 }}
              style={{ transformOrigin: '256px 140px' }}
            />
          </motion.svg>
        )}

        {stepIndex === 2 && (
          <motion.svg
            key="flow-gfx-2"
            viewBox="0 0 280 280"
            className="w-full h-full"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
            aria-hidden="true"
          >
            {/* Ranked shortlist matrix & calibrated elevation bars */}
            <line x1="28" y1="224" x2="252" y2="224" stroke="rgba(123,213,194,0.35)" strokeWidth="1" />
            {[
              { x: 46, h: 64, fill: 'rgba(123,213,194,0.35)' },
              { x: 98, h: 102, fill: 'rgba(123,213,194,0.58)' },
              { x: 150, h: 138, fill: '#7BD5C2' },
              { x: 202, h: 172, fill: '#D8F8ED' },
            ].map((bar, i) => (
              <React.Fragment key={bar.x}>
                <motion.rect
                  x={bar.x}
                  y={224 - bar.h}
                  width="32"
                  height={bar.h}
                  fill={bar.fill}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.62, delay: i * 0.1, ease: EASE_EDITORIAL }}
                  style={{ transformOrigin: `${bar.x + 16}px 224px` }}
                />
                <motion.circle
                  cx={bar.x + 16}
                  cy={224 - bar.h - 14}
                  r="4"
                  fill={i === 3 ? '#7BD5C2' : '#061A17'}
                  stroke="#7BD5C2"
                  strokeWidth="1.4"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.35 + i * 0.1 }}
                />
              </React.Fragment>
            ))}
            <motion.path
              d="M 62 146 L 114 108 L 166 72 L 218 38"
              fill="none"
              stroke="rgba(245,247,245,0.45)"
              strokeWidth="1"
              strokeDasharray="3 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: EASE_EDITORIAL }}
            />
          </motion.svg>
        )}

        {stepIndex === 3 && (
          <motion.svg
            key="flow-gfx-3"
            viewBox="0 0 280 280"
            className="w-full h-full"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
            aria-hidden="true"
          >
            <line x1="28" y1="226" x2="252" y2="226" stroke="rgba(123,213,194,0.3)" strokeWidth="1" />
            <line x1="28" y1="168" x2="252" y2="168" stroke="rgba(123,213,194,0.12)" strokeWidth="1" strokeDasharray="3 5" />
            <line x1="28" y1="110" x2="252" y2="110" stroke="rgba(123,213,194,0.12)" strokeWidth="1" strokeDasharray="3 5" />
            <line x1="28" y1="52" x2="252" y2="52" stroke="rgba(123,213,194,0.12)" strokeWidth="1" strokeDasharray="3 5" />
            {/* Conventional flat baseline */}
            <motion.path
              d="M 28 198 L 96 190 L 168 184 L 248 176"
              fill="none"
              stroke="rgba(245,247,245,0.28)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
            />
            {/* OptimIQ compounding curve */}
            <motion.path
              d="M 28 202 C 88 196, 134 152, 182 112 C 208 90, 228 66, 248 48"
              fill="none"
              stroke="#7BD5C2"
              strokeWidth="2.4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.0, delay: 0.15, ease: EASE_EDITORIAL }}
            />
            <motion.circle
              cx="248"
              cy="48"
              r="7"
              fill="#7BD5C2"
              initial={{ scale: 0 }}
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: 0.8 }}
              style={{ transformOrigin: '248px 48px' }}
            />
            <motion.line
              x1="248"
              y1="56"
              x2="248"
              y2="176"
              stroke="rgba(123,213,194,0.45)"
              strokeWidth="1"
              strokeDasharray="2 3"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              style={{ transformOrigin: '248px 176px' }}
            />
          </motion.svg>
        )}
      </AnimatePresence>
    </div>
  );
}

interface BenefitFlowSectionProps {
  /** 'all' shows interactive domain tabs on Homepage; specific domain locks to that page. */
  domain: 'all' | BenefitDomain;
  id?: string;
}

export function BenefitFlowSection({ domain, id }: BenefitFlowSectionProps) {
  const { isAr } = useLanguage();
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.25 });

  const [activeDomain, setActiveDomain] = useState<BenefitDomain>(
    domain === 'all' ? 'clients' : domain
  );
  const [stepIdx, setStepIdx] = useState<0 | 1 | 2 | 3>(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const flow = DOMAIN_FLOWS[activeDomain];
  const step = flow.steps[stepIdx];

  // Auto-cycle smoothly while visible (pauses immediately when user clicks or disables)
  useEffect(() => {
    if (!autoPlay || !inView || prefersReduced) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => ((prev + 1) % 4) as 0 | 1 | 2 | 3);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [autoPlay, inView, prefersReduced, activeDomain]);

  const selectStep = (i: 0 | 1 | 2 | 3) => {
    setStepIdx(i);
    setAutoPlay(false);
  };

  const selectDomain = (d: BenefitDomain) => {
    setActiveDomain(d);
    setStepIdx(0);
    setAutoPlay(true);
  };

  const goPrev = () => {
    setStepIdx((prev) => ((prev + 3) % 4) as 0 | 1 | 2 | 3);
    setAutoPlay(false);
  };

  const goNext = () => {
    setStepIdx((prev) => ((prev + 1) % 4) as 0 | 1 | 2 | 3);
    setAutoPlay(false);
  };

  const progressFraction = (stepIdx + 1) / 4;

  return (
    <section
      ref={sectionRef}
      id={id}
      className="surface-dark editorial-grid-dark relative overflow-hidden py-24 lg:py-32 scroll-mt-20"
    >
      <AmbientSpotlight size={720} color="rgba(123, 213, 194, 0.1)" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top editorial header + optional domain tabs (Homepage) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#7BD5C2]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#7BD5C2]">
                {isAr ? flow.eyebrowAr : flow.eyebrowEn}
              </span>
            </div>
            <h2 className="serif-brand text-[2.3rem] sm:text-[3.2rem] leading-[1.05] font-normal text-[#F5F7F5]">
              <WordReveal
                inViewOnly
                text={isAr ? flow.headingAr : flow.headingEn}
                stagger={0.04}
              />
              {!isAr && (
                <>
                  {' '}
                  <em className="italic text-[#9FE7D6]">
                    <WordReveal
                      inViewOnly
                      text={flow.headingItalicEn}
                      delay={0.14}
                      stagger={0.05}
                    />
                  </em>
                </>
              )}
            </h2>
          </div>

          {domain === 'all' && (
            <div
              role="tablist"
              aria-label={isAr ? 'اختر المسار' : 'Select audience flow'}
              className="flex flex-wrap items-center gap-6 border-b border-[#7BD5C2]/20 self-start lg:self-end"
            >
              {(['clients', 'consultants', 'firms'] as const).map((d) => {
                const active = activeDomain === d;
                return (
                  <button
                    key={d}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectDomain(d)}
                    className={`relative pb-3 text-[13px] whitespace-nowrap transition-colors ${
                      active
                        ? 'text-[#F5F7F5] font-semibold'
                        : 'text-[#9EB9B0] hover:text-[#F5F7F5]'
                    }`}
                  >
                    <span>{isAr ? DOMAIN_FLOWS[d].labelAr : DOMAIN_FLOWS[d].labelEn}</span>
                    {active && (
                      <motion.span
                        layoutId="benefit-flow-tab"
                        transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                        className="absolute bottom-[-1px] inset-x-0 h-[2px] bg-[#7BD5C2]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Continuous animated signal conduit (horizontal on md+, compact vertical on mobile) */}
        <div className="relative pt-2 pb-2">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[21px] inset-x-0 h-px bg-[#7BD5C2]/20"
          />
          {/* Animated filled progress rail */}
          <motion.div
            aria-hidden="true"
            className="hidden md:block absolute top-[21px] inset-x-0 h-[2px] bg-[#7BD5C2] origin-left rtl:origin-right"
            animate={{ scaleX: progressFraction }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          />
          {/* Traveling subtle luminous packet */}
          {!prefersReduced && inView && (
            <motion.div
              aria-hidden="true"
              className="hidden md:block absolute top-[19px] w-14 h-[6px] rounded-full bg-gradient-to-r from-transparent via-[#D8F8ED] to-transparent opacity-70 pointer-events-none"
              animate={{
                left: isAr ? ['88%', '4%'] : ['4%', '88%'],
              }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
            />
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 relative z-10">
            {flow.steps.map((s, idx) => {
              const i = idx as 0 | 1 | 2 | 3;
              const active = stepIdx === i;
              const passed = i <= stepIdx;
              return (
                <button
                  key={`${activeDomain}-${s.idx}`}
                  type="button"
                  onClick={() => selectStep(i)}
                  className="group text-start space-y-3 focus:outline-none"
                >
                  <div className="relative inline-flex items-center justify-center">
                    {active && !prefersReduced && (
                      <span
                        aria-hidden="true"
                        className="sonar-ring absolute inset-[-4px] rounded-full border border-[#7BD5C2]/55"
                      />
                    )}
                    <span
                      className={`relative w-7 h-7 rounded-full flex items-center justify-center mono-label text-[10px] transition-all duration-300 ${
                        active
                          ? 'bg-[#7BD5C2] text-[#061A17] font-semibold scale-110'
                          : passed
                            ? 'bg-[#0C2E2A] border border-[#7BD5C2] text-[#7BD5C2]'
                            : 'bg-[#061A17] border border-[#7BD5C2]/30 text-[#8FB0A6] group-hover:border-[#7BD5C2]'
                      }`}
                    >
                      {s.idx}
                    </span>
                  </div>

                  <div
                    className={`serif-brand text-[18px] sm:text-[20px] leading-snug transition-colors ${
                      active
                        ? 'text-[#F5F7F5] font-medium'
                        : passed
                          ? 'text-[#C6DCD5]'
                          : 'text-[#8FB0A6] group-hover:text-[#F5F7F5]'
                    }`}
                  >
                    {isAr ? s.shortAr : s.shortEn}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Spotlight Panel (zero outer box — separated cleanly by top hairline only) */}
        <div className="pt-10 border-t border-[#7BD5C2]/20 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center min-h-[360px]">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeDomain}-${step.idx}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                className="space-y-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <span className="mono-label text-[10px] text-[#7BD5C2]">
                    {isAr
                      ? `المرحلة ${step.idx} من 04 · ${flow.labelAr}`
                      : `Stage ${step.idx} of 04 · ${flow.labelEn}`}
                  </span>
                  <div className="flex items-baseline gap-2.5">
                    <span className="serif-brand text-2xl sm:text-3xl text-[#7BD5C2] font-normal tabular-nums">
                      {isAr ? step.metricAr : step.metricEn}
                    </span>
                    <span className="mono-label text-[9px] text-[#9EB9B0]">
                      {isAr ? step.metricNoteAr : step.metricNoteEn}
                    </span>
                  </div>
                </div>

                <h3 className="serif-brand text-3xl sm:text-[2.6rem] leading-[1.08] font-normal text-[#F5F7F5]">
                  {isAr ? step.titleAr : step.titleEn}{' '}
                  {!isAr && <em className="italic text-[#9FE7D6]">{step.titleItalicEn}</em>}
                </h3>

                <p className="text-[15px] sm:text-[16px] text-[#C6DCD5] leading-[1.75] max-w-xl">
                  {isAr ? step.descAr : step.descEn}
                </p>

                {/* Staggered benefit signals (unboxed horizontal dots) */}
                <ul className="space-y-2.5 pt-1">
                  {(isAr ? step.pointsAr : step.pointsEn).map((pt, i) => (
                    <motion.li
                      key={pt}
                      initial={{ opacity: 0, x: isAr ? 10 : -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: 0.08 + i * 0.07, ease: EASE_EDITORIAL }}
                      className="flex items-center gap-3 text-[14px] text-[#E6F1EC]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7BD5C2] flex-shrink-0" aria-hidden="true" />
                      <span>{pt}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Open before -> with OptimIQ delta line */}
                <div className="pt-5 border-t border-[#7BD5C2]/15 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-[13px]">
                  <span className="mono-label text-[9px] text-[#8FB0A6] flex-shrink-0">
                    {isAr ? step.shiftLabelAr : step.shiftLabelEn}
                  </span>
                  <span className="text-[#8FB0A6] line-through decoration-[#8FB0A6]/45">
                    {isAr ? step.shiftFromAr : step.shiftFromEn}
                  </span>
                  <span className="text-[#7BD5C2] hidden sm:inline">{isAr ? '←' : '→'}</span>
                  <span className="text-[#F5F7F5] font-semibold">
                    {isAr ? step.shiftToAr : step.shiftToEn}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <BenefitStageGraphic stepIndex={stepIdx} />
          </div>
        </div>

        {/* Bottom quiet playback controls + domain CTA */}
        <div className="pt-6 border-t border-[#7BD5C2]/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label={isAr ? 'الخطوة السابقة' : 'Previous step'}
              className="w-9 h-9 text-[#C6DCD5] hover:text-[#7BD5C2] transition flex items-center justify-center"
            >
              {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              aria-label={
                autoPlay
                  ? isAr
                    ? 'إيقاف العرض التلقائي'
                    : 'Pause auto-play'
                  : isAr
                    ? 'تشغيل العرض التلقائي'
                    : 'Play flow'
              }
              className="inline-flex items-center gap-2 px-3 py-1.5 text-[11px] mono-label text-[#C6DCD5] hover:text-[#7BD5C2] transition"
            >
              {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
              <span>{autoPlay ? (isAr ? 'إيقاف مؤقت' : 'Auto') : isAr ? 'تشغيل' : 'Paused'}</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={isAr ? 'الخطوة التالية' : 'Next step'}
              className="w-9 h-9 text-[#C6DCD5] hover:text-[#7BD5C2] transition flex items-center justify-center"
            >
              {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

          <Link
            href={flow.ctaHref}
            className="btn-mint rounded-[2px] px-6 py-3 text-[12px] inline-flex items-center gap-2"
          >
            <span>{isAr ? flow.ctaAr : flow.ctaEn}</span>
            <span>{isAr ? '←' : '→'}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
