'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export interface HeroSlideItem {
  eyebrow: string;
  headline: string;
  sub: string;
  ctaText: string;
  ctaHref?: string;
  action?: 'next' | 'form' | 'calc';
  image: string;
  imageAlt: string;
  badge: string;
  captionTitle: string;
  captionMeta: string;
}

interface HeroSplitSliderProps {
  slides: HeroSlideItem[];
  secondaryCta?: {
    label: string;
    href: string;
  };
  tabs?: Array<{
    idx: number;
    label: string;
  }>;
  onSlideAction?: (action: 'next' | 'form' | 'calc', goNext: () => void) => void;
  autoPlayMs?: number;
}

export function HeroSplitSlider({
  slides,
  secondaryCta,
  tabs,
  onSlideAction,
  autoPlayMs = 6500,
}: HeroSplitSliderProps) {
  const { isAr } = useLanguage();
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeIdx = slideIdx % slides.length;
  const slide = slides[safeIdx];

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, autoPlayMs);
    return () => window.clearInterval(id);
  }, [paused, slides.length, autoPlayMs]);

  const goPrev = () => setSlideIdx((prev) => (prev + slides.length - 1) % slides.length);
  const goNext = () => setSlideIdx((prev) => (prev + 1) % slides.length);

  return (
    <section
      className="surface-dark relative overflow-hidden py-12 lg:py-16 xl:py-20 hairline-bottom"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* LEFT: EXECUTIVE TAGLINE & CTAs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#123B34] border border-[#2E8C77]/60 text-[11px] font-bold tracking-[0.18em] uppercase text-[#7BD5C2]">
              <span>{slide.eyebrow}</span>
            </div>

            <h1 className="serif-brand text-4xl sm:text-5xl xl:text-[52px] font-bold leading-[1.08] tracking-tight text-[#F4FBF9]">
              {slide.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#DFEFEA]/90 max-w-lg leading-relaxed">
              {slide.sub}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              {slide.action && onSlideAction ? (
                <button
                  type="button"
                  onClick={() => onSlideAction(slide.action!, goNext)}
                  className="btn-mint px-7 py-3.5 rounded-xl text-sm"
                >
                  {slide.ctaText}
                </button>
              ) : slide.ctaHref?.startsWith('#') ? (
                <a href={slide.ctaHref} className="btn-mint px-7 py-3.5 rounded-xl text-sm">
                  {slide.ctaText}
                </a>
              ) : (
                <Link href={slide.ctaHref || '/'} className="btn-mint px-7 py-3.5 rounded-xl text-sm">
                  {slide.ctaText}
                </Link>
              )}

              {secondaryCta &&
                (secondaryCta.href.startsWith('#') ? (
                  <a href={secondaryCta.href} className="btn-outline-mint px-6 py-3.5 rounded-xl text-sm">
                    {secondaryCta.label}
                  </a>
                ) : (
                  <Link href={secondaryCta.href} className="btn-outline-mint px-6 py-3.5 rounded-xl text-sm">
                    {secondaryCta.label}
                  </Link>
                ))}
            </div>
          </div>

          {/* RIGHT: LARGE HERO IMAGE SLIDER */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden border border-[#7BD5C2]/30 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.65)] bg-[#123B34]">
              {/* Image stage: unobstructed on mobile, full-bleed canvas on sm+ */}
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:h-[460px] xl:h-[520px] lg:aspect-auto overflow-hidden">
                {slides.map((item, idx) => {
                  const isActive = idx === safeIdx;
                  return (
                    <div
                      key={`${item.image}-${idx}`}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-700 ease-out ${
                        isActive
                          ? 'opacity-100 scale-100 z-10'
                          : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-[#0C2E2A]/15 sm:bg-[#0C2E2A]/20 mix-blend-multiply" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0C2E2A]/45 via-transparent to-[#0C2E2A]/20 sm:from-[#0C2E2A]/95 sm:via-[#0C2E2A]/20 sm:to-[#0C2E2A]/15" />
                    </div>
                  );
                })}

                {/* Top-start category pill */}
                <div className="absolute top-3 start-3 sm:top-5 sm:start-5 z-20">
                  <span className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#0C2E2A]/80 backdrop-blur-md border border-[#7BD5C2]/35 text-[10px] font-bold tracking-[0.16em] uppercase text-[#9FE7D6]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7BD5C2]" />
                    <span>{slide.badge}</span>
                  </span>
                </div>
              </div>

              {/* Caption & controls: docked cleanly below image on mobile, floating glassmorphic bar on sm+ */}
              <div className="relative sm:absolute sm:bottom-5 sm:inset-x-5 z-20">
                <div className="bg-[#0E332D] border-t border-[#7BD5C2]/20 px-4 py-3.5 sm:backdrop-blur-md sm:bg-[#0C2E2A]/80 sm:border sm:border-[#7BD5C2]/30 sm:rounded-2xl sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="serif-brand text-sm sm:text-base font-bold text-[#F4FBF9] sm:truncate leading-snug">
                      {slide.captionTitle}
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#9FE7D6] sm:truncate mt-0.5 leading-snug">
                      {slide.captionMeta}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-2.5 flex-shrink-0">
                    <div className="flex items-center gap-1.5 me-1">
                      {slides.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSlideIdx(idx)}
                          aria-label={`Slide ${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            idx === safeIdx
                              ? 'w-6 bg-[#7BD5C2]'
                              : 'w-2 bg-[#7BD5C2]/35 hover:bg-[#7BD5C2]/65'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label={isAr ? 'الشريحة السابقة' : 'Previous slide'}
                        className="p-2 rounded-xl bg-[#123B34]/90 border border-[#2E8C77] text-[#9FE7D6] hover:border-[#7BD5C2] hover:text-[#F4FBF9] transition"
                      >
                        {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                      </button>
                      <span className="text-[11px] font-mono text-[#7BD5C2] min-w-[36px] text-center">
                        0{safeIdx + 1}/0{slides.length}
                      </span>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label={isAr ? 'الشريحة التالية' : 'Next slide'}
                        className="p-2 rounded-xl bg-[#123B34]/90 border border-[#2E8C77] text-[#9FE7D6] hover:border-[#7BD5C2] hover:text-[#F4FBF9] transition"
                      >
                        {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {tabs && tabs.length > 0 && (
          <div
            className={`mt-10 pt-7 border-t border-[#2E8C77]/35 grid gap-3 ${
              tabs.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {tabs.map((tab) => (
              <button
                key={tab.idx}
                type="button"
                onClick={() => setSlideIdx(tab.idx)}
                className={
                  safeIdx === tab.idx
                    ? 'px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition bg-[#7BD5C2] text-[#0C2E2A] text-start'
                    : 'px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition bg-[#123B34] text-[#DFEFEA] border border-[#2E8C77]/50 hover:border-[#7BD5C2] text-start'
                }
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
