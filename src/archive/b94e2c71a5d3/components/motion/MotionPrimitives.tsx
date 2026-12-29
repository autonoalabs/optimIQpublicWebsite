'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

/** Shared architectural easing curve (fast entry, calm precision settle). */
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Razor-thin scroll progress hairline anchored to the sticky header. */
export function ScrollProgressRule() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="h-[2px] w-full origin-left rtl:origin-right bg-[#7BD5C2]"
      style={{ scaleX }}
    />
  );
}

/** Kinetic word-by-word masked reveal — observes outer wrapper so translated words always trigger cleanly. */
export function WordReveal({
  text,
  className = '',
  delay = 0,
  stagger = 0.055,
  inViewOnly = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  inViewOnly?: boolean;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const prefersReduced = useReducedMotion();
  const words = text.split(' ').filter(Boolean);
  const shouldShow = !inViewOnly || inView;

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span ref={ref} className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom pb-[0.18em] -mb-[0.18em]">
          <motion.span
            className="inline-block"
            initial={{ y: '108%', opacity: 0.15 }}
            animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0.15 }}
            transition={{
              duration: 0.62,
              delay: shouldShow ? delay + idx * stagger : 0,
              ease: EASE_EDITORIAL,
            }}
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Subtle pointer-reactive radial mint spotlight across obsidian surfaces. */
export function AmbientSpotlight({
  className = '',
  size = 640,
  color = 'rgba(123, 213, 194, 0.11)',
}: {
  className?: string;
  size?: number;
  color?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(-9999);
  const y = useMotionValue(-9999);
  const smoothX = useSpring(x, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(y, { stiffness: 120, damping: 24, mass: 0.6 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const node = ref.current?.parentElement;
    if (!node) return;
    const onMove = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      x.set(e.clientX - rect.left - size / 2);
      y.set(e.clientY - rect.top - size / 2);
      setActive(true);
    };
    const onLeave = () => setActive(false);
    node.addEventListener('mousemove', onMove, { passive: true });
    node.addEventListener('mouseleave', onLeave);
    return () => {
      node.removeEventListener('mousemove', onMove);
      node.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, size, x, y]);

  if (prefersReduced) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
    >
      <motion.div
        className="absolute top-0 left-0 rounded-full will-change-transform transition-opacity duration-500"
        style={{
          width: size,
          height: size,
          x: smoothX,
          y: smoothY,
          opacity: active ? 1 : 0,
          background: `radial-gradient(circle, ${color} 0%, transparent 68%)`,
        }}
      />
    </div>
  );
}

/** Tactile spring-pulled wrapper for play buttons and high-craft interactive triggers. */
export function MagneticTrigger({
  children,
  className = '',
  strength = 0.28,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.5 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

/** Continuous scroll-velocity-reactive horizontal marquee (reverses smoothly on scroll-up). */
export function VelocityMarquee({
  children,
  baseVelocity = 18,
  isAr = false,
  className = '',
}: {
  children: React.ReactNode;
  baseVelocity?: number;
  isAr?: boolean;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 320 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 2.8], { clamp: false });
  const directionRef = useRef(1);
  const pausedRef = useRef(false);

  useAnimationFrame((_, delta) => {
    if (prefersReduced || pausedRef.current) return;
    const dt = Math.min(delta, 50) / 1000;
    const vFactor = velocityFactor.get();
    if (vFactor < -0.05) directionRef.current = -1;
    else if (vFactor > 0.05) directionRef.current = 1;

    const dirSign = isAr ? 1 : -1;
    let moveBy = dirSign * directionRef.current * (baseVelocity * 0.14) * dt;
    moveBy += dirSign * Math.sign(directionRef.current) * Math.min(Math.abs(vFactor), 3.5) * 2.2 * dt;

    let next = baseX.get() + moveBy;
    if (isAr) {
      if (next >= 50) next -= 50;
      if (next < 0) next += 50;
    } else {
      if (next <= -50) next += 50;
      if (next > 0) next -= 50;
    }
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      className={`overflow-hidden ${className}`}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
    >
      <motion.div
        style={prefersReduced ? undefined : { x }}
        className="flex w-max items-center will-change-transform"
      >
        <div className="flex items-center shrink-0">{children}</div>
        <div className="flex items-center shrink-0" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/** Scroll-triggered crisp tabular counter (e.g. 00 → 09). */
export function CountUpStat({
  target,
  padZero = true,
  className = '',
}: {
  target: number;
  padZero?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [val, setVal] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (!inView || prefersReduced) {
      if (prefersReduced) setVal(target);
      return;
    }
    let start: number | null = null;
    const duration = 900;
    let raf = 0;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min(1, (ts - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, prefersReduced, target]);

  const formatted = padZero ? String(val).padStart(2, '0') : String(val);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {formatted}
    </span>
  );
}

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** Architectural fade-and-rise reveal (GPU-composited only, never scales from 0). */
export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 22,
}: EditorialRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.68, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Sharp clip-path vertical reveal ideal for display headlines and media frames. */
export function MaskReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.25, y: 14 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Architectural 1px rule that draws itself along the reading axis on scroll. */
export function HairlineDraw({
  tone = 'light',
  className = '',
  delay = 0,
}: {
  tone?: 'light' | 'dark';
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.85, delay, ease: EASE_EDITORIAL }}
      className={`h-px w-full origin-left rtl:origin-right ${
        tone === 'dark' ? 'bg-[#7BD5C2]/25' : 'bg-[#C6D4CE]'
      } ${className}`}
    />
  );
}

/** Scroll-scrubbed image aperture opening smoothly with continuous parallax depth. */
export function ApertureImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[16/10]',
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.22, 1.12, 1.06]);
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.38],
    ['inset(7% 5% 7% 5%)', 'inset(0% 0% 0% 0%)']
  );

  return (
    <div ref={ref} className={`relative overflow-hidden bg-[#061A17] ${aspectClass} ${className}`}>
      <motion.div style={{ clipPath }} className="w-full h-full will-change-[clip-path]">
        <motion.img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          style={{ y, scale }}
          className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
        />
      </motion.div>
    </div>
  );
}

/** Subtle scroll-linked parallax frame for editorial photography. */
export function ParallaxFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[16/10]',
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden bg-[#0C2E2A] ${aspectClass} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        style={{ y, scale: 1.15 }}
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

/** Dynamic architectural SVG blueprint morphing between the 3 verification stages. */
export function ArchitecturalCheckGraphic({ activeIndex }: { activeIndex: 0 | 1 | 2 }) {
  return (
    <div className="relative w-56 h-56 sm:w-64 sm:h-64">
      <AnimatePresence mode="wait">
        {activeIndex === 0 && (
          <motion.svg
            key="check-0"
            viewBox="0 0 240 240"
            className="w-full h-full"
            initial={{ opacity: 0, scale: 0.94, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.04, rotate: 4 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            aria-hidden="true"
          >
            <line x1="120" y1="8" x2="120" y2="232" stroke="rgba(6,26,23,0.14)" strokeWidth="1" strokeDasharray="3 4" />
            <line x1="8" y1="120" x2="232" y2="120" stroke="rgba(6,26,23,0.14)" strokeWidth="1" strokeDasharray="3 4" />
            {[36, 64, 92].map((r, i) => (
              <motion.circle
                key={r}
                cx="120"
                cy="120"
                r={r}
                fill="none"
                stroke={i === 2 ? '#061A17' : 'rgba(46,140,119,0.45)'}
                strokeWidth={i === 2 ? '1.3' : '1'}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: EASE_EDITORIAL }}
              />
            ))}
            <motion.path
              d="M120 28 A92 92 0 0 1 200 166"
              fill="none"
              stroke="#2E8C77"
              strokeWidth="2.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: EASE_EDITORIAL }}
            />
            <circle cx="120" cy="28" r="4.5" fill="#061A17" />
            <circle cx="200" cy="166" r="5" fill="#2E8C77" />
            <circle cx="120" cy="120" r="3.5" fill="#7BD5C2" stroke="#061A17" strokeWidth="1.5" />
          </motion.svg>
        )}

        {activeIndex === 1 && (
          <motion.svg
            key="check-1"
            viewBox="0 0 240 240"
            className="w-full h-full"
            initial={{ opacity: 0, scale: 0.94, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.04, rotate: 4 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            aria-hidden="true"
          >
            <line x1="120" y1="24" x2="120" y2="216" stroke="#061A17" strokeWidth="1.2" />
            <motion.line
              x1="34"
              y1="96"
              x2="206"
              y2="96"
              stroke="#061A17"
              strokeWidth="1.5"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
              style={{ transformOrigin: '120px 96px' }}
            />
            <motion.path
              d="M34 96 A86 86 0 0 1 206 96"
              fill="none"
              stroke="rgba(46,140,119,0.5)"
              strokeWidth="1.2"
              strokeDasharray="3 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
            />
            <motion.rect
              x="44"
              y="124"
              width="44"
              height="60"
              fill="none"
              stroke="#2E8C77"
              strokeWidth="1.4"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.55, delay: 0.15, ease: EASE_EDITORIAL }}
              style={{ transformOrigin: '66px 184px' }}
            />
            <motion.rect
              x="152"
              y="112"
              width="44"
              height="72"
              fill="#061A17"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.55, delay: 0.25, ease: EASE_EDITORIAL }}
              style={{ transformOrigin: '174px 184px' }}
            />
            <circle cx="120" cy="96" r="6" fill="#7BD5C2" stroke="#061A17" strokeWidth="1.5" />
          </motion.svg>
        )}

        {activeIndex === 2 && (
          <motion.svg
            key="check-2"
            viewBox="0 0 240 240"
            className="w-full h-full"
            initial={{ opacity: 0, scale: 0.94, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.04, rotate: 4 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            aria-hidden="true"
          >
            <motion.polygon
              points="120,38 202,182 38,182"
              fill="none"
              stroke="#061A17"
              strokeWidth="1.3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
            />
            <motion.line
              x1="120"
              y1="38"
              x2="120"
              y2="132"
              stroke="#2E8C77"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.2, ease: EASE_EDITORIAL }}
            />
            <motion.line
              x1="38"
              y1="182"
              x2="120"
              y2="132"
              stroke="#2E8C77"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE_EDITORIAL }}
            />
            <motion.line
              x1="202"
              y1="182"
              x2="120"
              y2="132"
              stroke="#2E8C77"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.4, ease: EASE_EDITORIAL }}
            />
            {[
              [120, 38],
              [202, 182],
              [38, 182],
            ].map(([cx, cy], idx) => (
              <motion.circle
                key={idx}
                cx={cx}
                cy={cy}
                r="7"
                fill="#F5F7F5"
                stroke="#061A17"
                strokeWidth="1.8"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 0.25 + idx * 0.1, ease: EASE_EDITORIAL }}
                style={{ transformOrigin: `${cx}px ${cy}px` }}
              />
            ))}
            <motion.circle
              cx="120"
              cy="132"
              r="14"
              fill="#061A17"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45, ease: EASE_EDITORIAL }}
              style={{ transformOrigin: '120px 132px' }}
            />
            <circle cx="120" cy="132" r="4.5" fill="#7BD5C2" />
          </motion.svg>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Minimal geometric vector plate for the Consultants door (replaces dated pantry photo). */
export function MeridianVectorPlate({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative w-full h-full bg-[#061A17] overflow-hidden flex items-center justify-center ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(123,213,194,0.18) 0%, transparent 58%), linear-gradient(145deg, #061A17 0%, #0C2E2A 100%)',
        }}
      />
      <svg
        viewBox="0 0 360 270"
        className="relative z-10 w-[82%] h-[82%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-hover:rotate-[2deg]"
        aria-hidden="true"
      >
        <line x1="180" y1="8" x2="180" y2="262" stroke="rgba(123,213,194,0.18)" strokeWidth="1" strokeDasharray="3 5" />
        <line x1="20" y1="135" x2="340" y2="135" stroke="rgba(123,213,194,0.18)" strokeWidth="1" strokeDasharray="3 5" />
        <circle cx="180" cy="135" r="96" fill="none" stroke="rgba(245,247,245,0.22)" strokeWidth="1" />
        <circle cx="180" cy="135" r="70" fill="none" stroke="rgba(123,213,194,0.35)" strokeWidth="1" strokeDasharray="4 6" />
        <ellipse cx="180" cy="135" rx="96" ry="38" fill="none" stroke="rgba(123,213,194,0.4)" strokeWidth="1.1" transform="rotate(-18 180 135)" />
        <rect x="132" y="150" width="14" height="32" fill="#2E8C77" />
        <rect x="152" y="134" width="14" height="48" fill="#4AA892" />
        <rect x="172" y="114" width="14" height="68" fill="#7BD5C2" />
        <rect x="192" y="96" width="14" height="86" fill="#9FE7D6" />
        <rect x="212" y="76" width="14" height="106" fill="#D8F8ED" />
        <circle cx="180" cy="39" r="4.5" fill="#7BD5C2" />
        <circle cx="276" cy="135" r="3.5" fill="#F5F7F5" />
        <circle cx="84" cy="135" r="3.5" fill="#7BD5C2" opacity="0.6" />
      </svg>
    </div>
  );
}

/** Precision animated SVG blueprint of the Nine Arc Rise emblem drawing itself on scroll. */
export function NineArcBlueprint({ className = 'w-64 h-64' }: { className?: string }) {
  const ref = useRef<SVGSVGElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  const dots = [
    [120, 32],
    [176, 52],
    [206, 102],
    [196, 160],
    [152, 198],
    [88, 198],
    [44, 160],
    [34, 102],
    [64, 52],
  ];

  const bars = [
    { x: 64, y: 144, h: 30, fill: '#2E8C77' },
    { x: 87, y: 126, h: 48, fill: '#4AA892' },
    { x: 110, y: 104, h: 70, fill: '#7BD5C2' },
    { x: 133, y: 82, h: 92, fill: '#9FE7D6' },
    { x: 156, y: 58, h: 116, fill: '#D8F8ED' },
  ];

  return (
    <svg
      ref={ref}
      viewBox="0 0 240 240"
      className={className}
      role="img"
      aria-label="OptimIQ Nine Arc Rise Architectural Diagram"
    >
      <motion.line
        x1="120"
        y1="4"
        x2="120"
        y2="236"
        stroke="rgba(123,213,194,0.14)"
        strokeWidth="1"
        strokeDasharray="3 4"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : {}}
        transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
      />
      <motion.line
        x1="4"
        y1="120"
        x2="236"
        y2="120"
        stroke="rgba(123,213,194,0.14)"
        strokeWidth="1"
        strokeDasharray="3 4"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : {}}
        transition={{ duration: 0.9, delay: 0.1, ease: EASE_EDITORIAL }}
      />
      <motion.circle
        cx="120"
        cy="120"
        r="88"
        fill="none"
        stroke="rgba(245,247,245,0.28)"
        strokeWidth="1.2"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : {}}
        transition={{ duration: 1.25, delay: 0.15, ease: EASE_EDITORIAL }}
      />
      <motion.circle
        cx="120"
        cy="120"
        r="70"
        fill="none"
        stroke="rgba(123,213,194,0.18)"
        strokeWidth="1"
        strokeDasharray="2 5"
        initial={{ pathLength: 0, rotate: -90 }}
        animate={inView ? { pathLength: 1, rotate: 0 } : {}}
        transition={{ duration: 1.4, delay: 0.25, ease: EASE_EDITORIAL }}
        style={{ transformOrigin: '120px 120px' }}
      />
      {bars.map((bar, i) => (
        <motion.rect
          key={bar.x}
          x={bar.x}
          y={bar.y}
          width="16"
          height={bar.h}
          rx="1"
          fill={bar.fill}
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{
            duration: 0.65,
            delay: 0.35 + i * 0.08,
            ease: EASE_EDITORIAL,
          }}
          style={{ transformOrigin: `${bar.x + 8}px ${bar.y + bar.h}px` }}
        />
      ))}
      {dots.map(([cx, cy], i) => (
        <motion.circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={i === 0 ? 6 : 4}
          fill={i === 0 ? '#7BD5C2' : '#061A17'}
          stroke="#7BD5C2"
          strokeWidth="1.5"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{
            duration: 0.4,
            delay: 0.55 + i * 0.05,
            ease: EASE_EDITORIAL,
          }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
      ))}
    </svg>
  );
}

/** Smoothly crossfades updated formatted metric values (for calculator readouts). */
export function AnimatedValue({
  value,
  className = '',
}: {
  value: string;
  className?: string;
}) {
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0.35, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
      className={`inline-block tabular-nums ${className}`}
    >
      {value}
    </motion.span>
  );
}
