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
  url: SITE_URL,
  slogan: 'Proven, Not Polished.',
  description:
    'Global advisory network connecting GCC and international organizations with verified consultants, strategic advisors, project managers and boutique consulting firms.',
  areaServed: ['SA', 'AE', 'IN', 'GB', 'US'],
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
  inLanguage: ['en', 'ar'],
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
