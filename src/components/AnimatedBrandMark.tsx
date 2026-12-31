'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from '@/components/motion/MotionPrimitives';
import { NINE_ARC_BARS, NINE_ARC_DOTS } from '@/components/BrandMark';

/**
 * Exact Brand Kit animated Nine Arc Rise primary mark:
 * Paper #F4FBF9 ring + 9 Mint #7BD5C2 dots (crown dot bordered in Deep Teal #0C2E2A)
 * + 5 pill-rounded rising arc bars (#2E8C77 -> #D8F8ED).
 * Preserves exact brand geometry and colours while replaying a quiet entrance on an interval.
 */
export function AnimatedNineArcMark({
  className = 'w-full h-full',
  intervalMs = 9500,
}: {
  className?: string;
  intervalMs?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setCycle((c) => c + 1);
      }
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, intervalMs]);

  if (prefersReducedMotion) {
    return (
      <svg
        viewBox="0 0 120 120"
        className={className}
        role="img"
        aria-label="OptimIQ Consultus Nine Arc Rise Mark"
      >
        <circle cx="60" cy="60" r="42" fill="none" stroke="#F4FBF9" strokeWidth="7.2" />
        {NINE_ARC_BARS.map((bar) => (
          <rect
            key={bar.x}
            x={bar.x}
            y={bar.y}
            width={bar.w}
            height={bar.h}
            rx={bar.w / 2}
            fill={bar.dark}
          />
        ))}
        {NINE_ARC_DOTS.map((dot, i) => (
          <circle
            key={i}
            cx={dot.cx}
            cy={dot.cy}
            r={dot.isCrown ? 6.2 : 3.6}
            fill="#7BD5C2"
            stroke={dot.isCrown ? '#0C2E2A' : undefined}
            strokeWidth={dot.isCrown ? 2.4 : undefined}
          />
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="OptimIQ Consultus Nine Arc Rise Mark"
    >
      <g key={cycle}>
        <motion.circle
          cx="60"
          cy="60"
          r="42"
          fill="none"
          stroke="#F4FBF9"
          strokeWidth="7.2"
          initial={{ pathLength: 0, rotate: -90 }}
          animate={{ pathLength: 1, rotate: -90 }}
          transition={{ duration: 1.05, ease: EASE_EDITORIAL }}
          style={{ transformOrigin: '60px 60px' }}
        />
        {NINE_ARC_BARS.map((bar, i) => (
          <motion.rect
            key={bar.x}
            x={bar.x}
            y={bar.y}
            width={bar.w}
            height={bar.h}
            rx={bar.w / 2}
            fill={bar.dark}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{
              duration: 0.56,
              delay: 0.28 + i * 0.075,
              ease: EASE_EDITORIAL,
            }}
            style={{ transformOrigin: `${bar.x + bar.w / 2}px ${bar.y + bar.h}px` }}
          />
        ))}
        {NINE_ARC_DOTS.map((dot, i) => (
          <motion.circle
            key={i}
            cx={dot.cx}
            cy={dot.cy}
            r={dot.isCrown ? 6.2 : 3.6}
            fill="#7BD5C2"
            stroke={dot.isCrown ? '#0C2E2A' : undefined}
            strokeWidth={dot.isCrown ? 2.4 : undefined}
            initial={{ opacity: 0, scale: 0.55 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.34,
              delay: 0.52 + i * 0.045,
              ease: EASE_EDITORIAL,
            }}
            style={{ transformOrigin: `${dot.cx}px ${dot.cy}px` }}
          />
        ))}
      </g>
    </svg>
  );
}
