import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'OptimIQ Consultus — Proven, Not Polished | Global Advisory & Executive Network';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #0C2E2A 0%, #123B34 55%, #144D43 100%)',
          color: '#F4FBF9',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '999px',
              border: '4px solid #F4FBF9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#123B34',
              color: '#7BD5C2',
              fontSize: '28px',
              fontWeight: 800,
            }}
          >
            IQ
          </div>
          <div style={{ fontSize: '34px', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Optim<span style={{ color: '#7BD5C2' }}>IQ</span> Consultus
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '960px' }}>
          <div
            style={{
              fontSize: '18px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#7BD5C2',
              fontWeight: 700,
            }}
          >
            PROVEN, NOT POLISHED
          </div>
          <div style={{ fontSize: '58px', fontWeight: 700, lineHeight: 1.12, color: '#F4FBF9' }}>
            The Right Expert. Already Checked. Ready for Your Project.
          </div>
          <div style={{ fontSize: '24px', color: '#DFEFEA', lineHeight: 1.4 }}>
            Connecting GCC &amp; global organizations with pre-evaluated consultants, strategic advisors, project managers, and boutique consulting firms.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(123, 213, 194, 0.35)',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#9FE7D6',
          }}
        >
          <span>India · UAE · Saudi Arabia · Global</span>
          <span style={{ color: '#7BD5C2', fontWeight: 700 }}>optimiqconsultus.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
