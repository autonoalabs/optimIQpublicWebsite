'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FilmPlayer } from './FilmPlayer';
import { useLanguage } from '@/context/LanguageContext';

export interface HeroTextSlide {
  eyebrow: string;
  headline: string;
  sub: string;
  ctaText: string;
  ctaHref?: string;
  action?: 'next' | 'form' | 'calc';
}

interface CtaConfig {
  label: string;
  href?: string;
  onClick?: () => void;
}

interface HeroVideoSectionProps {
  slides?: HeroTextSlide[];
  onSlideAction?: (action: 'next' | 'form' | 'calc', goNext: () => void) => void;
  eyebrow?: string;
  headline?: string;
  sub?: string;
  primaryCta?: CtaConfig;
  secondaryCta?: CtaConfig;
  filmNumber: 1 | 2 | 3 | 4 | 5;
  videoTitleEn: string;
  videoTitleAr: string;
  duration?: string;
  youtubeId?: string;
}

function renderCta(cta: CtaConfig, className: string) {
  if (cta.onClick) {
    return (
      <button type="button" onClick={cta.onClick} className={className}>
        {cta.label}
      </button>
    );
  }
  if (cta.href?.startsWith('#')) {
    return (
      <a href={cta.href} className={className}>
        {cta.label}
      </a>
    );
  }
  return (
    <Link href={cta.href || '/'} className={className}>
      {cta.label}
    </Link>
  );
}

export function HeroVideoSection({
  slides,
  onSlideAction,
  eyebrow,
  headline,
  sub,
  primaryCta,
  secondaryCta,
  filmNumber,
  videoTitleEn,
  videoTitleAr,
  duration,
  youtubeId,
}: HeroVideoSectionProps) {
  const { isAr } = useLanguage();
  const [slideIdx, setSlideIdx] = useState(0);

  const normalizedSlides: HeroTextSlide[] =
    slides && slides.length > 0
      ? slides
      : [
          {
            eyebrow: eyebrow || '',
            headline: headline || '',
            sub: sub || '',
            ctaText: primaryCta?.label || '',
            ctaHref: primaryCta?.href,
          },
        ];

  const hasSlider = normalizedSlides.length > 1;
  const safeIdx = slideIdx % normalizedSlides.length;
  const activeSlide = normalizedSlides[safeIdx];

  const goPrev = () =>
    setSlideIdx((prev) => (prev + normalizedSlides.length - 1) % normalizedSlides.length);
  const goNext = () =>
    setSlideIdx((prev) => (prev + 1) % normalizedSlides.length);

  const currentPrimaryCta: CtaConfig =
    slides && slides.length > 0
      ? activeSlide.action && onSlideAction
        ? {
            label: activeSlide.ctaText,
            onClick: () => onSlideAction(activeSlide.action!, goNext),
          }
        : {
            label: activeSlide.ctaText,
            href: activeSlide.ctaHref || '/',
          }
      : primaryCta || { label: activeSlide.ctaText, href: activeSlide.ctaHref || '/' };

  return (
    <section className="surface-dark relative overflow-hidden py-12 lg:py-16 xl:py-20 hairline-bottom">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* LEFT: SLIDING HERO TEXT & CTAs (no image slider, no bottom tab buttons) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div
              key={safeIdx}
              className={`space-y-5 transition-opacity duration-300 ${
                hasSlider ? 'min-h-[250px] sm:min-h-[280px] flex flex-col justify-center' : ''
              }`}
              aria-live="polite"
            >
              <div>
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#123B34] border border-[#2E8C77]/60 text-[11px] font-bold tracking-[0.18em] uppercase text-[#7BD5C2]">
                  <span>{activeSlide.eyebrow}</span>
                </div>
              </div>

              <h1 className="serif-brand text-4xl sm:text-5xl xl:text-[52px] font-bold leading-[1.08] tracking-tight text-[#F4FBF9]">
                {activeSlide.headline}
              </h1>

              <p className="text-base sm:text-lg text-[#DFEFEA]/90 max-w-lg leading-relaxed">
                {activeSlide.sub}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                {renderCta(currentPrimaryCta, 'btn-mint px-7 py-3.5 rounded-xl text-sm')}
                {secondaryCta &&
                  renderCta(secondaryCta, 'btn-outline-mint px-6 py-3.5 rounded-xl text-sm')}
              </div>
            </div>

            {hasSlider && (
              <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#2E8C77]/35">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={isAr ? 'الشريحة السابقة' : 'Previous slide'}
                  className="p-2.5 rounded-xl bg-[#123B34] border border-[#2E8C77] text-[#9FE7D6] hover:border-[#7BD5C2] hover:text-[#F4FBF9] transition flex-shrink-0"
                >
                  {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                </button>

                <div className="flex items-center justify-center gap-2">
                  {normalizedSlides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={isAr ? `الشريحة ${idx + 1}` : `Slide ${idx + 1}`}
                      aria-current={idx === safeIdx ? 'true' : undefined}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === safeIdx
                          ? 'w-8 bg-[#7BD5C2]'
                          : 'w-2 bg-[#7BD5C2]/35 hover:bg-[#7BD5C2]/65'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label={isAr ? 'الشريحة التالية' : 'Next slide'}
                  className="p-2.5 rounded-xl bg-[#123B34] border border-[#2E8C77] text-[#9FE7D6] hover:border-[#7BD5C2] hover:text-[#F4FBF9] transition flex-shrink-0"
                >
                  {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              </div>
            )}
          </div>

          {/* RIGHT: SINGLE STATIC HERO VIDEO PLAYER */}
          <div className="lg:col-span-7">
            <FilmPlayer
              filmNumber={filmNumber}
              titleEn={videoTitleEn}
              titleAr={videoTitleAr}
              duration={duration}
              youtubeId={youtubeId}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
