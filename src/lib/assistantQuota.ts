import type { ResultSetHeader } from 'mysql2/promise';
import { getPool } from '@/lib/db';
import { checkRateLimit } from '@/lib/security';
import { PAGE_FAQS, type FaqPageKey } from '@/data/faqs';

export interface CachedAssistantAnswer {
  reply: string;
  citations: Array<{ fileName: string; pageNumber?: number }>;
  mode: 'gemini' | 'gemini-rag';
  model: string;
  expiresAt: number;
}

const CACHE_MAX_ENTRIES = 120;
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const responseCache = new Map<string, CachedAssistantAnswer>();

/**
 * Normalizes a visitor message for instant FAQ shortcut & response caching.
 */
export function normalizeQuery(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const INSTANT_ANSWERS: Array<{
  match: RegExp;
  en: string;
  ar: string;
}> = [
  {
    match: /^(hi|hello|hey|salam|salaam|assalamualaikum|مرحبا|السلام عليكم|اهلا|أهلا)$/,
    en: 'Hello! I can help with hiring verified experts, applying as a consultant, partnering as a consulting firm, OptimIQ Certified levels, or booking a Zoom call. What would you like to know?',
    ar: 'مرحباً! يمكنني مساعدتك في التعاقد مع خبراء موثّقين أو التقديم كمستشار أو شراكة شركات الاستشارات أو مستويات اعتماد OptimIQ أو حجز مكالمة Zoom. كيف يمكنني مساعدتك؟',
  },
  {
    match: /^(how do i hire an expert|i need an expert|hire an expert|كيف أتعاقد مع خبير|كيف اتعاقد مع خبير|أحتاج خبيرا|احتاج خبيرا)$/,
    en: `**For Organizations:**\n${PAGE_FAQS.clients.items[0].aEn} Start in about 2 minutes on /for-clients#form, or book a weekend Zoom slot from any "Book a Zoom Call" button.`,
    ar: `**للمؤسسات والعملاء:**\n${PAGE_FAQS.clients.items[0].aAr} ابدأ خلال دقيقتين عبر /for-clients#form أو احجز مكالمة Zoom في عطلة نهاية الأسبوع.`,
  },
  {
    match: /^(how do i apply as a consultant|apply as a consultant|apply as consultant|كيف أتقدم كمستشار|كيف اتقدم كمستشار)$/,
    en: `**For Consultants, Advisors & PMs:**\n${PAGE_FAQS.consultants.items[0].aEn} Apply in 2 minutes on /for-consultants#form; we email your temporary Members Portal password so you can set your own password and complete your profile at your own pace.`,
    ar: `**للمستشارين والخبراء ومديري المشاريع:**\n${PAGE_FAQS.consultants.items[0].aAr} قدّموا طلبكم في دقيقتين عبر /for-consultants#form؛ وستصلكم كلمة المرور المؤقتة لبوابة الأعضاء عبر البريد الإلكتروني لإكمال ملفكم بالوتيرة التي تناسبكم.`,
  },
  {
    match: /^(what are the four certified levels|four certified levels|certified levels|ما هي مستويات الاعتماد|مستويات الاعتماد)$/,
    en: `**Four OptimIQ Certified Levels:**\n${PAGE_FAQS.certified.items[1].aEn} Visit /certified to learn how each level reflects the depth and scale of delivered work.`,
    ar: `**مستويات اعتماد OptimIQ الأربعة:**\n${PAGE_FAQS.certified.items[1].aAr} اطّلعوا على /certified للتعرّف على كيف يعكس كل مستوى عمق الأعمال وحجمها.`,
  },
  {
    match: /^(how do consulting firms partner|partner a firm|for consulting firms|كيف تتعاون شركات الاستشارات|شراكة شركة)$/,
    en: `**For Consulting Firms:**\n${PAGE_FAQS.firms.items[0].aEn} ${PAGE_FAQS.firms.items[3].aEn} Register on /for-consulting-firms#form.`,
    ar: `**لشركات الاستشارات:**\n${PAGE_FAQS.firms.items[0].aAr} ${PAGE_FAQS.firms.items[3].aAr} سجّل شركتك عبر /for-consulting-firms#form.`,
  },
];

/**
 * Returns a zero-quota instant answer for quick-chip prompts and simple greetings
 * so repeated starter clicks never consume Gemini RPM/RPD quota.
 */
export function getInstantZeroQuotaAnswer(
  message: string,
  pageKey: FaqPageKey,
  language: 'en' | 'ar'
): string | null {
  const normalized = normalizeQuery(message);
  if (!normalized) return null;

  for (const entry of INSTANT_ANSWERS) {
    if (entry.match.test(normalized)) {
      return language === 'ar' ? entry.ar : entry.en;
    }
  }

  // Exact FAQ question match on the current page (or sitewide)
  for (const key of [pageKey, ...Object.keys(PAGE_FAQS)] as FaqPageKey[]) {
    const cfg = PAGE_FAQS[key];
    if (!cfg) continue;
    for (const item of cfg.items) {
      if (
        normalizeQuery(item.qEn) === normalized ||
        normalizeQuery(item.qAr) === normalized
      ) {
        return language === 'ar'
          ? `**${item.qAr}**\n${item.aAr}`
          : `**${item.qEn}**\n${item.aEn}`;
      }
    }
  }

  return null;
}

export function makeCacheKey(
  hasRag: boolean,
  language: 'en' | 'ar',
  pageKey: FaqPageKey,
  message: string,
  audience: string = 'unspecified'
): string {
  return `${hasRag ? 'rag' : 'base'}:${language}:${audience}:${pageKey}:${normalizeQuery(message)}`;
}

export function getCachedAssistantAnswer(key: string): CachedAssistantAnswer | null {
  const entry = responseCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    responseCache.delete(key);
    return null;
  }
  // Refresh LRU ordering
  responseCache.delete(key);
  responseCache.set(key, entry);
  return entry;
}

export function setCachedAssistantAnswer(
  key: string,
  value: Omit<CachedAssistantAnswer, 'expiresAt'>
): void {
  if (responseCache.size >= CACHE_MAX_ENTRIES) {
    const oldestKey = responseCache.keys().next().value;
    if (oldestKey) responseCache.delete(oldestKey);
  }
  responseCache.set(key, {
    ...value,
    expiresAt: Date.now() + CACHE_TTL_MS,
  });
}

/**
 * Atomically reserves 1 unit from the persistent MySQL global daily Gemini quota
 * (`ai_assistant_daily_usage`). Survives restarts and works across multiple instances.
 * Falls back gracefully to in-memory counter if MySQL is temporarily unavailable.
 */
export async function reserveDailyGeminiQuota(dailyCap: number): Promise<boolean> {
  try {
    const pool = getPool();
    const [res] = await pool.execute<ResultSetHeader>(
      `INSERT INTO ai_assistant_daily_usage (usage_date, request_count)
       VALUES (UTC_DATE(), 1)
       ON DUPLICATE KEY UPDATE
         request_count = IF(request_count < ?, request_count + 1, request_count)`,
      [dailyCap]
    );
    // affectedRows === 1 => inserted new row (count 1)
    // affectedRows === 2 => incremented existing row (count was < cap)
    // affectedRows === 0 => cap already reached (no change)
    return res.affectedRows > 0;
  } catch (error) {
    console.warn(
      'Falling back to in-memory Gemini daily quota limiter:',
      error instanceof Error ? error.message : 'unknown db error'
    );
    return checkRateLimit('assistant:global:d', dailyCap, 24 * 60 * 60 * 1000).allowed;
  }
}
