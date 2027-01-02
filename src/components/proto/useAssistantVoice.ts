'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  readonly isFinal: boolean;
  readonly length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  readonly resultIndex: number;
  readonly results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  readonly error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;
type AudioContextCtor = new () => AudioContext;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
    webkitAudioContext?: AudioContextCtor;
  }
}

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function getAudioContextCtor(): AudioContextCtor | null {
  if (typeof window === 'undefined') return null;
  return window.AudioContext || window.webkitAudioContext || null;
}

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

function stripForSpeech(raw: string): string {
  return raw
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^[-•*]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export function useAssistantVoice({
  isAr,
  onTranscript,
  onVoiceError,
}: {
  isAr: boolean;
  onTranscript: (text: string) => void;
  onVoiceError: (message: string) => void;
}) {
  const [sttSupported, setSttSupported] = useState(false);
  const [ttsSupported, setTtsSupported] = useState(true);
  const [listening, setListening] = useState(false);
  const [loadingAudioIndex, setLoadingAudioIndex] = useState<number | null>(null);
  const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);
  const [playbackLabel, setPlaybackLabel] = useState('');
  const [autoRead, setAutoRead] = useState(false);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const decodedCacheRef = useRef<Map<string, AudioBuffer>>(new Map());
  const rawBlobUrlCacheRef = useRef<Map<string, string>>(new Map());
  const abortRef = useRef<AbortController | null>(null);
  const progressTimerRef = useRef<number | null>(null);
  const speakTimerRef = useRef<number | null>(null);
  const baseTextRef = useRef('');
  const onTranscriptRef = useRef(onTranscript);
  const onVoiceErrorRef = useRef(onVoiceError);

  useEffect(() => {
    onTranscriptRef.current = onTranscript;
    onVoiceErrorRef.current = onVoiceError;
  }, [onTranscript, onVoiceError]);

  useEffect(() => {
    setSttSupported(Boolean(getSpeechRecognitionCtor()));
    setTtsSupported(
      typeof window !== 'undefined' &&
        (Boolean(getAudioContextCtor()) || typeof Audio !== 'undefined')
    );
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  const clearProgressTimer = useCallback(() => {
    if (progressTimerRef.current !== null) {
      window.clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
    setPlaybackLabel('');
  }, []);

  const getOrUnlockAudioContext = useCallback((): AudioContext | null => {
    const Ctor = getAudioContextCtor();
    if (!Ctor) return null;
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new Ctor();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {
        // Will be checked again before playback
      });
    }
    return ctx;
  }, []);

  const stopListening = useCallback(() => {
    const rec = recognitionRef.current;
    if (rec) {
      recognitionRef.current = null;
      try {
        rec.stop();
      } catch {
        // Ignore already-stopped errors
      }
    }
    setListening(false);
  }, []);

  const stopSpeaking = useCallback(() => {
    clearProgressTimer();
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
    if (sourceNodeRef.current) {
      const node = sourceNodeRef.current;
      sourceNodeRef.current = null;
      node.onended = null;
      try {
        node.stop();
      } catch {
        // Ignore already-stopped errors
      }
      try {
        node.disconnect();
      } catch {
        // Ignore disconnect errors
      }
    }
    if (audioElRef.current) {
      try {
        audioElRef.current.pause();
        audioElRef.current.currentTime = 0;
      } catch {
        // Ignore media reset errors
      }
      audioElRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore synthesis cancel errors
      }
    }
    setLoadingAudioIndex(null);
    setSpeakingIndex(null);
  }, [clearProgressTimer]);

  const stopAll = useCallback(() => {
    stopListening();
    stopSpeaking();
  }, [stopListening, stopSpeaking]);

  const startListening = useCallback(
    (existingInput: string) => {
      const Ctor = getSpeechRecognitionCtor();
      if (!Ctor) {
        onVoiceErrorRef.current(
          isAr
            ? 'المتصفح الحالي لا يدعم الإملاء الصوتي. جرّب Chrome أو Edge أو Safari.'
            : 'Voice dictation is not supported in this browser. Try Chrome, Edge, or Safari.'
        );
        return;
      }

      stopSpeaking();
      stopListening();
      onVoiceErrorRef.current('');
      baseTextRef.current = existingInput.trim();

      try {
        const rec = new Ctor();
        rec.lang = isAr ? 'ar-SA' : 'en-GB';
        rec.interimResults = true;
        rec.continuous = false;
        rec.maxAlternatives = 1;

        rec.onstart = () => setListening(true);

        rec.onresult = (event) => {
          let finalPart = '';
          let interimPart = '';
          for (let i = 0; i < event.results.length; i++) {
            const res = event.results[i];
            const piece = res[0]?.transcript || '';
            if (res.isFinal) finalPart += piece;
            else interimPart += piece;
          }
          const spoken = `${finalPart} ${interimPart}`.replace(/\s+/g, ' ').trim();
          if (!spoken) return;
          const combined = baseTextRef.current
            ? `${baseTextRef.current} ${spoken}`
            : spoken;
          onTranscriptRef.current(combined.slice(0, 600));
        };

        rec.onerror = (event) => {
          const code = event.error;
          if (code === 'aborted') return;
          if (code === 'not-allowed' || code === 'service-not-allowed') {
            onVoiceErrorRef.current(
              isAr
                ? 'تم رفض إذن الميكروفون. اسمح بالوصول من إعدادات المتصفح.'
                : 'Microphone permission was denied. Allow access in your browser settings to dictate.'
            );
          } else if (code === 'no-speech') {
            onVoiceErrorRef.current(
              isAr ? 'لم يتم رصد صوت. حاول التحدث مجدداً.' : 'No speech detected. Please try speaking again.'
            );
          } else if (code === 'audio-capture') {
            onVoiceErrorRef.current(
              isAr ? 'لم يتم العثور على ميكروفون متصل.' : 'No microphone was found on this device.'
            );
          } else {
            onVoiceErrorRef.current(
              isAr
                ? 'تعذّر تشغيل الإملاء الصوتي الآن.'
                : 'Voice dictation hit an error. You can type your question instead.'
            );
          }
        };

        rec.onend = () => {
          if (recognitionRef.current === rec) {
            recognitionRef.current = null;
          }
          setListening(false);
        };

        recognitionRef.current = rec;
        rec.start();
      } catch {
        setListening(false);
        onVoiceErrorRef.current(
          isAr ? 'تعذّر بدء تسجيل الصوت.' : 'Could not start microphone dictation.'
        );
      }
    },
    [isAr, stopListening, stopSpeaking]
  );

  const toggleListening = useCallback(
    (existingInput: string) => {
      if (listening) stopListening();
      else startListening(existingInput);
    },
    [listening, startListening, stopListening]
  );

  const fallbackBrowserSpeak = useCallback(
    (index: number, cleaned: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        onVoiceErrorRef.current(
          isAr ? 'تعذّر تشغيل الصوت في هذا المتصفح.' : 'Audio playback is unavailable right now.'
        );
        return;
      }
      const hasArabic = /[\u0600-\u06FF]/.test(cleaned);
      const targetLang = hasArabic ? 'ar' : 'en';
      const synth = window.speechSynthesis;
      const voices = synth.getVoices();
      const chosen =
        voices.find((v) =>
          hasArabic
            ? v.lang.toLowerCase().startsWith('ar')
            : v.lang.toLowerCase() === 'en-gb'
        ) || voices.find((v) => v.lang.toLowerCase().startsWith(targetLang));

      if (voices.length > 0 && hasArabic && !chosen) {
        onVoiceErrorRef.current(
          isAr
            ? 'تعذّر توليد الصوت العربي مؤقتاً. يرجى المحاولة بعد قليل.'
            : 'Arabic audio is temporarily unavailable. Please try again shortly.'
        );
        return;
      }

      speakTimerRef.current = window.setTimeout(() => {
        const spokenText = applyBrandPronunciation(cleaned, hasArabic);
        const utter = new SpeechSynthesisUtterance(spokenText);
        utter.lang = chosen?.lang || (hasArabic ? 'ar-SA' : 'en-GB');
        if (chosen) utter.voice = chosen;
        utter.volume = 1;
        utter.onstart = () => setSpeakingIndex(index);
        utter.onend = () => setSpeakingIndex((cur) => (cur === index ? null : cur));
        utter.onerror = () => setSpeakingIndex((cur) => (cur === index ? null : cur));
        if (synth.paused) synth.resume();
        setSpeakingIndex(index);
        synth.speak(utter);
      }, 60);
    },
    [isAr]
  );

  const playAudioBuffer = useCallback(
    async (index: number, ctx: AudioContext, buffer: AudioBuffer) => {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (ctx.state !== 'running') {
        throw new Error(`AudioContext state is ${ctx.state}`);
      }

      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      gain.gain.value = 1;
      source.buffer = buffer;
      source.connect(gain);
      gain.connect(ctx.destination);
      sourceNodeRef.current = source;

      const total = buffer.duration;
      const startedAt = ctx.currentTime;
      setSpeakingIndex(index);
      setPlaybackLabel(`0:00 / ${formatClock(total)}`);
      clearProgressTimer();
      setPlaybackLabel(`0:00 / ${formatClock(total)}`);
      progressTimerRef.current = window.setInterval(() => {
        const elapsed = Math.min(total, ctx.currentTime - startedAt);
        setPlaybackLabel(`${formatClock(elapsed)} / ${formatClock(total)}`);
      }, 250);

      source.onended = () => {
        if (sourceNodeRef.current === source) {
          sourceNodeRef.current = null;
        }
        clearProgressTimer();
        setSpeakingIndex((cur) => (cur === index ? null : cur));
      };

      source.start(0);
    },
    [clearProgressTimer]
  );

  const playHtmlAudioUrl = useCallback(
    async (index: number, url: string) => {
      const audio = new Audio(url);
      audio.volume = 1;
      audio.muted = false;
      audioElRef.current = audio;
      audio.ontimeupdate = () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          setPlaybackLabel(`${formatClock(audio.currentTime)} / ${formatClock(audio.duration)}`);
        }
      };
      audio.onended = () => {
        if (audioElRef.current === audio) audioElRef.current = null;
        clearProgressTimer();
        setSpeakingIndex((cur) => (cur === index ? null : cur));
      };
      audio.onerror = () => {
        if (audioElRef.current === audio) audioElRef.current = null;
        clearProgressTimer();
        setSpeakingIndex((cur) => (cur === index ? null : cur));
        onVoiceErrorRef.current(
          isAr ? 'تعذّر تشغيل الملف الصوتي.' : 'Could not play audio output.'
        );
      };
      setSpeakingIndex(index);
      await audio.play();
    },
    [clearProgressTimer, isAr]
  );

  const speakMessage = useCallback(
    async (index: number, rawText: string) => {
      if (speakingIndex === index || loadingAudioIndex === index) {
        stopSpeaking();
        return;
      }

      const cleaned = stripForSpeech(rawText);
      if (!cleaned) return;

      // Synchronously unlock Web Audio on the user's click gesture so playback
      // still succeeds even after the server TTS call takes several seconds.
      const ctx = getOrUnlockAudioContext();

      stopListening();
      stopSpeaking();
      onVoiceErrorRef.current('');

      const hasArabic = /[\u0600-\u06FF]/.test(cleaned);
      const cacheKey = `${hasArabic ? 'ar' : 'en'}:${cleaned.slice(0, 900)}`;

      // Instant replay from decoded AudioBuffer cache (zero API calls)
      const cachedBuf = decodedCacheRef.current.get(cacheKey);
      if (ctx && cachedBuf) {
        try {
          await playAudioBuffer(index, ctx, cachedBuf);
          return;
        } catch (err) {
          const name = (err as Error)?.name || '';
          onVoiceErrorRef.current(
            isAr
              ? 'تعذّر تشغيل الصوت. تأكد من السماح بالصوت في المتصفح وعدم كتم الصوت.'
              : `Audio playback was blocked (${name || 'check browser mute/autoplay settings'}).`
          );
          return;
        }
      }

      const cachedUrl = rawBlobUrlCacheRef.current.get(cacheKey);
      if (!ctx && cachedUrl) {
        try {
          await playHtmlAudioUrl(index, cachedUrl);
          return;
        } catch {
          onVoiceErrorRef.current(
            isAr
              ? 'تعذّر تشغيل الصوت. تأكد من عدم كتم علامة التبويب في المتصفح.'
              : 'Could not play audio. Please check your browser tab mute and speaker settings.'
          );
          return;
        }
      }

      setLoadingAudioIndex(index);
      const controller = new AbortController();
      abortRef.current = controller;

      let wavBytes: ArrayBuffer;
      let contentType = 'audio/wav';
      try {
        const res = await fetch('/api/assistant/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            text: cleaned.slice(0, 900),
            language: hasArabic ? 'ar' : 'en',
          }),
        });

        if (!res.ok) {
          throw new Error(`TTS HTTP ${res.status}`);
        }

        contentType = res.headers.get('content-type') || 'audio/wav';
        wavBytes = await res.arrayBuffer();
        if (controller.signal.aborted) return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
        setLoadingAudioIndex(null);
        fallbackBrowserSpeak(index, cleaned);
        return;
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
      }

      // Server returned valid audio — play via unlocked Web Audio first, never silently fake Stop.
      setLoadingAudioIndex(null);
      if (ctx) {
        try {
          // Clone buffer before decodeAudioData because it detaches the input ArrayBuffer.
          const decoded = await ctx.decodeAudioData(wavBytes.slice(0));
          if (decodedCacheRef.current.size >= 25) {
            const oldestKey = decodedCacheRef.current.keys().next().value;
            if (oldestKey) decodedCacheRef.current.delete(oldestKey);
          }
          decodedCacheRef.current.set(cacheKey, decoded);
          await playAudioBuffer(index, ctx, decoded);
          return;
        } catch (webAudioErr) {
          // Fall through to HTMLAudioElement with the same WAV bytes
          console.warn('Web Audio playback fallback:', webAudioErr);
        }
      }

      try {
        const blob = new Blob([wavBytes], { type: contentType });
        const url = URL.createObjectURL(blob);
        if (rawBlobUrlCacheRef.current.size >= 25) {
          const oldestKey = rawBlobUrlCacheRef.current.keys().next().value;
          if (oldestKey) {
            const oldUrl = rawBlobUrlCacheRef.current.get(oldestKey);
            if (oldUrl) URL.revokeObjectURL(oldUrl);
            rawBlobUrlCacheRef.current.delete(oldestKey);
          }
        }
        rawBlobUrlCacheRef.current.set(cacheKey, url);
        await playHtmlAudioUrl(index, url);
      } catch (playErr) {
        setSpeakingIndex((cur) => (cur === index ? null : cur));
        clearProgressTimer();
        onVoiceErrorRef.current(
          isAr
            ? 'تعذّر إخراج الصوت إلى السماعات. تحقّق من مستوى الصوت أو جرّب Chrome/Edge مباشرة.'
            : `Audio could not play (${(playErr as Error)?.name || 'blocked'}). Check speaker output and tab mute, or open localhost:3000 directly in Chrome/Edge.`
        );
      }
    },
    [
      clearProgressTimer,
      fallbackBrowserSpeak,
      getOrUnlockAudioContext,
      isAr,
      loadingAudioIndex,
      playAudioBuffer,
      playHtmlAudioUrl,
      speakingIndex,
      stopListening,
      stopSpeaking,
    ]
  );

  useEffect(() => {
    const urls = rawBlobUrlCacheRef.current;
    const buffers = decodedCacheRef.current;
    return () => {
      abortRef.current?.abort();
      if (progressTimerRef.current !== null) {
        window.clearInterval(progressTimerRef.current);
      }
      if (speakTimerRef.current !== null) {
        window.clearTimeout(speakTimerRef.current);
      }
      if (sourceNodeRef.current) {
        try {
          sourceNodeRef.current.stop();
        } catch {
          // Ignore unmount errors
        }
      }
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
      for (const url of urls.values()) {
        URL.revokeObjectURL(url);
      }
      urls.clear();
      buffers.clear();
      recognitionRef.current?.abort();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore unmount errors
        }
      }
    };
  }, []);

  return {
    sttSupported,
    ttsSupported,
    listening,
    loadingAudioIndex,
    speakingIndex,
    playbackLabel,
    autoRead,
    setAutoRead,
    toggleListening,
    stopListening,
    speakMessage,
    stopSpeaking,
    stopAll,
  };
}
