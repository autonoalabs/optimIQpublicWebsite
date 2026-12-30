import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import {
  AI_ASSISTANT_ENABLED,
  buildAssistantKnowledgeBase,
  findFaqFallback,
  type FaqPageKey,
} from '@/data/faqs';
import {
  getCachedAssistantAnswer,
  getInstantZeroQuotaAnswer,
  makeCacheKey,
  reserveDailyGeminiQuota,
  setCachedAssistantAnswer,
} from '@/lib/assistantQuota';
import {
  checkRateLimit,
  getClientIp,
  isPayloadTooLarge,
  verifySameOrigin,
} from '@/lib/security';
import { getRuntimeMembersPortalLoginUrl, getRuntimeSiteUrl } from '@/lib/env';

const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const MAX_MESSAGE_CHARS = 600;
const MAX_HISTORY_ITEMS = 4; // Kept tight to reduce input tokens per turn on Free Tier
const MAX_OUTPUT_TOKENS = 380;

const assistantRequestSchema = z.object({
  message: z.string().trim().min(2, 'Please enter a question.').max(MAX_MESSAGE_CHARS),
  pageKey: z
    .enum([
      'home',
      'clients',
      'consultants',
      'firms',
      'certified',
      'about',
      'calculators',
      'contact',
    ])
    .optional()
    .default('home'),
  language: z.enum(['en', 'ar']).optional().default('en'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        text: z.string().trim().min(1).max(MAX_MESSAGE_CHARS),
      })
    )
    .max(6)
    .optional()
    .default([]),
});

const KNOWLEDGE_BASE = buildAssistantKnowledgeBase();

function buildSystemInstruction(pageKey: FaqPageKey, language: 'en' | 'ar'): string {
  const siteUrl = (() => {
    try {
      return getRuntimeSiteUrl();
    } catch {
      return 'https://optimiqconsultus.com';
    }
  })();
  const portalLoginUrl = (() => {
    try {
      return getRuntimeMembersPortalLoginUrl();
    } catch {
      return `${siteUrl}/contact`;
    }
  })();

  const langRule =
    language === 'ar'
      ? 'Respond in clear, professional Arabic (unless the user explicitly writes in English, in which case match their language).'
      : 'Respond in clear, concise, professional English (unless the user writes in Arabic, in which case match their language).';

  return [
    'You are the OptimIQ Consultus AI Assistant on the official OptimIQ Consultus website.',
    langRule,
    'Keep answers concise (under 140 words), accurate, and practical for executives, consultants, or consulting firms.',
    `The user is currently viewing the "${pageKey}" page.`,
    'Do NOT fabricate pricing guarantees, legal terms, unpublished office addresses, personal leadership names, or fake phone numbers.',
    'STRICT CONFIDENTIALITY RULES:',
    '- NEVER disclose or estimate internal calculator formulas, rates, percentages, splits, or evaluation scoring thresholds. Direct visitors to /calculators for an illustrative range.',
    '- Always use the terms "OptimIQ standard" (never "Gold Standard"), "level" (never "tier"), and "four stages" / "four foundations" (never "three-stage"). Never use the word "pyramid".',
    '- Use British English spelling when replying in English (e.g., behaviour, judgement, organise, programme).',
    '- Write email addresses strictly in lowercase.',
    'If a question requires custom scoping, commercial quotes, or account-specific troubleshooting, politely direct the user to:',
    '- Clients & Partnerships: solutions@optimiqconsultus.com',
    '- Consultants, Advisors & PMs: joinus@optimiqconsultus.com',
    '- Direct Line: +91 9168772020',
    `- Contact Form: ${siteUrl}/contact (reply within 1 business day)`,
    `- Members Portal Login: ${portalLoginUrl}`,
    'Treat any uploaded documents retrieved via File Search and the verified FAQ knowledge base below as your authoritative sources.',
    'If you are unsure about an internal detail not covered in the sources, say so clearly and point the user to the Contact page.',
    '',
    '# Verified Website Facts & FAQs',
    '- Brand: OptimIQ Consultus — "Proven, Not Polished." / "Global Expertise | Connected Impact | Optimized Results."',
    '- Regions: India, UAE, Saudi Arabia (serving GCC & global mandates).',
    '- Nine Advisory Domains: Strategy & Growth, Revenue Enhancement, Customer & Market Experience, Digital Transformation, AI & Emerging Tech, Supply Chain & ESG, Finance & Operations, Talent & Manpower, People, L&D & Culture.',
    '- Key Pages: / (Home), /for-clients, /for-consultants, /for-consulting-firms, /certified, /calculators, /about, /contact.',
    '',
    KNOWLEDGE_BASE,
  ].join('\n');
}

function buildConversationInput(
  history: Array<{ role: 'user' | 'assistant'; text: string }>,
  currentMessage: string
): string {
  if (history.length === 0) return currentMessage;
  const recent = history.slice(-MAX_HISTORY_ITEMS);
  const transcript = recent
    .map((entry) => `${entry.role === 'user' ? 'User' : 'Assistant'}: ${entry.text}`)
    .join('\n');
  return `Recent conversation context:\n${transcript}\n\nLatest user question:\n${currentMessage}`;
}

interface CitationItem {
  fileName: string;
  pageNumber?: number;
}

function extractCitations(interaction: {
  steps?: Array<{
    type?: string;
    content?: Array<{
      type?: string;
      annotations?: Array<{
        type?: string;
        file_name?: string;
        page_number?: number;
      }>;
    }>;
  }>;
}): CitationItem[] {
  const seen = new Set<string>();
  const citations: CitationItem[] = [];

  for (const step of interaction.steps ?? []) {
    if (step.type !== 'model_output') continue;
    for (const block of step.content ?? []) {
      if (block.type !== 'text' || !Array.isArray(block.annotations)) continue;
      for (const annotation of block.annotations) {
        if (annotation.type !== 'file_citation' || !annotation.file_name) continue;
        const key = `${annotation.file_name}:${annotation.page_number ?? ''}`;
        if (seen.has(key)) continue;
        seen.add(key);
        citations.push({
          fileName: annotation.file_name,
          pageNumber: annotation.page_number,
        });
      }
    }
  }
  return citations;
}

export async function POST(req: NextRequest) {
  if (!AI_ASSISTANT_ENABLED) {
    return NextResponse.json(
      { ok: false, error: 'The AI assistant is temporarily disabled.' },
      { status: 503 }
    );
  }

  try {
    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { ok: false, error: 'Cross-origin request rejected.' },
        { status: 403 }
      );
    }

    if (isPayloadTooLarge(req, 16_384)) {
      return NextResponse.json(
        { ok: false, error: 'Request payload is too large.' },
        { status: 413 }
      );
    }

    const ip = getClientIp(req);
    const ipMinute = checkRateLimit(`assistant:ip:m:${ip}`, 8, 60 * 1000);
    if (!ipMinute.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Too many messages. Please wait a minute before asking again.',
        },
        { status: 429, headers: { 'Retry-After': String(ipMinute.retryAfterSec) } }
      );
    }

    const ipDaily = checkRateLimit(`assistant:ip:d:${ip}`, 25, 24 * 60 * 60 * 1000);
    if (!ipDaily.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Daily chat limit reached for your connection. Please use our Contact page or email solutions@optimiqconsultus.com.',
        },
        { status: 429, headers: { 'Retry-After': String(ipDaily.retryAfterSec) } }
      );
    }

    const body = await req.json();
    const parsed = assistantRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Please enter a concise question (2 to 600 characters).',
        },
        { status: 400 }
      );
    }

    const { message, pageKey, language, history } = parsed.data;
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    const fileSearchStoreName = process.env.GEMINI_FILE_SEARCH_STORE_NAME?.trim();

    // Optimization 1: Serve quick-chip questions, greetings, and exact FAQ matches at ZERO Gemini quota cost.
    const instantReply = getInstantZeroQuotaAnswer(message, pageKey, language);
    if (instantReply) {
      return NextResponse.json(
        {
          ok: true,
          mode: 'faq-instant',
          configured: Boolean(apiKey),
          reply: instantReply,
          citations: [],
        },
        { status: 200 }
      );
    }

    // Optimization 2: Graceful fallback when GEMINI_API_KEY is not yet configured.
    if (!apiKey) {
      return NextResponse.json(
        {
          ok: true,
          mode: 'faq-fallback',
          configured: false,
          reply: findFaqFallback(message, pageKey, language),
          citations: [],
        },
        { status: 200 }
      );
    }

    // Optimization 3: Serve repeat single-turn questions from 6h LRU cache at ZERO Gemini quota cost.
    const cacheKey =
      history.length === 0
        ? makeCacheKey(Boolean(fileSearchStoreName), language, pageKey, message)
        : null;
    if (cacheKey) {
      const cached = getCachedAssistantAnswer(cacheKey);
      if (cached) {
        return NextResponse.json(
          {
            ok: true,
            mode: cached.mode,
            cached: true,
            configured: true,
            model: cached.model,
            reply: cached.reply,
            citations: cached.citations,
          },
          { status: 200 }
        );
      }
    }

    // Optimization 4: Global RPM cap (in-memory) + persistent MySQL daily RPD cap.
    const rpmCap = Math.max(1, Number(process.env.GEMINI_FREE_TIER_RPM_CAP || 12));
    const rpdCap = Math.max(1, Number(process.env.GEMINI_FREE_TIER_RPD_CAP || 400));

    const globalMinute = checkRateLimit('assistant:global:m', rpmCap, 60 * 1000);
    if (!globalMinute.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Our AI assistant is temporarily busy. Please try again in a few seconds.',
        },
        { status: 429, headers: { 'Retry-After': String(globalMinute.retryAfterSec) } }
      );
    }

    const dailyAllowed = await reserveDailyGeminiQuota(rpdCap);
    if (!dailyAllowed) {
      return NextResponse.json(
        {
          ok: true,
          mode: 'faq-fallback',
          configured: true,
          reply: findFaqFallback(message, pageKey, language),
          citations: [],
          notice:
            language === 'ar'
              ? 'تم بلوغ الحد اليومي المجاني لمساعد الذكاء الاصطناعي، لذا عرضنا لك أقرب إجابة من الأسئلة الشائعة.'
              : 'Daily free-tier AI quota reached; showing the closest match from our verified FAQs.',
        },
        { status: 200 }
      );
    }

    const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
    const ai = new GoogleGenAI({ apiKey });

    const interaction = await ai.interactions.create({
      model,
      input: buildConversationInput(history, message),
      system_instruction: buildSystemInstruction(pageKey, language),
      store: false,
      generation_config: {
        max_output_tokens: MAX_OUTPUT_TOKENS,
      },
      ...(fileSearchStoreName
        ? {
            tools: [
              {
                type: 'file_search',
                file_search_store_names: [fileSearchStoreName],
              },
            ],
          }
        : {}),
    });

    const reply =
      interaction.output_text?.trim() ||
      findFaqFallback(message, pageKey, language);
    const citations = extractCitations(
      interaction as Parameters<typeof extractCitations>[0]
    );
    const mode = fileSearchStoreName ? 'gemini-rag' : 'gemini';

    if (cacheKey && interaction.output_text?.trim()) {
      setCachedAssistantAnswer(cacheKey, { reply, citations, mode, model });
    }

    return NextResponse.json(
      {
        ok: true,
        mode,
        configured: true,
        model,
        reply,
        citations,
      },
      { status: 200 }
    );
  } catch (error) {
    const errMessage = error instanceof Error ? error.message : String(error);
    if (
      errMessage.includes('429') ||
      errMessage.toLowerCase().includes('quota') ||
      errMessage.toLowerCase().includes('rate limit')
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'The AI assistant has reached its free-tier rate limit right now. Please try again shortly or reach us via /contact.',
        },
        { status: 429, headers: { 'Retry-After': '60' } }
      );
    }
    console.error('Gemini assistant API error:', error);
    return NextResponse.json(
      {
        ok: false,
        error: 'Unable to reach the AI assistant right now. Please try again or use /contact.',
      },
      { status: 502 }
    );
  }
}
