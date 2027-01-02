import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import { AI_ASSISTANT_ENABLED } from '@/data/faqs';
import { reserveDailyGeminiQuotaFast } from '@/lib/assistantQuota';
import {
  checkRateLimit,
  getClientIp,
  isPayloadTooLarge,
  verifySameOrigin,
} from '@/lib/security';

const DEFAULT_TTS_MODEL = 'gemini-3.8-flash-lite-tts';
const DEFAULT_TTS_VOICE = 'Kore';
const MAX_TTS_CHARS = 900;
const TTS_CACHE_MAX = 40;
const TTS_CACHE_TTL_MS = 6 * 60 * 60 * 1000;

interface CachedAudio {
  bytes: Uint8Array;
  mimeType: string;
  expiresAt: number;
}

const audioCache = new Map<string, CachedAudio>();

let cachedTtsClient: { apiKey: string; client: GoogleGenAI } | null = null;
function getTtsClient(apiKey: string): GoogleGenAI {
  if (cachedTtsClient && cachedTtsClient.apiKey === apiKey) {
    return cachedTtsClient.client;
  }
  const client = new GoogleGenAI({ apiKey, httpOptions: { apiVersion: 'v1beta' } });
  cachedTtsClient = { apiKey, client };
  return client;
}

const ttsSchema = z.object({
  text: z.string().trim().min(2).max(1600),
  language: z.enum(['en', 'ar']).optional().default('en'),
});

/**
 * Replaces the brand name ONLY in the hidden phonetic script sent to TTS engines
 * so "OptimIQ" is always spoken as "OP-tuh-meek" (/ˈɒptɪmiːk/), never "Op-tim-eye-cue".
 * Visible UI text remains "OptimIQ" (Latin) or "أوبتيميك" (Arabic).
 */
function applyBrandPronunciation(text: string, hasArabic: boolean): string {
  if (hasArabic) {
    return text
      .replace(/أوبتيم\s+آي\s+كيو/g, 'أُوبْتِيمِيك')
      .replace(/أوبتيميك/g, 'أُوبْتِيمِيك')
      .replace(/\bOptim\s+I[- ]?Q\b/gi, 'أُوبْتِيمِيك')
      .replace(/\bOptimIQ\b/gi, 'أُوبْتِيمِيك');
  }
  return text
    .replace(/\bOptim\s+I[- ]?Q\b/gi, 'Optimeek')
    .replace(/\bOptimIQ\b/gi, 'Optimeek');
}

function cleanForSpeech(raw: string): string {
  const stripped = raw
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\/(?:for-clients|for-consultants|for-consulting-firms|certified|calculators|about|contact|privacy|terms)(?:#[a-z0-9-]+)?/gi, '')
    .replace(/^[-•*]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
  const hasArabic = /[\u0600-\u06FF]/.test(stripped);
  return applyBrandPronunciation(stripped, hasArabic).slice(0, MAX_TTS_CHARS);
}

function getCachedAudio(key: string): CachedAudio | null {
  const entry = audioCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    audioCache.delete(key);
    return null;
  }
  audioCache.delete(key);
  audioCache.set(key, entry);
  return entry;
}

function setCachedAudio(key: string, entry: Omit<CachedAudio, 'expiresAt'>): void {
  if (audioCache.size >= TTS_CACHE_MAX) {
    const oldest = audioCache.keys().next().value;
    if (oldest) audioCache.delete(oldest);
  }
  audioCache.set(key, { ...entry, expiresAt: Date.now() + TTS_CACHE_TTL_MS });
}

export async function POST(req: NextRequest) {
  if (!AI_ASSISTANT_ENABLED) {
    return NextResponse.json({ ok: false, error: 'Assistant disabled.' }, { status: 503 });
  }

  try {
    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { ok: false, error: 'Cross-origin request rejected.' },
        { status: 403 }
      );
    }

    if (isPayloadTooLarge(req, 4096)) {
      return NextResponse.json({ ok: false, error: 'Payload too large.' }, { status: 413 });
    }

    const ip = getClientIp(req);
    const ipMin = checkRateLimit(`assistant:tts:m:${ip}`, 8, 60 * 1000);
    if (!ipMin.allowed) {
      return NextResponse.json(
        { ok: false, error: 'Too many audio requests. Please wait a moment.' },
        { status: 429, headers: { 'Retry-After': String(ipMin.retryAfterSec) } }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        { ok: false, error: 'Text-to-speech is not configured.' },
        { status: 503 }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = ttsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Invalid text input.' }, { status: 400 });
    }

    const cleaned = cleanForSpeech(parsed.data.text);
    if (cleaned.length < 2) {
      return NextResponse.json({ ok: false, error: 'Nothing to read aloud.' }, { status: 400 });
    }

    const model = process.env.GEMINI_TTS_MODEL?.trim() || DEFAULT_TTS_MODEL;
    const voice = process.env.GEMINI_TTS_VOICE?.trim() || DEFAULT_TTS_VOICE;
    const cacheKey = crypto
      .createHash('sha256')
      .update(`${model}:${voice}:${cleaned}`)
      .digest('hex');

    const cached = getCachedAudio(cacheKey);
    if (cached) {
      return new NextResponse(Buffer.from(cached.bytes), {
        status: 200,
        headers: {
          'Content-Type': cached.mimeType,
          'Cache-Control': 'private, max-age=3600',
          'X-TTS-Cache': 'hit',
        },
      });
    }

    const rpdCap = Math.max(1, Number(process.env.GEMINI_FREE_TIER_RPD_CAP || 400));
    const allowed = await reserveDailyGeminiQuotaFast(rpdCap);
    if (!allowed) {
      return NextResponse.json(
        { ok: false, error: 'Daily audio limit reached.' },
        { status: 429 }
      );
    }

    const hasArabic = /[\u0600-\u06FF]/.test(cleaned);
    const style = hasArabic
      ? 'calm, clear, warm and professional Modern Standard Arabic; pronounce أُوبْتِيمِيك as one smooth word ending with a crisp meek sound (أُوبْ-تِي-مِيك), never spelling out I-Q'
      : 'calm, clear, warm and professional British English; pronounce Optimeek as OP-tuh-meek (rhyming with optique or technique), primary stress on OP, never spelling out I-Q';

    const ai = getTtsClient(apiKey);
    const interaction = await ai.interactions.create({
      model,
      store: false,
      input: [
        {
          type: 'user_input',
          content: [
            {
              type: 'text',
              text: cleaned,
              annotations: [{ type: 'speech_metadata', style }],
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [{ voice }],
      },
    });

    const audioOut = (
      interaction as { output_audio?: { data?: string; mime_type?: string } }
    ).output_audio;

    if (!audioOut?.data) {
      return NextResponse.json(
        { ok: false, error: 'Audio synthesis returned empty output.' },
        { status: 502 }
      );
    }

    const buffer = Buffer.from(audioOut.data, 'base64');
    const mimeType = audioOut.mime_type || 'audio/wav';
    setCachedAudio(cacheKey, { bytes: new Uint8Array(buffer), mimeType });

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': mimeType,
        'Cache-Control': 'private, max-age=3600',
        'X-TTS-Cache': 'miss',
      },
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes('429') || msg.toLowerCase().includes('quota')) {
      return NextResponse.json(
        { ok: false, error: 'Voice playback rate limit reached. Please try again shortly.' },
        { status: 429, headers: { 'Retry-After': '60' } }
      );
    }
    console.error('Gemini TTS error:', msg.slice(0, 240));
    return NextResponse.json(
      { ok: false, error: 'Could not generate audio right now.' },
      { status: 502 }
    );
  }
}
