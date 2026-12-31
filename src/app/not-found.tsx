import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested page could not be found on OptimIQ Consultus.',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="surface-dark editorial-grid-dark min-h-screen flex items-center justify-center px-4 sm:px-6 py-24 text-[#F5F7F5]">
      <div className="max-w-xl w-full space-y-8 border border-[#7BD5C2]/25 bg-[#041210]/70 backdrop-blur-sm p-8 sm:p-12 rounded-[2px]">
        <div className="flex items-center gap-3">
          <span className="w-6 h-px bg-[#7BD5C2]" aria-hidden="true" />
          <span className="mono-label text-[10px] text-[#7BD5C2]">Error 404</span>
        </div>
        <div className="space-y-3">
          <h1 className="serif-brand text-4xl sm:text-5xl font-normal leading-[1.06] text-[#F5F7F5]">
            This page could not be found.
          </h1>
          <p className="text-[15px] text-[#C6DCD5] leading-relaxed">
            The link you followed may have moved or no longer exists. Choose a path below to continue exploring OptimIQ Consultus.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/"
            className="btn-mint rounded-[2px] px-6 py-3 text-[13px] inline-flex items-center gap-2 min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="btn-outline-mint rounded-[2px] px-6 py-3 text-[13px] inline-flex items-center min-h-[44px]"
          >
            Contact Us
          </Link>
        </div>
        <nav
          aria-label="Suggested pages"
          className="pt-6 border-t border-[#7BD5C2]/18 flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-[#9FE7D6]"
        >
          <Link href="/for-clients" className="hover:text-[#F5F7F5] transition min-h-[28px] inline-flex items-center">
            For Clients
          </Link>
          <Link href="/for-consultants" className="hover:text-[#F5F7F5] transition min-h-[28px] inline-flex items-center">
            For Consultants
          </Link>
          <Link href="/for-consulting-firms" className="hover:text-[#F5F7F5] transition min-h-[28px] inline-flex items-center">
            For Consulting Firms
          </Link>
          <Link href="/calculators" className="hover:text-[#F5F7F5] transition min-h-[28px] inline-flex items-center">
            Value Calculators
          </Link>
        </nav>
      </div>
    </main>
  );
}
