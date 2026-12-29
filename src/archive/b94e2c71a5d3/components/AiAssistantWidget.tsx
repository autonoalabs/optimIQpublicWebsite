'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Loader2, MessageSquare, Send, Sparkles, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { AI_ASSISTANT_ENABLED, type FaqPageKey } from '@/archive/b94e2c71a5d3/data/faqs';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  citations?: Array<{ fileName: string; pageNumber?: number }>;
  notice?: string;
}

const STARTER_PROMPTS: Record<FaqPageKey, { en: string[]; ar: string[] }> = {
  home: {
    en: [
      'How do I choose between Clients, Consultants & Firms?',
      'Which 9 domains do you cover?',
      'How does Members Portal login work?',
    ],
    ar: [
      'كيف أختار بين العملاء والمستشارين والشركات؟',
      'ما المجالات التسعة التي تغطونها؟',
      'كيف يعمل تسجيل الدخول لبوابة الأعضاء؟',
    ],
  },
  clients: {
    en: [
      'How do you shortlist 3 experts?',
      'What savings can we expect on a $500K project?',
      'Can we hire a full team?',
    ],
    ar: [
      'كيف يتم ترشيح الخبراء الثلاثة؟',
      'كم التوفير المتوقع في مشروع $500K؟',
      'هل يمكننا توظيف فريق متكامل؟',
    ],
  },
  consultants: {
    en: [
      'What happens after the 2-minute application?',
      'Is my profile kept confidential?',
      'How are certification tiers decided?',
    ],
    ar: [
      'ماذا يحدث بعد التقديم المبدئي؟',
      'هل يبقى ملفي سرياً تماماً؟',
      'كيف تُحدَّد مستويات الاعتماد؟',
    ],
  },
  firms: {
    en: [
      'How does the on-demand certified bench work?',
      'What firm sizes can partner?',
      'Can we join for leads and bench capacity?',
    ],
    ar: [
      'كيف يعمل فريق الخبراء المعتمد عند الطلب؟',
      'ما أحجام الشركات المؤهلة للشراكة؟',
      'هل يمكن الانضمام للمشاريع والخبراء معاً؟',
    ],
  },
  certified: {
    en: [
      'What are the 3 evaluation stages?',
      'Can certification be purchased?',
      'How do I move up to Principal tier?',
    ],
    ar: [
      'ما مراحل التقييم الثلاث؟',
      'هل يمكن شراء شهادة الاعتماد؟',
      'كيف أرتقي إلى مستوى مستشار رئيسي؟',
    ],
  },
  about: {
    en: [
      'What countries does OptimIQ serve?',
      'What does Nine Arc Rise represent?',
      'How can I contact leadership?',
    ],
    ar: [
      'ما الدول التي تخدمها OptimIQ؟',
      'إلى ماذا يرمز شعار Nine Arc Rise؟',
      'كيف أتواصل مع الإدارة؟',
    ],
  },
  calculators: {
    en: [
      'Are calculator results binding quotes?',
      'How is Client Value Retained modeled?',
      'Do my estimates attach to forms?',
    ],
    ar: [
      'هل نتائج الحاسبات عروض أسعار ملزمة؟',
      'كيف تُحسب القيمة الموفّرة للعميل؟',
      'هل تُرفَق نتائجي بالنماذج تلقائياً؟',
    ],
  },
  contact: {
    en: [
      'Which email should I use?',
      'Does Contact form create a portal login?',
      'What is your reply time?',
    ],
    ar: [
      'ما البريد الإلكتروني الأنسب لتواصلي؟',
      'هل ينشئ نموذج التواصل حساباً؟',
      'كم تستغرق الاستجابة؟',
    ],
  },
};

function resolvePageKey(pathname: string): FaqPageKey {
  if (pathname.startsWith('/b94e2c71a5d3/for-clients')) return 'clients';
  if (pathname.startsWith('/b94e2c71a5d3/for-consultants')) return 'consultants';
  if (pathname.startsWith('/b94e2c71a5d3/for-consulting-firms')) return 'firms';
  if (pathname.startsWith('/b94e2c71a5d3/certified')) return 'certified';
  if (pathname.startsWith('/b94e2c71a5d3/about')) return 'about';
  if (pathname.startsWith('/b94e2c71a5d3/calculators')) return 'calculators';
  if (pathname.startsWith('/b94e2c71a5d3/contact')) return 'contact';
  return 'home';
}

function renderFormattedText(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-[#061A17]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function AiAssistantWidget() {
  const { lang, isAr } = useLanguage();
  const pathname = usePathname() || '/';
  const pageKey = useMemo(() => resolvePageKey(pathname), [pathname]);

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [lastSentAt, setLastSentAt] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!AI_ASSISTANT_ENABLED) return;
    const onOpen = () => {
      setOpen(true);
      window.setTimeout(() => inputRef.current?.focus(), 80);
    };
    window.addEventListener('optimiq:open-assistant', onOpen);
    return () => window.removeEventListener('optimiq:open-assistant', onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;
    if (Date.now() - lastSentAt < 1500) {
      setErrorMsg(
        isAr
          ? 'يرجى الانتظار لحظة قبل إرسال سؤال آخر.'
          : 'Please wait a moment before sending another question.'
      );
      return;
    }

    setErrorMsg('');
    setInput('');
    setLastSentAt(Date.now());

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text };
    const nextHistory = [...messages, userMsg].slice(-6).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          pageKey,
          language: lang,
          history: nextHistory.slice(0, -1),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            (isAr ? 'تعذّر الحصول على رد حالياً.' : 'Unable to get a response right now.')
        );
        setLoading(false);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply,
          citations: Array.isArray(data.citations) ? data.citations : undefined,
          notice: typeof data.notice === 'string' ? data.notice : undefined,
        },
      ]);
    } catch {
      setErrorMsg(
        isAr
          ? 'حدث خطأ في الاتصال بالخادم. يرجى المحاولة مرة أخرى.'
          : 'Network error. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const starters = STARTER_PROMPTS[pageKey][lang];

  return (
    <div className="fixed bottom-4 end-4 sm:bottom-5 sm:end-5 z-50 flex flex-col items-end gap-3">
      {AI_ASSISTANT_ENABLED && open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={isAr ? 'مساعد OptimIQ الذكي' : 'OptimIQ AI Assistant'}
          className="w-[calc(100vw-2rem)] max-w-sm sm:max-w-[390px] h-[520px] max-h-[75vh] rounded-[2px] overflow-hidden bg-[#F5F7F5] border border-[#061A17] shadow-[0_24px_60px_-14px_rgba(6,26,23,0.45)] flex flex-col"
        >
          <div className="surface-dark px-5 py-4 flex items-center justify-between border-b border-[#7BD5C2]/25">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-[2px] border border-[#7BD5C2]/40 flex items-center justify-center text-[#7BD5C2]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[13px] font-semibold leading-tight text-[#F5F7F5]">
                  {isAr ? 'مساعد OptimIQ الذكي' : 'OptimIQ AI Assistant'}
                </div>
                <div className="mono-label text-[9px] text-[#9EB9B0] mt-0.5">
                  {isAr ? 'مدعوم بـ Google Gemini' : 'Powered by Google Gemini'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={isAr ? 'إغلاق المساعد' : 'Close assistant'}
              className="p-2 rounded-[2px] border border-[#7BD5C2]/30 text-[#9FE7D6] hover:text-white transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F5F7F5]">
            {messages.length === 0 ? (
              <div className="space-y-3">
                <div className="bg-[#E6ECE9] border border-[#C6D4CE] p-3.5 text-xs text-[#061A17] leading-relaxed">
                  {isAr
                    ? 'مرحباً! اسألني أي سؤال يتجاوز الأسئلة الشائعة حول خدمات العملاء، أو اعتماد المستشارين، أو شراكة الشركات الاستشارية.'
                    : 'Hi! Ask me anything beyond the FAQs about hiring verified experts, OptimIQ certification, firm partnerships, or the Members Portal.'}
                </div>
                <div className="space-y-2">
                  <div className="mono-label text-[9px] text-[#1E6C5D] px-0.5">
                    {isAr ? 'أسئلة مقترحة' : 'Suggested Questions'}
                  </div>
                  {starters.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="w-full text-start px-3.5 py-2.5 bg-white border border-[#C6D4CE] hover:border-[#061A17] text-xs font-medium text-[#061A17] transition"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-[#061A17] text-[#F5F7F5]'
                        : 'bg-white border border-[#C6D4CE] text-[#061A17]'
                    }`}
                  >
                    <div>
                      {msg.role === 'assistant' ? renderFormattedText(msg.text) : msg.text}
                    </div>
                    {msg.notice && (
                      <div className="mt-2 pt-2 border-t border-[#C6D4CE] text-[10px] text-[#1E6C5D]">
                        {msg.notice}
                      </div>
                    )}
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-[#C6D4CE] text-[10px] text-[#1E6C5D]">
                        <span className="font-semibold">
                          {isAr ? 'المصادر: ' : 'Sources: '}
                        </span>
                        {msg.citations
                          .map((c) =>
                            c.pageNumber ? `${c.fileName} (p. ${c.pageNumber})` : c.fileName
                          )
                          .join(', ')}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}

            {loading && (
              <div className="flex justify-start" role="status" aria-live="polite">
                <div className="px-3.5 py-2.5 bg-white border border-[#C6D4CE] text-xs text-[#144D43] inline-flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#2E8C77]" />
                  <span>{isAr ? 'جارٍ التفكير...' : 'Thinking...'}</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="p-3 bg-red-50 border border-red-300 text-red-900 text-xs font-medium"
              >
                {errorMsg}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#C6D4CE] space-y-2"
          >
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                maxLength={600}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isAr ? 'اكتب سؤالك هنا...' : 'Ask a question...'}
                aria-label={isAr ? 'اكتب سؤالك' : 'Ask a question'}
                className="editorial-input flex-1 py-2 text-xs"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label={isAr ? 'إرسال' : 'Send'}
                className="p-2.5 bg-[#061A17] text-[#7BD5C2] hover:bg-[#123B34] disabled:opacity-50 transition rounded-[2px]"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-between px-0.5 text-[10px] text-[#47615A]">
              <span>
                {isAr
                  ? 'استخدام محكوم بحد الفئة المجانية'
                  : 'Verified FAQ + RAG ready'}
              </span>
              <Link
                href="/b94e2c71a5d3/contact"
                onClick={() => setOpen(false)}
                className="font-semibold text-[#061A17] underline"
              >
                {isAr ? 'تواصل مع الفريق' : 'Contact team'}
              </Link>
            </div>
          </form>
        </div>
      )}

      {/* Compact 44x44 circle on mobile; crisp architectural obsidian button on desktop */}
      <button
        type="button"
        disabled={!AI_ASSISTANT_ENABLED}
        aria-disabled={!AI_ASSISTANT_ENABLED}
        onClick={() => {
          if (!AI_ASSISTANT_ENABLED) return;
          setOpen((prev) => !prev);
        }}
        aria-expanded={AI_ASSISTANT_ENABLED ? open : undefined}
        aria-label={
          AI_ASSISTANT_ENABLED
            ? isAr
              ? 'افتح مساعد OptimIQ الذكي'
              : 'Open OptimIQ AI Assistant'
            : isAr
              ? 'مساعد OptimIQ الذكي معطّل مؤقتاً'
              : 'OptimIQ AI Assistant (temporarily disabled)'
        }
        title={
          AI_ASSISTANT_ENABLED
            ? undefined
            : isAr
              ? 'مساعد OptimIQ الذكي معطّل مؤقتاً'
              : 'OptimIQ AI Assistant is temporarily disabled'
        }
        className={`w-11 h-11 p-0 rounded-full sm:w-auto sm:h-auto sm:px-4 sm:py-3 sm:rounded-[2px] justify-center bg-[#061A17] text-[#F5F7F5] border border-[#7BD5C2]/45 shadow-[0_12px_32px_-8px_rgba(6,26,23,0.45)] transition inline-flex items-center gap-2.5 text-[12px] font-medium ${
          AI_ASSISTANT_ENABLED ? 'hover:bg-[#123B34]' : 'opacity-55 cursor-not-allowed'
        }`}
      >
        {AI_ASSISTANT_ENABLED && open ? (
          <X className="w-4 h-4 text-[#7BD5C2] flex-shrink-0" />
        ) : (
          <MessageSquare className="w-4 h-4 text-[#7BD5C2] flex-shrink-0" />
        )}
        <span className="hidden sm:inline whitespace-nowrap">
          {isAr ? 'اسأل OptimIQ' : 'Ask OptimIQ AI'}
        </span>
      </button>
    </div>
  );
}
