'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BrandTagline, BrandWordmark, NineArcRiseMark, NineDotsTrail } from '@/components/BrandMark';
import { useLanguage } from '@/context/LanguageContext';
import { useMembersPortalLoginUrl } from '@/context/RuntimeConfigContext';
import { SITE_CONFIG } from '@/config/siteConfig';
import { useProtoUi } from './ProtoContext';

export function ProtoFooter() {
  const { isAr } = useLanguage();
  const membersLoginUrl = useMembersPortalLoginUrl();
  const { openGuide } = useProtoUi();

  return (
    <footer className="surface-dark border-t border-[#7BD5C2]/20 mt-auto overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 sm:pb-20 space-y-12">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-[#7BD5C2]/15">
          <div className="md:col-span-4 space-y-5">
            <div className="flex flex-col items-start gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 flex-shrink-0">
                  <NineArcRiseMark className="w-full h-full" />
                </div>
                <div className="flex flex-col">
                  <BrandWordmark className="text-[24px] leading-[1.08]" />
                  <BrandTagline isAr={isAr} className="text-[14px] leading-[1.35] mt-1" />
                </div>
              </div>
            </div>
            <p className="text-[16px] text-[#B8D0C8] max-w-sm leading-[1.7]">
              {isAr
                ? 'شبكة استشارية تربط المؤسسات في الخليج والعالم بمستشارين وخبراء استراتيجيين ومديري مشاريع وشركات استشارية موثّقين بالنتائج الفعلية.'
                : 'A global advisory network connecting GCC and international organisations with pre-evaluated consultants, strategic advisors, project managers and boutique firms.'}
            </p>
            <NineDotsTrail className="w-56 h-4 pt-1" />
          </div>

          <div className="md:col-span-2 md:col-start-6 space-y-3">
            <div className="inline-flex items-center gap-2 text-[17.5px] font-semibold tracking-[-0.01em] text-[#F4FBF9] pb-2 border-b border-[#7BD5C2]/20 w-full">
              {isAr ? 'المسارات' : 'Pathways'}
            </div>
            <ul className="space-y-2.5 text-[16px] text-[#C6DCD5]">
              <li>
                <Link href="/for-clients" className="hover:text-[#7BD5C2] transition">
                  {isAr ? 'للعملاء' : 'For Clients'}
                </Link>
              </li>
              <li>
                <Link href="/for-consultants" className="hover:text-[#7BD5C2] transition">
                  {isAr ? 'للمستشارين' : 'For Consultants'}
                </Link>
              </li>
              <li>
                <Link href="/for-consulting-firms" className="hover:text-[#7BD5C2] transition">
                  {isAr ? 'لشركات الاستشارات' : 'For Consulting Firms'}
                </Link>
              </li>
              <li>
                <Link href="/certified" className="hover:text-[#7BD5C2] transition">
                  {isAr ? 'اعتماد OptimIQ' : 'OptimIQ Certified'}
                </Link>
              </li>
              <li>
                <Link href="/calculators" className="hover:text-[#7BD5C2] transition">
                  {isAr ? 'حاسبات القيمة' : 'Value Calculators'}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="inline-flex items-center gap-2 text-[17.5px] font-semibold tracking-[-0.01em] text-[#F4FBF9] pb-2 border-b border-[#7BD5C2]/20 w-full">
              {isAr ? 'المؤسسة' : 'Institution'}
            </div>
            <ul className="space-y-2.5 text-[16px] text-[#C6DCD5]">
              <li>
                <Link href="/about" className="hover:text-[#7BD5C2] transition">
                  {isAr ? 'عن OptimIQ' : 'About OptimIQ'}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#7BD5C2] transition">
                  {isAr ? 'تواصل معنا' : 'Contact'}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openGuide('client')}
                  className="hover:text-[#7BD5C2] transition text-start"
                >
                  {isAr ? 'المذكرات والأدلة' : 'Concept Notes'}
                </button>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#7BD5C2] transition">
                  {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#7BD5C2] transition">
                  {isAr ? 'الشروط والأحكام' : 'Terms of Use'}
                </Link>
              </li>
              <li>
                <a
                  href={membersLoginUrl}
                  className="inline-flex items-center gap-1 text-[#7BD5C2] hover:text-[#F5F7F5] transition font-medium"
                >
                  <span>{isAr ? 'بوابة الأعضاء' : 'Members Login'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="inline-flex items-center gap-2 text-[17.5px] font-semibold tracking-[-0.01em] text-[#F4FBF9] pb-2 border-b border-[#7BD5C2]/20 w-full">
              {isAr ? 'قنوات التواصل' : 'Direct Desks'}
            </div>
            <div className="space-y-2 text-[15px] text-[#B8D0C8]">
              <a
                href={`mailto:${SITE_CONFIG.clientsEmail}`}
                className="block hover:text-[#7BD5C2] transition break-all"
                dir="ltr"
              >
                {SITE_CONFIG.clientsEmail}
              </a>
              <a
                href={`mailto:${SITE_CONFIG.professionalsEmail}`}
                className="block hover:text-[#7BD5C2] transition break-all"
                dir="ltr"
              >
                {SITE_CONFIG.professionalsEmail}
              </a>
              <div className="pt-2 text-[15px] font-medium text-[#F5F7F5]">
                {isAr ? 'الهند · الإمارات · السعودية' : 'India · UAE · Saudi Arabia'}
              </div>
            </div>
          </div>
        </div>

        {/* Monumental understated typographic colophon */}
        <div
          aria-hidden="true"
          dir="ltr"
          className="select-none pointer-events-none serif-brand text-[clamp(2.4rem,9.2vw,8.4rem)] leading-[0.88] tracking-[-0.03em] text-[#F4FBF9]/[0.045] font-normal text-center py-2 px-2 whitespace-nowrap overflow-hidden"
        >
          OptimIQ Consultus
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 pe-12 sm:pe-16 border-t border-[#7BD5C2]/15 text-[14.5px] text-[#8FB0A6]">
          <div className="tabular-nums">
            © {new Date().getFullYear()} OptimIQ Consultus.{' '}
            {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </div>
          <div className="serif-brand italic text-[18px] text-[#7BD5C2]">
            {isAr ? 'مُثبَتٌ بالإنجاز، لا بالمظهر.' : 'Proven, Not Polished.'}
          </div>
        </div>
      </div>
    </footer>
  );
}
