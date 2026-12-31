'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { NineArcRiseMark, NineDotsTrail } from '@/components/BrandMark';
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
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 flex-shrink-0">
                <NineArcRiseMark className="w-full h-full" />
              </div>
              <div>
                <div className="serif-brand text-2xl font-medium text-[#F5F7F5]">
                  Optim<span className="text-[#7BD5C2] italic font-normal">IQ</span> Consultus
                </div>
                <div className="mono-label text-[9px] text-[#9EB9B0] mt-1">
                  {isAr
                    ? 'خبرة عالمية · تأثير مترابط · نتائج مُحسَّنة'
                    : 'Global Expertise · Connected Impact · Optimized Results'}
                </div>
              </div>
            </div>
            <p className="text-[13px] text-[#B8D0C8] max-w-sm leading-[1.7]">
              {isAr
                ? 'شبكة استشارية تربط المؤسسات في الخليج والعالم بمستشارين وخبراء استراتيجيين ومديري مشاريع وشركات استشارية موثّقين بالنتائج الفعلية.'
                : 'A global advisory network connecting GCC and international organizations with pre-evaluated consultants, strategic advisors, project managers and boutique firms.'}
            </p>
            <NineDotsTrail className="w-56 h-4 pt-1" />
          </div>

          <div className="md:col-span-2 md:col-start-6 space-y-3">
            <div className="mono-label text-[10px] text-[#7BD5C2] pb-2 border-b border-[#7BD5C2]/15">
              {isAr ? 'المسارات' : 'Pathways'}
            </div>
            <ul className="space-y-2.5 text-[13px] text-[#C6DCD5]">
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
            <div className="mono-label text-[10px] text-[#7BD5C2] pb-2 border-b border-[#7BD5C2]/15">
              {isAr ? 'المؤسسة' : 'Institution'}
            </div>
            <ul className="space-y-2.5 text-[13px] text-[#C6DCD5]">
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
            <div className="mono-label text-[10px] text-[#7BD5C2] pb-2 border-b border-[#7BD5C2]/15">
              {isAr ? 'قنوات التواصل' : 'Direct Desks'}
            </div>
            <div className="space-y-2 text-[12px] text-[#B8D0C8]">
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
              <div className="pt-2 text-[12px] font-medium text-[#F5F7F5]">
                {isAr ? 'الهند · الإمارات · السعودية' : 'India · UAE · Saudi Arabia'}
              </div>
            </div>
          </div>
        </div>

        {/* Monumental understated typographic colophon */}
        <div
          aria-hidden="true"
          dir="ltr"
          className="select-none pointer-events-none serif-brand text-[clamp(2.4rem,9.2vw,8.4rem)] leading-[0.88] tracking-[-0.04em] text-[#F5F7F5]/[0.045] font-medium text-center py-2 px-2 whitespace-nowrap overflow-hidden"
        >
          Optim<span className="italic">IQ</span> Consultus
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 pe-12 sm:pe-16 border-t border-[#7BD5C2]/15 text-[11px] text-[#8FB0A6]">
          <div className="tabular-nums">
            © {new Date().getFullYear()} OptimIQ Consultus.{' '}
            {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </div>
          <div className="serif-brand italic text-[16px] text-[#7BD5C2]">
            {isAr ? 'مُثبَتٌ بالإنجاز، لا بالمظهر.' : 'Proven, Not Polished.'}
          </div>
        </div>
      </div>
    </footer>
  );
}
