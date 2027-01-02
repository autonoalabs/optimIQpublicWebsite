import { MotionProvider } from '@/components/motion/MotionPrimitives';
import { ProtoUiProvider } from '@/components/proto/ProtoContext';
import { ProtoHeader } from '@/components/proto/ProtoHeader';
import { ProtoFooter } from '@/components/proto/ProtoFooter';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL } from '@/lib/seo';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'OptimIQ Consultus',
  legalName: 'OptimIQ Consultus',
  url: SITE_URL,
  logo: `${SITE_URL}/icon`,
  slogan: 'Proven, Not Polished.',
  description:
    'Global advisory network connecting GCC and international organisations with verified consultants, strategic advisors, project managers and boutique consulting firms.',
  areaServed: [
    { '@type': 'Country', name: 'Saudi Arabia' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'Country', name: 'India' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'United States' },
  ],
  knowsAbout: [
    'Strategy & Corporate Transformation',
    'Digital Transformation & AI Advisory',
    'PMO & Programme Delivery',
    'Finance & Capital Advisory',
    'Supply Chain & Operations',
    'Human Capital & Organisational Design',
    'Risk, Governance & Compliance',
    'Commercial Excellence & Growth',
    'Public Sector & National Vision Delivery',
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      email: 'solutions@optimiqconsultus.com',
      telephone: '+91-9168772020',
      contactType: 'sales',
      availableLanguage: ['English', 'Arabic'],
    },
    {
      '@type': 'ContactPoint',
      email: 'joinus@optimiqconsultus.com',
      contactType: 'recruitment',
      availableLanguage: ['English', 'Arabic'],
    },
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'OptimIQ Consultus',
  url: SITE_URL,
  inLanguage: ['en-GB', 'ar'],
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <div className="min-h-screen flex flex-col">
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <ProtoUiProvider>
          <ProtoHeader />
          <main id="app-main" className="flex-grow relative z-0">
            {children}
          </main>
          <ProtoFooter />
        </ProtoUiProvider>
      </div>
    </MotionProvider>
  );
}
