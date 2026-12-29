'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';
import { useProtoUi } from './ProtoContext';

const NAV_ITEMS = [
  { href: '/for-clients', en: 'For Clients', ar: 'للعملاء' },
  { href: '/for-consultants', en: 'For Consultants', ar: 'للمستشارين' },
  { href: '/for-consulting-firms', en: 'For Consulting Firms', ar: 'لشركات الاستشارات' },
  { href: '/certified', en: 'OptimIQ Certified', ar: 'اعتماد OptimIQ' },
  { href: '/calculators', en: 'Calculators', ar: 'الحاسبات' },
  { href: '/about', en: 'About', ar: 'عن المنصة' },
  { href: '/contact', en: 'Contact', ar: 'تواصل معنا' },
];

export function ProtoHeader() {
  const pathname = usePathname();
  const { isAr, toggleLang } = useLanguage();
  const membersLoginUrl = useMembersPortalLoginUrl();
  const { openBooking } = useProtoUi();
  const [menuOpen, setMenuOpen] = useState(false);
  const [pathOpen, setPathOpen] = useState(false);
  const panelWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMenuOpen(false);
    setPathOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!pathOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPathOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (panelWrapRef.current && !panelWrapRef.current.contains(e.target as Node)) {
        setPathOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClick);
    };
  }, [pathOpen]);

  return (
    <header id="top" className={`p-hd${menuOpen ? ' open' : ''}`}>
      <div className="wrap hd">
        <Link className="brand" href="/">
          <img src="/prototype/logo.png" alt="OptimIQ Consultus" width={36} height={36} decoding="async" />
          <span>
            Optim<b>IQ</b> Consultus
          </span>
        </Link>

        <nav id="nav" className="p-nav" aria-label={isAr ? 'التنقل الرئيسي' : 'Main navigation'}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {isAr ? item.ar : item.en}
            </Link>
          ))}
          <div className="mobile-only-links">
            <a href={membersLoginUrl} style={{ color: 'var(--mi)', fontWeight: 600 }}>
              {isAr ? 'دخول الأعضاء' : 'Login'}
            </a>
            <button
              type="button"
              onClick={() => {
                toggleLang();
                setMenuOpen(false);
              }}
              style={{
                background: 'none',
                border: '1px solid var(--ts)',
                borderRadius: 999,
                padding: '4px 12px',
                color: 'var(--pa)',
                cursor: 'pointer',
              }}
            >
              {isAr ? 'English' : 'عربي'}
            </button>
          </div>
        </nav>

        <button
          type="button"
          className="menu-btn"
          aria-label={isAr ? 'القائمة' : 'Menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <div className="hx" ref={panelWrapRef} style={{ position: 'relative' }}>
          <a className="opt" href={membersLoginUrl}>
            {isAr ? 'دخول' : 'Login'}
          </a>
          <button type="button" className="opt" lang={isAr ? 'en' : 'ar'} onClick={toggleLang}>
            {isAr ? 'English' : 'عربي'}
          </button>
          <button
            type="button"
            className="btn mint"
            aria-expanded={pathOpen}
            aria-haspopup="dialog"
            onClick={() => setPathOpen((v) => !v)}
          >
            {isAr ? 'ابدأ الآن' : 'Get Started'}
          </button>

          {pathOpen && (
            <div className="gs-panel" role="dialog" aria-label={isAr ? 'اختر مسارك' : 'Choose Your Path'}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 14,
                }}
              >
                <strong style={{ fontSize: 18, color: 'var(--pa)' }}>
                  {isAr ? 'اختر مسارك.' : 'Choose Your Path.'}
                </strong>
                <button
                  type="button"
                  onClick={() => setPathOpen(false)}
                  aria-label={isAr ? 'إغلاق القائمة' : 'Close menu'}
                  style={{
                    background: 'none',
                    border: '1px solid var(--ts)',
                    color: 'var(--pa)',
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    cursor: 'pointer',
                  }}
                >
                  ✕
                </button>
              </div>
              <div style={{ display: 'grid', gap: 10 }}>
                {[
                  {
                    href: '/for-clients#form',
                    title: isAr ? 'أحتاج إلى خبير' : 'I need an expert',
                    sub: isAr ? 'للمؤسسات ومجالس الإدارة' : 'Organizations and executive boards',
                  },
                  {
                    href: '/for-consultants#form',
                    title: isAr ? 'أنا مستشار' : "I'm a consultant",
                    sub: isAr ? 'المستشارون والخبراء ومديرو المشاريع' : 'Consultants, advisors and project managers',
                  },
                  {
                    href: '/for-consulting-firms#form',
                    title: isAr ? 'أقود شركة استشارات' : 'I run a consulting firm',
                    sub: isAr ? 'الشركات المتخصصة والمتوسطة' : 'Boutique and mid-size practices',
                  },
                ].map((opt) => (
                  <Link
                    key={opt.href}
                    href={opt.href}
                    onClick={() => setPathOpen(false)}
                    style={{
                      display: 'block',
                      textDecoration: 'none',
                      background: 'var(--tn)',
                      border: '1px solid var(--ts)',
                      borderRadius: 14,
                      padding: '12px 14px',
                    }}
                  >
                    <div style={{ fontWeight: 600, color: 'var(--pa)', fontSize: 15 }}>
                      {opt.title}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--ml)' }}>{opt.sub}</div>
                  </Link>
                ))}
              </div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '10px 16px',
                  marginTop: 14,
                  paddingTop: 14,
                  borderTop: '1px solid var(--ts)',
                  fontSize: 14,
                  color: 'var(--ml)',
                }}
              >
                <Link href="/calculators" onClick={() => setPathOpen(false)}>
                  {isAr ? 'حاسبات القيمة' : 'Value Calculators'}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setPathOpen(false);
                    openBooking();
                  }}
                  style={{
                    background: 'none',
                    border: 0,
                    padding: 0,
                    color: 'inherit',
                    font: 'inherit',
                    cursor: 'pointer',
                  }}
                >
                  {isAr ? 'احجز مكالمة Zoom' : 'Book a Zoom Call'}
                </button>
                <a href={membersLoginUrl} style={{ color: 'var(--mi)', fontWeight: 600 }}>
                  {isAr ? 'دخول الأعضاء' : 'Members Login'}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
