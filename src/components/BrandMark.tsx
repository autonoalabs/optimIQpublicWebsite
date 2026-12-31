import React from 'react';

export const BRAND_TAGLINE_EN = 'Global Expertise | Connected Impact | Optimized Results.';
export const BRAND_TAGLINE_AR = 'خبرة عالمية | تأثير مترابط | نتائج مُحسَّنة.';

/**
 * Exact 9-dot ring coordinates on r = 42 centered at (60, 60).
 * Index 0 is the larger crown dot at 12 o'clock.
 */
export const NINE_ARC_DOTS: Array<{ cx: number; cy: number; isCrown?: boolean }> = [
  { cx: 60, cy: 18, isCrown: true },
  { cx: 87, cy: 27.8 },
  { cx: 101.4, cy: 52.7 },
  { cx: 96.4, cy: 81 },
  { cx: 74.4, cy: 99.5 },
  { cx: 45.6, cy: 99.5 },
  { cx: 23.6, cy: 81 },
  { cx: 18.6, cy: 52.7 },
  { cx: 33, cy: 27.8 },
];

/**
 * Exact 5 pill-rounded rising bars nestled in the inner arc bowl,
 * matching OptimIQ Consultus Brand Kit (Nine Arc Rise, pages 1–9).
 */
export const NINE_ARC_BARS = [
  { x: 34.4, y: 69, w: 8.6, h: 14, dark: '#2E8C77', light: '#0C2E2A' },
  { x: 45.1, y: 60, w: 8.6, h: 28, dark: '#7BD5C2', light: '#123B34' },
  { x: 55.8, y: 51, w: 8.6, h: 39, dark: '#9FE7D6', light: '#144D43' },
  { x: 66.5, y: 42, w: 8.6, h: 46, dark: '#BDF0E3', light: '#1E6C5D' },
  { x: 77.2, y: 34, w: 8.6, h: 48, dark: '#D8F8ED', light: '#2E8C77' },
];

export function NineArcRiseMark({
  className = 'w-12 h-12',
  variant = 'dark',
}: {
  className?: string;
  variant?: 'dark' | 'light';
}) {
  const isLight = variant === 'light';
  const ringStroke = isLight ? '#0C2E2A' : '#F4FBF9';
  const dotFill = isLight ? '#2E8C77' : '#7BD5C2';
  const crownStroke = isLight ? '#F4FBF9' : '#0C2E2A';

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="OptimIQ Consultus Nine Arc Rise Mark"
    >
      <circle cx="60" cy="60" r="42" fill="none" stroke={ringStroke} strokeWidth="7.2" />
      {NINE_ARC_BARS.map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={bar.y}
          width={bar.w}
          height={bar.h}
          rx={bar.w / 2}
          fill={isLight ? bar.light : bar.dark}
          stroke={isLight ? '#F4FBF9' : undefined}
          strokeWidth={isLight ? 1.1 : undefined}
        />
      ))}
      {NINE_ARC_DOTS.map((dot, i) => (
        <circle
          key={i}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.isCrown ? 6.2 : 3.6}
          fill={dotFill}
          stroke={dot.isCrown ? crownStroke : undefined}
          strokeWidth={dot.isCrown ? 2.4 : undefined}
        />
      ))}
    </svg>
  );
}

/**
 * Exact Brand Kit upright serif wordmark:
 * "Optim" (Paper #F4FBF9 / Deep Teal #0C2E2A) + "IQ" (Mint #7BD5C2 / Teal #2E8C77, upright) + " Consultus".
 */
export function BrandWordmark({
  className = '',
  variant = 'dark',
}: {
  className?: string;
  variant?: 'dark' | 'light';
}) {
  const mainColor = variant === 'light' ? 'text-[#0C2E2A]' : 'text-[#F4FBF9]';
  const accentColor = variant === 'light' ? 'text-[#2E8C77]' : 'text-[#7BD5C2]';

  return (
    <span
      dir="ltr"
      className={`serif-brand tracking-[-0.02em] font-normal not-italic ${className}`}
    >
      <span className={mainColor}>Optim</span>
      <span className={`${accentColor} not-italic font-normal`}>IQ</span>
      <span className={mainColor}> Consultus</span>
    </span>
  );
}

/** Exact Brand Kit tagline preserving serif typography, pipe separators, and trailing period. */
export function BrandTagline({
  isAr = false,
  variant = 'dark',
  className = '',
}: {
  isAr?: boolean;
  variant?: 'dark' | 'light';
  className?: string;
}) {
  const color = variant === 'light' ? 'text-[#2E8C77]' : 'text-[#7BD5C2]/90';
  return (
    <span
      className={`${isAr ? '' : 'serif-brand tracking-[0.06em]'} font-normal not-italic ${color} ${className}`}
    >
      {isAr ? BRAND_TAGLINE_AR : BRAND_TAGLINE_EN}
    </span>
  );
}

export function NineDotsTrail({ className = 'w-64 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 16" className={className} aria-hidden="true">
      <line x1="8" y1="8" x2="272" y2="8" stroke="#7BD5C2" strokeOpacity="0.28" strokeWidth="1" />
      <circle cx="16" cy="8" r="3" fill="#7BD5C2" />
      <circle cx="48" cy="8" r="2.5" fill="#7BD5C2" opacity="0.82" />
      <circle cx="80" cy="8" r="2.5" fill="#9FE7D6" opacity="0.72" />
      <circle cx="112" cy="8" r="2.5" fill="#9FE7D6" opacity="0.62" />
      <circle cx="144" cy="8" r="2.5" fill="#BDF0E3" opacity="0.52" />
      <circle cx="176" cy="8" r="2.5" fill="#BDF0E3" opacity="0.44" />
      <circle cx="208" cy="8" r="2.5" fill="#D8F8ED" opacity="0.38" />
      <circle cx="240" cy="8" r="2.5" fill="#D8F8ED" opacity="0.32" />
      <circle cx="268" cy="8" r="3" fill="#7BD5C2" opacity="0.9" />
    </svg>
  );
}
