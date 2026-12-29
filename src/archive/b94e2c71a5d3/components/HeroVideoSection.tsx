'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FilmPlayer } from './FilmPlayer';
import { AmbientSpotlight, EASE_EDITORIAL, WordReveal } from './motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

export interface HeroTextSlide {
  eyebrow: string;
  headline: string;
  headlineItalic?: string;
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
  headlineItalic?: string;
  sub?: string;
  primaryCta?: CtaConfig;
  secondaryCta?: CtaConfig;
  filmNumber: 1 | 2 | 3 | 4 | 5;
  videoTitleEn: string;
  videoTitleAr: string;
  duration?: string;
  youtubeId?: string;
  backgroundImage?: string;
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
  headlineItalic,
  sub,
  primaryCta,
  secondaryCta,
  filmNumber,
  videoTitleEn,
  videoTitleAr,
  duration,
  youtubeId,
  backgroundImage = '/images/hero/hero-4-firms.jpg',
}: HeroVideoSectionProps) {
  const { isAr } = useLanguage();
  const [slideIdx, setSlideIdx] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  // Subtle scroll-linked parallax drift on the hero masthead
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);
  const filmY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const filmScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const normalizedSlides: HeroTextSlide[] =
    slides && slides.length > 0
      ? slides
      : [
          {
            eyebrow: eyebrow || '',
            headline: headline || '',
            headlineItalic,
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
            href: activeSlide.ctaHref || '/b94e2c71a5d3',
          }
      : primaryCta || { label: activeSlide.ctaText, href: activeSlide.ctaHref || '/b94e2c71a5d3' };

  return (
    <section
      ref={heroRef}
      className="surface-dark editorial-grid-dark relative overflow-hidden border-b border-[#7BD5C2]/20"
    >
      {/* Background atmospheric architectural image */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={backgroundImage}
          alt=""
          className="w-full h-full object-cover opacity-[0.18] mix-blend-luminosity ken-burns-slow"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 65% at 18% 42%, rgba(123,213,194,0.09) 0%, transparent 70%), linear-gradient(105deg, rgba(6,26,23,0.95) 0%, rgba(6,26,23,0.88) 48%, rgba(6,26,23,0.74) 100%)',
          }}
        />
      </div>

      {/* Pointer-reactive ambient mint spotlight */}
      <AmbientSpotlight size={680} color="rgba(123, 213, 194, 0.12)" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 xl:py-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-16 items-center">
          {/* LEFT: Kinetic masked editorial masthead + strictly manual slider */}
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="lg:col-span-5 flex flex-col justify-between will-change-transform"
          >
            <div
              className={hasSlider ? 'min-h-[295px] sm:min-h-[330px] flex flex-col justify-center' : ''}
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={safeIdx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="space-y-6"
                >
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
                    className="flex items-center gap-3"
                  >
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                      className="w-7 h-px bg-[#7BD5C2] origin-left rtl:origin-right"
                      aria-hidden="true"
                    />
                    <span className="mono-label text-[10px] sm:text-[11px] text-[#7BD5C2]">
                      {activeSlide.eyebrow}
                    </span>
                  </motion.div>

                  <h1 className="serif-brand text-[2.7rem] sm:text-[3.5rem] xl:text-[4rem] font-normal leading-[1.02] tracking-[-0.03em] text-[#F5F7F5]">
                    <WordReveal text={activeSlide.headline} delay={0.04} stagger={0.06} />
                    {activeSlide.headlineItalic && (
                      <>
                        {' '}
                        <em className="italic font-normal text-[#9FE7D6]">
                          <WordReveal
                            text={activeSlide.headlineItalic}
                            delay={0.18}
                            stagger={0.06}
                          />
                        </em>
                      </>
                    )}
                  </h1>

                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.22, ease: EASE_EDITORIAL }}
                    className="text-[15px] sm:text-[16px] text-[#C6DCD5] max-w-md leading-[1.7] font-normal"
                  >
                    {activeSlide.sub}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.3, ease: EASE_EDITORIAL }}
                    className="flex flex-wrap items-center gap-3 pt-2"
                  >
                    {renderCta(
                      currentPrimaryCta,
                      'btn-mint rounded-[2px] px-6 py-3.5 text-[13px] inline-flex items-center gap-2'
                    )}
                    {secondaryCta &&
                      renderCta(
                        secondaryCta,
                        'btn-outline-mint rounded-[2px] px-6 py-3.5 text-[13px] inline-flex items-center gap-2'
                      )}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {hasSlider && (
              <div className="mt-10 pt-5 border-t border-[#7BD5C2]/20 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span
                    className="mono-label text-[11px] text-[#7BD5C2] flex-shrink-0"
                    dir="ltr"
                  >
                    {String(safeIdx + 1).padStart(2, '0')} /{' '}
                    {String(normalizedSlides.length).padStart(2, '0')}
                  </span>

                  <div className="flex items-center gap-1.5 flex-1 max-w-[180px]">
                    {normalizedSlides.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        aria-label={isAr ? `الشريحة ${idx + 1}` : `Slide ${idx + 1}`}
                        aria-current={idx === safeIdx ? 'true' : undefined}
                        className="group py-2 flex-1 focus:outline-none"
                      >
                        <span
                          className={`block h-[2px] w-full transition-colors duration-300 ${
                            idx === safeIdx
                              ? 'bg-[#7BD5C2]'
                              : 'bg-[#7BD5C2]/25 group-hover:bg-[#7BD5C2]/55'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={isAr ? 'الشريحة السابقة' : 'Previous slide'}
                    className="w-9 h-9 text-[#C6DCD5] hover:text-[#7BD5C2] transition flex items-center justify-center border-b border-transparent hover:border-[#7BD5C2]"
                  >
                    {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={isAr ? 'الشريحة التالية' : 'Next slide'}
                    className="w-9 h-9 text-[#C6DCD5] hover:text-[#7BD5C2] transition flex items-center justify-center border-b border-transparent hover:border-[#7BD5C2]"
                  >
                    {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}
          </motion.div>

          {/* RIGHT: Scroll-drifting magnetic editorial film plate */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.14, ease: EASE_EDITORIAL }}
            style={{ y: filmY, scale: filmScale }}
            className="lg:col-span-7 will-change-transform"
          >
            <FilmPlayer
              filmNumber={filmNumber}
              titleEn={videoTitleEn}
              titleAr={videoTitleAr}
              duration={duration}
              youtubeId={youtubeId}
              posterImage={backgroundImage}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
