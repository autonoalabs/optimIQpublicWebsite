'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Calendar, Loader2, Mail, MessageCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SITE_CONFIG } from '@/config/siteConfig';
import { useProtoUi } from './ProtoContext';
import { ProtoFaq } from './ProtoFaq';

type ReplyPref = 'Email' | 'WhatsApp' | 'Phone';
type SenderRole = 'Client' | 'Consultant' | 'Firm' | 'Other';

export function ProtoContact() {
  const { lang, isAr } = useLanguage();
  const { openBooking, openAssistant } = useProtoUi();
  const router = useRouter();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [senderRole, setSenderRole] = useState<SenderRole>('Client');
  const [replyPref, setReplyPref] = useState<ReplyPref>('Email');
  const [message, setMessage] = useState('');
  const [websiteHp, setWebsiteHp] = useState('');
  const [loadedAt] = useState(() => Date.now());
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !email.trim() || !email.includes('@') || message.trim().length < 5) {
      setError(
        isAr
          ? 'يرجى تعبئة الاسم والبريد الإلكتروني الصحيح ورسالتك.'
          : 'Please complete your name, a valid email address and your message.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const fullMessage = `Preferred reply channel: ${replyPref}\n\n${message.trim()}`;
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'contact',
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          senderRole,
          message: fullMessage,
          language: lang,
          websiteHp,
          formLoadedAt: loadedAt,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(
          data.error ||
            (isAr
              ? 'تعذّر إرسال الرسالة. يرجى المحاولة مجدداً.'
              : 'Could not send your message. Please try again.')
        );
        return;
      }
      router.push('/thank-you-message');
    } catch {
      setError(
        isAr
          ? 'خطأ في الاتصال بالخادم. يرجى المحاولة مجدداً.'
          : 'Connection error. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const faqs = [
    {
      q: isAr ? 'ما سرعة الرد على الرسائل؟' : 'How quickly will you reply?',
      a: isAr
        ? 'نرد خلال يوم عمل واحد للعملاء والممارسين وشركات الاستشارات.'
        : 'Within 1 business day, for clients, professionals and firms.',
    },
    {
      q: isAr ? 'هل ينشئ هذا النموذج حساباً في بوابة الأعضاء؟' : 'Does this form create a Members Portal account?',
      a: isAr
        ? 'لا. يرسل رسالة إلى فريقنا فقط. لإنشاء حساب، قدّم طلبك من الصفحة المخصّصة لك.'
        : 'No. It only sends us a message. To create an account, apply or register from the page for your audience.',
    },
    {
      q: isAr ? 'أي بريد إلكتروني أستخدم؟' : 'Which email address should I use?',
      a: isAr
        ? `للعملاء والشراكات: ${SITE_CONFIG.clientsEmail}. للمستشارين والخبراء ومديري المشاريع: ${SITE_CONFIG.professionalsEmail}.`
        : `Clients and partnerships: ${SITE_CONFIG.clientsEmail}. Consultants, advisors and PMs: ${SITE_CONFIG.professionalsEmail}.`,
    },
    {
      q: isAr ? 'ما المناطق وساعات العمل؟' : 'Which regions and time zones do you cover?',
      a: isAr
        ? `نعمل مع العملاء في دول الخليج وخارجها، ${SITE_CONFIG.workingHoursAr}.`
        : `We work with clients across the GCC and beyond, ${SITE_CONFIG.workingHoursEn}.`,
    },
    {
      q: isAr ? 'هل يمكنني حجز مكالمة فيديو مباشرة؟' : 'Can I book a live video call before filling a form?',
      a: isAr
        ? 'نعم. استخدم خيار “احجز مكالمة Zoom لمدة 20 دقيقة” أعلاه وسنرتّب الوقت المناسب لك.'
        : 'Yes. Select “Book a Zoom Call” above to arrange a 20-minute introduction with the right desk.',
    },
    {
      q: isAr ? 'هل التواصل عبر واتساب رسمي وسري؟' : 'Is WhatsApp support confidential?',
      a: isAr
        ? 'نعم. تُستخدم محادثتك فقط لتوجيهك للفريق المناسب، وننصح بعدم مشاركة بيانات حساسة قبل اتفاقية سرية.'
        : 'Yes. WhatsApp messages are handled by our desk to route you quickly; please avoid sharing confidential documents prior to an NDA.',
    },
    {
      q: isAr ? 'هل توقعون اتفاقية عدم إفصاح (NDA)؟' : 'Can we sign an NDA before discussing our project?',
      a: isAr
        ? 'بالطبع. اذكر ذلك في رسالتك أو خلال المكالمة الأولى وسيرسل فريقنا المسودة المعتمدة.'
        : 'Yes. Mention it in your message or during our intro call and we will arrange one before detailed scoping.',
    },
  ];

  return (
    <div className="fade-enter">
      {/* Dark Masthead + Talk to Us Your Way */}
      <section className="surface-dark editorial-grid-dark py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-5 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#7BD5C2] flex-shrink-0" aria-hidden="true" />
              <span className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#F4FBF9]">
                {isAr ? 'التواصل المباشر' : 'Direct Desk'}
              </span>
            </div>
            <h1 className="serif-brand text-[2.4rem] sm:text-[3.8rem] leading-[1.03] font-normal text-[#F5F7F5]">
              {isAr ? 'لست متأكداً من أين تبدأ؟' : 'Not Sure Where to Start?'}{' '}
              <em className="italic text-[#9FE7D6]">{isAr ? 'ابدأ هنا.' : 'Start Here.'}</em>
            </h1>
            <p className="text-[16.5px] sm:text-[18px] text-[#C6DCD5] leading-[1.72]">
              {isAr ? 'نرد خلال يوم عمل واحد.' : 'We reply within 1 business day.'}
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#7BD5C2]/20">
            <div className="mono-label text-[14px] text-[#9FE7D6]">
              {isAr ? 'تواصل معنا بالطريقة التي تناسبك.' : 'Talk to Us Your Way.'}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 lg:divide-x rtl:lg:divide-x-reverse divide-[#7BD5C2]/20">
              <button
                type="button"
                onClick={openBooking}
                className="text-start pt-4 sm:pt-0 space-y-2 group"
              >
                <Calendar className="w-4 h-4 text-[#7BD5C2]" />
                <div className="serif-brand text-xl text-[#F5F7F5] group-hover:text-[#7BD5C2] transition-colors">
                  {isAr ? 'مكالمة Zoom' : 'Zoom call'}
                </div>
                <p className="text-[16px] text-[#9EB9B0]">
                  {isAr ? 'احجز 20 دقيقة مع الفريق المناسب.' : 'Book 20 minutes with the right desk.'}
                </p>
              </button>

              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-start pt-4 sm:pt-0 lg:ps-6 space-y-2 group block"
              >
                <MessageCircle className="w-4 h-4 text-[#7BD5C2]" />
                <div className="serif-brand text-xl text-[#F5F7F5] group-hover:text-[#7BD5C2] transition-colors">
                  {isAr ? 'واتساب' : 'WhatsApp'}
                </div>
                <p className="text-[16px] text-[#9EB9B0]">
                  {isAr ? 'رسالة سريعة مباشرة إلى فريقنا.' : 'Quick message directly to our desk.'}
                </p>
              </a>

              <button
                type="button"
                onClick={openAssistant}
                className="text-start pt-4 sm:pt-0 lg:ps-6 space-y-2 group"
              >
                <Sparkles className="w-4 h-4 text-[#7BD5C2]" />
                <div className="serif-brand text-xl text-[#F5F7F5] group-hover:text-[#7BD5C2] transition-colors">
                  {isAr ? 'اسأل OptimIQ' : 'AI assistant'}
                </div>
                <p className="text-[16px] text-[#9EB9B0]">
                  {isAr ? 'إجابات سريعة وتوجيه فوري.' : 'Instant routing and quick answers.'}
                </p>
              </button>

              <a
                href="#message"
                className="text-start pt-4 sm:pt-0 lg:ps-6 space-y-2 group block"
              >
                <Mail className="w-4 h-4 text-[#7BD5C2]" />
                <div className="serif-brand text-xl text-[#F5F7F5] group-hover:text-[#7BD5C2] transition-colors">
                  {isAr ? 'رسالة' : 'Message'}
                </div>
                <p className="text-[16px] text-[#9EB9B0]">
                  {isAr ? 'أرسل تفاصيلك وسنرد بالبريد أو الهاتف.' : 'Write to us and choose how we reply.'}
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Three open hairline routing tiles */}
      <section className="py-12 surface-paper border-b border-[#C6D4CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#C6D4CE]">
          {[
            {
              label: isAr ? 'أحتاج إلى خبير' : 'I need an expert',
              cta: isAr ? 'شاركنا متطلباتك ←' : 'Share a Requirement →',
              href: '/for-clients#form',
            },
            {
              label: isAr ? 'أنا مستشار' : "I'm a consultant",
              cta: isAr ? 'قدّم الآن ←' : 'Apply Now →',
              href: '/for-consultants#form',
            },
            {
              label: isAr ? 'أدير شركة استشارات' : 'I run a consulting firm',
              cta: isAr ? 'سجّل شركتك ←' : 'Register Firm →',
              href: '/for-consulting-firms#form',
            },
          ].map((tile, i) => (
            <Link
              key={tile.href}
              href={tile.href}
              className={`group block pt-5 md:pt-0 space-y-2 ${i > 0 ? 'md:ps-8' : ''}`}
            >
              <div className="mono-label text-[14px] text-[#1E6C5D]">{tile.label}</div>
              <div className="serif-brand text-2xl text-[#061A17] group-hover:text-[#1E6C5D] transition-colors">
                {tile.cta}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* What Happens Next */}
      <section className="py-12 surface-paper border-b border-[#C6D4CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2.5 text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-[#061A17]">
            <span className="w-5 h-[2px] bg-[#2E8C77] flex-shrink-0" aria-hidden="true" />
            <span>{isAr ? 'ماذا يحدث بعد ذلك.' : 'What Happens Next.'}</span>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              [
                '01',
                isAr ? 'أرسل رسالتك أو اختر قناتك' : 'Reach out your way',
                isAr
                  ? 'نستقبل سؤالك عبر النموذج أو واتساب أو المكالمة.'
                  : 'Message us, book a Zoom slot or start on WhatsApp.',
              ],
              [
                '02',
                isAr ? 'توجيه مباشر للفريق المختص' : 'Routed to the right desk',
                isAr
                  ? 'يراجع الفريق المعني بالعملاء أو الممارسين أو الشراكات طلبك.'
                  : 'Handled directly by our client, talent or firm partnerships team.',
              ],
              [
                '03',
                isAr ? 'رد واضح خلال يوم عمل واحد' : 'Clear reply within 1 business day',
                isAr
                  ? 'نتواصل معك بالطريقة التي اخترتها وبخطوات عملية واضحة.'
                  : 'We follow up via your preferred channel with practical next steps.',
              ],
            ].map(([n, h, p]) => (
              <div key={n} className="flex items-start gap-4">
                <span className="w-8 h-8 bg-[#061A17] text-[#7BD5C2] flex items-center justify-center mono-label text-[14px] flex-shrink-0">
                  {n}
                </span>
                <div className="space-y-1">
                  <div className="text-[16.5px] font-semibold text-[#061A17]">{h}</div>
                  <p className="text-[16.5px] text-[#47615A]">{p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open split layout on Mist — zero boxed form */}
      <section id="message" className="py-20 lg:py-28 bg-[#E6ECE9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8" noValidate>
            <div className="pb-4 border-b border-[#9FB5AD] space-y-1">
              <div className="mono-label text-[14px] text-[#1E6C5D]">
                {isAr ? 'مراسلة مباشرة' : 'Inquiry Form'}
              </div>
              <h2 className="serif-brand text-3xl font-normal text-[#061A17]">
                {isAr ? 'أرسل لنا رسالة.' : 'Send Us a Message.'}
              </h2>
            </div>

            <div className="sr-only" aria-hidden="true">
              <label htmlFor="ct-web">Company Website</label>
              <input
                id="ct-web"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteHp}
                onChange={(e) => setWebsiteHp(e.target.value)}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="ct-name" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'الاسم الكامل *' : 'Full name *'}
                </label>
                <input
                  id="ct-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={isAr ? 'اسمك الكامل' : 'Your full name'}
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="ct-email" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'البريد الإلكتروني *' : 'Email *'}
                </label>
                <input
                  id="ct-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organization.com"
                  className="editorial-input"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <label htmlFor="ct-phone" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'الهاتف / واتساب' : 'Phone / WhatsApp'}
                </label>
                <input
                  id="ct-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+966 / +971 …"
                  className="editorial-input"
                />
              </div>
              <div>
                <label htmlFor="ct-role" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                  {isAr ? 'أنا *' : 'I am a *'}
                </label>
                <select
                  id="ct-role"
                  value={senderRole}
                  onChange={(e) => setSenderRole(e.target.value as SenderRole)}
                  className="editorial-input"
                >
                  <option value="Client">Client</option>
                  <option value="Consultant">Consultant</option>
                  <option value="Firm">Firm</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="space-y-2.5">
              <span className="block mono-label text-[14px] text-[#1E6C5D]">
                {isAr ? 'أفضل طريقة للرد' : 'Best way to reply'}
              </span>
              <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-[#B8C8C2]" role="group">
                {(['Email', 'WhatsApp', 'Phone'] as ReplyPref[]).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setReplyPref(ch)}
                    className={`pb-3 text-[16px] transition-colors border-b-2 -mb-px ${
                      replyPref === ch
                        ? 'border-[#061A17] text-[#061A17] font-semibold'
                        : 'border-transparent text-[#47615A] hover:text-[#061A17]'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="ct-msg" className="block text-[15.5px] font-semibold tracking-[-0.005em] text-[#0C2E2A] mb-1.5">
                {isAr ? 'الرسالة *' : 'Message *'}
              </label>
              <textarea
                id="ct-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={isAr ? 'كيف يمكننا مساعدتك؟' : 'How can we help?'}
                className="editorial-input"
              />
            </div>

            {error && (
              <div role="alert" className="py-3 border-b border-red-400 text-red-900 text-[14.5px] font-semibold">
                {error}
              </div>
            )}

            <div className="space-y-3">
              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="btn-deep-teal rounded-[2px] px-8 py-4 text-[16px] disabled:opacity-60 inline-flex items-center gap-2 min-h-[48px]"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>
                  {submitting
                    ? isAr ? 'جارٍ الإرسال...' : 'Sending...'
                    : isAr ? 'إرسال الرسالة' : 'Send Message'}
                </span>
              </button>
              <p className="text-[16px] text-[#47615A]">
                {isAr
                  ? 'نستخدم بياناتك للرد عليك فقط. اطّلع على '
                  : 'We use your details only to reply to you. See our '}
                <Link href="/privacy" className="text-[#061A17] font-semibold underline underline-offset-4">
                  {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </Link>
                .
              </p>
            </div>
          </form>

          {/* Open typographic directory */}
          <div className="lg:col-span-5 lg:ps-8 lg:border-s border-[#B8C8C2] space-y-10">
            <div className="space-y-2">
              <div className="mono-label text-[14px] text-[#1E6C5D]">
                {isAr ? 'قنوات الاتصال المباشرة' : 'Direct Advisory Desks'}
              </div>
              <h3 className="serif-brand text-3xl font-normal text-[#061A17]">
                {isAr ? 'تواصل مع الفريق المختص.' : 'Reach the Right Desk.'}
              </h3>
            </div>

            <div className="divide-y divide-[#B8C8C2] border-t border-b border-[#B8C8C2] text-[17.5px]">
              <div className="py-5 space-y-1.5">
                <div className="mono-label text-[14px] text-[#1E6C5D]">
                  {isAr ? 'العملاء والشراكات' : 'Clients & partnerships'}
                </div>
                <a
                  href={`mailto:${SITE_CONFIG.clientsEmail}`}
                  className="inline-flex items-center min-h-[28px] text-[#061A17] hover:text-[#1E6C5D] transition break-all font-medium"
                  dir="ltr"
                >
                  {SITE_CONFIG.clientsEmail}
                </a>
              </div>

              <div className="py-5 space-y-1.5">
                <div className="mono-label text-[14px] text-[#1E6C5D]">
                  {isAr ? 'المستشارون والخبراء ومديرو المشاريع' : 'Consultants, advisors and PMs'}
                </div>
                <a
                  href={`mailto:${SITE_CONFIG.professionalsEmail}`}
                  className="inline-flex items-center min-h-[28px] text-[#061A17] hover:text-[#1E6C5D] transition break-all font-medium"
                  dir="ltr"
                >
                  {SITE_CONFIG.professionalsEmail}
                </a>
              </div>

              <div className="py-5 space-y-1.5">
                <div className="mono-label text-[14px] text-[#1E6C5D]">
                  {isAr ? 'الهاتف وواتساب' : 'Phone and WhatsApp'}
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="serif-brand text-3xl text-[#061A17] hover:text-[#1E6C5D] transition tabular-nums"
                    dir="ltr"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[28px] text-[16px] font-semibold text-[#1E6C5D] underline underline-offset-4"
                  >
                    {isAr ? 'واتساب ←' : 'WhatsApp →'}
                  </a>
                </div>
              </div>

              <div className="py-5 space-y-1.5">
                <div className="mono-label text-[14px] text-[#1E6C5D]">
                  {isAr ? 'ساعات العمل' : 'Working hours'}
                </div>
                <div className="text-[16px] text-[#061A17] font-medium">
                  {isAr ? SITE_CONFIG.workingHoursAr : SITE_CONFIG.workingHoursEn}
                </div>
              </div>

              <div className="py-5 space-y-3">
                <div className="mono-label text-[14px] text-[#1E6C5D]">
                  {isAr ? 'تفضّل الحديث مباشرة؟' : 'Prefer to talk?'}
                </div>
                <button
                  type="button"
                  onClick={openBooking}
                  className="btn-deep-teal rounded-[2px] px-5 py-2.5 text-[15.5px] min-h-[44px]"
                >
                  {isAr ? 'احجز مكالمة لمدة 20 دقيقة' : 'Book a 20-minute call'}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mono-label text-[14px] text-[#061A17]">
              <span>{isAr ? 'الهند' : 'India'}</span>
              <span className="text-[#2E8C77]">·</span>
              <span>{isAr ? 'الإمارات' : 'UAE'}</span>
              <span className="text-[#2E8C77]">·</span>
              <span>{isAr ? 'السعودية' : 'Saudi Arabia'}</span>
            </div>
          </div>
        </div>
      </section>

      <ProtoFaq
        title={isAr ? 'أسئلة حول التواصل معنا.' : 'Questions About Contacting Us.'}
        items={faqs}
        surfaceClass="surface-paper"
      />
    </div>
  );
}
