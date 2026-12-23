'use client';

import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { MagneticTrigger } from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

const DEFAULT_YOUTUBE_ID = 'Q3zwkxqh1t0';

interface FilmPlayerProps {
  filmNumber?: 1 | 2 | 3 | 4 | 5;
  titleEn: string;
  titleAr: string;
  duration?: string;
  youtubeId?: string;
  posterImage?: string;
}

export function FilmPlayer({
  filmNumber = 1,
  titleEn,
  titleAr,
  duration = '0:45',
  youtubeId = DEFAULT_YOUTUBE_ID,
  posterImage = '/images/hero/hero-4-firms.jpg',
}: FilmPlayerProps) {
  const { isAr } = useLanguage();
  const [playing, setPlaying] = useState(false);
  const title = isAr ? titleAr : titleEn;
  const embedSrc = `https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1&autoplay=1`;

  return (
    <div className="space-y-3">
      {/* Unboxed editorial film frame — magnetic sonar play trigger + architectural poster */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#041210] shadow-[0_38px_90px_-28px_rgba(0,0,0,0.72)]">
        {playing ? (
          <iframe
            className="w-full h-full block"
            src={embedSrc}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={isAr ? `تشغيل الفيديو: ${title}` : `Play film: ${title}`}
            className="group relative w-full h-full block text-start focus:outline-none"
          >
            <img
              src={posterImage}
              alt={title}
              className="w-full h-full object-cover contrast-[1.12] saturate-[0.38] brightness-[0.68] ken-burns-slow transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
            />
            {/* Deep forest emerald editorial duotone wash */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(6,26,23,0.28) 0%, rgba(6,26,23,0.35) 48%, rgba(6,26,23,0.86) 100%), radial-gradient(circle at 50% 50%, rgba(123,213,194,0.12) 0%, transparent 62%)',
              }}
            />

            {/* Architectural hairline frame reticle inside video */}
            <div
              aria-hidden="true"
              className="absolute inset-4 pointer-events-none border border-[#F5F7F5]/[0.08] transition-colors duration-500 group-hover:border-[#7BD5C2]/30"
            />

            {/* Top minimal film slate */}
            <div className="absolute top-7 inset-x-7 flex items-center justify-between gap-3">
              <span className="mono-label text-[10px] text-[#F5F7F5]/90 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7BD5C2] animate-pulse" />
                <span>
                  {isAr
                    ? `فيلم ${String(filmNumber).padStart(2, '0')}`
                    : `Reel ${String(filmNumber).padStart(2, '0')}`}
                </span>
              </span>
              <span className="mono-label text-[10px] text-[#7BD5C2]" dir="ltr">
                {duration}
              </span>
            </div>

            {/* Center magnetic play trigger with soft sonar pulse rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <MagneticTrigger strength={0.34}>
                <span className="relative inline-flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="sonar-ring absolute inset-0 rounded-full border border-[#7BD5C2]/50"
                  />
                  <span
                    aria-hidden="true"
                    className="sonar-ring absolute inset-0 rounded-full border border-[#F5F7F5]/30"
                    style={{ animationDelay: '1.1s' }}
                  />
                  <span className="relative w-16 h-16 sm:w-[76px] sm:h-[76px] rounded-full border border-[#F5F7F5]/80 bg-[#061A17]/60 backdrop-blur-md flex items-center justify-center text-[#F5F7F5] transition-all duration-300 group-hover:bg-[#7BD5C2] group-hover:border-[#7BD5C2] group-hover:text-[#061A17] group-hover:scale-105">
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ms-0.5" />
                  </span>
                </span>
              </MagneticTrigger>
            </div>

            {/* Bottom editorial caption */}
            <div className="absolute bottom-7 inset-x-7 flex items-end justify-between gap-4">
              <span className="serif-brand text-xl sm:text-[1.75rem] text-[#F5F7F5] font-normal leading-tight">
                {isAr ? 'شاهد الفيلم التعريفي' : 'Watch the Overview'}
              </span>
              <span className="mono-label text-[10px] text-[#C6DCD5] hidden sm:inline-flex items-center gap-2 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                <span>{isAr ? 'تشغيل ←' : 'Play Film →'}</span>
              </span>
            </div>
          </button>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#7BD5C2]/20">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#7BD5C2] flex-shrink-0" aria-hidden="true" />
          <span className="mono-label text-[10px] text-[#B8D0C8] truncate">{title}</span>
        </div>
        <span className="mono-label text-[10px] text-[#7BD5C2] flex-shrink-0" dir="ltr">
          {String(filmNumber).padStart(2, '0')} · {duration}
        </span>
      </div>
    </div>
  );
}
