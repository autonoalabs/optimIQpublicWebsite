import React from 'react';

export function NineArcRiseMark({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="OptimIQ Consultus Nine Arc Rise Mark"
    >
      <circle cx="60" cy="62" r="42" fill="none" stroke="#F5F7F5" strokeWidth="4.5" />
      <circle cx="60" cy="20" r="6" fill="#7BD5C2" stroke="#061A17" strokeWidth="2" />
      <circle cx="87" cy="30" r="3.4" fill="#7BD5C2" />
      <circle cx="101" cy="55" r="3.4" fill="#7BD5C2" />
      <circle cx="96" cy="83" r="3.4" fill="#7BD5C2" />
      <circle cx="74" cy="101" r="3.4" fill="#7BD5C2" />
      <circle cx="46" cy="101" r="3.4" fill="#7BD5C2" />
      <circle cx="24" cy="83" r="3.4" fill="#7BD5C2" />
      <circle cx="19" cy="55" r="3.4" fill="#7BD5C2" />
      <circle cx="33" cy="30" r="3.4" fill="#7BD5C2" />
      <rect x="34" y="74" width="7" height="14" rx="1" fill="#2E8C77" />
      <rect x="45" y="66" width="7" height="22" rx="1" fill="#4AA892" />
      <rect x="56" y="56" width="7" height="32" rx="1" fill="#7BD5C2" />
      <rect x="67" y="45" width="7" height="43" rx="1" fill="#9FE7D6" />
      <rect x="78" y="34" width="7" height="54" rx="1" fill="#D8F8ED" />
    </svg>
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
