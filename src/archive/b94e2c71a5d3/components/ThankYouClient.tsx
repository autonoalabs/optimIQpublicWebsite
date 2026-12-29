'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Check, LogIn } from 'lucide-react';
import { NineArcRiseMark } from './BrandMark';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';

function ThankYouInner() {
  const params = useSearchParams();
  const { isAr } = useLanguage();
  const membersLoginUrl = useMembersPortalLoginUrl();
  const rawType = params.get('type') || 'client';
  const kind =
    rawType === 'consultant' || rawType === 'firm' || rawType === 'contact' ? rawType : 'client';

  const cfg = {
    client: {
      idx: '01 · Client Inquiry',
      h: isAr ? 'شكراً لك. طلبك وصل إلينا.' : 'Thank You. Your Requirement Is With Us.',
      s: isAr
        ? 'سنتواصل معك خلال يوم عمل واحد. إليك دليل العملاء والمذكرة المفاهيمية.'
        : "We'll be in touch within 1 business day. Here is your Client Guide & Concept Note.",
      btn: isAr ? 'افتح دليل العملاء' : 'Open Client Guide',
      cn: 'clients' as const,
    },
    consultant: {
      idx: '02 · Practitioner Intake',
      h: isAr
        ? 'تم تسجيل طلبك. تحقّق من بريدك الإلكتروني وهاتفك.'
        : "You're In. Check Your Email and Phone.",
      s: isAr
        ? 'قم بتأكيد البريد والهاتف لاستكمال ملفك الكامل في بوابة الأعضاء. يمكنك الحفظ والمتابعة في أي وقت.'
        : 'Verify your credentials to complete your full profile in the portal. Save and resume anytime.',
      btn: isAr ? 'افتح دليل الممارس المهني' : "Open Professional's Guide",
      cn: 'experts' as const,
    },
    firm: {
      idx: '03 · Firm Registration',
      h: isAr ? 'شكراً لك. لننمُ معاً.' : "Thank You. Let's Grow Together.",
      s: isAr
        ? 'سيتواصل معك فريق الشراكات لدينا خلال يوم عمل واحد.'
        : 'Our partnerships team will reach out within 1 business day.',
      btn: isAr ? 'افتح دليل شراكة الشركات' : 'Open Firm Partnership Guide',
      cn: 'firms' as const,
    },
    contact: {
      idx: '04 · Direct Inquiry',
      h: isAr ? 'شكراً لتواصلك معنا.' : 'Message Received.',
      s: isAr
        ? 'تم استلام رسالتك بنجاح، وسيتواصل معك فريقنا خلال يوم عمل واحد.'
        : 'Your message has been received. Our team will respond within 1 business day.',
      btn: isAr ? 'استعرض المذكرات المفاهيمية' : 'Explore Concept Notes',
      cn: 'clients' as const,
    },
  }[kind];

  return (
    <div className="fade-enter py-24 lg:py-32 surface-paper min-h-[72vh] flex items-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 w-full space-y-8">
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#061A17]">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 flex items-center justify-center bg-[#061A17] text-[#7BD5C2]">
              <Check className="w-4 h-4" aria-label={isAr ? 'نجاح' : 'Success'} />
            </span>
            <span className="mono-label text-[10px] text-[#1E6C5D]">{cfg.idx}</span>
          </div>
          <NineArcRiseMark className="w-8 h-8 opacity-85" />
        </div>

        <h1 className="serif-brand text-4xl sm:text-6xl font-normal text-[#061A17] leading-[1.04]">
          {cfg.h}
        </h1>

        <p className="text-[16px] sm:text-[17px] text-[#47615A] leading-[1.72] max-w-2xl">
          {cfg.s}
        </p>

        {kind !== 'contact' && (
          <p className="py-5 border-t border-b border-[#C6D4CE] text-[14px] text-[#061A17] leading-[1.7] max-w-2xl">
            {isAr
              ? 'ستصلك كلمة مرور مؤقتة في بريدك الإلكتروني المسجّل. استخدمها لتسجيل الدخول إلى بوابة أعضاء OptimIQ.'
              : 'A temporary password has been dispatched to your registered email inbox. Use it to sign in to the OptimIQ Members Portal and complete onboarding.'}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {kind !== 'contact' && (
            <a
              href={membersLoginUrl}
              className="btn-mint rounded-[2px] px-5 py-3 text-[12px] inline-flex items-center gap-2 whitespace-nowrap"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{isAr ? 'تسجيل الدخول لبوابة الأعضاء' : 'Login to Members Portal'}</span>
            </a>
          )}
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent('optimiq:open-concept', { detail: cfg.cn }))
            }
            className="btn-deep-teal rounded-[2px] px-5 py-3 text-[12px] whitespace-nowrap"
          >
            {cfg.btn}
          </button>
          <Link href="/b94e2c71a5d3" className="btn-outline-teal rounded-[2px] px-5 py-3 text-[12px] whitespace-nowrap">
            {isAr ? 'العودة للرئيسية' : 'Back to Home'}
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ThankYouClient() {
  return (
    <Suspense
      fallback={
        <div
          className="py-20 surface-paper min-h-[70vh] flex items-center justify-center px-4"
          role="status"
          aria-live="polite"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-8 h-8 border-2 border-[#C6D4CE] border-t-[#061A17] animate-spin" />
            <span className="mono-label text-[10px] text-[#47615A]">
              Loading confirmation...
            </span>
          </div>
        </div>
      }
    >
      <ThankYouInner />
    </Suspense>
  );
}
