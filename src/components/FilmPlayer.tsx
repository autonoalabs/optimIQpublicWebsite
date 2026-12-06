'use client';

import React, { useEffect, useState } from 'react';
import { FILMS_DATA } from '@/data/films';
import { useLanguage } from '@/context/LanguageContext';

interface FilmPlayerProps {
  filmNumber: 1 | 2 | 3 | 4 | 5;
  titleEn: string;
  titleAr: string;
  duration: string;
}

export function FilmPlayer({ filmNumber, titleEn, titleAr, duration }: FilmPlayerProps) {
  const { lang, isAr } = useLanguage();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const scenes = FILMS_DATA[lang][filmNumber] || FILMS_DATA.en[filmNumber];
  const current = scenes[sceneIdx % scenes.length];
  const progress = Math.round(((sceneIdx + 1) / scenes.length) * 100);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % scenes.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [playing, scenes.length]);

  return (
    <div className="rounded-3xl overflow-hidden bg-[#0C2E2A] border border-[#2E8C77] shadow-2xl">
      <div className="aspect-video relative bg-gradient-to-br from-[#0C2E2A] via-[#123B34] to-[#144D43] p-6 sm:p-10 flex flex-col justify-between">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(123,213,194,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(123,213,194,0.18) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-[#144D43] border border-[#7BD5C2]/50 text-[#7BD5C2] font-bold">
              {isAr ? titleAr : titleEn}
            </span>
            <span className="text-[#9FE7D6] font-mono">{current.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#7BD5C2] animate-pulse" />
            <span className="text-[#DFEFEA] font-semibold">
              {playing
                ? isAr
                  ? 'قيد التشغيل...'
                  : 'Playing'
                : isAr
                  ? 'متوقف مؤقتاً'
                  : 'Paused'}
            </span>
            <span className="text-[#9FE7D6]/70 font-mono">· {duration}</span>
          </div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4 my-auto py-4">
          <div className="serif-brand text-2xl sm:text-4xl font-bold text-[#F4FBF9] leading-tight">
            {current.ost}
          </div>
          <p className="text-xs sm:text-sm text-[#9FE7D6] max-w-xl mx-auto leading-relaxed">
            {current.vis}
          </p>
          <div className="inline-block px-4 py-2 rounded-xl bg-[#0C2E2A]/80 border border-[#2E8C77]/60 text-xs text-[#DFEFEA] italic">
            {current.vo}
          </div>
        </div>

        <div className="relative z-10 space-y-3">
          <div className="w-full h-1.5 bg-[#123B34] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#7BD5C2] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="px-4 py-2 rounded-xl bg-[#7BD5C2] text-[#0C2E2A] text-xs font-bold flex items-center gap-1.5 hover:bg-[#9FE7D6] transition"
              >
                {playing ? (
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
                <span>{playing ? (isAr ? 'إيقاف' : 'Pause') : isAr ? 'تشغيل' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={() => setSceneIdx((prev) => (prev + 1) % scenes.length)}
                className="px-3.5 py-2 rounded-xl bg-[#123B34] border border-[#2E8C77] text-[#F4FBF9] text-xs font-semibold hover:border-[#7BD5C2] transition"
              >
                {isAr ? 'المشهد التالي ←' : 'Next Scene →'}
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {scenes.map((sc, idx) => (
                <button
                  key={sc.time}
                  type="button"
                  onClick={() => setSceneIdx(idx)}
                  className={
                    idx === sceneIdx
                      ? 'px-2.5 py-1 rounded text-[11px] font-bold bg-[#7BD5C2] text-[#0C2E2A]'
                      : 'px-2.5 py-1 rounded text-[11px] font-semibold bg-[#123B34] text-[#DFEFEA] hover:bg-[#144D43]'
                  }
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
