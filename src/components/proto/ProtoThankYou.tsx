'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, MessageCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';
import { useProtoUi, type GuideKind } from './ProtoContext';
import { SITE_CONFIG } from '@/config/siteConfig';

export type ThankYouKind = 'client' | 'consultant' | 'firm' | 'message';

export function ProtoThankYou({ kind }: { kind: ThankYouKind }) {
  const { isAr } = useLanguage();
  const membersLoginUrl = useMembersPortalLoginUrl();
  const { openGuide, openBooking, openAssistant } = useProtoUi();

  const content: Record<
    ThankYouKind,
    {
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
    <section
      style={{
        background: 'var(--dt)',
        color: 'var(--pa)',
        padding: '110px 0',
        textAlign: 'center',
        minHeight: '64vh',
        display: 'grid',
        alignItems: 'center',
      }}
    >
      <div className="wrap" style={{ maxWidth: 820 }}>
        <svg
          viewBox="0 0 96 96"
          width={96}
          height={96}
          fill="none"
          aria-hidden="true"
          style={{ margin: '0 auto 28px' }}
        >
          <circle cx="48" cy="48" r="42" stroke="#7BD5C2" strokeWidth="3" />
          <circle cx="48" cy="48" r="32" stroke="#7BD5C2" strokeWidth="1" opacity="0.5" />
          <path
            d="M32 49l11 11 22-24"
            stroke="#7BD5C2"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <h1 style={{ fontSize: 'clamp(34px, 4.6vw, 50px)', marginBottom: 16 }}>
          {isAr ? c.titleAr : c.titleEn}
        </h1>
        <p
          style={{
            color: 'var(--ms)',
            fontSize: 19,
            maxWidth: '34em',
            margin: '0 auto 32px',
          }}
        >
          {isAr ? c.bodyAr : c.bodyEn}
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            justifyContent: 'center',
            marginBottom: 34,
          }}
        >
          {c.guide && (
            <button type="button" className="btn mint" onClick={() => openGuide(c.guide!)}>
              {isAr ? c.guideLabelAr : c.guideLabelEn}
            </button>
          )}
          {c.showPortalLogin && (
            <a className="btn line" href={membersLoginUrl}>
              {isAr ? 'دخول بوابة الأعضاء' : 'Members Portal Login'}
            </a>
          )}
          {kind === 'message' && (
            <>
              <Link className="btn mint" href="/for-clients">
                {isAr ? 'للعملاء' : 'For Clients'}
              </Link>
              <Link className="btn line" href="/for-consultants">
                {isAr ? 'للمستشارين' : 'For Consultants'}
              </Link>
              <Link className="btn line" href="/for-consulting-firms">
                {isAr ? 'لشركات الاستشارات' : 'For Consulting Firms'}
              </Link>
            </>
          )}
        </div>

        {/* 28 Dec 2026 spec: Every thank-you page offers Book a Zoom call · WhatsApp us · Ask OptimIQ AI */}
        <div
          style={{
            borderTop: '1px solid var(--ts)',
            paddingTop: 26,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            justifyContent: 'center',
          }}
        >
          <button type="button" className="btn line" onClick={openBooking}>
            <Calendar size={16} />
            <span>{isAr ? 'احجز مكالمة Zoom' : 'Book a Zoom call'}</span>
          </button>
          <a
            className="btn line"
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} />
            <span>{isAr ? 'تواصل عبر واتساب' : 'WhatsApp us'}</span>
          </a>
          <button type="button" className="btn line" onClick={openAssistant}>
            <Sparkles size={16} />
            <span>{isAr ? 'اسأل OptimIQ AI' : 'Ask OptimIQ AI'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
