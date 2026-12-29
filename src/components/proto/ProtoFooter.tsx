'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';
import { SITE_CONFIG } from '@/config/siteConfig';
import { useProtoUi } from './ProtoContext';

export function ProtoFooter() {
  const { isAr } = useLanguage();
  const membersLoginUrl = useMembersPortalLoginUrl();
  const { openGuide } = useProtoUi();

  return (
    <footer className="p-ft">
      <div className="wrap">
        <div className="fg">
          <div>
            <Link className="brand" href="/" style={{ color: 'var(--pa)' }}>
              <img src="/prototype/logo.png" alt="OptimIQ Consultus" width={36} height={36} loading="lazy" decoding="async" />
              <span>
                Optim<b>IQ</b> Consultus
              </span>
            </Link>
            <p className="tag" style={{ color: 'var(--ml)', margin: '14px 0 10px' }}>
              {isAr
                ? 'خبرة عالمية · تأثير مترابط · نتائج مُحسَّنة'
                : 'Global Expertise · Connected Impact · Optimized Results'}
            </p>
            <p>
              {isAr
                ? 'شبكة استشارية عالمية تربط المؤسسات في الخليج والعالم بمستشارين وخبراء استراتيجيين ومديري مشاريع وشركات متخصصة موثّقين.'
                : 'A global advisory network connecting GCC and international organizations with verified consultants, strategic advisors, project managers and boutique firms.'}
            </p>
          </div>
          <div>
            <h4>{isAr ? 'المسارات' : 'Pathways'}</h4>
            <ul>
              <li>
                <Link href="/for-clients">{isAr ? 'للعملاء' : 'For Clients'}</Link>
              </li>
              <li>
                <Link href="/for-consultants">{isAr ? 'للمستشارين' : 'For Consultants'}</Link>
              </li>
              <li>
                <Link href="/for-consulting-firms">{isAr ? 'لشركات الاستشارات' : 'For Consulting Firms'}</Link>
              </li>
              <li>
                <Link href="/certified">{isAr ? 'اعتماد OptimIQ' : 'OptimIQ Certified'}</Link>
              </li>
              <li>
                <Link href="/calculators">{isAr ? 'حاسبات القيمة' : 'Value Calculators'}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>{isAr ? 'الشركة' : 'Company'}</h4>
            <ul>
              <li>
                <Link href="/about">{isAr ? 'عن OptimIQ' : 'About OptimIQ'}</Link>
              </li>
              <li>
                <Link href="/contact">{isAr ? 'تواصل معنا' : 'Contact'}</Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openGuide('client')}
                  style={{
                    background: 'none',
                    border: 0,
                    padding: 0,
                    color: 'inherit',
                    font: 'inherit',
                    cursor: 'pointer',
                  }}
                >
                  {isAr ? 'المذكرات والأدلة' : 'Concept Notes'}
                </button>
              </li>
              <li>
                <a href={membersLoginUrl}>{isAr ? 'دخول الأعضاء' : 'Members Login'}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>{isAr ? 'التواصل' : 'Contact'}</h4>
            <ul>
              <li>
                <a href={`mailto:${SITE_CONFIG.clientsEmail}`} dir="ltr">
                  {SITE_CONFIG.clientsEmail}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.professionalsEmail}`} dir="ltr">
                  {SITE_CONFIG.professionalsEmail}
                </a>
              </li>
              <li>{isAr ? SITE_CONFIG.regionsAr : SITE_CONFIG.regionsEn}</li>
            </ul>
          </div>
        </div>
        <div className="fb">
          <span>
            © 2026 OptimIQ Consultus. {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'} ·{' '}
            <Link href="/privacy">{isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}</Link> ·{' '}
            <Link href="/terms">{isAr ? 'الشروط والأحكام' : 'Terms'}</Link>
          </span>
          <b>{isAr ? SITE_CONFIG.brandLineAr : SITE_CONFIG.brandLineEn}</b>
        </div>
      </div>
    </footer>
  );
}
