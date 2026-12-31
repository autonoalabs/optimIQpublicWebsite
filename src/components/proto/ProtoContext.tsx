'use client';

import React, { useCallback, useContext, createContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Loader2, MessageCircle, RotateCcw, Sparkles, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE_AR,
  DEFAULT_WHATSAPP_MESSAGE_EN,
  SITE_CONFIG,
} from '@/config/siteConfig';
import type { FaqPageKey } from '@/data/faqs';
import { ZoomBookingModal } from './ZoomBookingModal';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  citations?: Array<{ fileName: string; pageNumber?: number }>;
  notice?: string;
}

function getPageKeyFromPath(pathname: string | null): FaqPageKey {
  if (!pathname) return 'home';
  if (pathname.startsWith('/for-clients')) return 'clients';
  if (pathname.startsWith('/for-consultants')) return 'consultants';
  if (pathname.startsWith('/for-consulting-firms')) return 'firms';
  if (pathname.startsWith('/certified')) return 'certified';
  if (pathname.startsWith('/calculators')) return 'calculators';
  if (pathname.startsWith('/about')) return 'about';
  if (pathname.startsWith('/contact')) return 'contact';
  return 'home';
}

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#F5F7F5]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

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
  const { lang, isAr } = useLanguage();
  const pathname = usePathname();
  const membersLoginUrl = useMembersPortalLoginUrl();

  const [film, setFilm] = useState<FilmState>({ open: false, title: '' });
  const [guideOpen, setGuideOpen] = useState<GuideKind | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [asking, setAsking] = useState(false);
  const [chatError, setChatError] = useState('');
  const [assistantMode, setAssistantMode] = useState<'idle' | 'gemini' | 'gemini-rag' | 'faq-fallback'>('idle');
  const chatEndRef = useRef<HTMLDivElement | null>(null);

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
    setChatError('');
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

  useEffect(() => {
    if (assistantOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, asking, assistantOpen]);

  const sendAssistantMessage = useCallback(
    async (rawPrompt: string) => {
      const prompt = rawPrompt.trim();
      if (prompt.length < 2 || asking) return;
      setChatError('');
      setQuestion('');

      const historyPayload = messages
        .slice(-6)
        .map((m) => ({ role: m.role, text: m.text.slice(0, 600) }));

      setMessages((prev) => [...prev, { role: 'user', text: prompt }]);
      setAsking(true);
      try {
        const res = await fetch('/api/assistant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: prompt.slice(0, 600),
            pageKey: getPageKeyFromPath(pathname),
            language: lang,
            history: historyPayload,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
          setChatError(
            data.error ||
              (isAr
                ? 'تعذّر الوصول إلى المساعد حالياً. يرجى المحاولة لاحقاً أو زيارة صفحة تواصل معنا.'
                : 'Unable to reach the assistant right now. Please try again or visit Contact.')
          );
          return;
        }
        if (data.mode === 'gemini-rag' || data.mode === 'gemini' || data.mode === 'faq-fallback') {
          setAssistantMode(data.mode);
        }
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: String(data.reply || ''),
            citations: Array.isArray(data.citations) ? data.citations : [],
            notice: typeof data.notice === 'string' ? data.notice : undefined,
          },
        ]);
      } catch {
        setChatError(
          isAr
            ? 'خطأ في الاتصال. يرجى المحاولة مجدداً.'
            : 'Connection error. Please try again.'
        );
      } finally {
        setAsking(false);
      }
    },
    [asking, messages, pathname, lang, isAr]
  );

  const g = guideOpen ? GUIDE_CONTENT[guideOpen] : null;

  return (
    <ProtoUiContext.Provider value={{ openFilm, openGuide, openAssistant, openBooking }}>
      {children}

      {/* Full-screen Film Dialog */}
      <dialog
        ref={filmDlgRef}
        className="w-[min(1200px,94vw)] p-0 bg-black border border-[#7BD5C2]/30 rounded-[2px] text-[#F5F7F5] m-auto backdrop:bg-[#041210]/90 overflow-hidden"
        aria-label={film.title || 'OptimIQ Consultus film'}
        onClose={closeFilm}
        onClick={(e) => {
          if (e.target === filmDlgRef.current) closeFilm();
        }}
      >
        <div className="relative">
          <button
            type="button"
            className="absolute top-3 end-3 z-10 w-11 h-11 rounded-[2px] border border-[#7BD5C2]/30 bg-[#061A17]/90 text-[#F5F7F5] flex items-center justify-center hover:border-[#7BD5C2] transition"
            onClick={closeFilm}
            aria-label={isAr ? 'إغلاق الفيلم' : 'Close film'}
          >
            <X className="w-5 h-5" />
          </button>
          {film.videoSrc ? (
            <video
              ref={filmVidRef}
              src={film.videoSrc}
              controls
              playsInline
              preload="none"
              poster="/prototype/poster.jpg"
              className="block w-full h-auto"
            />
          ) : (
            <div className="aspect-video grid place-items-center text-center bg-[#061A17] p-8">
              <div className="space-y-4">
                <div className="serif-brand text-3xl sm:text-4xl font-normal text-[#F5F7F5]">
                  {film.title}
                </div>
                <span className="inline-block mono-label text-[11px] text-[#9FE7D6] border border-dashed border-[#7BD5C2]/40 px-4 py-2">
                  {isAr
                    ? 'قريباً: سيُعرض الفيلم النهائي هنا فور إنتاجه'
                    : 'Placeholder: the final film plays here once produced'}
                </span>
              </div>
            </div>
          )}
        </div>
      </dialog>

      {/* Concept Notes / Guides Modal */}
      {g && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? g.titleAr : g.titleEn}
          onClick={() => setGuideOpen(null)}
          className="fixed inset-0 z-[80] bg-[#041210]/85 backdrop-blur-sm grid place-items-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#F5F7F5] text-[#061A17] border border-[#C6D4CE] rounded-[2px] p-7 sm:p-10 space-y-6 shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
          >
            <button
              type="button"
              onClick={() => setGuideOpen(null)}
              aria-label={isAr ? 'إغلاق الدليل' : 'Close guide'}
              className="absolute top-3 end-3 w-11 h-11 rounded-[2px] border border-[#C6D4CE] bg-white text-[#061A17] flex items-center justify-center hover:border-[#061A17] transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap gap-5 border-b border-[#C6D4CE] pe-12">
              {(['client', 'consultant', 'firm'] as GuideKind[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setGuideOpen(k)}
                  className={`pb-3 mono-label text-[10px] border-b-2 -mb-px transition-colors ${
                    guideOpen === k
                      ? 'border-[#061A17] text-[#061A17] font-semibold'
                      : 'border-transparent text-[#47615A] hover:text-[#061A17]'
                  }`}
                >
                  {k === 'client' ? (isAr ? 'للعملاء' : 'Client') : k === 'consultant' ? (isAr ? 'للممارسين' : 'Professional') : isAr ? 'للشركات' : 'Firm'}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <h3 className="serif-brand text-3xl sm:text-4xl font-normal text-[#061A17]">
                {isAr ? g.titleAr : g.titleEn}
              </h3>
              <p className="text-[15px] text-[#47615A]">{isAr ? g.subAr : g.subEn}</p>
            </div>

            <ul className="divide-y divide-[#C6D4CE] border-t border-b border-[#C6D4CE]">
              {(isAr ? g.pointsAr : g.pointsEn).map((pt) => (
                <li key={pt} className="py-3 flex items-start gap-3 text-[14.5px] text-[#0C2E2A]">
                  <span className="text-[#2E8C77] font-bold">✓</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <Link
                className="btn-deep-teal rounded-[2px] px-6 py-3 text-[13px] inline-flex items-center"
                href={g.href}
                onClick={() => setGuideOpen(null)}
              >
                {isAr ? g.ctaAr : g.ctaEn}
              </Link>
              <Link
                className="btn-outline-teal rounded-[2px] px-6 py-3 text-[13px] inline-flex items-center"
                href="/contact"
                onClick={() => setGuideOpen(null)}
              >
                {isAr ? 'تواصل معنا' : 'Contact Us'}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Ask OptimIQ Live Gemini AI Panel (with File Search RAG support) */}
      {assistantOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'اسأل OptimIQ' : 'Ask OptimIQ'}
          className="fixed bottom-28 end-4 sm:bottom-28 sm:end-5 z-[75] w-[min(390px,calc(100vw-2rem))] bg-[#061A17] text-[#F5F7F5] border border-[#7BD5C2]/35 rounded-[2px] p-5 flex flex-col gap-3.5 shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#7BD5C2]/18 pb-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles className="w-3.5 h-3.5 text-[#7BD5C2] flex-shrink-0" />
              <span className="mono-label text-[10px] text-[#7BD5C2] truncate">
                {isAr ? 'اسأل OptimIQ' : 'Ask OptimIQ'}
              </span>
              {assistantMode === 'gemini-rag' && (
                <span className="mono-label text-[8.5px] px-1.5 py-0.5 border border-[#7BD5C2]/40 text-[#9FE7D6]">
                  {isAr ? 'موثّق' : 'RAG'}
                </span>
              )}
              {assistantMode === 'gemini' && (
                <span className="mono-label text-[8.5px] px-1.5 py-0.5 border border-[#7BD5C2]/30 text-[#9FE7D6]">
                  AI
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setChatError('');
                  }}
                  aria-label={isAr ? 'مسح المحادثة' : 'Clear conversation'}
                  title={isAr ? 'مسح المحادثة' : 'Clear conversation'}
                  className="w-8 h-8 flex items-center justify-center text-[#9EB9B0] hover:text-[#7BD5C2] transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setAssistantOpen(false)}
                aria-label={isAr ? 'إغلاق المساعد' : 'Close assistant'}
                className="w-8 h-8 flex items-center justify-center text-[#C6DCD5] hover:text-[#F5F7F5] transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {messages.length === 0 ? (
            <>
              <p className="text-[13px] text-[#C6DCD5] leading-relaxed">
                {isAr
                  ? 'اسألني عن خدمات OptimIQ أو الاعتماد أو آلية التسجيل والتقييم.'
                  : 'Ask anything about OptimIQ services, certification, registration, or how we work.'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  isAr ? 'كيف أتعاقد مع خبير؟' : 'How do I hire an expert?',
                  isAr ? 'كيف أتقدّم كمستشار؟' : 'How do I apply as a consultant?',
                  isAr ? 'ما هي مستويات الاعتماد؟' : 'What are the four certified levels?',
                  isAr ? 'كيف تتعاون شركات الاستشارات؟' : 'How do consulting firms partner?',
                ].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    disabled={asking}
                    onClick={() => sendAssistantMessage(chip)}
                    className="bg-[#0C2E2A] text-[#9FE7D6] border border-[#7BD5C2]/25 rounded-[2px] px-2.5 py-1.5 text-[12px] text-start hover:border-[#7BD5C2] disabled:opacity-50 transition"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div
              className="max-h-[260px] overflow-y-auto space-y-3 pe-1"
              role="log"
              aria-live="polite"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={
                    msg.role === 'user'
                      ? 'ms-8 bg-[#0C2E2A] border border-[#7BD5C2]/22 rounded-[2px] px-3 py-2 text-[12.5px] text-[#F5F7F5] leading-relaxed'
                      : 'border-s-2 border-[#7BD5C2] ps-3 py-1 text-[12.5px] text-[#DCEAE5] leading-relaxed space-y-2'
                  }
                >
                  <div className="whitespace-pre-line">{renderFormattedText(msg.text)}</div>
                  {msg.notice && (
                    <div className="text-[11px] text-[#9FE7D6]/85 italic">{msg.notice}</div>
                  )}
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.citations.map((cit, ci) => (
                        <span
                          key={`${cit.fileName}-${ci}`}
                          className="inline-flex items-center gap-1 px-2 py-0.5 border border-[#7BD5C2]/30 bg-[#0C2E2A] text-[#9FE7D6] text-[10.5px] rounded-[2px]"
                        >
                          <FileText className="w-2.5 h-2.5 flex-shrink-0" />
                          <span className="truncate max-w-[180px]">
                            {cit.fileName}
                            {cit.pageNumber ? ` · p.${cit.pageNumber}` : ''}
                          </span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {asking && (
                <div className="inline-flex items-center gap-2 text-[12px] text-[#9FE7D6] ps-3 border-s-2 border-[#7BD5C2]/50 py-1">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>{isAr ? 'جارٍ التفكير...' : 'Thinking...'}</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          )}

          {chatError && (
            <div
              role="alert"
              className="border-s-2 border-[#E07A6B] bg-[#241312] px-3 py-2 text-[12px] text-[#F5CFC9]"
            >
              {chatError}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendAssistantMessage(question);
            }}
            className="flex items-center gap-2 pt-1"
          >
            <input
              type="text"
              value={question}
              maxLength={600}
              disabled={asking}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={isAr ? 'اكتب سؤالك...' : 'Ask a question...'}
              className="flex-1 min-h-[40px] border-0 border-b border-[#7BD5C2]/35 bg-transparent text-[#F5F7F5] placeholder-[#7FA099] text-[13px] px-1 focus:outline-none focus:border-[#7BD5C2] disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={asking || question.trim().length < 2}
              className="btn-mint rounded-[2px] px-4 py-2 text-[12px] min-h-[40px] disabled:opacity-50 inline-flex items-center gap-1.5"
            >
              {asking && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{isAr ? 'إرسال' : 'Ask'}</span>
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[#7BD5C2]/15 mono-label text-[10px] text-[#9FE7D6]">
            <a href={membersLoginUrl} className="hover:text-[#F5F7F5] transition">
              {isAr ? 'دخول الأعضاء' : 'Members Login'}
            </a>
            <Link href="/contact" onClick={() => setAssistantOpen(false)} className="hover:text-[#F5F7F5] transition">
              {isAr ? 'تواصل معنا' : 'Contact Desk'}
            </Link>
          </div>
        </div>
      )}

      {/* Interactive Zoom Weekend Slot Calendar Modal */}
      <ZoomBookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />

      {/* Bottom-right Dock: compact vertical stack expanding leftward on hover/focus */}
      <div
        className="fixed bottom-3 end-3 sm:bottom-5 sm:end-5 z-40 flex flex-col items-end gap-1.5 sm:gap-2"
        aria-label={isAr ? 'شريط التواصل السريع' : 'Quick contact dock'}
      >
        <button
          type="button"
          onClick={() => setAssistantOpen((v) => !v)}
          aria-expanded={assistantOpen}
          aria-label={isAr ? 'اسأل OptimIQ' : 'Ask OptimIQ'}
          className="group inline-flex items-center h-9 sm:h-10 rounded-[2px] border border-[#7BD5C2]/35 bg-[#061A17]/95 backdrop-blur-md text-[#F5F7F5] text-[12px] font-semibold shadow-[0_12px_28px_rgba(0,0,0,0.45)] hover:border-[#7BD5C2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7BD5C2] transition-colors overflow-hidden"
        >
          <span className="max-w-0 opacity-0 whitespace-nowrap overflow-hidden ps-0 pe-0 group-hover:max-w-[140px] group-hover:opacity-100 group-hover:ps-3.5 group-hover:pe-0.5 group-focus-visible:max-w-[140px] group-focus-visible:opacity-100 group-focus-visible:ps-3.5 group-focus-visible:pe-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
            {isAr ? 'اسأل OptimIQ' : 'Ask OptimIQ'}
          </span>
          <span className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 text-[#7BD5C2]" />
          </span>
        </button>
        <a
          href={buildWhatsAppUrl(
            isAr ? DEFAULT_WHATSAPP_MESSAGE_AR : DEFAULT_WHATSAPP_MESSAGE_EN
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={isAr ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
          className="group inline-flex items-center h-9 sm:h-10 rounded-[2px] border border-[#36B37E] bg-[#1B7A57] text-white text-[12px] font-semibold shadow-[0_12px_28px_rgba(0,0,0,0.45)] hover:bg-[#17684a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7BD5C2] transition-colors overflow-hidden"
        >
          <span className="max-w-0 opacity-0 whitespace-nowrap overflow-hidden ps-0 pe-0 group-hover:max-w-[140px] group-hover:opacity-100 group-hover:ps-3.5 group-hover:pe-0.5 group-focus-visible:max-w-[140px] group-focus-visible:opacity-100 group-focus-visible:ps-3.5 group-focus-visible:pe-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
            {isAr ? 'واتساب' : 'WhatsApp'}
          </span>
          <span className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center flex-shrink-0">
            <MessageCircle className="w-4 h-4" />
          </span>
        </a>
      </div>
    </ProtoUiContext.Provider>
  );
}
