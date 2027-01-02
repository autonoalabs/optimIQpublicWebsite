'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, Check, LogIn, MessageCircle, Sparkles } from 'lucide-react';
import { NineArcRiseMark } from '@/components/BrandMark';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';
import { SITE_CONFIG } from '@/config/siteConfig';
import { useProtoUi, type GuideKind } from './ProtoContext';

export type ThankYouKind = 'client' | 'consultant' | 'firm' | 'message';

export function ProtoThankYou({ kind }: { kind: ThankYouKind }) {
  const { isAr } = useLanguage();
  const membersLoginUrl = useMembersPortalLoginUrl();
  const { openGuide, openBooking, openAssistant } = useProtoUi();

  const content: Record<
    ThankYouKind,
    {
      idx: string;
      titleEn: string;
      titleAr: string;
      bodyEn: string;
      bodyAr: string;
      guide?: GuideKind;
      guideLabelEn?: string;
      guideLabelAr?: string;
      showPortalLogin?: boolean;
    }
  > = {
    client: {
      idx: '01 · Client Inquiry',
      titleEn: "Thank You. We're On It.",
      titleAr: 'شكراً لك. بدأنا العمل على طلبك.',
      bodyEn:
        'A member of our team will reply within 1 business day. While you wait, see how engagements work.',
      bodyAr:
        'سيتواصل معك أحد أعضاء فريقنا خلال يوم عمل واحد. في الأثناء يمكنك الاطلاع على آلية عمل المشاريع.',
      guide: 'client',
      guideLabelEn: 'Download the Client Guide',
      guideLabelAr: 'حمّل دليل العملاء',
      showPortalLogin: true,
    },
    consultant: {
      idx: '02 · Practitioner Intake',
      titleEn: 'Check Your Email.',
      titleAr: 'تحقق من بريدك الإلكتروني.',
      bodyEn:
        "We've sent a link to verify your email and phone. Then you can finish your profile in the portal, at your own pace.",
      bodyAr:
        'أرسلنا لك رابطاً لتأكيد بريدك الإلكتروني وهاتفك. بعدها يمكنك استكمال ملفك داخل البوابة بالسرعة التي تناسبك.',
      guide: 'consultant',
      guideLabelEn: "Download the Professional's Guide",
      guideLabelAr: 'حمّل دليل الممارس المهني',
      showPortalLogin: true,
    },
    firm: {
      idx: '03 · Firm Registration',
      titleEn: 'Thank You for Registering.',
      titleAr: 'شكراً لتسجيل شركتك.',
      bodyEn:
        'Our partnerships team will reply within 1 business day. Meanwhile, see the full partnership model.',
      bodyAr:
        'سيرد فريق الشراكات لدينا خلال يوم عمل واحد. في الأثناء يمكنك الاطلاع على نموذج الشراكة الكامل.',
      guide: 'firm',
      guideLabelEn: 'Download the Firm Guide',
      guideLabelAr: 'حمّل دليل شراكة الشركات',
      showPortalLogin: true,
    },
    message: {
      idx: '04 · Direct Message',
      titleEn: 'Message Received.',
      titleAr: 'تم استلام رسالتك.',
      bodyEn:
        "We'll reply within 1 business day. In the meantime, find the path that fits you.",
      bodyAr:
        'سنرد عليك خلال يوم عمل واحد. في الأثناء يمكنك استكشاف المسار الأنسب لك.',
    },
  };

  const c = content[kind];

  return (
    <div className="fade-enter py-24 lg:py-32 surface-paper min-h-[72vh] flex items-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 w-full space-y-8">
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#061A17]">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 flex items-center justify-center bg-[#061A17] text-[#7BD5C2]">
              <Check className="w-4 h-4" aria-label={isAr ? 'نجاح' : 'Success'} />
            </span>
            <span className="mono-label text-[14px] text-[#1E6C5D]">{c.idx}</span>
          </div>
          <NineArcRiseMark className="w-8 h-8 opacity-85" />
        </div>

        <h1 className="serif-brand text-4xl sm:text-6xl font-normal text-[#061A17] leading-[1.04]">
          {isAr ? c.titleAr : c.titleEn}
        </h1>

        <p className="text-[18px] sm:text-[18.5px] text-[#47615A] leading-[1.72] max-w-2xl">
          {isAr ? c.bodyAr : c.bodyEn}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {c.guide && (
            <button
              type="button"
              onClick={() => openGuide(c.guide!)}
              className="btn-deep-teal rounded-[2px] px-5 py-3 text-[15.5px] min-h-[44px]"
            >
              {isAr ? c.guideLabelAr : c.guideLabelEn}
            </button>
          )}
          {c.showPortalLogin && (
            <a
              href={membersLoginUrl}
              className="btn-mint rounded-[2px] px-5 py-3 text-[15.5px] inline-flex items-center gap-2 min-h-[44px]"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{isAr ? 'دخول بوابة الأعضاء' : 'Members Portal Login'}</span>
            </a>
          )}
          {kind === 'message' && (
            <>
              <Link className="btn-deep-teal rounded-[2px] px-5 py-3 text-[15.5px] min-h-[44px] inline-flex items-center" href="/for-clients">
                {isAr ? 'للعملاء' : 'For Clients'}
              </Link>
              <Link className="btn-outline-teal rounded-[2px] px-5 py-3 text-[15.5px] min-h-[44px] inline-flex items-center" href="/for-consultants">
                {isAr ? 'للمستشارين' : 'For Consultants'}
              </Link>
              <Link className="btn-outline-teal rounded-[2px] px-5 py-3 text-[15.5px] min-h-[44px] inline-flex items-center" href="/for-consulting-firms">
                {isAr ? 'لشركات الاستشارات' : 'For Consulting Firms'}
              </Link>
            </>
          )}
        </div>

        {c.showPortalLogin && (
          <p className="text-[16.5px] text-[#1E6C5D] font-medium">
            {isAr
              ? 'تحقق من بريدك الإلكتروني للحصول على كلمة المرور المؤقتة لتسجيل الدخول إلى بوابة الأعضاء.'
              : 'Check your email for your temporary Members Portal password to sign in.'}
          </p>
        )}

        {/* 28 Dec 2026 spec: Every thank-you page offers Book a Zoom call · WhatsApp us · Ask OptimIQ AI */}
        <div className="pt-6 border-t border-[#C6D4CE] flex flex-wrap gap-3">
          <button
            type="button"
            onClick={openBooking}
            className="btn-outline-teal rounded-[2px] px-4 py-2.5 text-[15.5px] inline-flex items-center gap-2 min-h-[44px]"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{isAr ? 'احجز مكالمة Zoom' : 'Book a Zoom call'}</span>
          </button>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-teal rounded-[2px] px-4 py-2.5 text-[15.5px] inline-flex items-center gap-2 min-h-[44px]"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{isAr ? 'تواصل عبر واتساب' : 'WhatsApp us'}</span>
          </a>
          <button
            type="button"
            onClick={openAssistant}
            className="btn-outline-teal rounded-[2px] px-4 py-2.5 text-[15.5px] inline-flex items-center gap-2 min-h-[44px]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isAr ? 'اسأل OptimIQ AI' : 'Ask OptimIQ AI'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
