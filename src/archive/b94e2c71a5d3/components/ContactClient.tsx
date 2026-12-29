'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { FaqSection } from './FaqSection';
import { useLanguage } from '@/context/LanguageContext';

export function ContactClient() {
  const { lang, isAr } = useLanguage();
  const router = useRouter();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [senderRole, setSenderRole] = useState('Client');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [websiteHp, setWebsiteHp] = useState('');
  const [formLoadedAt] = useState(() => Date.now());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setErrorMsg(
        isAr ? 'يرجى تعبئة جميع الحقول المطلوبة (*).' : 'Please complete all required fields (*).'
      );
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'contact',
          fullName,
          email,
          phone,
          senderRole,
          message,
          language: lang,
          websiteHp,
          formLoadedAt,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Unable to submit right now.');
        setSubmitting(false);
        return;
      }
      router.push('/b94e2c71a5d3/thank-you?type=contact');
    } catch {
      setErrorMsg('Network error while submitting. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="fade-enter">
      <section className="surface-dark editorial-grid-dark py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-[#7BD5C2]" aria-hidden="true" />
            <span className="mono-label text-[10px] text-[#7BD5C2]">
              {isAr ? 'تواصل معنا' : 'Direct Desk'}
            </span>
          </div>
          <h1 className="serif-brand text-[2.4rem] sm:text-[3.8rem] leading-[1.03] font-normal text-[#F5F7F5] max-w-3xl">
            {isAr ? 'لست متأكداً من أين تبدأ؟' : 'Not Sure Where to Start?'}{' '}
            <em className="italic text-[#9FE7D6]">{isAr ? 'ابدأ من هنا.' : 'Start Here.'}</em>
          </h1>
          <p className="text-[15px] sm:text-[16px] text-[#C6DCD5] max-w-2xl leading-[1.72]">
            {isAr
              ? 'نرد على جميع الاستفسارات خلال يوم عمل واحد.'
              : 'We reply within 1 business day.'}
          </p>
        </div>
      </section>

      {/* Three open hairline routing tiles (Blueprint p. 34) */}
      <section className="py-12 surface-paper border-b border-[#C6D4CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#C6D4CE]">
          {[
            {
              label: isAr ? 'أحتاج إلى خبرة' : 'I need expertise',
              cta: isAr ? 'شاركنا متطلبات مشروعك ←' : 'Share a Requirement →',
              href: '/b94e2c71a5d3/for-clients#client-req-form',
            },
            {
              label: isAr ? 'أنا مستشار' : "I'm a consultant",
              cta: isAr ? 'قدّم طلبك الآن ←' : 'Apply Now →',
              href: '/b94e2c71a5d3/for-consultants#consultant-app-form',
            },
            {
              label: isAr ? 'أقود شركة استشارات' : 'I lead a consulting firm',
              cta: isAr ? 'سجّل شركتك ←' : 'Register Firm →',
              href: '/b94e2c71a5d3/for-consulting-firms#firm-req-form',
            },
          ].map((tile, i) => (
            <Link
              key={tile.href}
              href={tile.href}
              className={`group block pt-5 md:pt-0 space-y-2 ${i > 0 ? 'md:ps-8' : ''}`}
            >
              <div className="mono-label text-[10px] text-[#1E6C5D]">{tile.label}</div>
              <div className="serif-brand text-2xl text-[#061A17] group-hover:text-[#1E6C5D] transition-colors">
                {tile.cta}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Open split layout — zero white form card box */}
      <section className="py-20 lg:py-28 bg-[#E6ECE9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Open underline form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8" noValidate>
            <div className="pb-4 border-b border-[#9FB5AD] space-y-1">
              <div className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'مراسلة مباشرة' : 'Inquiry Form'}
              </div>
              <h2 className="serif-brand text-3xl font-normal text-[#061A17]">
                {isAr ? 'أرسل لنا رسالة' : 'Send Us a Message'}
              </h2>
            </div>

            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-website-hp">Company Website</label>
              <input
                id="contact-website-hp"
                name="websiteHp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteHp}
                onChange={(e) => setWebsiteHp(e.target.value)}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="contact-full-name" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'الاسم الكامل *' : 'Full name *'}
                </label>
                <input
                  id="contact-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'البريد الإلكتروني *' : 'Email *'}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@organization.com"
                  className="editorial-input"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="contact-phone" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'الهاتف / واتساب' : 'Phone / WhatsApp'}
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+966 / +971 / +91 ..."
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="contact-sender-role" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                  {isAr ? 'الصفة *' : 'I am a *'}
                </label>
                <select
                  id="contact-sender-role"
                  value={senderRole}
                  onChange={(e) => setSenderRole(e.target.value)}
                  className="editorial-input"
                >
                  <option>Client</option>
                  <option>Consultant</option>
                  <option>Firm</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block mono-label text-[10px] text-[#1E6C5D] mb-1">
                {isAr ? 'الرسالة *' : 'Message *'}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help you?"
                className="editorial-input"
              />
            </div>

            {errorMsg && (
              <div role="alert" className="py-3 border-b border-red-400 text-red-900 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
              className="btn-deep-teal rounded-[2px] px-8 py-4 text-[13px] disabled:opacity-60 inline-flex items-center gap-2"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {submitting
                  ? isAr
                    ? 'جارٍ الإرسال...'
                    : 'Sending...'
                  : isAr
                    ? 'إرسال الرسالة'
                    : 'Send Message'}
              </span>
            </button>
          </form>

          {/* Open typographic directory — zero box container */}
          <div className="lg:col-span-5 lg:ps-8 lg:border-s border-[#B8C8C2] space-y-10">
            <div className="space-y-2">
              <div className="mono-label text-[10px] text-[#1E6C5D]">
                {isAr ? 'قنوات الاتصال المباشرة' : 'Direct Advisory Desks'}
              </div>
              <h3 className="serif-brand text-3xl font-normal text-[#061A17]">
                {isAr ? 'تواصل مع الفريق المختص' : 'Reach the right desk.'}
              </h3>
            </div>

            <div className="divide-y divide-[#B8C8C2] border-t border-b border-[#B8C8C2] text-[14px]">
              <div className="py-5 space-y-1.5">
                <div className="mono-label text-[10px] text-[#1E6C5D]">
                  {isAr ? 'للعملاء والمؤسسات' : 'Clients'}
                </div>
                <a
                  href="mailto:Solutions@optimiqconsultus.com"
                  className="block text-[#061A17] hover:text-[#1E6C5D] transition break-all font-medium"
                  dir="ltr"
                >
                  Solutions@optimiqconsultus.com
                </a>
              </div>

              <div className="py-5 space-y-1.5">
                <div className="mono-label text-[10px] text-[#1E6C5D]">
                  {isAr ? 'للمستشارين والخبراء' : 'Professionals'}
                </div>
                <a
                  href="mailto:Joinus@optimiqconsultus.com"
                  className="block text-[#061A17] hover:text-[#1E6C5D] transition break-all font-medium"
                  dir="ltr"
                >
                  Joinus@optimiqconsultus.com
                </a>
              </div>

              <div className="py-5 space-y-1.5">
                <div className="mono-label text-[10px] text-[#1E6C5D]">
                  {isAr ? 'الخط المباشر' : 'Direct Line'}
                </div>
                <a
                  href="tel:+919168772020"
                  className="block serif-brand text-3xl text-[#061A17] hover:text-[#1E6C5D] transition tabular-nums"
                  dir="ltr"
                >
                  +91 9168772020
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mono-label text-[10px] text-[#061A17]">
              <span>{isAr ? 'الهند' : 'India'}</span>
              <span className="text-[#2E8C77]">·</span>
              <span>{isAr ? 'الإمارات' : 'UAE'}</span>
              <span className="text-[#2E8C77]">·</span>
              <span>{isAr ? 'السعودية' : 'Saudi Arabia'}</span>
            </div>
          </div>
        </div>
      </section>

      <FaqSection pageKey="contact" surfaceClass="surface-paper" />
    </div>
  );
}
