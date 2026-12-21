import React from 'react';

export function NineArcRiseMark({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="OptimIQ Consultus Nine Arc Rise Mark"
    >
      <circle cx="60" cy="62" r="42" fill="none" stroke="#F4FBF9" strokeWidth="6.5" />
      <circle cx="60" cy="20" r="6.2" fill="#7BD5C2" stroke="#0C2E2A" strokeWidth="1.8" />
      <circle cx="87" cy="30" r="3.8" fill="#7BD5C2" />
      <circle cx="101" cy="55" r="3.8" fill="#7BD5C2" />
      <circle cx="96" cy="83" r="3.8" fill="#7BD5C2" />
      <circle cx="74" cy="101" r="3.8" fill="#7BD5C2" />
      <circle cx="46" cy="101" r="3.8" fill="#7BD5C2" />
      <circle cx="24" cy="83" r="3.8" fill="#7BD5C2" />
      <circle cx="19" cy="55" r="3.8" fill="#7BD5C2" />
      <circle cx="33" cy="30" r="3.8" fill="#7BD5C2" />
      <rect x="33" y="74" width="7.5" height="14" rx="3.75" fill="#2E8C77" />
      <rect x="44" y="66" width="7.5" height="24" rx="3.75" fill="#7BD5C2" />
      <rect x="55" y="56" width="7.5" height="35" rx="3.75" fill="#9FE7D6" />
      <rect x="66" y="45" width="7.5" height="45" rx="3.75" fill="#BDF0E3" />
      <rect x="77" y="34" width="7.5" height="53" rx="3.75" fill="#D8F8ED" />
    </svg>
  );
}

export function NineDotsTrail({ className = 'w-64 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 16" className={className} aria-hidden="true">
      <line x1="8" y1="8" x2="272" y2="8" stroke="#2E8C77" strokeOpacity="0.4" strokeWidth="1" />
      <circle cx="16" cy="8" r="3.5" fill="#7BD5C2" />
      <circle cx="48" cy="8" r="3.5" fill="#7BD5C2" opacity="0.85" />
      <circle cx="80" cy="8" r="3.5" fill="#9FE7D6" opacity="0.75" />
      <circle cx="112" cy="8" r="3.5" fill="#9FE7D6" opacity="0.65" />
      <circle cx="144" cy="8" r="3.5" fill="#BDF0E3" opacity="0.55" />
      <circle cx="176" cy="8" r="3.5" fill="#BDF0E3" opacity="0.45" />
      <circle cx="208" cy="8" r="3.5" fill="#D8F8ED" opacity="0.4" />
      <circle cx="240" cy="8" r="3.5" fill="#D8F8ED" opacity="0.35" />
      <circle cx="268" cy="8" r="3.5" fill="#7BD5C2" opacity="0.9" />
    </svg>
  );
}
