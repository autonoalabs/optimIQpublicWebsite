'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { MessageCircle, Sparkles, X, Calendar } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';
import { SITE_CONFIG } from '@/config/siteConfig';

export type GuideKind = 'client' | 'consultant' | 'firm';

interface FilmState {
  open: boolean;
  title: string;
  videoSrc?: string;
}

interface ProtoUiContextValue {
  openFilm: (title: string, videoSrc?: string) => void;
  openGuide: (kind: GuideKind) => void;
  openAssistant: () => void;
  openBooking: () => void;
}

const ProtoUiContext = createContext<ProtoUiContextValue | null>(null);

export function useProtoUi() {
  const ctx = useContext(ProtoUiContext);
  if (!ctx) {
    throw new Error('useProtoUi must be used inside ProtoUiProvider');
  }
  return ctx;
}

const GUIDE_CONTENT: Record<
  GuideKind,
  {
    titleEn: string;
    titleAr: string;
    subEn: string;
    subAr: string;
    pointsEn: string[];
    pointsAr: string[];
    ctaEn: string;
    ctaAr: string;
    href: string;
  }
> = {
  client: {
    titleEn: 'Client Guide',
    titleAr: 'دليل العملاء',
    subEn: 'Pricing models, how engagements work and a worked cost example.',
    subAr: 'نماذج التسعير وآلية عمل المشاريع ومثال توضيحي للتكلفة.',
    pointsEn: [
      'Why choosing on CVs and referrals creates avoidable project risk.',
      'How OptimIQ evaluates every expert on four foundations before you meet them.',
      'Project-based, retainer and success-fee models — remote, on-site or hybrid.',
      'Local consultants plus international specialists under one accountable lead.',
    ],
    pointsAr: [
      'لماذا يؤدي الاختيار بناءً على السيرة الذاتية والتوصيات إلى مخاطر يمكن تجنبها.',
      'كيف تقيّم OptimIQ كل خبير وفق أربع ركائز قبل أن تلتقيه.',
      'نماذج التعاقد: بالمشروع أو بعقد مستمر أو بأجر مرتبط بالنتيجة.',
      'مستشارون محليون وخبراء دوليون تحت قائد واحد مسؤول.',
    ],
    ctaEn: 'Share Your Requirement',
    ctaAr: 'شاركنا متطلبات مشروعك',
    href: '/for-clients#form',
  },
  consultant: {
    titleEn: "Professional's Guide",
    titleAr: 'دليل الممارس المهني',
    subEn: 'Each step, what to prepare, and the career levels.',
    subAr: 'الخطوات المطلوبة وما يجب تجهيزه ومستويات الاعتماد المهنية.',
    pointsEn: [
      'One OptimIQ standard whether you come from a global firm, boutique or independent practice.',
      'The five clear steps from quick application to confirmed level.',
      'Four career levels: Associate, Professional, Senior Practitioner and Principal.',
      'How your profile stays private until a specific project matches.',
    ],
    pointsAr: [
      'معيار واحد من OptimIQ سواء كنت من شركة عالمية أو متخصصة أو مستقلاً.',
      'خمس خطوات واضحة من التقديم السريع حتى اعتماد مستواك.',
      'أربعة مستويات: مشارك ومحترف وممارس أول ومستشار رئيسي.',
      'يبقى ملفك خاصاً ولا يُعرض إلا عند مطابقة مشروع محدد.',
    ],
    ctaEn: 'Apply in 2 Minutes',
    ctaAr: 'قدّم طلبك في دقيقتين',
    href: '/for-consultants#form',
  },
  firm: {
    titleEn: 'Firm Partnership Guide',
    titleAr: 'دليل شراكة الشركات',
    subEn: 'Levels, shared experts and how we work together.',
    subAr: 'المستويات وآلية مشاركة الخبراء وأسلوب العمل المشترك.',
    pointsEn: [
      'How independent certification helps boutique firms compete on merit.',
      'Drawing on OptimIQ’s verified bench when a project outgrows your team.',
      'How pre-qualified mandates are matched to your specialism and capacity.',
      'Keeping your brand, your client relationships and your way of working.',
    ],
    pointsAr: [
      'كيف يساعد الاعتماد المستقل الشركات المتخصصة على المنافسة بالجدارة.',
      'الاستعانة بخبراء OptimIQ الموثّقين عند توسّع نطاق المشروع.',
      'مطابقة المشاريع المؤهلة مسبقاً مع تخصصك وطاقتك الاستيعابية.',
      'الاحتفاظ بعلامتك التجارية وعملائك وطريقة عملك.',
    ],
    ctaEn: 'Register Your Firm',
    ctaAr: 'سجّل شركتك الآن',
    href: '/for-consulting-firms#form',
  },
};

export function ProtoUiProvider({ children }: { children: React.ReactNode }) {
  const { isAr } = useLanguage();
  const membersLoginUrl = useMembersPortalLoginUrl();

  const [film, setFilm] = useState<FilmState>({ open: false, title: '' });
  const [guideOpen, setGuideOpen] = useState<GuideKind | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const filmDlgRef = useRef<HTMLDialogElement | null>(null);
  const filmVidRef = useRef<HTMLVideoElement | null>(null);

  const openFilm = useCallback((title: string, videoSrc?: string) => {
    setFilm({ open: true, title, videoSrc });
  }, []);

  const closeFilm = useCallback(() => {
    if (filmVidRef.current) {
      filmVidRef.current.pause();
    }
    setFilm({ open: false, title: '' });
  }, []);

  const openGuide = useCallback((kind: GuideKind) => setGuideOpen(kind), []);
  const openAssistant = useCallback(() => {
    setAnswer('');
    setAssistantOpen(true);
  }, []);

  const openBooking = useCallback(() => {
    if (SITE_CONFIG.calendlyZoomUrl) {
      window.open(SITE_CONFIG.calendlyZoomUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setBookingOpen(true);
  }, []);

  useEffect(() => {
    const dlg = filmDlgRef.current;
    if (!dlg) return;
    if (film.open) {
      if (!dlg.open) dlg.showModal();
      if (film.videoSrc && filmVidRef.current) {
        filmVidRef.current.currentTime = 0;
        filmVidRef.current.play().catch(() => {});
      }
    } else if (dlg.open) {
      dlg.close();
    }
  }, [film]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setGuideOpen(null);
        setAssistantOpen(false);
        setBookingOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleQuickAsk = (prompt: string) => {
    const q = prompt.trim().toLowerCase();
    if (!q) return;
    if (q.includes('client') || q.includes('hire') || q.includes('expert') || q.includes('عميل') || q.includes('خبير')) {
      setAnswer(
        isAr
          ? 'يمكن للمؤسسات مشاركة متطلبات المشروع خلال دقيقتين في صفحة العملاء، كما يمكنك تجربة حاسبة القيمة قبل الإرسال.'
          : 'Organizations can share a requirement in about 2 minutes on For Clients, or try the Value Calculator first.'
      );
    } else if (q.includes('consultant') || q.includes('apply') || q.includes('join') || q.includes('مستشار')) {
      setAnswer(
        isAr
          ? 'يتقدّم المستشارون والخبراء الاستراتيجيون ومديرو المشاريع في دقيقتين، ثم يكملون ملفهم الكامل داخل بوابة الأعضاء بالسرعة التي تناسبهم.'
          : 'Consultants, Strategic Advisors and Project Managers apply in 2 minutes and then finish their full profile in the Members Portal at their own pace.'
      );
    } else if (q.includes('firm') || q.includes('partner') || q.includes('شركة')) {
      setAnswer(
        isAr
          ? 'يمكن لشركات الاستشارات التسجيل للحصول على مشاريع مؤهلة وطاقة استيعابية مرنة مع الاحتفاظ بعلامتها التجارية وعملائها.'
          : 'Boutique and mid-size consulting firms can register for pre-qualified mandates and extra verified bench while keeping their brand and clients.'
      );
    } else if (q.includes('cert') || q.includes('level') || q.includes('اعتماد')) {
      setAnswer(
        isAr
          ? 'يُكتسب اعتماد OptimIQ عبر أربع مراحل وأربع ركائز: المؤهلات والخبرة التخصصية والخبرة العملية والنتائج المسلَّمة.'
          : 'OptimIQ Certified is earned across four stages examining credentials, expertise, experience and delivered results confirmed by past clients.'
      );
    } else {
      setAnswer(
        isAr
          ? 'للاستفسارات المخصصة تواصل معنا عبر صفحة تواصل معنا أو واتساب، وسيرد فريقنا خلال يوم عمل واحد.'
          : 'For tailored help, message us on the Contact page or reach out on WhatsApp — our team replies within 1 business day.'
      );
    }
  };

  const g = guideOpen ? GUIDE_CONTENT[guideOpen] : null;

  return (
    <ProtoUiContext.Provider value={{ openFilm, openGuide, openAssistant, openBooking }}>
      {children}

      {/* Full-screen Film Dialog */}
      <dialog
        ref={filmDlgRef}
        className="p-dlg"
        aria-label={film.title || 'OptimIQ Consultus film'}
        onClose={closeFilm}
        onClick={(e) => {
          if (e.target === filmDlgRef.current) closeFilm();
        }}
      >
        <button type="button" className="dlg-x" onClick={closeFilm} aria-label={isAr ? 'إغلاق الفيلم' : 'Close film'}>
          ✕
        </button>
        {film.videoSrc ? (
          <video
            ref={filmVidRef}
            src={film.videoSrc}
            controls
            playsInline
            preload="none"
            poster="/prototype/poster.jpg"
          />
        ) : (
          <div className="soon">
            <div>
              <b style={{ display: 'block', fontSize: 26, marginBottom: 10 }}>{film.title}</b>
              <span className="ph" style={{ color: 'var(--ml)', borderColor: 'var(--ts)' }}>
                {isAr
                  ? 'قريباً: سيُعرض الفيلم النهائي هنا فور إنتاجه'
                  : 'Placeholder: the final film plays here once produced'}
              </span>
            </div>
          </div>
        )}
      </dialog>

      {/* Guide Modal */}
      {g && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? g.titleAr : g.titleEn}
          onClick={() => setGuideOpen(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(4,18,16,0.8)',
            display: 'grid',
            placeItems: 'center',
            padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#fff',
              color: '#123B34',
              borderRadius: 22,
              maxWidth: 640,
              width: '100%',
              padding: 32,
              position: 'relative',
              display: 'grid',
              gap: 18,
            }}
          >
            <button
              type="button"
              onClick={() => setGuideOpen(null)}
              aria-label={isAr ? 'إغلاق الدليل' : 'Close guide'}
              style={{
                position: 'absolute',
                top: 12,
                insetInlineEnd: 12,
                width: 44,
                height: 44,
                borderRadius: '50%',
                border: '1px solid #C9E0D9',
                background: '#F4FBF9',
                color: '#123B34',
                cursor: 'pointer',
                fontSize: 18,
              }}
            >
              ✕
            </button>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingInlineEnd: 40 }}>
              {(['client', 'consultant', 'firm'] as GuideKind[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setGuideOpen(k)}
                  style={{
                    minHeight: 38,
                    padding: '0 14px',
                    borderRadius: 999,
                    border: '1.5px solid #C9E0D9',
                    background: guideOpen === k ? '#0C2E2A' : '#F4FBF9',
                    color: guideOpen === k ? '#F4FBF9' : '#123B34',
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: 'pointer',
                  }}
                >
                  {k === 'client' ? (isAr ? 'للعملاء' : 'Client') : k === 'consultant' ? (isAr ? 'للممارسين' : 'Professional') : isAr ? 'للشركات' : 'Firm'}
                </button>
              ))}
            </div>
            <div>
              <h3 style={{ fontSize: 28, marginBottom: 6 }}>{isAr ? g.titleAr : g.titleEn}</h3>
              <p style={{ color: '#4E6B65' }}>{isAr ? g.subAr : g.subEn}</p>
            </div>
            <ul style={{ margin: 0, paddingInlineStart: 20, display: 'grid', gap: 8, color: '#123B34' }}>
              {(isAr ? g.pointsAr : g.pointsEn).map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 6 }}>
              <Link className="btn teal" href={g.href} onClick={() => setGuideOpen(null)}>
                {isAr ? g.ctaAr : g.ctaEn}
              </Link>
              <Link className="btn out" href="/contact" onClick={() => setGuideOpen(null)}>
                {isAr ? 'تواصل معنا' : 'Contact Us'}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Ask OptimIQ Quick Panel */}
      {assistantOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'اسأل OptimIQ' : 'Ask OptimIQ'}
          style={{
            position: 'fixed',
            bottom: 78,
            insetInlineEnd: 20,
            zIndex: 75,
            width: 'min(360px, calc(100vw - 32px))',
            background: '#0C2E2A',
            color: '#F4FBF9',
            border: '1.5px solid #144D43',
            borderRadius: 20,
            padding: 20,
            boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
            display: 'grid',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#7BD5C2' }}>
              <Sparkles size={16} />
              <span>{isAr ? 'اسأل OptimIQ' : 'Ask OptimIQ'}</span>
            </strong>
            <button
              type="button"
              onClick={() => setAssistantOpen(false)}
              aria-label={isAr ? 'إغلاق المساعد' : 'Close assistant'}
              style={{
                background: 'none',
                border: 0,
                color: '#DFEFEA',
                cursor: 'pointer',
                width: 44,
                height: 44,
                display: 'inline-grid',
                placeItems: 'center',
              }}
            >
              <X size={18} />
            </button>
          </div>
          <p style={{ fontSize: 14, color: '#DFEFEA' }}>
            {isAr
              ? 'اختر سؤالاً سريعاً أو اكتب استفسارك لتوجيهك فوراً.'
              : 'Pick a quick question or type below to find the right path.'}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {[
              isAr ? 'أحتاج خبيراً' : 'Hire an expert',
              isAr ? 'كيف أتقدّم كمستشار؟' : 'Apply as consultant',
              isAr ? 'شراكة شركة' : 'Partner a firm',
              isAr ? 'الاعتماد' : 'Certification',
            ].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  setQuestion(chip);
                  handleQuickAsk(chip);
                }}
                style={{
                  background: '#123B34',
                  color: '#9FE7D6',
                  border: '1px solid #144D43',
                  borderRadius: 999,
                  padding: '6px 12px',
                  fontSize: 13,
                  cursor: 'pointer',
                }}
              >
                {chip}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleQuickAsk(question);
            }}
            style={{ display: 'flex', gap: 8 }}
          >
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={isAr ? 'اكتب سؤالك...' : 'Ask a question...'}
              style={{
                flex: 1,
                minHeight: 42,
                borderRadius: 10,
                border: '1px solid #144D43',
                background: '#081F1C',
                color: '#F4FBF9',
                padding: '0 12px',
                fontSize: 14,
              }}
            />
            <button
              type="submit"
              style={{
                minHeight: 42,
                padding: '0 14px',
                borderRadius: 10,
                border: 0,
                background: '#7BD5C2',
                color: '#0C2E2A',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {isAr ? 'إرسال' : 'Ask'}
            </button>
          </form>
          {answer && (
            <div
              role="status"
              aria-live="polite"
              style={{
                background: '#123B34',
                borderRadius: 12,
                padding: 12,
                fontSize: 14,
                color: '#DFEFEA',
                lineHeight: 1.5,
              }}
            >
              {answer}
            </div>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: 13, color: '#9FE7D6' }}>
            <a href={membersLoginUrl}>{isAr ? 'دخول الأعضاء' : 'Members Login'}</a>
            <Link href="/contact" onClick={() => setAssistantOpen(false)}>
              {isAr ? 'تواصل معنا' : 'Contact Desk'}
            </Link>
          </div>
        </div>
      )}

      {/* Book a Zoom Call Dialog (when NEXT_PUBLIC_CALENDLY_URL is not yet configured) */}
      {bookingOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'احجز مكالمة Zoom' : 'Book a Zoom call'}
          onClick={() => setBookingOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(4,18,16,0.8)',
            display: 'grid',
            placeItems: 'center',
            padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#0C2E2A',
              color: '#F4FBF9',
              border: '1.5px solid #144D43',
              borderRadius: 22,
              maxWidth: 460,
              width: '100%',
              padding: 28,
              display: 'grid',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 20 }}>
                <Calendar size={20} color="#7BD5C2" />
                <span>{isAr ? 'احجز مكالمة Zoom لمدة 20 دقيقة' : 'Book a 20-Minute Zoom Call'}</span>
              </strong>
              <button
                type="button"
                onClick={() => setBookingOpen(false)}
                aria-label={isAr ? 'إغلاق نافذة الحجز' : 'Close booking dialog'}
                style={{
                  background: 'none',
                  border: 0,
                  color: '#DFEFEA',
                  cursor: 'pointer',
                  fontSize: 18,
                  width: 44,
                  height: 44,
                  display: 'inline-grid',
                  placeItems: 'center',
                }}
              >
                ✕
              </button>
            </div>
            <p style={{ color: '#DFEFEA', fontSize: 15 }}>
              {isAr
                ? 'أرسل رسالة سريعة أو تواصل معنا مباشرة عبر واتساب لتحديد الوقت المناسب لك خلال يوم عمل واحد.'
                : 'Send a quick message or reach out on WhatsApp to confirm a 20-minute slot within 1 business day.'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                className="btn mint"
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {isAr ? 'واتساب' : 'WhatsApp Us'}
              </a>
              <Link className="btn line" href="/contact#message" onClick={() => setBookingOpen(false)}>
                {isAr ? 'أرسل رسالة' : 'Send a Message'}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Bottom-right Dock: Ask OptimIQ + WhatsApp */}
      <div className="p-dock" aria-label={isAr ? 'شريط التواصل السريع' : 'Quick contact dock'}>
        <button
          type="button"
          className="dock-btn"
          onClick={() => setAssistantOpen((v) => !v)}
          aria-expanded={assistantOpen}
        >
          <Sparkles size={16} color="#7BD5C2" />
          <span>{isAr ? 'اسأل OptimIQ' : 'Ask OptimIQ'}</span>
        </button>
        <a
          className="dock-btn wa"
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={isAr ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
        >
          <MessageCircle size={16} />
          <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
        </a>
      </div>
    </ProtoUiContext.Provider>
  );
}
