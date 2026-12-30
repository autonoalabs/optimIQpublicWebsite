'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Calendar, ChevronDown, Globe, LogIn, Menu, X } from 'lucide-react';
import { AnimatedNineArcMark } from '@/components/AnimatedBrandMark';
import { EASE_EDITORIAL, ScrollProgressRule } from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';
import { useProtoUi } from './ProtoContext';

export function ProtoHeader() {
  const pathname = usePathname();
  const { isAr, toggleLang } = useLanguage();
  const membersLoginUrl = useMembersPortalLoginUrl();
  const { openGuide, openBooking } = useProtoUi();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const close = () => setDropdownOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    if (!dropdownOpen) return;
    window.addEventListener('click', close);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('click', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [dropdownOpen]);

  const navItems = [
    { href: '/', en: 'Overview', ar: 'الرئيسية' },
    { href: '/for-clients', en: 'Clients', ar: 'للعملاء' },
    { href: '/for-consultants', en: 'Consultants', ar: 'للمستشارين' },
    { href: '/for-consulting-firms', en: 'Firms', ar: 'للشركات' },
    { href: '/certified', en: 'Certified', ar: 'الاعتماد' },
    { href: '/calculators', en: 'Calculators', ar: 'الحاسبات' },
    { href: '/about', en: 'About', ar: 'عن المنصة' },
    { href: '/contact', en: 'Contact', ar: 'تواصل معنا' },
  ];

  const arrowChar = isAr ? '←' : '→';

  return (
    <>
      <div className="bg-[#041210] text-[#B8D0C8] border-b border-[#7BD5C2]/15 text-[11px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
          <div className="hidden sm:flex items-center gap-3 min-w-0">
            <span className="w-1.5 h-1.5 bg-[#7BD5C2] flex-shrink-0" aria-hidden="true" />
            <span className="mono-label text-[10px] text-[#8FB0A6] truncate">
              {isAr ? 'الهند · الإمارات · السعودية' : 'India · UAE · Saudi Arabia'}
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 ms-auto overflow-x-clip">
            <a
              href={membersLoginUrl}
              className="flex-shrink-0 inline-flex items-center gap-1.5 text-[#7BD5C2] hover:text-[#F5F7F5] transition font-medium whitespace-nowrap"
            >
              <LogIn className="w-3 h-3 flex-shrink-0" />
              <span>{isAr ? 'دخول الأعضاء' : 'Members Login'}</span>
            </a>

            <span className="h-3 w-px bg-[#7BD5C2]/20 flex-shrink-0" aria-hidden="true" />

            <button
              type="button"
              onClick={() => openGuide('client')}
              className="flex-shrink-0 inline-flex items-center gap-1.5 text-[#C6DCD5] hover:text-[#F5F7F5] transition whitespace-nowrap"
            >
              <BookOpen className="w-3 h-3 text-[#7BD5C2] flex-shrink-0" />
              <span className="hidden sm:inline">{isAr ? 'المذكرات والأدلة' : 'Concept Notes'}</span>
              <span className="sm:hidden">{isAr ? 'الأدلة' : 'Guides'}</span>
            </button>

            <span className="h-3 w-px bg-[#7BD5C2]/20 flex-shrink-0" aria-hidden="true" />

            <button
              type="button"
              onClick={toggleLang}
              className="flex-shrink-0 inline-flex items-center gap-1.5 text-[#F5F7F5] hover:text-[#7BD5C2] transition font-semibold whitespace-nowrap"
            >
              <Globe className="w-3 h-3 text-[#7BD5C2] flex-shrink-0" />
              <span dir="ltr">{isAr ? 'English' : 'العربية'}</span>
            </button>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#061A17]/95 backdrop-blur-xl border-b border-[#7BD5C2]/25 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.75)]'
            : 'bg-[#061A17] border-b border-[#7BD5C2]/15'
        } text-[#F5F7F5]`}
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 transition-[height] duration-300 ${
            scrolled ? 'h-[60px] lg:h-[62px]' : 'h-[68px] lg:h-[74px]'
          }`}
        >
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 text-start group focus:outline-none min-w-0 flex-1 min-[1240px]:flex-initial"
          >
            <div className="w-7 h-7 min-[420px]:w-8 min-[420px]:h-8 sm:w-9 sm:h-9 flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
              <AnimatedNineArcMark className="w-full h-full" />
            </div>
            <div className="min-w-0 flex flex-col">
              <span className="serif-brand text-[15px] min-[420px]:text-[18px] sm:text-[22px] leading-none tracking-[-0.03em] whitespace-nowrap font-medium">
                <span className="text-[#F5F7F5]">Optim</span>
                <span className="text-[#7BD5C2] italic font-normal">IQ</span>{' '}
                <span className="text-[#F5F7F5]">Consultus</span>
              </span>
            </div>
          </Link>

          <nav
            className="hidden min-[1240px]:flex items-center h-full gap-1"
            aria-label="Main Navigation"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative h-full px-3 flex items-center text-[13px] tracking-[-0.005em] whitespace-nowrap transition-colors duration-150 ${
                    active
                      ? 'text-[#F5F7F5] font-semibold'
                      : 'text-[#B2CCC4] hover:text-[#F5F7F5] font-normal'
                  }`}
                >
                  <span>{isAr ? item.ar : item.en}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-rule"
                      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                      className="absolute bottom-0 inset-x-3 h-[2px] bg-[#7BD5C2]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 flex-shrink-0 relative">
            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setDropdownOpen((v) => !v);
                }}
                aria-expanded={dropdownOpen}
                className="btn-mint rounded-[2px] text-[11.5px] min-[420px]:text-[12px] sm:text-[13px] px-2.5 min-[420px]:px-3.5 sm:px-5 py-2 sm:py-2.5 flex items-center gap-1 min-[420px]:gap-1.5 whitespace-nowrap min-h-[40px] sm:min-h-[44px]"
              >
                <span>{isAr ? 'ابدأ الآن' : 'Get Started'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 flex-shrink-0 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                    onClick={(e) => e.stopPropagation()}
                    role="dialog"
                    aria-label={isAr ? 'اختر مسارك.' : 'Choose Your Path.'}
                    className="absolute end-0 mt-3 w-80 max-w-[calc(100vw-2rem)] bg-[#061A17] text-[#F5F7F5] rounded-[2px] border border-[#7BD5C2]/30 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.65)] z-50 overflow-hidden"
                  >
                    <div className="px-5 py-2.5 border-b border-[#7BD5C2]/15 flex items-center justify-between gap-2">
                      <span className="mono-label text-[10px] text-[#7BD5C2]">
                        {isAr ? 'اختر مسارك.' : 'Choose Your Path.'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDropdownOpen(false)}
                        aria-label={isAr ? 'إغلاق القائمة' : 'Close menu'}
                        className="w-8 h-8 flex items-center justify-center text-[#9EB9B0] hover:text-[#F5F7F5] transition"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="divide-y divide-[#7BD5C2]/12">
                      <Link
                        href="/for-clients"
                        className="group w-full text-start px-5 py-4 hover:bg-[#0C2E2A] flex items-center justify-between transition"
                      >
                        <div>
                          <div className="text-[13px] font-semibold text-[#F5F7F5]">
                            {isAr ? 'أحتاج إلى خبير' : 'I need an expert'}
                          </div>
                          <div className="text-[11px] text-[#9EB9B0] mt-0.5">
                            {isAr ? 'للمؤسسات ومجالس الإدارة' : 'Organizations & Executive Boards'}
                          </div>
                        </div>
                        <span className="text-[#7BD5C2] text-sm transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                          {arrowChar}
                        </span>
                      </Link>

                      <Link
                        href="/for-consultants"
                        className="group w-full text-start px-5 py-4 hover:bg-[#0C2E2A] flex items-center justify-between transition"
                      >
                        <div>
                          <div className="text-[13px] font-semibold text-[#F5F7F5]">
                            {isAr ? 'أنا مستشار' : "I'm a consultant"}
                          </div>
                          <div className="text-[11px] text-[#9EB9B0] mt-0.5">
                            {isAr ? 'المستشارون والخبراء ومديرو المشاريع' : 'Consultants, Advisors & PMs'}
                          </div>
                        </div>
                        <span className="text-[#7BD5C2] text-sm transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                          {arrowChar}
                        </span>
                      </Link>

                      <Link
                        href="/for-consulting-firms"
                        className="group w-full text-start px-5 py-4 hover:bg-[#0C2E2A] flex items-center justify-between transition"
                      >
                        <div>
                          <div className="text-[13px] font-semibold text-[#F5F7F5]">
                            {isAr ? 'أدير شركة استشارات' : 'I run a consulting firm'}
                          </div>
                          <div className="text-[11px] text-[#9EB9B0] mt-0.5">
                            {isAr ? 'الشركات المتخصصة والمتوسطة' : 'Boutique & Mid-Size Practices'}
                          </div>
                        </div>
                        <span className="text-[#7BD5C2] text-sm transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                          {arrowChar}
                        </span>
                      </Link>
                    </div>

                    <div className="bg-[#09211D] border-t border-[#7BD5C2]/20 divide-y divide-[#7BD5C2]/12">
                      <Link
                        href="/calculators"
                        className="w-full text-start px-5 py-3 hover:bg-[#0C2E2A] flex items-center justify-between text-[12px] text-[#7BD5C2] font-medium transition"
                      >
                        <span>{isAr ? 'حاسبات القيمة' : 'Value Calculators'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setDropdownOpen(false);
                          openBooking();
                        }}
                        className="w-full text-start px-5 py-3 hover:bg-[#0C2E2A] flex items-center justify-between text-[12px] text-[#E3EFEA] font-medium transition"
                      >
                        <span>{isAr ? 'احجز مكالمة Zoom' : 'Book a Zoom Call'}</span>
                        <Calendar className="w-3.5 h-3.5 text-[#7BD5C2]" />
                      </button>
                      <a
                        href={membersLoginUrl}
                        className="w-full text-start px-5 py-3 hover:bg-[#0C2E2A] flex items-center justify-between text-[12px] text-[#F5F7F5] transition"
                      >
                        <span>{isAr ? 'دخول الأعضاء' : 'Members Login'}</span>
                        <LogIn className="w-3.5 h-3.5 text-[#7BD5C2]" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="min-[1240px]:hidden w-11 h-11 flex items-center justify-center rounded-[2px] border border-[#7BD5C2]/30 text-[#F5F7F5] hover:border-[#7BD5C2] transition"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              className="min-[1240px]:hidden overflow-hidden bg-[#09211D] border-t border-[#7BD5C2]/20"
            >
              <div className="px-4 py-4 divide-y divide-[#7BD5C2]/12">
                {navItems.map((item, idx) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between w-full text-start py-3.5 text-[14px] transition ${
                        active ? 'text-[#7BD5C2] font-semibold' : 'text-[#E3EFEA] hover:text-[#7BD5C2]'
                      }`}
                    >
                      <span>{isAr ? item.ar : item.en}</span>
                      <span className="mono-label text-[10px] text-[#7BD5C2]/60">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </Link>
                  );
                })}
                <div className="pt-4">
                  <a
                    href={membersLoginUrl}
                    className="flex items-center justify-between w-full text-start px-4 py-3 rounded-[2px] text-[13px] font-semibold text-[#F5F7F5] border border-[#7BD5C2]/40 bg-[#0C2E2A] hover:border-[#7BD5C2] transition"
                  >
                    <span>{isAr ? 'بوابة الأعضاء — تسجيل الدخول' : 'Members Portal Login'}</span>
                    <LogIn className="w-4 h-4 text-[#7BD5C2]" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <ScrollProgressRule />
      </header>
    </>
  );
}
