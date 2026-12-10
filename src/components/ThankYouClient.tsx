'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, LogIn } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { MEMBERS_PORTAL_LOGIN_URL } from '@/lib/seo';

function ThankYouInner() {
  const params = useSearchParams();
  const { isAr } = useLanguage();
  const rawType = params.get('type') || 'client';
  const kind =
    rawType === 'consultant' || rawType === 'firm' || rawType === 'contact' ? rawType : 'client';

  const cfg = {
    client: {
      h: isAr ? 'شكراً لك. فريقنا يعمل على طلبك.' : "Thank You. We're On It.",
      s: isAr
        ? 'سنتواصل معك خلال يوم عمل واحد. إليك دليل العملاء والمذكرة المفاهيمية.'
        : "We'll be in touch within 1 business day. Here is your Client Guide & Concept Note.",
      btn: isAr ? 'افتح دليل العملاء' : 'Open Client Guide',
      cn: 'clients' as const,
    },
    consultant: {
      h: isAr ? 'تم استلام طلبك. تحقّق من بريدك الإلكتروني وهاتفك.' : "You're In. Check Your Email and Phone.",
      s: isAr
        ? 'قم بتأكيد البريد والهاتف لفتح ملف المرحلة الثانية (CTQ). يمكنك الحفظ والمتابعة في أي وقت.'
        : 'Verify both to unlock your Stage 2 CTQ profile. Save and resume anytime.',
      btn: isAr ? 'افتح دليل الممارس المهني' : "Open Professional's Guide",
      cn: 'experts' as const,
    },
    firm: {
      h: isAr ? 'شكراً لك. لننمُ معاً.' : "Thank You. Let's Grow Together.",
      s: isAr
        ? 'سيتواصل معك فريق الشراكات لدينا خلال يوم عمل واحد.'
        : 'Our partnerships team will call within 1 business day.',
      btn: isAr ? 'افتح دليل شراكة الشركات' : 'Open Firm Partnership Guide',
      cn: 'firms' as const,
    },
    contact: {
      h: isAr ? 'شكراً لتواصلك معنا.' : 'Thank You. Message Received.',
      s: isAr
        ? 'تم استلام رسالتك بنجاح، وسيتواصل معك فريقنا خلال يوم عمل واحد.'
        : 'Your message has been received. Our team will respond within 1 business day.',
      btn: isAr ? 'استعرض المذكرات المفاهيمية' : 'Explore Concept Notes & Guides',
      cn: 'clients' as const,
    },
  }[kind];

  return (
    <div className="fade-enter py-20 surface-mist min-h-[70vh] flex items-center">
      <div className="max-w-2xl mx-auto px-4 w-full">
        <div className="bg-[#F4FBF9] rounded-3xl p-8 sm:p-12 border border-[#2E8C77]/40 shadow-xl text-center space-y-5">
          <div className="mx-auto w-14 h-14 rounded-full bg-[#1F9D6A]/15 border border-[#1F9D6A]/35 flex items-center justify-center text-[#1F9D6A]">
            <CheckCircle2 className="w-8 h-8" aria-label={isAr ? 'نجاح' : 'Success'} />
          </div>
          <h1 className="serif-brand text-3xl sm:text-4xl font-bold text-[#0C2E2A]">{cfg.h}</h1>
          <p className="text-sm sm:text-base text-[#144D43] leading-relaxed">{cfg.s}</p>
          {kind !== 'contact' && (
            <div className="p-4 rounded-2xl bg-[#DFEFEA]/70 border border-[#2E8C77]/35 text-xs sm:text-sm text-[#0C2E2A] leading-relaxed">
              {isAr
                ? 'ستصلك كلمة مرور مؤقتة في بريدك الإلكتروني المسجّل. استخدمها لتسجيل الدخول إلى بوابة أعضاء OptimIQ.'
                : 'You will receive a temporary password in your registered email inbox. Use that temporary password to log in to the OptimIQ Members Portal.'}
            </div>
          )}
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            {kind !== 'contact' && (
              <a
                href={MEMBERS_PORTAL_LOGIN_URL}
                className="btn-mint px-6 py-3.5 rounded-xl text-xs inline-flex items-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span>{isAr ? 'تسجيل الدخول لبوابة الأعضاء' : 'Login to Members Portal'}</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('optimiq:open-concept', { detail: cfg.cn }))}
              className="btn-deep-teal px-6 py-3.5 rounded-xl text-xs"
            >
              {cfg.btn}
            </button>
            <Link href="/" className="btn-outline-teal px-6 py-3.5 rounded-xl text-xs">
              {isAr ? 'العودة للرئيسية' : 'Back to Home'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ThankYouClient() {
  return (
    <Suspense
      fallback={
        <div className="py-20 surface-mist min-h-[70vh] flex items-center justify-center px-4" role="status" aria-live="polite">
          <div className="max-w-2xl w-full bg-[#F4FBF9] rounded-3xl p-10 border border-[#2E8C77]/40 shadow-xl flex flex-col items-center gap-4">
            <div className="w-10 h-10 rounded-full border-4 border-[#DFEFEA] border-t-[#2E8C77] animate-spin" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#144D43]">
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
