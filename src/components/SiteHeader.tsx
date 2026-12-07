'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, ChevronDown, LogIn, Menu, X } from 'lucide-react';
import { NineArcRiseMark } from './BrandMark';
import { ConceptModal, type ConceptKind } from './ConceptModal';
import { useLanguage } from '@/context/LanguageContext';
import { MEMBERS_PORTAL_LOGIN_URL } from '@/lib/seo';

export function SiteHeader() {
  const pathname = usePathname();
  const { isAr, toggleLang } = useLanguage();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalKind, setModalKind] = useState<ConceptKind>('clients');

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const close = () => setDropdownOpen(false);
    if (!dropdownOpen) return;
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, [dropdownOpen]);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<ConceptKind>;
      setModalKind(custom.detail || 'clients');
      setModalOpen(true);
    };
    window.addEventListener('optimiq:open-concept', handler);
    return () => window.removeEventListener('optimiq:open-concept', handler);
  }, []);

  const navItems = [
    { href: '/', en: 'Home', ar: 'الرئيسية' },
    { href: '/for-clients', en: 'For Clients', ar: 'للعملاء' },
    { href: '/for-consultants', en: 'For Consultants', ar: 'للمستشارين' },
    { href: '/for-consulting-firms', en: 'For Consulting Firms', ar: 'لشركات الاستشارات' },
    { href: '/certified', en: 'OptimIQ Certified', ar: 'اعتماد OptimIQ' },
    { href: '/about', en: 'About', ar: 'عن المنصة' },
    { href: '/contact', en: 'Contact', ar: 'تواصل معنا' },
  ];

  return (
    <>
      <div className="bg-[#0C2E2A] text-[#DFEFEA] text-xs border-b border-[#2E8C77]/30 px-3 sm:px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-end gap-2 sm:gap-3">
          <div className="flex flex-wrap items-center justify-end gap-2">
            <a
              href={MEMBERS_PORTAL_LOGIN_URL}
              className="px-3.5 py-1.5 rounded-full bg-[#123B34] border border-[#7BD5C2]/55 text-[#7BD5C2] hover:bg-[#1E6C5D] hover:text-[#F4FBF9] font-bold transition flex items-center gap-1.5 whitespace-nowrap"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{isAr ? 'دخول الأعضاء' : 'Members Login'}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setModalKind('clients');
                setModalOpen(true);
              }}
              className="px-3.5 py-1.5 rounded-full bg-[#144D43] border border-[#7BD5C2]/40 text-[#9FE7D6] hover:bg-[#1E6C5D] hover:text-[#F4FBF9] font-semibold transition flex items-center gap-1.5 whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#7BD5C2]" />
              <span>{isAr ? 'المذكرات المفاهيمية والأدلة' : 'Concept Notes & Guides'}</span>
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className="px-3.5 py-1.5 rounded-full bg-[#123B34] border border-[#2E8C77]/60 hover:border-[#7BD5C2] text-[#F4FBF9] font-semibold transition whitespace-nowrap"
            >
              {isAr ? 'English' : 'العربية'}
            </button>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-[#0C2E2A]/95 backdrop-blur-md text-[#F4FBF9] border-b border-[#2E8C77]/35">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-[72px] py-2 xl:py-0 xl:h-20 flex items-center justify-between gap-2 sm:gap-3">
          <Link href="/" className="flex items-center gap-2 sm:gap-3.5 text-start group focus:outline-none min-w-0 flex-1 xl:flex-initial">
            <div className="w-8 h-8 sm:w-11 sm:h-11 flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
              <NineArcRiseMark className="w-full h-full" />
            </div>
            <div className="min-w-0">
              <div className="text-[15px] sm:text-2xl xl:text-[26px] serif-brand leading-none tracking-tight whitespace-nowrap">
                <span className="text-[#F4FBF9] font-semibold">Optim</span>
                <span className="text-[#7BD5C2] font-bold">IQ</span>{' '}
                <span className="text-[#F4FBF9] font-medium">Consultus</span>
              </div>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition ${
                    active
                      ? 'bg-[#123B34] text-[#7BD5C2]'
                      : 'text-[#DFEFEA] hover:text-[#F4FBF9] hover:bg-[#123B34]'
                  }`}
                >
                  {isAr ? item.ar : item.en}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0 relative">
            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setDropdownOpen((v) => !v);
                }}
                className="btn-mint text-[11px] sm:text-sm px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-xl flex items-center gap-1 sm:gap-2 whitespace-nowrap"
              >
                <span>{isAr ? 'ابدأ الآن' : 'Get Started'}</span>
                <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              </button>

              {dropdownOpen && (
                <div className="absolute end-0 mt-2.5 w-72 max-w-[calc(100vw-2rem)] bg-[#0C2E2A] text-[#F4FBF9] rounded-2xl shadow-2xl border border-[#2E8C77] py-2.5 z-50">
                  <div className="px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#7BD5C2] font-bold">
                    {isAr ? 'اختر مسارك' : 'Select Your Path'}
                  </div>
                  <Link
                    href="/for-clients"
                    className="w-full text-start px-4 py-3 hover:bg-[#144D43] flex items-center justify-between text-sm transition"
                  >
                    <div>
                      <div className="font-bold text-[#F4FBF9]">
                        {isAr ? 'أحتاج إلى خبير' : 'I need an expert'}
                      </div>
                      <div className="text-xs text-[#9FE7D6]">
                        {isAr ? 'للمؤسسات ومجالس الإدارة' : 'For Organizations & Boards'}
                      </div>
                    </div>
                    <span className="text-[#7BD5C2] font-bold">{isAr ? '←' : '→'}</span>
                  </Link>
                  <Link
                    href="/for-consultants"
                    className="w-full text-start px-4 py-3 hover:bg-[#144D43] flex items-center justify-between text-sm transition"
                  >
                    <div>
                      <div className="font-bold text-[#F4FBF9]">
                        {isAr ? 'أنا مستشار' : "I'm a consultant"}
                      </div>
                      <div className="text-xs text-[#9FE7D6]">
                        {isAr ? 'المستشارون والخبراء ومديرو المشاريع' : 'Consultants, Advisors & PMs'}
                      </div>
                    </div>
                    <span className="text-[#7BD5C2] font-bold">{isAr ? '←' : '→'}</span>
                  </Link>
                  <Link
                    href="/for-consulting-firms"
                    className="w-full text-start px-4 py-3 hover:bg-[#144D43] flex items-center justify-between text-sm transition"
                  >
                    <div>
                      <div className="font-bold text-[#F4FBF9]">
                        {isAr ? 'أدير شركة استشارات' : 'I run a consulting firm'}
                      </div>
                      <div className="text-xs text-[#9FE7D6]">
                        {isAr ? 'الشركات المتخصصة والمتوسطة' : 'Boutique & Mid-Size Practices'}
                      </div>
                    </div>
                    <span className="text-[#7BD5C2] font-bold">{isAr ? '←' : '→'}</span>
                  </Link>
                  <div className="border-t border-[#2E8C77]/40 mt-1.5 pt-1.5">
                    <Link
                      href="/calculators"
                      className="w-full text-start px-4 py-2.5 hover:bg-[#144D43] flex items-center justify-between text-xs text-[#7BD5C2] font-bold transition"
                    >
                      <span>
                        {isAr
                          ? 'الحاسبات التفاعلية للقيمة والعوائد'
                          : 'Interactive Value & Earnings Calculators'}
                      </span>
                      <span>{isAr ? '←' : '→'}</span>
                    </Link>
                    <a
                      href={MEMBERS_PORTAL_LOGIN_URL}
                      className="w-full text-start px-4 py-2.5 hover:bg-[#144D43] flex items-center justify-between text-xs text-[#F4FBF9] font-semibold transition"
                    >
                      <span>
                        {isAr ? 'مسجّل مسبقاً؟ دخول الأعضاء' : 'Already registered? Members Login'}
                      </span>
                      <span className="text-[#7BD5C2]">{isAr ? '←' : '→'}</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden p-2 rounded-lg bg-[#123B34] text-[#F4FBF9] border border-[#2E8C77]/50"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="xl:hidden bg-[#123B34] border-t border-[#2E8C77]/40 px-4 pt-3 pb-5 space-y-1.5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block w-full text-start px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#F4FBF9] hover:bg-[#144D43]"
              >
                {isAr ? item.ar : item.en}
              </Link>
            ))}
            <Link
              href="/calculators"
              className="block w-full text-start px-3.5 py-2.5 rounded-xl text-sm font-bold text-[#7BD5C2] hover:bg-[#144D43]"
            >
              {isAr ? 'الحاسبات التفاعلية' : 'Interactive Calculators'}
            </Link>
            <a
              href={MEMBERS_PORTAL_LOGIN_URL}
              className="flex items-center justify-between w-full text-start px-3.5 py-2.5 rounded-xl text-sm font-bold text-[#F4FBF9] bg-[#144D43] border border-[#7BD5C2]/40 hover:bg-[#1E6C5D]"
            >
              <span>{isAr ? 'بوابة الأعضاء — تسجيل الدخول' : 'Members Portal Login'}</span>
              <LogIn className="w-4 h-4 text-[#7BD5C2]" />
            </a>
          </div>
        )}
      </header>

      <ConceptModal
        open={modalOpen}
        kind={modalKind}
        onSelectKind={setModalKind}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
