import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'OptimIQ Consultus — Global Expertise | Connected Impact | Optimized Results';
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
          <svg viewBox="0 0 120 120" width="64" height="64">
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
          <div style={{ display: 'flex', alignItems: 'center', fontSize: '34px', fontWeight: 700, letterSpacing: '-0.02em' }}>
            <span>Optim</span><span style={{ color: '#7BD5C2' }}>IQ</span><span style={{ marginLeft: '10px' }}>Consultus</span>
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
            GLOBAL EXPERTISE | CONNECTED IMPACT | OPTIMIZED RESULTS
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
