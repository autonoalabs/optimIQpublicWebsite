'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import {
  AmbientSpotlight,
  EASE_EDITORIAL,
  WordReveal,
} from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import { useProtoUi } from './ProtoContext';

export interface ProtoSlide {
  tab?: string;
  eye: string;
  h: string;
  hItalic?: string;
  p: string;
  cta: string;
  href?: string;
  onCtaClick?: () => void;
}

export interface ProtoHeroSliderProps {
  slides: ProtoSlide[];
  secondaryCta?: { label: string; href: string };
  /** Designer-supplied silent ambient loop MP4 (full-bleed hero background). */
  loopVideo?: string;
  /** Optional WebM companion source for the background loop. */
  loopWebm?: string;
  /** Still frame poster & reduced-motion fallback. */
  loopPoster?: string;
  /** Optional custom React / Lottie / Canvas animation node replacing the background video. */
  backgroundNode?: React.ReactNode;
  /** Legacy / optional fallback poster URL; ignored visually if loopPoster is provided. */
  backgroundImage?: string;
  /** Optional metadata props retained for backwards compatibility with page callers. */
  filmLabelEn?: string;
  filmLabelAr?: string;
  filmDuration?: string;
  filmDialogTitle?: string;
  filmSrc?: string;
}

export function ProtoHeroSlider({
  slides,
  secondaryCta,
  loopVideo = '/prototype/loop.mp4',
  loopWebm,
  loopPoster = '/prototype/poster.jpg',
  backgroundNode,
  backgroundImage,
  filmDialogTitle,
  filmSrc,
}: ProtoHeroSliderProps) {
  const { isAr } = useLanguage();
  const { openFilm } = useProtoUi();
  const prefersReducedMotion = useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);
  const [bgPaused, setBgPaused] = useState(false);
  const [heroHovered, setHeroHovered] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const AUTO_SLIDE_MS = 6_500;

  const hasSlider = slides.length > 1;
  const safeIdx = slideIdx % slides.length;
  const activeSlide = slides[safeIdx];
  const hasTabs = hasSlider && slides.some((s) => Boolean(s.tab));
  const posterSrc = loopPoster || backgroundImage || '/prototype/poster.jpg';
  const showVideo = !backgroundNode && Boolean(loopVideo) && !prefersReducedMotion;
  const activeCtaIsFilm =
    activeSlide.cta.toLowerCase().includes('watch the film') ||
    activeSlide.cta.includes('شاهد الفيلم');

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !showVideo) return;
    if (bgPaused) {
      vid.pause();
    } else {
      vid.play().catch(() => {});
    }
  }, [bgPaused, showVideo]);

  // Slow, calm auto-advance (10s per slide) so visitors have plenty of time to read.
  // Automatically pauses on hover, keyboard focus, hidden tab, or reduced-motion preference.
  useEffect(() => {
    if (!hasSlider || prefersReducedMotion || heroHovered) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) {
        setSlideIdx((prev) => (prev + 1) % slides.length);
      }
    }, AUTO_SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [hasSlider, prefersReducedMotion, heroHovered, slideIdx, slides.length]);

  const goPrev = () => setSlideIdx((prev) => (prev + slides.length - 1) % slides.length);
  const goNext = () => setSlideIdx((prev) => (prev + 1) % slides.length);

  const directionalScrim = isAr
    ? 'linear-gradient(262deg, rgba(6,26,23,0.94) 0%, rgba(6,26,23,0.84) 38%, rgba(6,26,23,0.46) 68%, rgba(6,26,23,0.28) 100%)'
    : 'linear-gradient(98deg, rgba(6,26,23,0.94) 0%, rgba(6,26,23,0.84) 38%, rgba(6,26,23,0.46) 68%, rgba(6,26,23,0.28) 100%)';

  const verticalVignette =
    'linear-gradient(180deg, rgba(6,26,23,0.52) 0%, rgba(6,26,23,0.08) 26%, rgba(6,26,23,0.12) 72%, rgba(6,26,23,0.88) 100%)';

  return (
    <section
      ref={heroRef}
      onMouseEnter={() => setHeroHovered(true)}
      onMouseLeave={() => setHeroHovered(false)}
      onFocus={() => setHeroHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setHeroHovered(false);
        }
      }}
      onKeyDown={(e) => {
        if (!hasSlider) return;
        if (e.key === 'ArrowRight') {
          if (isAr) goPrev();
          else goNext();
        }
        if (e.key === 'ArrowLeft') {
          if (isAr) goNext();
          else goPrev();
        }
      }}
      aria-label={isAr ? 'مقدمة' : 'Introduction'}
      className="surface-dark editorial-grid-dark relative overflow-hidden border-b border-[#7BD5C2]/20 min-h-[540px] lg:min-h-[clamp(580px,78vh,760px)] flex flex-col"
    >
      {/* Layer 1: Full-bleed background ambient loop video / animation / still fallback */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
      >
        {backgroundNode ? (
          <div className="w-full h-full">{backgroundNode}</div>
        ) : showVideo ? (
          <video
            ref={videoRef}
            poster={posterSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            tabIndex={-1}
            className="w-full h-full object-cover opacity-[0.86] contrast-[1.05]"
          >
            {loopWebm && <source src={loopWebm} type="video/webm" />}
            <source src={loopVideo} type="video/mp4" />
          </video>
        ) : (
          <img
            src={posterSrc}
            alt=""
            className="w-full h-full object-cover opacity-[0.55] contrast-[1.08] saturate-[0.6]"
          />
        )}

        {/* Layer 2: Directional start-side protective scrim + mobile darkening + top/bottom vignette */}
        <div
          className="absolute inset-0"
          style={{ background: directionalScrim }}
        />
        <div
          className="absolute inset-0 bg-[#061A17]/40 lg:bg-transparent"
        />
        <div
          className="absolute inset-0"
          style={{ background: verticalVignette }}
        />
      </div>

      {/* Layer 3: Subtle pointer-reactive mint depth spotlight */}
      <AmbientSpotlight size={680} color="rgba(123, 213, 194, 0.1)" />

      {/* Layer 4: Start-aligned editorial overlay content (opposite half breathes for background motion) */}
      <div className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 flex flex-col justify-between gap-10">
        <div
          className="w-full max-w-[680px] flex-1 flex flex-col justify-center"
        >
          {hasTabs && (
            <div
              role="tablist"
              aria-label={isAr ? 'شرائح المقدمة' : 'Hero topics'}
              className="flex flex-wrap gap-x-6 gap-y-2 border-b border-[#7BD5C2]/22 mb-8"
            >
              {slides.map((s, idx) => {
                const active = idx === safeIdx;
                return (
                  <button
                    key={s.tab || idx}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSlideIdx(idx)}
                    className={`relative pb-2.5 text-[12px] sm:text-[13px] whitespace-nowrap transition-colors min-h-[42px] flex items-end ${
                      active
                        ? 'text-[#7BD5C2] font-semibold'
                        : 'text-[#B2CCC4] hover:text-[#F5F7F5]'
                    }`}
                  >
                    <span>{s.tab}</span>
                    {active && (
                      <motion.span
                        layoutId="hero-tab-underline"
                        transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                        className="absolute bottom-[-1px] inset-x-0 h-[2px] bg-[#7BD5C2]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          <div
            className={hasSlider ? 'min-h-[265px] sm:min-h-[300px] flex flex-col justify-center' : ''}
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
                  initial={{ opacity: 0, x: isAr ? 12 : -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                  className="flex items-center gap-3"
                >
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                    className="w-5 h-[2px] bg-[#7BD5C2] origin-left rtl:origin-right flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[14.5px] sm:text-[15.5px] font-semibold tracking-[-0.015em] text-[#F4FBF9]">
                    {activeSlide.eye}
                  </span>
                </motion.div>

                <h1 className="serif-brand text-[2.65rem] sm:text-[3.75rem] xl:text-[4.45rem] font-normal leading-[1.01] tracking-[-0.032em] text-[#F5F7F5] drop-shadow-[0_2px_18px_rgba(4,18,16,0.45)]">
                  <WordReveal text={activeSlide.h} delay={0.04} stagger={0.055} />
                  {activeSlide.hItalic && (
                    <>
                      {' '}
                      <em className="italic font-normal text-[#9FE7D6]">
                        <WordReveal text={activeSlide.hItalic} delay={0.16} stagger={0.055} />
                      </em>
                    </>
                  )}
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2, ease: EASE_EDITORIAL }}
                  className="text-[15.5px] sm:text-[17.5px] text-[#D2E4DE] max-w-xl leading-[1.68] font-normal drop-shadow-[0_1px_12px_rgba(4,18,16,0.5)]"
                >
                  {activeSlide.p}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.26, ease: EASE_EDITORIAL }}
                  className="flex flex-wrap items-center gap-3 pt-2"
                >
                  {activeSlide.onCtaClick ? (
                    <button
                      type="button"
                      onClick={activeSlide.onCtaClick}
                      className="btn-mint rounded-[2px] px-7 py-3.5 text-[13.5px] inline-flex items-center gap-2 min-h-[48px]"
                    >
                      {activeSlide.cta}
                    </button>
                  ) : activeSlide.href?.startsWith('#') ? (
                    <a
                      href={activeSlide.href}
                      className="btn-mint rounded-[2px] px-7 py-3.5 text-[13.5px] inline-flex items-center gap-2 min-h-[48px]"
                    >
                      {activeSlide.cta}
                    </a>
                  ) : (
                    <Link
                      href={activeSlide.href || '/'}
                      className="btn-mint rounded-[2px] px-7 py-3.5 text-[13.5px] inline-flex items-center gap-2 min-h-[48px]"
                    >
                      {activeSlide.cta}
                    </Link>
                  )}

                  {secondaryCta && (
                    secondaryCta.href.startsWith('#') ? (
                      <a
                        href={secondaryCta.href}
                        className="btn-outline-mint rounded-[2px] px-7 py-3.5 text-[13.5px] inline-flex items-center gap-2 min-h-[48px]"
                      >
                        {secondaryCta.label}
                      </a>
                    ) : (
                      <Link
                        href={secondaryCta.href}
                        className="btn-outline-mint rounded-[2px] px-7 py-3.5 text-[13.5px] inline-flex items-center gap-2 min-h-[48px]"
                      >
                        {secondaryCta.label}
                      </Link>
                    )
                  )}

                  {!activeCtaIsFilm && (
                    <button
                      type="button"
                      onClick={() => openFilm(filmDialogTitle || 'OptimIQ Consultus · 60 sec', filmSrc)}
                      className="btn-outline-mint rounded-[2px] px-7 py-3.5 text-[13.5px] inline-flex items-center gap-2 min-h-[48px]"
                    >
                      <Play className="w-3.5 h-3.5 fill-current flex-shrink-0" aria-hidden="true" />
                      <span>{isAr ? 'شاهد الفيلم' : 'Watch the Film'}</span>
                    </button>
                  )}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom rail: manual slider controls + unmistakable auto-slide progress sweep */}
        <div
          className={`relative flex items-center gap-4 pt-5 ${
            hasSlider ? 'justify-between border-t border-[#7BD5C2]/20' : 'justify-end'
          }`}
        >
          {hasSlider && !prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[-1px] inset-x-0 h-[2px] overflow-hidden"
            >
              {heroHovered ? (
                <span className="block h-full w-full bg-[#7BD5C2]/35" />
              ) : (
                <motion.span
                  key={`rail-progress-${safeIdx}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTO_SLIDE_MS / 1000, ease: 'linear' }}
                  className="block h-full w-full bg-[#7BD5C2] shadow-[0_0_10px_rgba(123,213,194,0.65)] origin-left rtl:origin-right"
                />
              )}
            </div>
          )}

          {hasSlider && (
            <div className="flex items-center gap-4 flex-1 min-w-0 max-w-[680px]">
              <span className="mono-label text-[11px] text-[#7BD5C2] flex-shrink-0" dir="ltr">
                {String(safeIdx + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>

              <div className="flex items-center gap-2 flex-1 max-w-[260px]">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={isAr ? `الشريحة ${idx + 1}` : `Slide ${idx + 1}`}
                    aria-current={idx === safeIdx ? 'true' : undefined}
                    className="group py-3 min-h-[28px] flex items-center flex-1 focus:outline-none"
                  >
                    <span className="relative block h-[3px] w-full rounded-full bg-[#7BD5C2]/25 group-hover:bg-[#7BD5C2]/55 overflow-hidden transition-colors duration-300">
                      {idx < safeIdx && (
                        <span className="block h-full w-full bg-[#7BD5C2]/65" />
                      )}
                      {idx === safeIdx && (
                        prefersReducedMotion || heroHovered ? (
                          <span className="block h-full w-full bg-[#7BD5C2]" />
                        ) : (
                          <motion.span
                            key={`progress-${safeIdx}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: AUTO_SLIDE_MS / 1000, ease: 'linear' }}
                            className="block h-full w-full bg-[#7BD5C2] origin-left rtl:origin-right shadow-[0_0_8px_rgba(123,213,194,0.85)]"
                          />
                        )
                      )}
                    </span>
                  </button>
                ))}
              </div>

              {heroHovered && !prefersReducedMotion && (
                <span className="hidden sm:inline mono-label text-[9.5px] text-[#9FE7D6]/85 flex-shrink-0">
                  {isAr ? 'موقوف مؤقتاً' : 'Paused'}
                </span>
              )}

              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={isAr ? 'الشريحة السابقة' : 'Previous slide'}
                  className="w-11 h-11 text-[#C6DCD5] hover:text-[#7BD5C2] transition flex items-center justify-center border-b border-transparent hover:border-[#7BD5C2]"
                >
                  {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={isAr ? 'الشريحة التالية' : 'Next slide'}
                  className="w-11 h-11 text-[#C6DCD5] hover:text-[#7BD5C2] transition flex items-center justify-center border-b border-transparent hover:border-[#7BD5C2]"
                >
                  {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {showVideo && (
            <button
              type="button"
              onClick={() => setBgPaused((p) => !p)}
              aria-pressed={bgPaused}
              aria-label={
                bgPaused
                  ? isAr ? 'تشغيل فيديو الخلفية' : 'Play background video'
                  : isAr ? 'إيقاف فيديو الخلفية مؤقتاً' : 'Pause background video'
              }
              title={
                bgPaused
                  ? isAr ? 'تشغيل الخلفية' : 'Play background loop'
                  : isAr ? 'إيقاف الخلفية' : 'Pause background loop'
              }
              className="me-14 sm:me-16 w-11 h-11 flex-shrink-0 rounded-[2px] border border-[#7BD5C2]/30 bg-[#061A17]/55 backdrop-blur-sm text-[#C6DCD5] hover:text-[#7BD5C2] hover:border-[#7BD5C2] transition flex items-center justify-center"
            >
              {bgPaused ? <Play className="w-3.5 h-3.5 fill-current ms-0.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
