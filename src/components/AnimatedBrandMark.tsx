'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from '@/components/motion/MotionPrimitives';

/**
 * Header-scale animated Nine Arc Rise emblem without perimeter dots —
 * plain solid outer circle line + subtle crosshair axes + 5 rising bars.
 * Draws on mount and replays periodically while respecting prefers-reduced-motion.
 */
export function AnimatedNineArcMark({
  className = 'w-full h-full',
  intervalMs = 9000,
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

  const bars = [
    { x: 64, y: 144, h: 30, fill: '#2E8C77' },
    { x: 87, y: 126, h: 48, fill: '#4AA892' },
    { x: 110, y: 104, h: 70, fill: '#7BD5C2' },
    { x: 133, y: 82, h: 92, fill: '#9FE7D6' },
    { x: 156, y: 58, h: 116, fill: '#D8F8ED' },
  ];

  if (prefersReducedMotion) {
    return (
      <svg
        viewBox="0 0 240 240"
        className={className}
        role="img"
        aria-label="OptimIQ Consultus Nine Arc Rise Mark"
      >
        <line x1="120" y1="22" x2="120" y2="218" stroke="rgba(123,213,194,0.18)" strokeWidth="2.5" />
        <line x1="22" y1="120" x2="218" y2="120" stroke="rgba(123,213,194,0.18)" strokeWidth="2.5" />
        <circle cx="120" cy="120" r="88" fill="none" stroke="#F5F7F5" strokeWidth="7" strokeOpacity="0.92" />
        {bars.map((bar) => (
          <rect key={bar.x} x={bar.x} y={bar.y} width="16" height={bar.h} rx="1.5" fill={bar.fill} />
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role="img"
      aria-label="OptimIQ Consultus Nine Arc Rise Mark"
    >
      <g key={cycle}>
        <motion.line
          x1="120"
          y1="22"
          x2="120"
          y2="218"
          stroke="rgba(123,213,194,0.2)"
          strokeWidth="2.5"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
        />
        <motion.line
          x1="22"
          y1="120"
          x2="218"
          y2="120"
          stroke="rgba(123,213,194,0.2)"
          strokeWidth="2.5"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.08, ease: EASE_EDITORIAL }}
        />
        <motion.circle
          cx="120"
          cy="120"
          r="88"
          fill="none"
          stroke="#F5F7F5"
          strokeWidth="7"
          strokeOpacity="0.92"
          initial={{ pathLength: 0, rotate: -90 }}
          animate={{ pathLength: 1, rotate: -90 }}
          transition={{ duration: 1.15, delay: 0.14, ease: EASE_EDITORIAL }}
          style={{ transformOrigin: '120px 120px' }}
        />
        {bars.map((bar, i) => (
          <motion.rect
            key={bar.x}
            x={bar.x}
            y={bar.y}
            width="16"
            height={bar.h}
            rx="1.5"
            fill={bar.fill}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{
              duration: 0.62,
              delay: 0.34 + i * 0.08,
              ease: EASE_EDITORIAL,
            }}
            style={{ transformOrigin: `${bar.x + 8}px ${bar.y + bar.h}px` }}
          />
        ))}
      </g>
    </svg>
  );
}
