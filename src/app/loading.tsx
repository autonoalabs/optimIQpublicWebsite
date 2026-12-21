import React from 'react';

export default function Loading() {
  return (
    <div
      className="min-h-[60vh] surface-paper flex flex-col items-center justify-center px-4 py-20"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="relative w-14 h-14 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-4 border-[#DFEFEA]" />
        <div className="absolute inset-0 rounded-full border-4 border-t-[#2E8C77] border-r-[#7BD5C2] border-b-transparent border-l-transparent animate-spin" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#0C2E2A]" />
      </div>
      <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#1E6C5D]">
        OptimIQ Consultus
      </p>
    </div>
  );
}
