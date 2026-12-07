import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0C2E2A',
          borderRadius: '36px',
        }}
      >
        <svg viewBox="0 0 120 120" width="150" height="150">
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
      </div>
    ),
    { ...size }
  );
}
