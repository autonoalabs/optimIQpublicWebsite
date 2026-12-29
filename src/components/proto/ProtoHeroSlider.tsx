'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export interface ProtoSlide {
  tab: string;
  eye: string;
  h: string;
  p: string;
  cta: string;
  href?: string;
  onCtaClick?: () => void;
}

export function ProtoHeroSlider({
  slides,
  loopSrc = '/prototype/loop.mp4',
  posterSrc = '/prototype/poster.jpg',
}: {
  slides: ProtoSlide[];
  loopSrc?: string;
  posterSrc?: string;
}) {
  const { isAr } = useLanguage();
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = (idx: number) => {
    const next = (idx + slides.length) % slides.length;
    setCur(next);
    const track = trackRef.current;
    if (track) {
      const sign = isAr ? -1 : 1;
      const stride = track.clientWidth + 24;
      track.scrollTo({ left: sign * next * stride, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || paused || slides.length <= 1) return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setCur((prev) => {
          const next = (prev + 1) % slides.length;
          const track = trackRef.current;
          if (track) {
            const sign = document.documentElement.dir === 'rtl' ? -1 : 1;
            const stride = track.clientWidth + 24;
            track.scrollTo({ left: sign * next * stride, behavior: 'smooth' });
          }
          return next;
        });
      }
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  useEffect(() => {
    const onResize = () => {
      const track = trackRef.current;
      if (!track) return;
      const sign = document.documentElement.dir === 'rtl' ? -1 : 1;
      const stride = track.clientWidth + 24;
      track.scrollTo({ left: sign * cur * stride, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [cur]);

  const handleScroll = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      const track = trackRef.current;
      if (!track) return;
      const stride = Math.max(1, track.clientWidth + 24);
      const i = Math.round(Math.abs(track.scrollLeft) / stride);
      setCur(Math.min(slides.length - 1, Math.max(0, i)));
    }, 90);
  };

  return (
    <section
      className="hero"
      aria-label={isAr ? 'مقدمة' : 'Introduction'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div className="wrap hg">
        <div
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(cur + (isAr ? -1 : 1));
            if (e.key === 'ArrowLeft') go(cur + (isAr ? 1 : -1));
          }}
        >
          <div className="tabs" role="tablist">
            {slides.map((s, i) => (
              <button
                key={s.tab}
                type="button"
                role="tab"
                aria-selected={cur === i}
                onClick={() => go(i)}
              >
                {s.tab}
              </button>
            ))}
          </div>

          <div
            ref={trackRef}
            className="track"
            aria-live="polite"
            onScroll={handleScroll}
          >
            {slides.map((s, i) => (
              <div key={s.tab} className="slide" role="tabpanel" aria-label={s.tab}>
                <p className="eye">{s.eye}</p>
                {i === 0 ? <h1>{s.h}</h1> : <h2>{s.h}</h2>}
                <p>{s.p}</p>
                {s.onCtaClick ? (
                  <button type="button" className="btn mint" onClick={s.onCtaClick}>
                    {s.cta}
                  </button>
                ) : (
                  <Link className="btn mint" href={s.href || '#'}>
                    {s.cta}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="ctl">
            <button
              type="button"
              aria-label={isAr ? 'الشريحة السابقة' : 'Previous slide'}
              onClick={() => go(cur - 1)}
            >
              {isAr ? '→' : '←'}
            </button>
            <button
              type="button"
              aria-label={isAr ? 'الشريحة التالية' : 'Next slide'}
              onClick={() => go(cur + 1)}
            >
              {isAr ? '←' : '→'}
            </button>
          </div>
        </div>

        <div className="reel">
          <video
            src={loopSrc}
            poster={posterSrc}
            preload="metadata"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          <img className="still" src={posterSrc} alt="" width={1280} height={720} decoding="async" />
        </div>
      </div>
    </section>
  );
}
