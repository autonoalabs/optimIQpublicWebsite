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
    en: 'Hello! I can help with hiring verified experts, applying as a consultant, partnering as a consulting firm, [OptimIQ Certified](/certified), or booking a short introductory call. What would you like to know?',
    ar: 'مرحباً! يمكنني مساعدتك في التعاقد مع خبراء موثّقين، أو التقديم كمستشار، أو شراكة شركات الاستشارات، أو [اعتماد OptimIQ](/certified)، أو حجز اجتماع تعريفي قصير. كيف يمكنني مساعدتك؟',
  },
  {
    match: /^(how do i hire an expert|i need an expert|hire an expert|كيف أتعاقد مع خبير|كيف اتعاقد مع خبير|أحتاج خبيرا|احتاج خبيرا)$/,
    en: `**For Organisations:**\n${PAGE_FAQS.clients.items[0].aEn} Start in about 2 minutes via [Share Your Requirement](/for-clients#form), or [Book a 20-Min Call](#book-call) on a weekend slot.`,
    ar: `**للمؤسسات والعملاء:**\n${PAGE_FAQS.clients.items[0].aAr} ابدؤوا خلال دقيقتين عبر [شاركنا متطلبات مشروعك](/for-clients#form) أو عبر [حجز مكالمة لمدة 20 دقيقة](#book-call) في عطلة نهاية الأسبوع.`,
  },
  {
    match: /^(how do i apply as a consultant|apply as a consultant|apply as consultant|كيف أتقدم كمستشار|كيف اتقدم كمستشار)$/,
    en: `**For Consultants, Advisors & PMs:**\n${PAGE_FAQS.consultants.items[0].aEn} Start in 2 minutes using [Apply as a Consultant](/for-consultants#form); we email your temporary Members Portal password so you can set your own password and complete your profile at your own pace.`,
    ar: `**للمستشارين والخبراء ومديري المشاريع:**\n${PAGE_FAQS.consultants.items[0].aAr} قدّموا طلبكم في دقيقتين عبر [التقديم كمستشار](/for-consultants#form)؛ وستصلكم كلمة المرور المؤقتة لبوابة الأعضاء عبر البريد الإلكتروني لإكمال ملفكم بالوتيرة التي تناسبكم.`,
  },
  {
    match: /^(what are the four certified levels|four certified levels|certified levels|ما هي مستويات الاعتماد|مستويات الاعتماد)$/,
    en: `**Four OptimIQ Certified Levels:**\n${PAGE_FAQS.certified.items[1].aEn} Explore [OptimIQ Certified](/certified) to see how each level reflects the depth and scale of delivered work.`,
    ar: `**مستويات اعتماد OptimIQ الأربعة:**\n${PAGE_FAQS.certified.items[1].aAr} اطّلعوا على [اعتماد OptimIQ](/certified) للتعرّف على كيف يعكس كل مستوى عمق الأعمال وحجمها.`,
  },
  {
    match: /^(how do consulting firms partner|partner a firm|for consulting firms|كيف تتعاون شركات الاستشارات|شراكة شركة)$/,
    en: `**For Consulting Firms:**\n${PAGE_FAQS.firms.items[0].aEn} ${PAGE_FAQS.firms.items[3].aEn} Get started via [Register Your Firm](/for-consulting-firms#form).`,
    ar: `**لشركات الاستشارات:**\n${PAGE_FAQS.firms.items[0].aAr} ${PAGE_FAQS.firms.items[3].aAr} ابدؤوا عبر [سجّل شركتك](/for-consulting-firms#form).`,
  },
  {
    match: /^(how long is the introductory virtual meeting|how long is the meeting|meeting length|كم مدة الاجتماع الافتراضي التعريفي|مدة الاجتماع)$/,
    en: `**Introductory Virtual Meeting:**\nEach introductory virtual meeting lasts **20 minutes**, held on **Saturday and Sunday** (Gulf Standard Time, Asia/Dubai). Pick a convenient time via [Book a 20-Min Call](#book-call) or email meet@optimiqconsultus.com.`,
    ar: `**الاجتماع الافتراضي التعريفي:**\nتستغرق كل جلسة تعريفية **20 دقيقة**، وتُعقد يومَي **السبت والأحد** (بتوقيت الخليج). اختاروا الوقت المناسب عبر [حجز مكالمة لمدة 20 دقيقة](#book-call) أو راسلونا على meet@optimiqconsultus.com.`,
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

let localQuotaDay = '';
let localQuotaCount = 0;

/**
 * Fast-path daily quota check for the streaming chat hot path.
 * Avoids a synchronous MySQL round-trip before calling Gemini when well below the daily cap,
 * while still persisting every increment asynchronously and checking DB synchronously near the cap.
 */
export async function reserveDailyGeminiQuotaFast(dailyCap: number): Promise<boolean> {
  const today = new Date().toISOString().slice(0, 10);
  if (localQuotaDay !== today) {
    localQuotaDay = today;
    localQuotaCount = 0;
  }

  // If well below the cap (with a generous safety margin), increment locally and persist in background.
  const safetyBuffer = Math.max(10, Math.floor(dailyCap * 0.1));
  if (localQuotaCount < dailyCap - safetyBuffer) {
    localQuotaCount += 1;
    void reserveDailyGeminiQuota(dailyCap).catch(() => {});
    return true;
  }

  // Near the cap: enforce strictly against MySQL.
  const allowed = await reserveDailyGeminiQuota(dailyCap);
  if (allowed) {
    localQuotaCount += 1;
  } else {
    localQuotaCount = dailyCap;
  }
  return allowed;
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
