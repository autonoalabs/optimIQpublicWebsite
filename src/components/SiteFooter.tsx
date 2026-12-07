'use client';

import React from 'react';
import Link from 'next/link';
import { NineArcRiseMark, NineDotsTrail } from './BrandMark';
import { useLanguage } from '@/context/LanguageContext';
import { MEMBERS_PORTAL_LOGIN_URL } from '@/lib/seo';

export function SiteFooter() {
  const { isAr } = useLanguage();

  const openGuides = () => {
    window.dispatchEvent(new CustomEvent('optimiq:open-concept', { detail: 'clients' }));
  };

  return (
    <footer className="bg-[#0C2E2A] text-[#DFEFEA] border-t border-[#2E8C77]/40 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="grid md:grid-cols-4 gap-8 pb-10 border-b border-[#2E8C77]/30">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex-shrink-0">
                <NineArcRiseMark className="w-full h-full" />
              </div>
              <div>
                <div className="serif-brand text-2xl">
                  <span className="text-[#F4FBF9] font-semibold">Optim</span>
                  <span className="text-[#7BD5C2] font-bold">IQ</span>{' '}
                  <span className="text-[#F4FBF9]">Consultus</span>
                </div>
                <div className="text-[10px] uppercase tracking-[0.14em] text-[#9FE7D6]">
                  {isAr
                    ? 'خبرة عالمية | تأثير مترابط | نتائج مُثبتة'
                    : 'Global Expertise | Connected Impact | Optimized Results'}
                </div>
              </div>
            </div>
            <p className="text-xs text-[#DFEFEA]/85 max-w-md leading-relaxed">
              {isAr
                ? 'منصة تنفيذية تربط المؤسسات في الخليج والعالم بمستشارين وخبراء استراتيجيين ومديري مشاريع وشركات استشارية معتمدة ومُثبَتة بالإنجاز الفعلي.'
                : 'Global advisory & executive network connecting GCC and international organizations with pre-evaluated consultants, strategic advisors, project managers, and boutique consulting firms.'}
            </p>
            <NineDotsTrail className="w-64 h-4 pt-1" />
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7BD5C2] mb-2">
              {isAr ? 'المسارات' : 'Pathways'}
            </div>
            <Link href="/for-clients" className="block hover:text-[#7BD5C2] transition">
              {isAr ? 'للعملاء (المؤسسات)' : 'For Clients'}
            </Link>
            <Link href="/for-consultants" className="block hover:text-[#7BD5C2] transition">
              {isAr ? 'للمستشارين والخبراء' : 'For Consultants'}
            </Link>
            <Link href="/for-consulting-firms" className="block hover:text-[#7BD5C2] transition">
              {isAr ? 'لشركات الاستشارات' : 'For Consulting Firms'}
            </Link>
            <Link href="/certified" className="block hover:text-[#7BD5C2] transition">
              {isAr ? 'اعتماد OptimIQ' : 'OptimIQ Certified'}
            </Link>
            <Link href="/calculators" className="block hover:text-[#7BD5C2] transition">
              {isAr ? 'الحاسبات التفاعلية' : 'Interactive Calculators'}
            </Link>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7BD5C2] mb-2">
              {isAr ? 'الشركة والتواصل' : 'Company & Contact'}
            </div>
            <Link href="/about" className="block hover:text-[#7BD5C2] transition">
              {isAr ? 'عن OptimIQ Consultus' : 'About OptimIQ Consultus'}
            </Link>
            <Link href="/contact" className="block hover:text-[#7BD5C2] transition">
              {isAr ? 'تواصل معنا' : 'Contact Us'}
            </Link>
            <a href={MEMBERS_PORTAL_LOGIN_URL} className="block font-semibold text-[#7BD5C2] hover:text-[#9FE7D6] transition">
              {isAr ? 'دخول بوابة الأعضاء' : 'Members Portal Login'}
            </a>
            <button type="button" onClick={openGuides} className="block hover:text-[#7BD5C2] transition text-start">
              {isAr ? 'المذكرات المفاهيمية والأدلة' : 'Concept Notes & Guides'}
            </button>
            <div className="pt-2 text-[#9FE7D6]">
              <div>Solutions@optimiqconsultus.com</div>
              <div>Joinus@optimiqconsultus.com</div>
              <div className="mt-1 font-semibold text-[#F4FBF9]">India · UAE · Saudi Arabia</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#9FE7D6]/80">
          <div>
            © {new Date().getFullYear()} OptimIQ Consultus.{' '}
            {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </div>
          <div>
            {isAr
              ? 'خبرة عالمية · تأثير مترابط · نتائج مُثبتة'
              : 'Global Expertise · Connected Impact · Optimized Results'}
          </div>
        </div>
      </div>
    </footer>
  );
}
