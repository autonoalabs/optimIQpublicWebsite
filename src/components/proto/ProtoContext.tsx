'use client';

import React, { useCallback, useContext, createContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AppWindow,
  ArrowUp,
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Loader2,
  Maximize2,
  MessageCircle,
  Mic,
  MicOff,
  Minimize2,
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
  streaming?: boolean;
}

interface ChatAction {
  label: string;
  href: string;
  isBooking?: boolean;
  isExternal?: boolean;
}

const RAW_PATH_LABELS: Array<{
  pattern: RegExp;
  href: string;
  en: string;
  ar: string;
}> = [
  { pattern: /^\/for-clients#form$/i, href: '/for-clients#form', en: 'Share Your Requirement', ar: 'شاركنا متطلبات مشروعك' },
  { pattern: /^\/for-clients$/i, href: '/for-clients', en: 'For Organizations', ar: 'للمؤسسات والعملاء' },
  { pattern: /^\/for-consultants#form$/i, href: '/for-consultants#form', en: 'Apply as a Consultant', ar: 'التقديم كمستشار' },
  { pattern: /^\/for-consultants$/i, href: '/for-consultants', en: 'For Consultants', ar: 'للمستشارين والخبراء' },
  { pattern: /^\/for-consulting-firms#form$/i, href: '/for-consulting-firms#form', en: 'Register Your Firm', ar: 'سجّل شركتك' },
  { pattern: /^\/for-consulting-firms$/i, href: '/for-consulting-firms', en: 'For Consulting Firms', ar: 'لشركات الاستشارات' },
  { pattern: /^\/certified$/i, href: '/certified', en: 'OptimIQ Certified', ar: 'اعتماد OptimIQ' },
  { pattern: /^\/calculators$/i, href: '/calculators', en: 'Value Calculators', ar: 'حاسبات القيمة' },
  { pattern: /^\/about$/i, href: '/about', en: 'About OptimIQ', ar: 'عن OptimIQ' },
  { pattern: /^\/contact$/i, href: '/contact', en: 'Contact Us', ar: 'تواصل معنا' },
  { pattern: /^\/privacy$/i, href: '/privacy', en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
  { pattern: /^\/terms$/i, href: '/terms', en: 'Terms of Use', ar: 'شروط الاستخدام' },
  { pattern: /^\/#film$/i, href: '/#film', en: 'Watch the Film', ar: 'شاهد الفيلم' },
];

function getFriendlyLabelForPath(rawHref: string, isAr: boolean): string | null {
  const clean = rawHref.trim().replace(/[.,;:!?)]+$/, '');
  for (const entry of RAW_PATH_LABELS) {
    if (entry.pattern.test(clean)) return isAr ? entry.ar : entry.en;
  }
  return null;
}

/**
 * Single-pass normalizer that converts raw website paths, full optimiqconsultus.com URLs,
 * backtick-wrapped paths, and quoted "Book a Zoom Call" text into clean Markdown links —
 * WITHOUT ever mutating paths that are already inside an existing [Label](url) link.
 */
function normalizeAssistantLinks(raw: string, isAr: boolean): string {
  // First repair any accidentally double-wrapped link like [About OptimIQ]([About OptimIQ](/about))
  let text = raw.replace(
    /\[([^\]]+)\]\(\[([^\]]+)\]\(([^)\s]+)\)\)/g,
    (_, outerLabel: string, _innerLabel: string, href: string) =>
      `[${outerLabel.trim()}](${href.trim()})`
  );

  // Also unwrap backtick-wrapped bare paths like `/for-clients#form`
  text = text.replace(
    /`((?:https?:\/\/(?:www\.)?optimiqconsultus\.com)?(?:\/(?:for-clients|for-consultants|for-consulting-firms|certified|calculators|about|contact|privacy|terms)(?:#[a-z0-9-]+)?|\/#film))`/gi,
    '$1'
  );

  const combinedPattern =
    /(\[[^\]]+\]\([^)\s]+\))|(https?:\/\/(?:www\.)?optimiqconsultus\.com(\/(?:for-clients|for-consultants|for-consulting-firms|certified|calculators|about|contact|privacy|terms)(?:#[a-z0-9-]+)?|\/#film)?)|((?:^|(?<=[\s(,:;]))(\/(?:for-clients|for-consultants|for-consulting-firms|certified|calculators|about|contact|privacy|terms)(?:#[a-z0-9-]+)?|\/#film)(?=$|[\s).,;:!?]))|("Book a Zoom Call")/gi;

  text = text.replace(
    combinedPattern,
    (
      match,
      existingMdLink: string | undefined,
      fullSiteUrl: string | undefined,
      fullSitePath: string | undefined,
      _bareWrap: string | undefined,
      barePath: string | undefined,
      quotedZoom: string | undefined
    ) => {
      // 1. Existing Markdown link — normalize absolute optimiqconsultus.com host to relative path, never re-wrap!
      if (existingMdLink) {
        const inner = existingMdLink.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (inner) {
          const cleanLabel = inner[1].trim();
          const cleanHref = inner[2]
            .trim()
            .replace(/^https?:\/\/(?:www\.)?optimiqconsultus\.com(?=\/|$)/i, '') || '/';
          return `[${cleanLabel}](${cleanHref})`;
        }
        return existingMdLink;
      }

      // 2. Full https://optimiqconsultus.com/... URL outside Markdown links
      if (fullSiteUrl) {
        const path = fullSitePath || '/';
        const label = getFriendlyLabelForPath(path, isAr) || (isAr ? 'موقع OptimIQ' : 'OptimIQ Website');
        return `[${label}](${path})`;
      }

      // 3. Bare /path or /path#anchor outside Markdown links
      if (barePath) {
        const label = getFriendlyLabelForPath(barePath, isAr);
        return label ? `[${label}](${barePath})` : match;
      }

      // 4. Quoted "Book a Zoom Call" outside Markdown links
      if (quotedZoom) {
        return `[${isAr ? 'حجز مكالمة لمدة 20 دقيقة' : 'Book a 20-Min Call'}](#book-call)`;
      }

      return match;
    }
  );

  return text;
}

/**
 * Strips lines that consist ONLY of a Markdown link (e.g. "[About OptimIQ](/about)")
 * so links appear cleanly as buttons below the answer instead of duplicating in prose.
 */
function stripStandaloneLinkLines(normalized: string): string {
  return normalized
    .split('\n')
    .filter((line) => {
      const trimmed = line.trim();
      if (!trimmed) return true;
      // Remove line if it's purely a bullet/marker + one or more Markdown links + optional punctuation
      const isOnlyLinks = /^(?:[-•*]\s*)?(?:\[[^\]]+\]\([^)\s]+\)(?:\s*[·•|,]\s*)?)+[.!?↗→←]*$/.test(
        trimmed
      );
      return !isOnlyLinks;
    })
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractChatActions(text: string, isAr: boolean): ChatAction[] {
  const normalized = normalizeAssistantLinks(text, isAr);
  const actions: ChatAction[] = [];
  const seen = new Set<string>();
  const linkRegex = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let m: RegExpExecArray | null;
  while ((m = linkRegex.exec(normalized)) !== null) {
    const label = m[1].trim();
    const href = m[2].trim();
    if (!href || seen.has(href)) continue;
    if (href === '#book-call') {
      seen.add(href);
      actions.push({ label, href, isBooking: true });
    } else if (isSafeChatHref(href)) {
      seen.add(href);
      actions.push({ label, href, isExternal: !href.startsWith('/') });
    }
    if (actions.length >= 4) break;
  }
  return actions;
}

function stripMarkdownForCopy(raw: string, isAr: boolean): string {
  return normalizeAssistantLinks(raw, isAr)
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '$1')
    .trim();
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

function renderFormattedText(
  rawText: string,
  isAr: boolean,
  isStreaming: boolean
): React.ReactNode {
  // Hide half-streamed Markdown links like "[About Opt" until the closing ")" arrives
  const safeRaw = isStreaming ? rawText.replace(/\[[^\]]*(?:\]\([^)]*)?$/, '') : rawText;
  const normalized = normalizeAssistantLinks(safeRaw, isAr);
  const cleanedBody = stripStandaloneLinkLines(normalized);
  const tokens = cleanedBody.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#F5F7F5]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (linkMatch) {
      // Inline links render as clean emphasized text — the interactive button sits ONCE below the reply.
      const label = linkMatch[1].trim();
      const href = linkMatch[2].trim();
      if (href === '#book-call' || isSafeChatHref(href)) {
        return (
          <strong key={idx} className="font-semibold text-[#9FE7D6]">
            {label}
          </strong>
        );
      }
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
  const [assistantSize, setAssistantSize] = useState<'compact' | 'medium' | 'full'>('compact');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [asking, setAsking] = useState(false);
  const [chatError, setChatError] = useState('');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [audience, setAudience] = useState<'client' | 'professional' | 'firm' | 'other' | null>(null);
  const responseStageRef = useRef<HTMLDivElement | null>(null);
  const promptInputRef = useRef<HTMLTextAreaElement | null>(null);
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
      responseStageRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      const timer = window.setTimeout(() => promptInputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [assistantOpen]);

  useEffect(() => {
    const el = promptInputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, assistantSize === 'full' ? 140 : 108)}px`;
  }, [question, assistantSize, assistantOpen]);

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
    const lastIdx = messages.length - 1;
    const lastMsg = messages[lastIdx];
    if (
      assistantOpen &&
      voice.autoRead &&
      voice.ttsSupported &&
      !lastMsg.streaming &&
      lastMsg.role === 'assistant' &&
      lastMsg.text &&
      messages.length > lastSpokenLenRef.current
    ) {
      lastSpokenLenRef.current = messages.length;
      voice.speakMessage(lastIdx, lastMsg.text);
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
        .filter((m) => !m.streaming && m.text.trim().length > 0)
        .slice(-4)
        .map((m) => ({ role: m.role, text: m.text.slice(0, 600) }));

      const assistantPlaceholderIndex = messages.length + 1;
      setMessages((prev) => [
        ...prev,
        { role: 'user', text: prompt },
        { role: 'assistant', text: '', streaming: true },
      ]);
      setAsking(true);
      responseStageRef.current?.scrollTo({ top: 0, behavior: 'smooth' });

      const removePlaceholder = () => {
        setMessages((prev) =>
          prev.filter((m, idx) => !(idx === assistantPlaceholderIndex && m.streaming && !m.text))
        );
      };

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
            stream: true,
          }),
        });

        const contentType = res.headers.get('content-type') || '';

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          removePlaceholder();
          setChatError(
            errData.error ||
              (isAr
                ? 'تعذّر الوصول إلى المساعد حالياً. يرجى المحاولة لاحقاً أو زيارة صفحة تواصل معنا.'
                : 'Unable to reach the assistant right now. Please try again or visit Contact.')
          );
          return;
        }

        // Fast streaming NDJSON response from Gemini
        if (contentType.includes('application/x-ndjson') && res.body) {
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';
          let accumulated = '';
          let finalNotice: string | undefined;

          const updateAssistant = (text: string, done: boolean) => {
            setMessages((prev) =>
              prev.map((m, idx) =>
                idx === assistantPlaceholderIndex
                  ? { ...m, text, streaming: !done, notice: finalNotice }
                  : m
              )
            );
          };

          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() ?? '';
            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed) continue;
              let event: { type?: string; text?: string; reply?: string; error?: string; notice?: string };
              try {
                event = JSON.parse(trimmed);
              } catch {
                continue;
              }
              if (event.type === 'delta' && event.text) {
                accumulated += event.text;
                updateAssistant(accumulated, false);
              } else if (event.type === 'done') {
                if (typeof event.notice === 'string') finalNotice = event.notice;
                updateAssistant(event.reply || accumulated, true);
              } else if (event.type === 'error') {
                if (!accumulated) removePlaceholder();
                else updateAssistant(accumulated, true);
                setChatError(
                  event.error ||
                    (isAr
                      ? 'تعذّر إكمال الإجابة حالياً. يرجى المحاولة مجدداً.'
                      : 'Unable to complete the reply right now. Please try again.')
                );
              }
            }
          }

          // Ensure placeholder closes cleanly if stream ended without explicit done event
          setMessages((prev) =>
            prev.map((m, idx) =>
              idx === assistantPlaceholderIndex && m.streaming
                ? { ...m, text: m.text || accumulated, streaming: false, notice: finalNotice }
                : m
            )
          );
          return;
        }

        // Instant FAQ / LRU-cached JSON response
        const data = await res.json().catch(() => ({}));
        if (!data.ok) {
          removePlaceholder();
          setChatError(
            data.error ||
              (isAr
                ? 'تعذّر الوصول إلى المساعد حالياً. يرجى المحاولة لاحقاً.'
                : 'Unable to reach the assistant right now. Please try again.')
          );
          return;
        }
        setMessages((prev) =>
          prev.map((m, idx) =>
            idx === assistantPlaceholderIndex
              ? {
                  role: 'assistant',
                  text: String(data.reply || ''),
                  citations: [],
                  notice: typeof data.notice === 'string' ? data.notice : undefined,
                  streaming: false,
                }
              : m
          )
        );
      } catch {
        removePlaceholder();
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

  const handleCopyReply = useCallback(
    async (idx: number, rawText: string) => {
      try {
        await navigator.clipboard.writeText(stripMarkdownForCopy(rawText, isAr));
        setCopiedIdx(idx);
        window.setTimeout(() => {
          setCopiedIdx((curr) => (curr === idx ? null : curr));
        }, 1600);
      } catch {
        // Ignore clipboard denial silently
      }
    },
    [isAr]
  );

  // Pair conversation messages into turns ordered newest-first directly beneath the top prompt bar
  const turns: Array<{
    userMsg: ChatMessage;
    userIdx: number;
    assistantMsg?: ChatMessage;
    assistantIdx?: number;
  }> = [];
  for (let i = 0; i < messages.length; i++) {
    if (messages[i].role === 'user') {
      const next = messages[i + 1];
      if (next && next.role === 'assistant') {
        turns.push({ userMsg: messages[i], userIdx: i, assistantMsg: next, assistantIdx: i + 1 });
        i += 1;
      } else {
        turns.push({ userMsg: messages[i], userIdx: i });
      }
    }
  }
  const orderedTurns = [...turns].reverse();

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

      {/* Ask OptimIQ — Executive Streaming Concierge (Top Prompt Bar + Response Stage Below) */}
      {assistantOpen && assistantSize === 'full' && (
        <div
          aria-hidden="true"
          onClick={() => setAssistantSize('medium')}
          className="fixed inset-0 z-[74] bg-[#041210]/74 backdrop-blur-[3px]"
        />
      )}
      {assistantOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'اسأل OptimIQ' : 'Ask OptimIQ'}
          className={`fixed z-[75] bg-gradient-to-b from-[#08221E] via-[#061A17] to-[#051513] text-[#F5F7F5] border border-[#7BD5C2]/38 flex flex-col gap-3.5 shadow-[0_32px_88px_rgba(0,0,0,0.78)] transition-[width,height,max-height,inset,border-radius,padding] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            assistantSize === 'full'
              ? 'inset-2 sm:inset-4 lg:inset-6 w-auto h-auto rounded-[8px] p-5 sm:p-7'
              : assistantSize === 'medium'
                ? 'bottom-16 end-4 sm:bottom-20 sm:end-5 w-[min(780px,calc(100vw-2rem))] h-[min(86vh,790px)] rounded-[7px] p-5 sm:p-6'
                : 'bottom-24 end-4 sm:bottom-28 sm:end-5 w-[min(490px,calc(100vw-2rem))] h-[min(84vh,680px)] rounded-[6px] p-4 sm:p-5'
          }`}
        >
          {/* Clean Header (Zero technical badges like RAG / AI) */}
          <div className="flex items-center justify-between gap-2 border-b border-[#7BD5C2]/18 pb-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-full bg-[#0C2E2A] border border-[#7BD5C2]/40 shadow-[0_0_20px_rgba(123,213,194,0.18)] flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4 text-[#7BD5C2]" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-semibold tracking-[-0.01em] text-[#F5F7F5] truncate">
                    {isAr ? 'اسأل OptimIQ' : 'Ask OptimIQ'}
                  </span>
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#4BE0B8] shadow-[0_0_8px_rgba(75,224,184,0.85)] flex-shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-[11px] text-[#9EB9B0] leading-tight mt-0.5 truncate">
                  {isAr ? 'إجابات فورية · العربية والإنجليزية' : 'Instant concierge · English & Arabic'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              {/* 3-option size switcher: Compact / Medium / Full screen */}
              <div
                role="group"
                aria-label={isAr ? 'حجم نافذة المساعد' : 'Assistant window size'}
                className="flex items-center rounded-[4px] border border-[#7BD5C2]/22 bg-[#061A17] p-0.5 me-0.5"
              >
                {(
                  [
                    ['compact', isAr ? 'الحجم المصغّر' : 'Compact view', Minimize2],
                    ['medium', isAr ? 'الحجم المتوسط' : 'Medium view', AppWindow],
                    ['full', isAr ? 'ملء الشاشة' : 'Full screen', Maximize2],
                  ] as const
                ).map(([sizeKey, label, Icon]) => {
                  const active = assistantSize === sizeKey;
                  return (
                    <button
                      key={sizeKey}
                      type="button"
                      onClick={() => setAssistantSize(sizeKey)}
                      aria-pressed={active}
                      aria-label={label}
                      title={label}
                      className={`w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-[3px] transition ${
                        active
                          ? 'bg-[#7BD5C2] text-[#061A17]'
                          : 'text-[#9EB9B0] hover:text-[#F5F7F5] hover:bg-[#0C2E2A]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
              </div>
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
                  className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-[3px] transition ${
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
                    promptInputRef.current?.focus();
                  }}
                  aria-label={isAr ? 'محادثة جديدة' : 'New conversation'}
                  title={isAr ? 'محادثة جديدة' : 'New chat'}
                  className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-[3px] text-[#9EB9B0] hover:text-[#7BD5C2] hover:bg-[#0C2E2A] transition"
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
                className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-[3px] text-[#C6DCD5] hover:text-[#F5F7F5] hover:bg-[#0C2E2A] transition"
              >
                <X className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>

          {/* PROMINENT TOP PROMPT COMPOSER — Live typing & voice transcript sit right at the top */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendAssistantMessage(question);
            }}
            className={`w-full rounded-[6px] border bg-[#0A2621] transition-all ${
              voice.listening
                ? 'border-[#7BD5C2] shadow-[0_0_0_3px_rgba(123,213,194,0.2)]'
                : 'border-[#7BD5C2]/30 focus-within:border-[#7BD5C2] focus-within:shadow-[0_0_0_3px_rgba(123,213,194,0.14)]'
            } ${assistantSize === 'full' ? 'max-w-4xl mx-auto' : ''}`}
          >
            {voice.listening && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center justify-between gap-3 px-4 pt-2.5 pb-1 text-[11.5px] text-[#7BD5C2]"
              >
                <span className="inline-flex items-center gap-2 font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#7BD5C2] animate-pulse" aria-hidden="true" />
                  <span>{isAr ? 'جارٍ الاستماع… تحدّث بوضوح وسينتقل النص فوراً بالأسفل' : 'Listening… speak clearly and your words appear live below'}</span>
                </span>
                <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
                  <span className="w-0.5 bg-[#7BD5C2] h-2 animate-pulse" />
                  <span className="w-0.5 bg-[#7BD5C2] h-3.5 animate-pulse [animation-delay:120ms]" />
                  <span className="w-0.5 bg-[#7BD5C2] h-2.5 animate-pulse [animation-delay:240ms]" />
                  <span className="w-0.5 bg-[#7BD5C2] h-3 animate-pulse [animation-delay:80ms]" />
                </span>
              </div>
            )}

            <div className="px-4 pt-3 pb-2">
              <textarea
                ref={promptInputRef}
                rows={assistantSize === 'full' ? 2 : 1}
                value={question}
                maxLength={600}
                disabled={asking}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendAssistantMessage(question);
                  }
                }}
                placeholder={
                  voice.listening
                    ? isAr ? 'تحدّث الآن… سيظهر كلامك هنا مباشرة' : 'Speak now… your words appear right here'
                    : isAr ? 'اكتب سؤالك أو اضغط الميكروفون للتحدث…' : 'Type your question or tap the mic to speak…'
                }
                aria-label={isAr ? 'سؤالك' : 'Your question'}
                className={`w-full resize-none bg-transparent text-[#F5F7F5] placeholder-[#86A8A0] focus:outline-none leading-[1.55] disabled:opacity-60 ${
                  assistantSize === 'full' ? 'text-[16px] sm:text-[17px]' : 'text-[14.5px] sm:text-[15px]'
                }`}
              />
            </div>

            <div className="flex items-center justify-between gap-2 px-3 pb-2.5 pt-1 border-t border-[#7BD5C2]/12">
              <div className="flex items-center gap-2 min-w-0">
                <span className="hidden sm:inline text-[11px] text-[#7FA099] truncate">
                  {isAr ? 'Enter للإرسال · Shift+Enter لسطر جديد' : 'Enter to send · Shift+Enter for new line'}
                </span>
                {question.length > 480 && (
                  <span className="text-[11px] text-[#9FE7D6] tabular-nums">{question.length}/600</span>
                )}
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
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
                    className={`h-9 px-3 rounded-[4px] border inline-flex items-center gap-1.5 text-[12px] font-medium transition disabled:opacity-50 ${
                      voice.listening
                        ? 'border-[#7BD5C2] bg-[#7BD5C2] text-[#061A17]'
                        : 'border-[#7BD5C2]/30 bg-[#0C2E2A] text-[#9FE7D6] hover:border-[#7BD5C2] hover:text-[#F5F7F5]'
                    }`}
                  >
                    {voice.listening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    <span className="hidden sm:inline">
                      {voice.listening
                        ? isAr ? 'إيقاف' : 'Stop'
                        : isAr ? 'تحدث' : 'Speak'}
                    </span>
                  </button>
                )}
                <button
                  type="submit"
                  disabled={asking || question.trim().length < 2}
                  aria-label={isAr ? 'إرسال السؤال' : 'Send question'}
                  className="btn-mint rounded-[4px] h-9 px-4 text-[12.5px] font-semibold inline-flex items-center gap-1.5 disabled:opacity-40"
                >
                  {asking ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <ArrowUp className="w-3.5 h-3.5" />
                  )}
                  <span>{isAr ? 'اسأل' : 'Ask'}</span>
                </button>
              </div>
            </div>
          </form>

          {chatError && (
            <div
              role="alert"
              className={`border-s-2 border-[#E07A6B] bg-[#241312] px-3.5 py-2.5 text-[12.5px] text-[#F5CFC9] rounded-e-[3px] ${
                assistantSize === 'full' ? 'w-full max-w-4xl mx-auto' : ''
              }`}
            >
              {chatError}
            </div>
          )}

          {/* RESPONSE STAGE DIRECTLY BELOW THE TOP PROMPT BAR */}
          <div
            ref={responseStageRef}
            className={`flex-1 min-h-0 overflow-y-auto pe-1.5 space-y-5 ${
              assistantSize === 'full' ? 'w-full max-w-4xl mx-auto' : ''
            }`}
            role="log"
            aria-live="polite"
          >
            {orderedTurns.length === 0 ? (
              !audience ? (
                <div className={`space-y-4 pt-2 ${assistantSize === 'full' ? 'max-w-3xl mx-auto py-6' : ''}`}>
                  <div className="space-y-1">
                    <p className={`text-[#F5F7F5] font-medium ${assistantSize === 'full' ? 'text-[17px]' : 'text-[14.5px]'}`}>
                      {isAr
                        ? 'أهلاً بكم في OptimIQ Consultus.'
                        : 'Welcome to OptimIQ Consultus.'}
                    </p>
                    <p className="text-[13.5px] text-[#9EB9B0] leading-[1.6]">
                      {isAr
                        ? 'اختر ما يصفك لتخصيص الإجابات، أو اكتب سؤالك مباشرة بالأعلى:'
                        : 'Choose who you are for tailored guidance, or type straight above:'}
                    </p>
                  </div>
                  <div className={assistantSize === 'full' ? 'grid sm:grid-cols-2 gap-3' : 'grid grid-cols-1 gap-2'}>
                    {(
                      [
                        ['client', isAr ? 'جهة أو مؤسسة تبحث عن خبير' : 'Organisation looking for an expert'],
                        ['professional', isAr ? 'مستشار أو مستشار استراتيجي أو مدير مشاريع' : 'Consultant, advisor or project manager'],
                        ['firm', isAr ? 'شركة استشارات' : 'Consulting firm'],
                        ['other', isAr ? 'استفسار عام' : 'Something else'],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setAudience(key)}
                        className="group bg-[#0C2E2A]/85 text-[#DFEFEA] border border-[#7BD5C2]/22 rounded-[5px] px-4 py-3 text-[13.5px] text-start hover:border-[#7BD5C2] hover:bg-[#113C36] hover:text-[#FFFFFF] transition flex items-center justify-between gap-2 min-h-[46px]"
                      >
                        <span>{label}</span>
                        <ArrowUpRight className="w-4 h-4 text-[#7BD5C2]/70 group-hover:text-[#7BD5C2] flex-shrink-0 transition" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className={`space-y-4 pt-2 ${assistantSize === 'full' ? 'max-w-3xl mx-auto py-6' : ''}`}>
                  <div className="flex items-center justify-between gap-2 text-[12px] text-[#9FE7D6] bg-[#0C2E2A]/70 border border-[#7BD5C2]/20 rounded-[4px] px-3 py-2">
                    <span>
                      {audience === 'client'
                        ? isAr ? 'المسار: جهة / عميل' : 'Tailored for: Organisations'
                        : audience === 'professional'
                          ? isAr ? 'المسار: مهني / مستشار' : 'Tailored for: Professionals'
                          : audience === 'firm'
                            ? isAr ? 'المسار: شركة استشارات' : 'Tailored for: Consulting firms'
                            : isAr ? 'المسار: استفسار عام' : 'Tailored for: General enquiries'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAudience(null)}
                      className="underline underline-offset-2 text-[#7BD5C2] hover:text-[#F5F7F5] font-medium"
                    >
                      {isAr ? 'تغيير' : 'Change'}
                    </button>
                  </div>
                  <p className="text-[12.5px] text-[#9EB9B0]">
                    {isAr ? 'جرّب أحد الأسئلة السريعة:' : 'Try a quick question:'}
                  </p>
                  <div className={assistantSize === 'full' ? 'grid sm:grid-cols-3 gap-2.5' : 'flex flex-col gap-2'}>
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
                        className="group bg-[#0C2E2A]/85 text-[#DFF3EC] border border-[#7BD5C2]/22 rounded-[5px] px-3.5 py-3 text-[13px] text-start hover:border-[#7BD5C2] hover:bg-[#113C36] hover:text-[#FFFFFF] disabled:opacity-50 transition flex items-center justify-between gap-2 min-h-[44px]"
                      >
                        <span>{chip}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#7BD5C2]/65 group-hover:text-[#7BD5C2] flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )
            ) : (
              orderedTurns.map((turn, tIdx) => {
                const isLatest = tIdx === 0;
                const aMsg = turn.assistantMsg;
                const aIdx = turn.assistantIdx ?? -1;
                const actions =
                  aMsg && !aMsg.streaming && aMsg.text
                    ? extractChatActions(aMsg.text, isAr)
                    : [];

                return (
                  <React.Fragment key={turn.userIdx}>
                    {tIdx === 1 && (
                      <div className="flex items-center gap-3 pt-1">
                        <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#7FA099]">
                          {isAr ? 'أسئلتك السابقة' : 'Earlier in this chat'}
                        </span>
                        <span className="flex-1 h-px bg-[#7BD5C2]/15" aria-hidden="true" />
                      </div>
                    )}

                    <article
                      className={`rounded-[6px] border p-4 sm:p-5 space-y-3 ${
                        isLatest
                          ? 'bg-[#09231F] border-[#7BD5C2]/32 shadow-[0_12px_32px_rgba(0,0,0,0.28)]'
                          : 'bg-[#071C19]/80 border-[#7BD5C2]/14 opacity-90 hover:opacity-100 transition-opacity'
                      }`}
                    >
                      {/* User's question displayed prominently right above the answer */}
                      <div className="space-y-1 border-b border-[#7BD5C2]/14 pb-2.5">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7BD5C2]">
                          {isAr ? 'سؤالك' : 'You asked'}
                        </span>
                        <p className={`font-medium text-[#F5F7F5] leading-[1.45] ${isLatest ? 'text-[15px] sm:text-[16px]' : 'text-[14px]'}`}>
                          {turn.userMsg.text}
                        </p>
                      </div>

                      {/* Assistant answer directly beneath */}
                      {aMsg && (
                        <div className="space-y-3">
                          {aMsg.streaming && !aMsg.text ? (
                            <div className="space-y-2 py-1" aria-label={isAr ? 'جارٍ تحضير الإجابة' : 'Generating answer'}>
                              <div className="flex items-center gap-2 text-[12.5px] text-[#9FE7D6]">
                                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#7BD5C2]" />
                                <span>{isAr ? 'جارٍ تحضير الإجابة…' : 'Finding the best answer…'}</span>
                              </div>
                              <div className="h-2.5 w-11/12 rounded-full bg-[#7BD5C2]/12 animate-pulse" />
                              <div className="h-2.5 w-4/5 rounded-full bg-[#7BD5C2]/10 animate-pulse" />
                            </div>
                          ) : (
                            <div
                              className={`whitespace-pre-line text-[#E3EFEA] leading-[1.7] ${
                                isLatest ? 'text-[14px] sm:text-[15px]' : 'text-[13.5px]'
                              }`}
                            >
                              {renderFormattedText(
                                aMsg.text,
                                isAr,
                                Boolean(aMsg.streaming)
                              )}
                              {aMsg.streaming && (
                                <span
                                  aria-hidden="true"
                                  className="inline-block w-[2px] h-[1em] bg-[#7BD5C2] align-middle ms-1 animate-pulse"
                                />
                              )}
                            </div>
                          )}

                          {aMsg.notice && (
                            <div className="text-[12px] text-[#9FE7D6]/85 italic">{aMsg.notice}</div>
                          )}

                          {/* Smart clickable Action Pills for pages / forms / call booking */}
                          {actions.length > 0 && (
                            <div className="flex flex-wrap gap-2 pt-1">
                              {actions.map((act) =>
                                act.isBooking ? (
                                  <button
                                    key={act.href}
                                    type="button"
                                    onClick={() => setBookingOpen(true)}
                                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#7BD5C2]/45 bg-[#0C2E2A] px-3 py-1.5 text-[12px] font-semibold text-[#9FE7D6] hover:bg-[#7BD5C2] hover:text-[#061A17] transition"
                                  >
                                    <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                                    <span>{act.label}</span>
                                  </button>
                                ) : act.isExternal ? (
                                  <a
                                    key={act.href}
                                    href={act.href}
                                    target={act.href.startsWith('mailto:') ? undefined : '_blank'}
                                    rel={act.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#7BD5C2]/30 bg-[#0C2E2A] px-3 py-1.5 text-[12px] font-semibold text-[#DFF3EC] hover:border-[#7BD5C2] hover:text-[#FFFFFF] transition"
                                  >
                                    <span>{act.label}</span>
                                    <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0 text-[#7BD5C2]" />
                                  </a>
                                ) : (
                                  <Link
                                    key={act.href}
                                    href={act.href}
                                    onClick={() => setAssistantOpen(false)}
                                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#7BD5C2]/35 bg-[#0C2E2A] px-3 py-1.5 text-[12px] font-semibold text-[#DFF3EC] hover:border-[#7BD5C2] hover:bg-[#13423B] hover:text-[#FFFFFF] transition"
                                  >
                                    <span>{act.label}</span>
                                    <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0 text-[#7BD5C2]" />
                                  </Link>
                                )
                              )}
                            </div>
                          )}

                          {/* Listen / Copy controls */}
                          {!aMsg.streaming && aMsg.text && (
                            <div className="flex items-center gap-1 pt-1 border-t border-[#7BD5C2]/10">
                              {voice.ttsSupported && aIdx >= 0 && (
                                <button
                                  type="button"
                                  onClick={() => voice.speakMessage(aIdx, aMsg.text)}
                                  aria-pressed={voice.speakingIndex === aIdx || voice.loadingAudioIndex === aIdx}
                                  aria-label={
                                    voice.speakingIndex === aIdx
                                      ? isAr ? 'إيقاف القراءة' : 'Stop reading aloud'
                                      : voice.loadingAudioIndex === aIdx
                                        ? isAr ? 'جارٍ تحضير الصوت...' : 'Loading audio...'
                                        : isAr ? 'استماع إلى الرد' : 'Listen to reply'
                                  }
                                  className="inline-flex items-center gap-1.5 min-h-[30px] px-2 -ms-1.5 rounded-[3px] mono-label text-[10px] text-[#9FE7D6]/90 hover:text-[#7BD5C2] hover:bg-[#0C2E2A] transition"
                                >
                                  {voice.loadingAudioIndex === aIdx ? (
                                    <>
                                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                      <span>{isAr ? 'تحضير...' : 'Loading...'}</span>
                                    </>
                                  ) : voice.speakingIndex === aIdx ? (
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
                              )}
                              <button
                                type="button"
                                onClick={() => handleCopyReply(aIdx, aMsg.text)}
                                aria-label={isAr ? 'نسخ الإجابة' : 'Copy answer'}
                                className="inline-flex items-center gap-1.5 min-h-[30px] px-2 rounded-[3px] mono-label text-[10px] text-[#9EB9B0] hover:text-[#F5F7F5] hover:bg-[#0C2E2A] transition"
                              >
                                {copiedIdx === aIdx ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-[#7BD5C2]" />
                                    <span className="text-[#7BD5C2]">{isAr ? 'تم النسخ' : 'Copied'}</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{isAr ? 'نسخ' : 'Copy'}</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  </React.Fragment>
                );
              })
            )}
          </div>

          <div className={`flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#7BD5C2]/14 mono-label text-[10.5px] text-[#9FE7D6] ${assistantSize === 'full' ? 'w-full max-w-4xl mx-auto' : ''}`}>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="inline-flex items-center gap-1.5 hover:text-[#F5F7F5] transition"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{isAr ? 'احجز مكالمة 20 دقيقة' : 'Book a 20-Min Call'}</span>
            </button>
            <div className="flex items-center gap-4">
              <a href={membersLoginUrl} className="hover:text-[#F5F7F5] transition">
                {isAr ? 'دخول الأعضاء' : 'Members Login'}
              </a>
              <Link href="/contact" onClick={() => setAssistantOpen(false)} className="hover:text-[#F5F7F5] transition">
                {isAr ? 'تواصل معنا' : 'Contact Desk'}
              </Link>
            </div>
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
