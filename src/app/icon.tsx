import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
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
          borderRadius: '14px',
          border: '3px solid #7BD5C2',
          color: '#F4FBF9',
          fontSize: '26px',
          fontWeight: 800,
          fontFamily: 'sans-serif',
        }}
      >
        IQ
      </div>
    ),
    { ...size }
  );
}
