'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Cpu,
  GitBranch,
  Layers,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { EASE_EDITORIAL } from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

export type WorkflowDomain = 'clients' | 'consultants' | 'firms';

interface NodeDef {
  id: string;
  tagEn?: string;
  tagAr?: string;
  statusIdleEn: string;
  statusIdleAr: string;
  statusActiveEn: string;
  statusActiveAr: string;
  titleEn: string;
  titleAr: string;
  subEn: string;
  subAr: string;
  logEn: string;
  logAr: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: 'emerald' | 'teal' | 'amber' | 'slate';
}

interface BranchDef {
  branchTrueEn: string;
  branchTrueAr: string;
  branchFalseEn: string;
  branchFalseAr: string;
  trueNode: NodeDef;
  falseNode: NodeDef;
}

interface WorkflowSpec {
  eyebrowEn: string;
  eyebrowAr: string;
  leadEn: string;
  leadAr: string;
  tailEn: string;
  tailAr: string;
  nodes: [NodeDef, NodeDef, NodeDef, NodeDef];
  branches: BranchDef;
}

/**
 * Score-free branching workflow specifications — strictly aligned with the
 * client Blueprint rule: "No scores or thresholds are published on the page."
 */
const WORKFLOW_SPECS: Record<WorkflowDomain, WorkflowSpec> = {
  clients: {
    eyebrowEn: 'How Matching Works',
    eyebrowAr: 'كيف تعمل المطابقة',
    leadEn: 'From brief to verified shortlist.',
    leadAr: 'من موجز المشروع إلى قائمة مختصرة موثّقة.',
    tailEn:
      'Every requirement is matched by practice area, filtered through three independent checks, and routed directly into a curated shortlist.',
    tailAr:
      'يُطابَق كل طلب مع المجال التخصصي ويمر بثلاثة فحوصات مستقلة ليصل إليك كقائمة مختصرة من الخبراء الموثّقين.',
    nodes: [
      {
        id: 'trigger',
        tagEn: 'Trigger',
        tagAr: 'مُشغِّل',
        statusIdleEn: 'Queued',
        statusIdleAr: 'بانتظار',
        statusActiveEn: 'Triggered',
        statusActiveAr: 'تم التفعيل',
        titleEn: 'Share your need',
        titleAr: 'شاركنا متطلباتك',
        subEn: '2 minutes, online brief submitted',
        subAr: 'موجز إلكتروني خلال دقيقتين',
        logEn: 'STEP 01  INTAKE       Requirement received · Matched to primary practice lever',
        logAr: 'خطوة 01  استلام       تم استلام المتطلبات وتحديد المجال الرئيسي',
        icon: Zap,
        tone: 'emerald',
      },
      {
        id: 'router',
        statusIdleEn: 'Pending',
        statusIdleAr: 'قيد الانتظار',
        statusActiveEn: 'Matched',
        statusActiveAr: 'تمت المطابقة',
        titleEn: 'Lever & role router',
        titleAr: 'توجيه التخصص والدور',
        subEn: 'Maps nine levers + engagement role',
        subAr: 'تحديد المجال من التسعة والدور الأنسب',
        logEn: 'STEP 02  ROUTING      Role & practice lever assigned for shortlisting',
        logAr: 'خطوة 02  توجيه        تم تحديد التخصص والدور الاستشاري الأنسب',
        icon: Layers,
        tone: 'teal',
      },
      {
        id: 'gate',
        statusIdleEn: 'Pending',
        statusIdleAr: 'قيد الانتظار',
        statusActiveEn: 'Checked',
        statusActiveAr: 'تم الفحص',
        titleEn: 'Three checks gate',
        titleAr: 'بوابة الفحوصات الثلاثة',
        subEn: 'Knowledge · Behavior · Judgment',
        subAr: 'المعرفة · السلوك · الحكم المهني',
        logEn: 'STEP 03  VERIFICATION Knowledge confirmed · Behavior & Judgment reviewed',
        logAr: 'خطوة 03  تحقق         تأكيد المعرفة ومراجعة السلوك والحكم المهني',
        icon: ShieldCheck,
        tone: 'emerald',
      },
      {
        id: 'if',
        statusIdleEn: 'Pending',
        statusIdleAr: 'قيد الانتظار',
        statusActiveEn: 'Reviewed',
        statusActiveAr: 'تمت المراجعة',
        titleEn: 'If checks confirmed',
        titleAr: 'هل تأكدت النتائج؟',
        subEn: 'Past client confirmation + panel review',
        subAr: 'تأكيد العملاء السابقين ومراجعة اللجنة',
        logEn: 'STEP 04  PANEL        Confirmed by past clients → cleared for client desk',
        logAr: 'خطوة 04  لجنة         تأكيد العملاء السابقين ← جاهز للعرض على العميل',
        icon: GitBranch,
        tone: 'amber',
      },
    ],
    branches: {
      branchTrueEn: 'Confirmed',
      branchTrueAr: 'مؤكّد',
      branchFalseEn: 'Not yet',
      branchFalseAr: 'غير مؤكد',
      trueNode: {
        id: 'shortlist',
        statusIdleEn: 'Standby',
        statusIdleAr: 'جاهز',
        statusActiveEn: 'Shortlisted',
        statusActiveAr: 'ضمن القائمة',
        titleEn: 'Get a shortlist',
        titleAr: 'قائمة مختصرة جاهزة',
        subEn: 'Evaluated, matched profiles delivered',
        subAr: 'ملفات مقيّمة ومتوافقة مع مشروعك',
        logEn: 'COMPLETE SHORTLIST    Evaluated profiles ready · Agree terms & deliver',
        logAr: 'مكتمل    القائمة      ملفات موثّقة جاهزة · اتفاق على الشروط والانطلاق',
        icon: CheckCircle2,
        tone: 'emerald',
      },
      falseNode: {
        id: 'hold',
        statusIdleEn: 'Held',
        statusIdleAr: 'محتجز',
        statusActiveEn: 'Filtered',
        statusActiveAr: 'مستبعد',
        titleEn: 'Held from client view',
        titleAr: 'حجب عن العميل',
        subEn: 'Unverified profiles never reach clients',
        subAr: 'لا تصل أي ملفات غير موثقة للعملاء',
        logEn: 'COMPLETE FILTER       Unverified profiles held back — standard protected',
        logAr: 'مكتمل    تصفية        حجب الملفات غير المؤكدة حفاظاً على المعيار',
        icon: Cpu,
        tone: 'slate',
      },
    },
  },
  consultants: {
    eyebrowEn: 'One Standard for Everyone',
    eyebrowAr: 'معيار واحد للجميع',
    leadEn: 'Your completed work leads the way.',
    leadAr: 'إنجازاتك الفعلية تتحدث أولاً.',
    tailEn:
      'Global firm, boutique, or independent: every professional passes the same independent evaluation before matching to mandates.',
    tailAr:
      'شركة عالمية أو متخصصة أو مستقل: يخضع الجميع لنفس التقييم المستقل قبل الترشيح للمشاريع.',
    nodes: [
      {
        id: 'c-trigger',
        tagEn: 'Trigger',
        tagAr: 'مُشغِّل',
        statusIdleEn: 'Queued',
        statusIdleAr: 'بانتظار',
        statusActiveEn: 'Triggered',
        statusActiveAr: 'تم التفعيل',
        titleEn: 'Register in 2 minutes',
        titleAr: 'التسجيل خلال دقيقتين',
        subEn: 'Verify email & phone, then continue',
        subAr: 'تأكيد البريد والهاتف ثم إكمال الملف',
        logEn: 'STEP 01  REGISTER     Account created · Complete your full profile in the portal',
        logAr: 'خطوة 01  تسجيل        إنشاء الحساب · أكمل ملفك التفصيلي في البوابة',
        icon: Zap,
        tone: 'emerald',
      },
      {
        id: 'c-domain',
        statusIdleEn: 'Pending',
        statusIdleAr: 'قيد الانتظار',
        statusActiveEn: 'Reviewed',
        statusActiveAr: 'تمت المراجعة',
        titleEn: 'Build profile & cases',
        titleAr: 'الملف والأعمال المنجزة',
        subEn: 'Save and resume anytime in the portal',
        subAr: 'احفظ وتابع في أي وقت داخل البوابة',
        logEn: 'STEP 02  EVIDENCE     Expertise & real case evidence logged confidentially',
        logAr: 'خطوة 02  إثبات        توثيق الخبرة ودراسات الحالة بسرية تامة',
        icon: Layers,
        tone: 'teal',
      },
      {
        id: 'c-calls',
        statusIdleEn: 'Pending',
        statusIdleAr: 'قيد الانتظار',
        statusActiveEn: 'Confirmed',
        statusActiveAr: 'مؤكّد',
        titleEn: 'Interview & checks',
        titleAr: 'المقابلة والتحقق',
        subEn: 'Short conversation + past client calls',
        subAr: 'حوار مهني قصير ومراجعة العملاء السابقين',
        logEn: 'STEP 03  INTERVIEW    Conversation complete · Real impact confirmed directly',
        logAr: 'خطوة 03  مقابلة       اكتمال المقابلة وتأكيد الأثر من العملاء السابقين',
        icon: ShieldCheck,
        tone: 'emerald',
      },
      {
        id: 'c-if',
        statusIdleEn: 'Pending',
        statusIdleAr: 'قيد الانتظار',
        statusActiveEn: 'Assigned',
        statusActiveAr: 'تم التصنيف',
        titleEn: 'Panel sets standing',
        titleAr: 'تحديد المستوى المعتمد',
        subEn: 'Associate through Principal tier',
        subAr: 'من Associate وحتى Principal',
        logEn: 'STEP 04  STANDING     Experienced reviewers confirm your certified standing',
        logAr: 'خطوة 04  تصنيف        لجنة المراجعة تؤكد مستواك المهني المعتمد',
        icon: GitBranch,
        tone: 'amber',
      },
    ],
    branches: {
      branchTrueEn: 'Mandate match',
      branchTrueAr: 'مطابقة مشروع',
      branchFalseEn: 'Growth path',
      branchFalseAr: 'مسار النمو',
      trueNode: {
        id: 'c-board',
        statusIdleEn: 'Standby',
        statusIdleAr: 'جاهز',
        statusActiveEn: 'Matched',
        statusActiveAr: 'متوافق',
        titleEn: 'Selected mandates',
        titleAr: 'مشاريع منتقاة',
        subEn: 'GCC, Europe & Asia-Pacific work',
        subAr: 'فرص عبر الخليج وأوروبا وآسيا',
        logEn: 'COMPLETE MATCHED      Profile shown only when a specific mandate matches',
        logAr: 'مكتمل    مطابقة       يبقى ملفك سرياً ويُعرض فقط عند مطابقة مشروع',
        icon: Sparkles,
        tone: 'emerald',
      },
      falseNode: {
        id: 'c-squad',
        statusIdleEn: 'Ongoing',
        statusIdleAr: 'مستمر',
        statusActiveEn: 'Updated',
        statusActiveAr: 'مُحدّث',
        titleEn: 'Grow through delivery',
        titleAr: 'ارتقِ مع كل إنجاز',
        subEn: 'Client feedback moves you upward',
        subAr: 'تقييم العملاء يدفعك للمستوى الأعلى',
        logEn: 'ONGOING  GROWTH       Continued work and client feedback raise your tier',
        logAr: 'مستمر    نمو          استمرارية الإنجاز وتقييم العملاء يرفعان تصنيفك',
        icon: Users,
        tone: 'slate',
      },
    },
  },
  firms: {
    eyebrowEn: 'The Firm Partnership Flow',
    eyebrowAr: 'آلية شراكة الشركات',
    leadEn: 'Compete on merit. Keep your brand.',
    leadAr: 'نافس بالجدارة، وحافظ على هويتك.',
    tailEn:
      'Matched opportunities flow to your certified practitioners — and when a mandate outgrows your team, OptimIQ’s verified bench fills the gap.',
    tailAr:
      'تصلك الفرص المتوافقة مع خبرائك المعتمدين، وعندما يكبر المشروع عن طاقة فريقك يغطي فريق OptimIQ الموثّق الفجوة.',
    nodes: [
      {
        id: 'f-trigger',
        tagEn: 'Trigger',
        tagAr: 'مُشغِّل',
        statusIdleEn: 'Queued',
        statusIdleAr: 'بانتظار',
        statusActiveEn: 'Triggered',
        statusActiveAr: 'تم التفعيل',
        titleEn: 'Register your firm',
        titleAr: 'تسجيل الشركة',
        subEn: 'Firm + practitioner profiles',
        subAr: 'بيانات الشركة وملفات الخبراء',
        logEn: 'STEP 01  REGISTER     Firm profile submitted · Brand stays strictly yours',
        logAr: 'خطوة 01  تسجيل        تم تسجيل الشركة مع احتفاظك الكامل بعلامتك',
        icon: Zap,
        tone: 'emerald',
      },
      {
        id: 'f-audit',
        statusIdleEn: 'Pending',
        statusIdleAr: 'قيد الانتظار',
        statusActiveEn: 'Certified',
        statusActiveAr: 'معتمد',
        titleEn: 'Certify practitioners',
        titleAr: 'اعتماد فريقك',
        subEn: 'Merit over marketing credential',
        subAr: 'شهادة مستقلة قائمة على الجدارة',
        logEn: 'STEP 02  CERTIFY      Each practitioner reviewed to the Gold Standard',
        logAr: 'خطوة 02  اعتماد       مراجعة الخبراء وفق المعيار الموحّد',
        icon: Layers,
        tone: 'teal',
      },
      {
        id: 'f-verify',
        statusIdleEn: 'Pending',
        statusIdleAr: 'قيد الانتظار',
        statusActiveEn: 'Matched',
        statusActiveAr: 'تمت المطابقة',
        titleEn: 'Pre-qualified mandates',
        titleAr: 'فرص مشاريع مؤهلة',
        subEn: 'Matched to your firm specialism',
        subAr: 'متوافقة مع تخصص شركتك الفعلي',
        logEn: 'STEP 03  SHORTLIST    Selected client mandates aligned to your practice',
        logAr: 'خطوة 03  ترشيح        مطابقة فرص عملاء منتقاة مع تخصص الشركة',
        icon: ShieldCheck,
        tone: 'emerald',
      },
      {
        id: 'f-if',
        statusIdleEn: 'Pending',
        statusIdleAr: 'قيد الانتظار',
        statusActiveEn: 'Checked',
        statusActiveAr: 'تم الفحص',
        titleEn: 'If bench needed',
        titleAr: 'هل تحتاج خبراء إضافيين؟',
        subEn: 'Add verified experts on demand',
        subAr: 'دعم عند الطلب أو تنفيذ مباشر',
        logEn: 'STEP 04  CAPACITY     Evaluating team capacity against mandate scope',
        logAr: 'خطوة 04  طاقة         مطابقة طاقة الفريق مع متطلبات المشروع',
        icon: GitBranch,
        tone: 'amber',
      },
    ],
    branches: {
      branchTrueEn: 'Bench on demand',
      branchTrueAr: 'خبراء عند الطلب',
      branchFalseEn: 'Core team',
      branchFalseAr: 'الفريق الأساسي',
      trueNode: {
        id: 'f-bench',
        statusIdleEn: 'Standby',
        statusIdleAr: 'جاهز',
        statusActiveEn: 'Ready',
        statusActiveAr: 'جاهز',
        titleEn: 'Add verified pool',
        titleAr: 'إضافة خبراء موثّقين',
        subEn: 'Say yes without fixed payroll',
        subAr: 'اقبل المشروع دون رواتب ثابتة',
        logEn: 'COMPLETE AUGMENTED    Verified specialists added beside your core team',
        logAr: 'مكتمل    دعم مرن      انضمام خبراء موثّقين إلى جانب فريقك الأساسي',
        icon: CheckCircle2,
        tone: 'emerald',
      },
      falseNode: {
        id: 'f-direct',
        statusIdleEn: 'Direct',
        statusIdleAr: 'مباشر',
        statusActiveEn: 'Active',
        statusActiveAr: 'مفعّل',
        titleEn: 'Deliver & grow a tier',
        titleAr: 'التنفيذ والنمو',
        subEn: 'Keep your brand and your clients',
        subAr: 'حافظ على علامتك وعلاقتك بعملائك',
        logEn: 'COMPLETE DIRECT       Core team delivers · Firm progresses toward next tier',
        logAr: 'مكتمل    مباشر        تنفيذ مباشر وتدرّج الشركة للمستوى الأعلى',
        icon: Users,
        tone: 'slate',
      },
    },
  },
};

function iconBadgeClasses(tone: NodeDef['tone']): string {
  if (tone === 'emerald') return 'bg-[#DCF5EC] text-[#0D6A4E]';
  if (tone === 'teal') return 'bg-[#E1F1F0] text-[#145B54]';
  if (tone === 'amber') return 'bg-[#F8EFE0] text-[#8B5A12]';
  return 'bg-[#ECEFED] text-[#47615A]';
}

function FlowCard({
  node,
  active,
  passed,
  isMutedBranch = false,
  onSelect,
  isAr,
}: {
  node: NodeDef;
  active: boolean;
  passed: boolean;
  isMutedBranch?: boolean;
  onSelect: () => void;
  isAr: boolean;
}) {
  const Icon = node.icon;
  const statusLabel = passed
    ? isAr
      ? node.statusActiveAr
      : node.statusActiveEn
    : isAr
      ? node.statusIdleAr
      : node.statusIdleEn;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative w-full text-start rounded-[10px] bg-white px-4 py-3.5 transition-all duration-300 focus:outline-none ${
        active
          ? 'border border-[#1E6C5D] shadow-[0_14px_34px_-12px_rgba(6,26,23,0.22),0_0_0_3px_rgba(123,213,194,0.28)] -translate-y-0.5'
          : passed && !isMutedBranch
            ? 'border border-[#2E8C77]/55 shadow-[0_6px_20px_-10px_rgba(6,26,23,0.12)]'
            : 'border border-[#D3DDD9] shadow-[0_2px_10px_-6px_rgba(6,26,23,0.08)] hover:border-[#2E8C77]/60'
      } ${isMutedBranch ? 'opacity-65' : ''}`}
    >
      {node.tagEn && (
        <span className="absolute -top-[18px] start-3 inline-flex items-center gap-1 rounded-t-[5px] bg-[#061A17] px-2 py-[2px] mono-label text-[9px] text-[#7BD5C2]">
          <Play className="w-2 h-2 fill-current" />
          <span>{isAr ? node.tagAr : node.tagEn}</span>
        </span>
      )}

      <span
        className={`absolute -top-[11px] end-3 inline-flex items-center gap-1 rounded-full px-2 py-[2px] text-[10px] font-medium border transition-colors duration-300 ${
          passed && !isMutedBranch
            ? 'bg-[#E2F8EE] border-[#A7E5CB] text-[#0D6A4E]'
            : active
              ? 'bg-[#061A17] border-[#061A17] text-[#7BD5C2]'
              : 'bg-[#F5F7F5] border-[#D3DDD9] text-[#5C7069]'
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            passed && !isMutedBranch
              ? 'bg-[#149A6E]'
              : active
                ? 'bg-[#7BD5C2] animate-pulse'
                : 'bg-[#9AAFA7]'
          }`}
        />
        <span>{statusLabel}</span>
      </span>

      <div className="flex items-start gap-2.5 pt-1">
        <span
          className={`w-6 h-6 rounded-[6px] flex items-center justify-center flex-shrink-0 ${iconBadgeClasses(
            node.tone
          )}`}
        >
          <Icon className="w-3.5 h-3.5" />
        </span>
        <div className="min-w-0">
          <div className="text-[13px] font-semibold text-[#061A17] leading-snug truncate">
            {isAr ? node.titleAr : node.titleEn}
          </div>
          <div className="text-[11px] text-[#5B7069] leading-snug mt-0.5 line-clamp-2">
            {isAr ? node.subAr : node.subEn}
          </div>
        </div>
      </div>
    </button>
  );
}

/** Attio-grade serpentine branching workflow graph (score-free, Blueprint-compliant). */
export function WorkflowNodeGraph({
  domain,
  allowSwitch = false,
  id,
}: {
  domain: WorkflowDomain;
  allowSwitch?: boolean;
  id?: string;
}) {
  const { isAr } = useLanguage();
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLElement | null>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.25 });

  const [selectedDomain, setSelectedDomain] = useState<WorkflowDomain>(domain);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);

  const spec = WORKFLOW_SPECS[selectedDomain];
  const allNodes: NodeDef[] = [
    spec.nodes[0],
    spec.nodes[1],
    spec.nodes[2],
    spec.nodes[3],
    spec.branches.trueNode,
    spec.branches.falseNode,
  ];
  const activeNode = allNodes[Math.min(step, 4)] || spec.nodes[0];

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setStep(4);
      setRunning(false);
      return;
    }
    setStep(0);
    setRunning(true);
  }, [inView, selectedDomain, prefersReduced]);

  useEffect(() => {
    if (!running || prefersReduced) return;
    if (step >= 4) {
      setRunning(false);
      return;
    }
    const t = window.setTimeout(() => setStep((s) => s + 1), 850);
    return () => window.clearTimeout(t);
  }, [running, step, prefersReduced]);

  const replay = () => {
    setStep(0);
    setRunning(true);
  };

  const selectNode = (idx: number) => {
    setRunning(false);
    setStep(idx);
  };

  return (
    <section
      ref={containerRef}
      id={id}
      className="py-20 lg:py-28 surface-paper border-t border-b border-[#C6D4CE] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#2E8C77]" aria-hidden="true" />
              <span className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? spec.eyebrowAr : spec.eyebrowEn}
              </span>
            </div>
            <h2 className="text-[1.85rem] sm:text-[2.55rem] leading-[1.15] tracking-[-0.025em] font-normal text-[#061A17]">
              <span className="serif-brand font-medium">
                {isAr ? spec.leadAr : spec.leadEn}
              </span>{' '}
              <span className="text-[#5B7069] font-normal">
                {isAr ? spec.tailAr : spec.tailEn}
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5 self-start lg:self-end">
            {allowSwitch && (
              <div
                role="tablist"
                aria-label={isAr ? 'اختر سير العمل' : 'Select workflow track'}
                className="flex items-center gap-5 border-b border-[#C6D4CE]"
              >
                {(
                  [
                    { id: 'clients', en: 'Clients', ar: 'العملاء' },
                    { id: 'consultants', en: 'Consultants', ar: 'المستشارون' },
                    { id: 'firms', en: 'Firms', ar: 'الشركات' },
                  ] as const
                ).map((t) => {
                  const active = selectedDomain === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedDomain(t.id)}
                      className={`relative pb-2.5 text-[13px] whitespace-nowrap transition-colors ${
                        active
                          ? 'text-[#061A17] font-semibold'
                          : 'text-[#5B7069] hover:text-[#061A17]'
                      }`}
                    >
                      <span>{isAr ? t.ar : t.en}</span>
                      {active && (
                        <motion.span
                          layoutId="wf-domain-tab"
                          transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                          className="absolute bottom-[-1px] inset-x-0 h-[2px] bg-[#061A17]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={replay}
              className="inline-flex items-center gap-2 text-[12px] mono-label text-[#061A17] hover:text-[#1E6C5D] transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isAr ? 'إعادة التشغيل' : 'Replay trace'}</span>
            </button>
          </div>
        </div>

        {/* Dot-grid architectural canvas — zero connector crossings */}
        <div className="dot-grid-light border-t border-b border-[#D3DDD9] py-12 px-4 sm:px-8 lg:px-10 relative overflow-hidden">
          <div className="hidden lg:block relative w-full max-w-[1060px] mx-auto" style={{ height: 416 }} dir="ltr">
            <svg
              viewBox="0 0 1060 416"
              className="absolute inset-0 w-full h-full pointer-events-none"
              fill="none"
              aria-hidden="true"
            >
              <path d="M 308 66 L 538 66" stroke="#CDD8D3" strokeWidth="1.4" />
              <path
                d="M 768 66 L 832 66 A 14 14 0 0 1 846 80 L 846 134 A 14 14 0 0 1 832 148 L 62 148 A 14 14 0 0 0 48 162 L 48 242 A 14 14 0 0 0 62 256 L 92 256"
                stroke="#CDD8D3"
                strokeWidth="1.4"
              />
              <path d="M 322 256 L 392 256" stroke="#CDD8D3" strokeWidth="1.4" />
              <path
                d="M 622 256 L 692 256 A 14 14 0 0 0 706 242 L 706 242 A 14 14 0 0 1 720 228 L 774 228"
                stroke="#CDD8D3"
                strokeWidth="1.4"
              />
              <path
                d="M 622 272 L 692 272 A 14 14 0 0 1 706 286 L 706 336 A 14 14 0 0 0 720 350 L 774 350"
                stroke="#CDD8D3"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />

              <motion.path
                d="M 308 66 L 538 66"
                stroke="#1E6C5D"
                strokeWidth="1.8"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: step >= 1 ? 1 : 0 }}
                transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
              />
              <motion.path
                d="M 768 66 L 832 66 A 14 14 0 0 1 846 80 L 846 134 A 14 14 0 0 1 832 148 L 62 148 A 14 14 0 0 0 48 162 L 48 242 A 14 14 0 0 0 62 256 L 92 256"
                stroke="#1E6C5D"
                strokeWidth="1.8"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: step >= 2 ? 1 : 0 }}
                transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
              />
              <motion.path
                d="M 322 256 L 392 256"
                stroke="#1E6C5D"
                strokeWidth="1.8"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: step >= 3 ? 1 : 0 }}
                transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              />
              <motion.path
                d="M 622 256 L 692 256 A 14 14 0 0 0 706 242 L 706 242 A 14 14 0 0 1 720 228 L 774 228"
                stroke="#1E6C5D"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: step >= 4 ? 1 : 0 }}
                transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
              />

              <circle cx="308" cy="66" r="3.5" fill={step >= 1 ? '#1E6C5D' : '#CDD8D3'} />
              <circle cx="538" cy="66" r="3.5" fill={step >= 1 ? '#1E6C5D' : '#CDD8D3'} />
              <circle cx="768" cy="66" r="3.5" fill={step >= 2 ? '#1E6C5D' : '#CDD8D3'} />
              <circle cx="92" cy="256" r="3.5" fill={step >= 2 ? '#1E6C5D' : '#CDD8D3'} />
              <circle cx="322" cy="256" r="3.5" fill={step >= 3 ? '#1E6C5D' : '#CDD8D3'} />
              <circle cx="392" cy="256" r="3.5" fill={step >= 3 ? '#1E6C5D' : '#CDD8D3'} />
              <circle cx="622" cy="256" r="3.5" fill={step >= 4 ? '#1E6C5D' : '#CDD8D3'} />
              <circle cx="622" cy="272" r="3" fill="#CDD8D3" />
              <circle cx="774" cy="228" r="3.5" fill={step >= 4 ? '#1E6C5D' : '#CDD8D3'} />
              <circle cx="774" cy="350" r="3" fill="#CDD8D3" />
            </svg>

            <span
              className={`absolute mono-label text-[9px] px-1.5 py-0.5 rounded bg-[#F7F9F8] transition-colors ${
                step >= 4 ? 'text-[#0D6A4E] font-semibold' : 'text-[#6A7F78]'
              }`}
              style={{ left: 632, top: 230 }}
            >
              {isAr ? spec.branches.branchTrueAr : spec.branches.branchTrueEn}
            </span>
            <span
              className="absolute mono-label text-[9px] px-1.5 py-0.5 rounded bg-[#F7F9F8] text-[#8A9D96]"
              style={{ left: 632, top: 280 }}
            >
              {isAr ? spec.branches.branchFalseAr : spec.branches.branchFalseEn}
            </span>

            <div className="absolute" style={{ left: 78, top: 24, width: 230 }} dir={isAr ? 'rtl' : 'ltr'}>
              <FlowCard
                node={spec.nodes[0]}
                active={step === 0}
                passed={step >= 0}
                onSelect={() => selectNode(0)}
                isAr={isAr}
              />
            </div>
            <div className="absolute" style={{ left: 538, top: 24, width: 230 }} dir={isAr ? 'rtl' : 'ltr'}>
              <FlowCard
                node={spec.nodes[1]}
                active={step === 1}
                passed={step >= 1}
                onSelect={() => selectNode(1)}
                isAr={isAr}
              />
            </div>
            <div className="absolute" style={{ left: 92, top: 214, width: 230 }} dir={isAr ? 'rtl' : 'ltr'}>
              <FlowCard
                node={spec.nodes[2]}
                active={step === 2}
                passed={step >= 2}
                onSelect={() => selectNode(2)}
                isAr={isAr}
              />
            </div>
            <div className="absolute" style={{ left: 392, top: 214, width: 230 }} dir={isAr ? 'rtl' : 'ltr'}>
              <FlowCard
                node={spec.nodes[3]}
                active={step === 3}
                passed={step >= 3}
                onSelect={() => selectNode(3)}
                isAr={isAr}
              />
            </div>
            <div className="absolute" style={{ left: 774, top: 186, width: 242 }} dir={isAr ? 'rtl' : 'ltr'}>
              <FlowCard
                node={spec.branches.trueNode}
                active={step === 4}
                passed={step >= 4}
                onSelect={() => selectNode(4)}
                isAr={isAr}
              />
            </div>
            <div className="absolute" style={{ left: 774, top: 308, width: 242 }} dir={isAr ? 'rtl' : 'ltr'}>
              <FlowCard
                node={spec.branches.falseNode}
                active={false}
                passed={false}
                isMutedBranch
                onSelect={() => selectNode(4)}
                isAr={isAr}
              />
            </div>
          </div>

          <div className="lg:hidden space-y-6 max-w-md mx-auto">
            {[spec.nodes[0], spec.nodes[1], spec.nodes[2], spec.nodes[3], spec.branches.trueNode].map(
              (node, idx) => (
                <div key={node.id} className="relative">
                  {idx > 0 && (
                    <div
                      aria-hidden="true"
                      className={`h-6 w-px mx-auto -mt-6 mb-0 transition-colors duration-300 ${
                        step >= idx ? 'bg-[#1E6C5D]' : 'bg-[#CDD8D3]'
                      }`}
                    />
                  )}
                  <div className="pt-2">
                    <FlowCard
                      node={node}
                      active={step === idx}
                      passed={step >= idx}
                      onSelect={() => selectNode(idx)}
                      isAr={isAr}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        <div className="bg-[#061A17] text-[#C6DCD5] px-5 sm:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedDomain}-${activeNode.id}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 min-w-0 font-mono text-[11px] sm:text-[12px]"
              dir="ltr"
            >
              <span className="w-2 h-2 rounded-full bg-[#7BD5C2] flex-shrink-0" />
              <span className="truncate">{isAr ? activeNode.logAr : activeNode.logEn}</span>
            </motion.div>
          </AnimatePresence>
          <span className="mono-label text-[9px] text-[#7BD5C2] flex-shrink-0">
            {isAr ? 'اضغط على أي خطوة للتفاصيل' : 'Click any node to inspect'}
          </span>
        </div>
      </div>
    </section>
  );
}
