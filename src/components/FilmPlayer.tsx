'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

const DEFAULT_YOUTUBE_ID = 'Q3zwkxqh1t0';

interface FilmPlayerProps {
  filmNumber?: 1 | 2 | 3 | 4 | 5;
  titleEn: string;
  titleAr: string;
  duration?: string;
  youtubeId?: string;
}

export function FilmPlayer({
  titleEn,
  titleAr,
  youtubeId = DEFAULT_YOUTUBE_ID,
}: FilmPlayerProps) {
  const { isAr } = useLanguage();
  const title = isAr ? titleAr : titleEn;
  const embedSrc = `https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`;

  return (
    <div className="rounded-3xl overflow-hidden bg-[#0C2E2A] border border-[#2E8C77] shadow-2xl">
      <div className="aspect-video w-full bg-[#0C2E2A]">
        <iframe
          className="w-full h-full"
          src={embedSrc}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>
  );
}
