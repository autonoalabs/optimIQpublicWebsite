'use client';

import React, { useState } from 'react';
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
      router.push('/thank-you?type=contact');
    } catch {
      setErrorMsg('Network error while submitting. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="fade-enter">
      <section className="surface-dark py-16 hairline-bottom">
        <div className="max-w-5xl mx-auto px-4 space-y-3">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#7BD5C2]">
            {isAr ? 'تواصل معنا' : 'CONTACT US'}
          </div>
          <h1 className="serif-brand text-4xl sm:text-5xl font-bold text-[#F4FBF9]">
            {isAr ? 'لنبدأ محادثة مباشرة' : "Let's Start a Direct Conversation"}
          </h1>
          <p className="text-base text-[#DFEFEA] max-w-2xl">
            {isAr
              ? 'نرد على جميع الاستفسارات خلال يوم عمل واحد.'
              : 'We respond to all client, practitioner, and firm inquiries within 1 business day.'}
          </p>
        </div>
      </section>

      <section className="py-16 surface-mist">
        <div className="max-w-5xl mx-auto px-4 space-y-10">
          <div className="bg-[#F4FBF9] rounded-3xl p-8 sm:p-10 border border-[#2E8C77]/40 shadow-md max-w-3xl">
            <h2 className="serif-brand text-3xl font-semibold text-[#0C2E2A]">
              {isAr ? 'أرسل لنا رسالة' : 'Send Us a Message'}
            </h2>
            <p className="text-xs text-[#144D43] mt-1 mb-6">
              {isAr ? 'نرد خلال يوم عمل واحد.' : 'We reply within 1 business day.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-full-name" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'الاسم الكامل *' : 'Full name *'}
                  </label>
                  <input
                    id="contact-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-white text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'البريد الإلكتروني *' : 'Email *'}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-white text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'الهاتف / واتساب' : 'Phone / WhatsApp'}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+966 / +971 / +91 ..."
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-white text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-sender-role" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                    {isAr ? 'الصفة *' : 'I am a *'}
                  </label>
                  <select
                    id="contact-sender-role"
                    value={senderRole}
                    onChange={(e) => setSenderRole(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-white text-sm"
                  >
                    <option>Client</option>
                    <option>Consultant</option>
                    <option>Firm</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold uppercase text-[#0C2E2A] mb-1">
                  {isAr ? 'الرسالة *' : 'Message *'}
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you?"
                  className="w-full px-4 py-3 rounded-xl border border-[#2E8C77]/50 bg-white text-sm"
                />
              </div>

              {errorMsg && (
                <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-900 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="btn-deep-teal px-7 py-3.5 rounded-xl text-sm disabled:opacity-60 inline-flex items-center gap-2"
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
          </div>

          <div className="bg-[#0C2E2A] text-[#F4FBF9] p-7 rounded-2xl flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
            <div className="space-y-1.5">
              <div>
                <strong className="text-[#7BD5C2]">Clients:</strong>{' '}
                <a href="mailto:Solutions@optimiqconsultus.com" className="text-[#9FE7D6] underline">
                  Solutions@optimiqconsultus.com
                </a>{' '}
                ·{' '}
                <a href="mailto:connect@optimiq-consultus.com" className="text-[#9FE7D6] underline">
                  connect@optimiq-consultus.com
                </a>
              </div>
              <div>
                <strong className="text-[#7BD5C2]">Professionals:</strong>{' '}
                <a href="mailto:Joinus@optimiqconsultus.com" className="text-[#9FE7D6] underline">
                  Joinus@optimiqconsultus.com
                </a>
              </div>
              <div>
                <strong className="text-[#7BD5C2]">Direct Line:</strong>{' '}
                <a href="tel:+919168772020" className="text-[#F4FBF9] font-semibold">
                  +91 9168772020
                </a>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-[#123B34] border border-[#2E8C77] text-[#7BD5C2] text-xs font-bold">
                India
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#123B34] border border-[#2E8C77] text-[#7BD5C2] text-xs font-bold">
                UAE
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#123B34] border border-[#2E8C77] text-[#7BD5C2] text-xs font-bold">
                Saudi Arabia
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection pageKey="contact" surfaceClass="surface-paper" />
    </div>
  );
}
