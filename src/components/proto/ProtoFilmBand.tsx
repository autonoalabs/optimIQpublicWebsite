'use client';

import React from 'react';
import { Check, Maximize2, Play, Volume2 } from 'lucide-react';
import { EditorialReveal, MagneticTrigger } from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import { useProtoUi } from './ProtoContext';

export interface ProtoFilmBandProps {
  id?: string;
  layout?: 'split' | 'wide';
  tone?: 'dark' | 'paper' | 'mist';
  eyebrow?: string;
  title: string;
  titleItalic?: string;
  subtitle?: string;
  cardTitle: string;
  duration: string;
  dialogTitle: string;
  filmSrc?: string;
  posterSrc?: string;
  takeaways?: string[];
  ctaLabel?: string;
  ctaHref?: string;
}

export function ProtoFilmBand({
  id = 'film',
  layout = 'split',
  tone = 'dark',
  eyebrow,
  title,
  titleItalic,
  subtitle,
  cardTitle,
  duration,
  dialogTitle,
  filmSrc,
  posterSrc = '/prototype/poster.jpg',
  takeaways = [],
  ctaLabel,
  ctaHref = '#form',
}: ProtoFilmBandProps) {
  const { isAr } = useLanguage();
  const { openFilm } = useProtoUi();

  const isDark = tone === 'dark';
  const sectionBg = isDark
    ? 'surface-dark editorial-grid-dark border-b border-[#7BD5C2]/15'
    : tone === 'mist'
      ? 'bg-[#E6ECE9] border-b border-[#C6D4CE]'
      : 'surface-paper border-b border-[#C6D4CE]';

  const filmCard = (
    <div className="corner-ticks relative aspect-video w-full overflow-hidden bg-[#041210] border border-[#7BD5C2]/22 shadow-[0_38px_96px_-26px_rgba(0,0,0,0.78)]">
      <button
        type="button"
        onClick={() => openFilm(dialogTitle, filmSrc)}
        aria-label={isAr ? `تشغيل الفيلم: ${cardTitle}` : `Play the film: ${cardTitle}`}
        className="group relative w-full h-full block text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7BD5C2] focus-visible:ring-inset"
      >
        <img
          src={posterSrc}
          alt={cardTitle}
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover opacity-82 contrast-[1.06] saturate-[0.72] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />

        {/* Subtle cinema vignette framing top bar and bottom transport */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(4,18,16,0.72) 0%, rgba(4,18,16,0.18) 28%, rgba(4,18,16,0.22) 66%, rgba(4,18,16,0.92) 100%)',
          }}
        />

        {/* Top chrome bar */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 px-4 sm:px-6 pt-4 sm:pt-5 flex items-center justify-between gap-4"
        >
          <span className="inline-flex items-center gap-2.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#7BD5C2] flex-shrink-0" />
            <span className="mono-label text-[10px] sm:text-[11px] text-[#F5F7F5]/95 truncate">
              {cardTitle}
            </span>
          </span>
          <span className="mono-label text-[10px] text-[#9FE7D6] flex-shrink-0" dir="ltr">
            HD · 16:9
          </span>
        </div>

        {/* Center circular cinema play trigger */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <MagneticTrigger strength={0.28}>
            <span className="relative inline-flex items-center justify-center">
              <span className="sonar-ring absolute inset-0 rounded-full border border-[#7BD5C2]/45" />
              <span
                className="sonar-ring absolute inset-0 rounded-full border border-[#F5F7F5]/25"
                style={{ animationDelay: '1.1s' }}
              />
              <span className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#F5F7F5]/85 bg-[#061A17]/60 backdrop-blur-md flex items-center justify-center text-[#F5F7F5] shadow-[0_18px_48px_rgba(0,0,0,0.52)] transition-all duration-300 group-hover:bg-[#7BD5C2] group-hover:border-[#7BD5C2] group-hover:text-[#061A17] group-hover:scale-105">
                <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ms-1" />
              </span>
            </span>
          </MagneticTrigger>
        </div>

        {/* Bottom cinema transport / scrubber bar */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 px-4 sm:px-6 pb-3.5 sm:pb-4 pt-6 flex items-center gap-3 sm:gap-4"
        >
          <Play className="w-3.5 h-3.5 text-[#F5F7F5] fill-current flex-shrink-0 transition-colors group-hover:text-[#7BD5C2]" />
          <span className="mono-label text-[10px] text-[#DCEAE5] flex-shrink-0" dir="ltr">
            0:00
          </span>
          <div className="relative flex-1 h-[3px] bg-[#F5F7F5]/22 overflow-hidden rounded-full">
            <div className="absolute inset-y-0 start-0 w-[18%] bg-[#7BD5C2]/70 transition-all duration-300 group-hover:w-[28%] group-hover:bg-[#7BD5C2]" />
          </div>
          <span className="mono-label text-[10px] text-[#DCEAE5] flex-shrink-0" dir="ltr">
            {duration}
          </span>
          <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 border border-[#F5F7F5]/35 rounded-[2px] mono-label text-[9px] text-[#F5F7F5]/90 flex-shrink-0">
            CC
          </span>
          <Volume2 className="hidden sm:block w-3.5 h-3.5 text-[#DCEAE5] flex-shrink-0" />
          <Maximize2 className="w-3.5 h-3.5 text-[#DCEAE5] flex-shrink-0 transition-colors group-hover:text-[#7BD5C2]" />
        </div>
      </button>
    </div>
  );

  if (layout === 'wide') {
    return (
      <section id={id} className={`py-7 lg:py-9 ${sectionBg} scroll-mt-[104px]`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 lg:space-y-5">
          <EditorialReveal className="max-w-3xl mx-auto text-center space-y-2">
            {eyebrow && (
              <div className="flex items-center justify-center gap-3">
                <span
                  className={`w-5 h-[2px] flex-shrink-0 ${isDark ? 'bg-[#7BD5C2]' : 'bg-[#2E8C77]'}`}
                  aria-hidden="true"
                />
                <span
                  className={`text-[14.5px] sm:text-[15.5px] font-semibold tracking-[-0.015em] ${isDark ? 'text-[#F4FBF9]' : 'text-[#061A17]'}`}
                >
                  {eyebrow}
                </span>
                <span
                  className={`w-5 h-[2px] flex-shrink-0 ${isDark ? 'bg-[#7BD5C2]' : 'bg-[#2E8C77]'}`}
                  aria-hidden="true"
                />
              </div>
            )}
            <h2
              className={`serif-brand text-3xl sm:text-[2.35rem] lg:text-[2.6rem] leading-[1.06] font-normal ${
                isDark ? 'text-[#F5F7F5]' : 'text-[#061A17]'
              }`}
            >
              {title}
              {titleItalic && (
                <>
                  {' '}
                  <em className={`italic ${isDark ? 'text-[#9FE7D6]' : 'text-[#1E6C5D]'}`}>
                    {titleItalic}
                  </em>
                </>
              )}
            </h2>
            {subtitle && (
              <p className={`text-[14.5px] sm:text-[15px] ${isDark ? 'text-[#C6DCD5]' : 'text-[#47615A]'}`}>
                {subtitle}
              </p>
            )}
          </EditorialReveal>

          <div className="max-w-[780px] mx-auto">{filmCard}</div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className={`py-20 lg:py-24 ${sectionBg} scroll-mt-24`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7">{filmCard}</div>
        <EditorialReveal className="lg:col-span-5 space-y-6">
          {eyebrow && (
            <div className="flex items-center gap-3">
              <span
                className={`w-5 h-[2px] flex-shrink-0 ${isDark ? 'bg-[#7BD5C2]' : 'bg-[#2E8C77]'}`}
                aria-hidden="true"
              />
              <span
                className={`text-[14.5px] sm:text-[15.5px] font-semibold tracking-[-0.015em] ${isDark ? 'text-[#F4FBF9]' : 'text-[#061A17]'}`}
              >
                {eyebrow}
              </span>
            </div>
          )}
          <h2
            className={`serif-brand text-3xl sm:text-[2.6rem] leading-[1.08] font-normal ${
              isDark ? 'text-[#F5F7F5]' : 'text-[#061A17]'
            }`}
          >
            {title}
            {titleItalic && (
              <>
                {' '}
                <em className={`italic ${isDark ? 'text-[#9FE7D6]' : 'text-[#1E6C5D]'}`}>
                  {titleItalic}
                </em>
              </>
            )}
          </h2>
          {takeaways.length > 0 && (
            <ul
              className={`divide-y border-t border-b ${
                isDark
                  ? 'divide-[#7BD5C2]/18 border-[#7BD5C2]/18 text-[#DCEAE5]'
                  : 'divide-[#C6D4CE] border-[#C6D4CE] text-[#0C2E2A]'
              }`}
            >
              {takeaways.map((pt) => (
                <li key={pt} className="py-3.5 flex items-start gap-3 text-[15px] font-medium">
                  <Check
                    className={`w-4 h-4 mt-1 flex-shrink-0 ${
                      isDark ? 'text-[#7BD5C2]' : 'text-[#2E8C77]'
                    }`}
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          )}
          {ctaLabel && (
            <a
              href={ctaHref}
              className={`${
                isDark ? 'btn-mint' : 'btn-deep-teal'
              } rounded-[2px] px-7 py-3.5 text-[13px] inline-flex items-center min-h-[48px]`}
            >
              {ctaLabel}
            </a>
          )}
        </EditorialReveal>
      </div>
    </section>
  );
}
