'use client';

import React, { useCallback, useContext, createContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Loader2,
  MessageCircle,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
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
import { useAssistantVoice } from './useAssistantVoice';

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

function isSafeChatHref(raw: string): boolean {
  const href = raw.trim();
  if (href.startsWith('/') && !href.startsWith('//')) return true;
  if (/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(href)) return true;
  try {
    const parsed = new URL(href);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function renderFormattedText(text: string): React.ReactNode {
  const tokens = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#F5F7F5]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (linkMatch && isSafeChatHref(linkMatch[2])) {
      const label = linkMatch[1];
      const href = linkMatch[2].trim();
      const isInternal = href.startsWith('/');
      return isInternal ? (
        <Link
          key={idx}
          href={href}
          className="text-[#7BD5C2] underline underline-offset-2 hover:text-[#F5F7F5]"
        >
          {label}
        </Link>
      ) : (
        <a
          key={idx}
          href={href}
          target={href.startsWith('mailto:') ? undefined : '_blank'}
          rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
          className="text-[#7BD5C2] underline underline-offset-2 hover:text-[#F5F7F5]"
        >
          {label}
        </a>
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
  const [audience, setAudience] = useState<'client' | 'professional' | 'firm' | 'other' | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const lastSpokenLenRef = useRef(0);

  const handleVoiceTranscript = useCallback((text: string) => {
    setQuestion(text);
  }, []);
  const handleVoiceError = useCallback((msg: string) => {
    setChatError(msg);
  }, []);

  const voice = useAssistantVoice({
    isAr,
    onTranscript: handleVoiceTranscript,
    onVoiceError: handleVoiceError,
  });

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

  useEffect(() => {
    if (!assistantOpen) {
      voice.stopAll();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assistantOpen]);

  useEffect(() => {
    if (messages.length === 0) {
      lastSpokenLenRef.current = 0;
      return;
    }
    if (
      assistantOpen &&
      voice.autoRead &&
      voice.ttsSupported &&
      messages.length > lastSpokenLenRef.current
    ) {
      const lastIdx = messages.length - 1;
      const lastMsg = messages[lastIdx];
      if (lastMsg.role === 'assistant' && lastMsg.text) {
        lastSpokenLenRef.current = messages.length;
        voice.speakMessage(lastIdx, lastMsg.text);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages, assistantOpen, voice.autoRead, voice.ttsSupported]);

  const sendAssistantMessage = useCallback(
    async (rawPrompt: string) => {
      const prompt = rawPrompt.trim();
      if (prompt.length < 2 || asking) return;
      voice.stopListening();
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
            audience: audience || 'unspecified',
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
    [asking, messages, pathname, audience, lang, isAr, voice]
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
          className="fixed bottom-24 end-4 sm:bottom-28 sm:end-5 z-[75] w-[min(470px,calc(100vw-2rem))] max-h-[min(82vh,640px)] bg-[#061A17] text-[#F5F7F5] border border-[#7BD5C2]/40 rounded-[4px] p-5 sm:p-6 flex flex-col gap-4 shadow-[0_28px_72px_rgba(0,0,0,0.72)]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#7BD5C2]/20 pb-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-full bg-[#0C2E2A] border border-[#7BD5C2]/35 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4 text-[#7BD5C2]" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="mono-label text-[11px] text-[#F5F7F5] font-semibold truncate">
                    {isAr ? 'اسأل OptimIQ' : 'Ask OptimIQ'}
                  </span>
                  {assistantMode === 'gemini-rag' && (
                    <span className="mono-label text-[9px] px-1.5 py-0.5 rounded-[2px] border border-[#7BD5C2]/40 text-[#9FE7D6]">
                      {isAr ? 'موثّق' : 'RAG'}
                    </span>
                  )}
                  {assistantMode === 'gemini' && (
                    <span className="mono-label text-[9px] px-1.5 py-0.5 rounded-[2px] border border-[#7BD5C2]/30 text-[#9FE7D6]">
                      AI
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#9EB9B0] leading-tight mt-0.5 truncate">
                  {isAr ? 'مساعد OptimIQ · نص وصوت' : 'Instant answers · text & voice'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              {voice.ttsSupported && (
                <button
                  type="button"
                  onClick={() => {
                    const next = !voice.autoRead;
                    voice.setAutoRead(next);
                    if (!next) voice.stopSpeaking();
                  }}
                  aria-pressed={voice.autoRead}
                  aria-label={
                    voice.autoRead
                      ? isAr ? 'إيقاف القراءة التلقائية' : 'Disable auto-read replies'
                      : isAr ? 'تفعيل القراءة التلقائية' : 'Enable auto-read replies'
                  }
                  title={
                    voice.autoRead
                      ? isAr ? 'القراءة التلقائية مفعّلة' : 'Auto-read ON'
                      : isAr ? 'قراءة الردود تلقائياً' : 'Auto-read replies'
                  }
                  className={`w-9 h-9 flex items-center justify-center rounded-[2px] transition ${
                    voice.autoRead
                      ? 'text-[#061A17] bg-[#7BD5C2]'
                      : 'text-[#9EB9B0] hover:text-[#7BD5C2] hover:bg-[#0C2E2A]'
                  }`}
                >
                  {voice.autoRead ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
              )}
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    voice.stopAll();
                    setMessages([]);
                    setAudience(null);
                    setChatError('');
                  }}
                  aria-label={isAr ? 'مسح المحادثة' : 'Clear conversation'}
                  title={isAr ? 'محادثة جديدة' : 'New chat'}
                  className="w-9 h-9 flex items-center justify-center rounded-[2px] text-[#9EB9B0] hover:text-[#7BD5C2] hover:bg-[#0C2E2A] transition"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  voice.stopAll();
                  setAssistantOpen(false);
                }}
                aria-label={isAr ? 'إغلاق المساعد' : 'Close assistant'}
                className="w-9 h-9 flex items-center justify-center rounded-[2px] text-[#C6DCD5] hover:text-[#F5F7F5] hover:bg-[#0C2E2A] transition"
              >
                <X className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>

          {messages.length === 0 ? (
            !audience ? (
              <div className="space-y-4 py-1 flex-1 overflow-y-auto">
                <p className="text-[14px] text-[#DCEAE5] leading-[1.65]">
                  {isAr
                    ? 'أهلاً بكم في OptimIQ Consultus. لنخدمكم على أفضل وجه، أيٌّ مما يلي يصفكم؟'
                    : 'Welcome to OptimIQ Consultus. To give you the most helpful answer, which describes you best?'}
                </p>
                <div className="flex flex-col gap-2">
                  {(
                    [
                      ['client', isAr ? '1. جهة أو مؤسسة تبحث عن خبير' : '1. An organisation looking for an expert'],
                      ['professional', isAr ? '2. مستشار أو مستشار استراتيجي أو مدير مشاريع' : '2. A consultant, strategic advisor or project manager'],
                      ['firm', isAr ? '3. شركة استشارات' : '3. A consulting firm'],
                      ['other', isAr ? '4. أخرى' : '4. Something else'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setAudience(key)}
                      className="bg-[#0C2E2A] text-[#DFEFEA] border border-[#7BD5C2]/25 rounded-[3px] px-4 py-3 text-[13.5px] text-start hover:border-[#7BD5C2] hover:bg-[#113C36] hover:text-[#FFFFFF] transition min-h-[44px]"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4 py-1 flex-1 overflow-y-auto">
                <div className="flex items-center justify-between gap-2 text-[12.5px] text-[#9FE7D6] bg-[#0C2E2A]/70 border border-[#7BD5C2]/20 rounded-[2px] px-3 py-2">
                  <span>
                    {audience === 'client'
                      ? isAr ? 'المسار: جهة / عميل' : 'Mode: Organisation / Client'
                      : audience === 'professional'
                        ? isAr ? 'المسار: مهني / مستشار' : 'Mode: Professional'
                        : audience === 'firm'
                          ? isAr ? 'المسار: شركة استشارات' : 'Mode: Consulting firm'
                          : isAr ? 'المسار: استفسار عام' : 'Mode: General enquiry'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAudience(null)}
                    className="underline underline-offset-2 text-[#7BD5C2] hover:text-[#F5F7F5] font-medium"
                  >
                    {isAr ? 'تغيير' : 'Change'}
                  </button>
                </div>
                <p className="text-[14px] text-[#DCEAE5] leading-[1.65]">
                  {isAr
                    ? 'اسألني عن خدمات OptimIQ أو الاعتماد أو آلية التسجيل والتقييم — كتابةً أو عبر الميكروفون.'
                    : 'Ask anything about OptimIQ services, certification, registration, or how we work — by typing or using the microphone.'}
                </p>
                <div className="flex flex-col gap-2">
                  {[
                    audience === 'professional'
                      ? isAr ? 'كيف أتقدّم كمستشار؟' : 'How do I apply as a consultant?'
                      : audience === 'firm'
                        ? isAr ? 'كيف تتعاون شركات الاستشارات؟' : 'How do consulting firms partner?'
                        : isAr ? 'كيف أتعاقد مع خبير؟' : 'How do I hire an expert?',
                    isAr ? 'ما هي مستويات الاعتماد؟' : 'What are the four certified levels?',
                    isAr ? 'كم مدة الاجتماع الافتراضي التعريفي؟' : 'How long is the introductory virtual meeting?',
                  ].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      disabled={asking}
                      onClick={() => sendAssistantMessage(chip)}
                      className="bg-[#0C2E2A] text-[#9FE7D6] border border-[#7BD5C2]/25 rounded-[3px] px-3.5 py-2.5 text-[13px] text-start hover:border-[#7BD5C2] hover:text-[#F5F7F5] disabled:opacity-50 transition min-h-[42px]"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            )
          ) : (
            <div
              className="flex-1 min-h-[240px] max-h-[380px] overflow-y-auto space-y-4 pe-1.5"
              role="log"
              aria-live="polite"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={
                    msg.role === 'user'
                      ? 'ms-8 bg-[#0C2E2A] border border-[#7BD5C2]/28 rounded-[3px] px-3.5 py-2.5 text-[13.5px] sm:text-[14px] text-[#F5F7F5] leading-[1.6]'
                      : 'border-s-2 border-[#7BD5C2] ps-3.5 py-1 text-[13.5px] sm:text-[14px] text-[#E3EFEA] leading-[1.65] space-y-2'
                  }
                >
                  <div className="whitespace-pre-line">{renderFormattedText(msg.text)}</div>
                  {msg.notice && (
                    <div className="text-[12px] text-[#9FE7D6]/85 italic">{msg.notice}</div>
                  )}
                  {msg.role === 'assistant' && voice.ttsSupported && (
                    <div className="pt-0.5">
                      <button
                        type="button"
                        onClick={() => voice.speakMessage(i, msg.text)}
                        aria-pressed={voice.speakingIndex === i || voice.loadingAudioIndex === i}
                        aria-label={
                          voice.speakingIndex === i
                            ? isAr ? 'إيقاف القراءة' : 'Stop reading aloud'
                            : voice.loadingAudioIndex === i
                              ? isAr ? 'جارٍ تحضير الصوت...' : 'Loading audio...'
                              : isAr ? 'استماع إلى الرد' : 'Listen to reply'
                        }
                        className="inline-flex items-center gap-1.5 min-h-[30px] px-2 -ms-1.5 rounded-[2px] mono-label text-[10px] text-[#9FE7D6]/90 hover:text-[#7BD5C2] hover:bg-[#0C2E2A] transition"
                      >
                        {voice.loadingAudioIndex === i ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>{isAr ? 'تحضير...' : 'Loading...'}</span>
                          </>
                        ) : voice.speakingIndex === i ? (
                          <>
                            <Square className="w-2.5 h-2.5 fill-current" />
                            <span>
                              {isAr ? 'إيقاف' : 'Stop'}
                              {voice.playbackLabel ? ` · ${voice.playbackLabel}` : ''}
                            </span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>{isAr ? 'استماع' : 'Listen'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              ))}
              {asking && (
                <div className="inline-flex items-center gap-2 text-[13px] text-[#9FE7D6] ps-3.5 border-s-2 border-[#7BD5C2]/50 py-1">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isAr ? 'جارٍ التفكير...' : 'Thinking...'}</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          )}

          {chatError && (
            <div
              role="alert"
              className="border-s-2 border-[#E07A6B] bg-[#241312] px-3 py-2 text-[12.5px] text-[#F5CFC9]"
            >
              {chatError}
            </div>
          )}

          {voice.listening && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-center gap-2 text-[12px] text-[#7BD5C2] mono-label"
            >
              <span className="w-2 h-2 rounded-full bg-[#7BD5C2] animate-pulse" aria-hidden="true" />
              <span>
                {isAr ? 'جارٍ الاستماع… تحدث الآن' : 'Listening… speak now'}
              </span>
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
              placeholder={
                voice.listening
                  ? isAr ? 'جارٍ التحويل إلى نص...' : 'Transcribing...'
                  : isAr ? 'اكتب أو تحدث سؤالك...' : 'Ask or speak a question...'
              }
              className="flex-1 min-w-0 min-h-[44px] rounded-[3px] border border-[#7BD5C2]/30 bg-[#08221E] text-[#F5F7F5] placeholder-[#7FA099] text-[14px] px-3.5 focus:outline-none focus:border-[#7BD5C2] disabled:opacity-50"
            />
            {voice.sttSupported && (
              <button
                type="button"
                disabled={asking}
                onClick={() => voice.toggleListening(question)}
                aria-pressed={voice.listening}
                aria-label={
                  voice.listening
                    ? isAr ? 'إيقاف الإملاء الصوتي' : 'Stop voice input'
                    : isAr ? 'تحدث بسؤالك' : 'Speak your question'
                }
                title={
                  voice.listening
                    ? isAr ? 'إيقاف الميكروفون' : 'Stop listening'
                    : isAr ? 'إملاء صوتي' : 'Voice input'
                }
                className={`w-11 h-11 flex-shrink-0 rounded-[3px] border flex items-center justify-center transition disabled:opacity-50 ${
                  voice.listening
                    ? 'border-[#7BD5C2] bg-[#7BD5C2] text-[#061A17] animate-pulse'
                    : 'border-[#7BD5C2]/35 bg-[#0C2E2A] text-[#9FE7D6] hover:border-[#7BD5C2] hover:text-[#F5F7F5]'
                }`}
              >
                {voice.listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            )}
            <button
              type="submit"
              disabled={asking || question.trim().length < 2}
              className="btn-mint rounded-[3px] px-5 py-2.5 text-[13px] min-h-[44px] flex-shrink-0 disabled:opacity-50 inline-flex items-center gap-1.5"
            >
              {asking && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{isAr ? 'إرسال' : 'Ask'}</span>
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#7BD5C2]/15 mono-label text-[10.5px] text-[#9FE7D6]">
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
