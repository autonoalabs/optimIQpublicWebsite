'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Calendar, MessageCircle, Mail, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useProtoUi } from './ProtoContext';
import { ProtoFaq } from './ProtoFaq';
import { SITE_CONFIG } from '@/config/siteConfig';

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
    <>
      <section style={{ background: 'var(--dt)', color: 'var(--pa)', padding: '72px 0' }}>
        <div className="wrap">
          <p className="eye">{isAr ? 'التواصل المباشر' : 'Direct Desk'}</p>
          <h1 style={{ fontSize: 'clamp(36px, 5vw, 54px)', marginBottom: 12 }}>
            {isAr ? 'لست متأكداً من أين تبدأ؟ ابدأ هنا.' : 'Not Sure Where to Start? Start Here.'}
          </h1>
          <p style={{ color: 'var(--ms)', fontSize: 19, marginBottom: 40 }}>
            {isAr ? 'نرد خلال يوم عمل واحد.' : 'We reply within 1 business day.'}
          </p>

          {/* 28 Dec 2026 spec: "Talk to Us Your Way." */}
          <h2 style={{ fontSize: 22, marginBottom: 16, color: 'var(--ml)' }}>
            {isAr ? 'تواصل معنا بالطريقة التي تناسبك.' : 'Talk to Us Your Way.'}
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 14,
              marginBottom: 44,
            }}
          >
            <button
              type="button"
              onClick={openBooking}
              style={{
                textAlign: 'start',
                background: 'var(--tn)',
                border: '1px solid var(--ts)',
                borderRadius: 18,
                padding: 22,
                color: 'var(--pa)',
                cursor: 'pointer',
                display: 'grid',
                gap: 8,
              }}
            >
              <Calendar size={22} color="#7BD5C2" />
              <strong style={{ fontSize: 18 }}>{isAr ? 'مكالمة Zoom' : 'Zoom call'}</strong>
              <span style={{ color: 'var(--ms)', fontSize: 14.5 }}>
                {isAr ? 'احجز 20 دقيقة مع الفريق المناسب.' : 'Book 20 minutes with the right desk.'}
              </span>
            </button>

            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textDecoration: 'none',
                background: 'var(--tn)',
                border: '1px solid var(--ts)',
                borderRadius: 18,
                padding: 22,
                color: 'var(--pa)',
                display: 'grid',
                gap: 8,
              }}
            >
              <MessageCircle size={22} color="#7BD5C2" />
              <strong style={{ fontSize: 18 }}>{isAr ? 'واتساب' : 'WhatsApp'}</strong>
              <span style={{ color: 'var(--ms)', fontSize: 14.5 }}>
                {isAr ? 'رسالة سريعة مباشرة إلى فريقنا.' : 'Quick message directly to our desk.'}
              </span>
            </a>

            <button
              type="button"
              onClick={openAssistant}
              style={{
                textAlign: 'start',
                background: 'var(--tn)',
                border: '1px solid var(--ts)',
                borderRadius: 18,
                padding: 22,
                color: 'var(--pa)',
                cursor: 'pointer',
                display: 'grid',
                gap: 8,
              }}
            >
              <Sparkles size={22} color="#7BD5C2" />
              <strong style={{ fontSize: 18 }}>{isAr ? 'اسأل OptimIQ' : 'AI assistant'}</strong>
              <span style={{ color: 'var(--ms)', fontSize: 14.5 }}>
                {isAr ? 'إجابات سريعة وتوجيه فوري.' : 'Instant routing and quick answers.'}
              </span>
            </button>

            <a
              href="#message"
              style={{
                textDecoration: 'none',
                background: 'var(--tn)',
                border: '1px solid var(--ts)',
                borderRadius: 18,
                padding: 22,
                color: 'var(--pa)',
                display: 'grid',
                gap: 8,
              }}
            >
              <Mail size={22} color="#7BD5C2" />
              <strong style={{ fontSize: 18 }}>{isAr ? 'رسالة' : 'Message'}</strong>
              <span style={{ color: 'var(--ms)', fontSize: 14.5 }}>
                {isAr ? 'أرسل تفاصيلك وسنرد بالبريد أو الهاتف.' : 'Write to us and choose how we reply.'}
              </span>
            </a>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 18,
            }}
          >
            {[
              {
                h: isAr ? 'أحتاج إلى خبير' : 'I need an expert',
                p: isAr ? 'انتقل إلى نموذج المتطلبات.' : 'Go to the requirement form.',
                cta: isAr ? 'شاركنا متطلباتك ←' : 'Share a Requirement →',
                href: '/for-clients#form',
              },
              {
                h: isAr ? 'أنا مستشار' : "I'm a consultant",
                p: isAr ? 'قدّم طلبك في دقيقتين.' : 'Apply in 2 minutes.',
                cta: isAr ? 'قدّم الآن ←' : 'Apply Now →',
                href: '/for-consultants#form',
              },
              {
                h: isAr ? 'أدير شركة استشارات' : 'I run a consulting firm',
                p: isAr ? 'سجّل كشريك معنا.' : 'Register as a partner.',
                cta: isAr ? 'سجّل شركتك ←' : 'Register Firm →',
                href: '/for-consulting-firms#form',
              },
            ].map((tile) => (
              <div
                key={tile.href}
                style={{
                  position: 'relative',
                  background: 'var(--tn)',
                  border: '1px solid var(--ts)',
                  borderRadius: 20,
                  padding: 28,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <h2 style={{ fontSize: 22 }}>{tile.h}</h2>
                <p style={{ color: 'var(--ms)', flex: 1 }}>{tile.p}</p>
                <Link
                  href={tile.href}
                  style={{ color: 'var(--mi)', fontWeight: 600, textDecoration: 'none' }}
                >
                  {tile.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 28 Dec 2026 spec: "What Happens Next." strip */}
      <section
        style={{
          padding: '44px 0',
          background: 'var(--card)',
          borderBottom: '1px solid var(--line)',
        }}
      >
        <div className="wrap">
          <h2 style={{ fontSize: 22, marginBottom: 20 }}>
            {isAr ? 'ماذا يحدث بعد ذلك.' : 'What Happens Next.'}
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 18,
            }}
          >
            {[
              [
                '1',
                isAr ? 'أرسل رسالتك أو اختر قناتك' : 'Reach out your way',
                isAr
                  ? 'نستقبل سؤالك عبر النموذج أو واتساب أو المكالمة.'
                  : 'Message us, book a Zoom slot or start on WhatsApp.',
              ],
              [
                '2',
                isAr ? 'توجيه مباشر للفريق المختص' : 'Routed to the right desk',
                isAr
                  ? 'يراجع الفريق المعني بالعملاء أو الممارسين أو الشراكات طلبك.'
                  : 'Handled directly by our client, talent or firm partnerships team.',
              ],
              [
                '3',
                isAr ? 'رد واضح خلال يوم عمل واحد' : 'Clear reply within 1 business day',
                isAr
                  ? 'نتواصل معك بالطريقة التي اخترتها وبخطوات عملية واضحة.'
                  : 'We follow up via your preferred channel with practical next steps.',
              ],
            ].map(([n, h, p]) => (
              <div key={n} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <span
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: 'var(--dt)',
                    color: 'var(--mi)',
                    fontWeight: 700,
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  {n}
                </span>
                <div>
                  <strong style={{ display: 'block', fontSize: 16.5, marginBottom: 2 }}>{h}</strong>
                  <span style={{ color: 'var(--soft)', fontSize: 15 }}>{p}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="message">
        <div
          className="wrap"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 32,
            alignItems: 'start',
          }}
        >
          <div>
            <h2 style={{ marginBottom: 20 }}>
              {isAr ? 'أرسل لنا رسالة.' : 'Send Us a Message.'}
            </h2>
            <form
              className="p-form"
              onSubmit={handleSubmit}
              noValidate
              style={{ background: 'var(--dt)' }}
            >
              <div className="f">
                <label htmlFor="ct-name">{isAr ? 'الاسم الكامل *' : 'Full name *'}</label>
                <input
                  id="ct-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={isAr ? 'اسمك الكامل' : 'Your full name'}
                />
              </div>

              <div className="f">
                <label htmlFor="ct-email">{isAr ? 'البريد الإلكتروني *' : 'Email *'}</label>
                <input
                  id="ct-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organization.com"
                />
              </div>

              <div className="f">
                <label htmlFor="ct-phone">{isAr ? 'الهاتف / واتساب' : 'Phone / WhatsApp'}</label>
                <input
                  id="ct-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+966 / +971 …"
                />
              </div>

              <fieldset className="f">
                <legend>{isAr ? 'أنا *' : 'I am a *'}</legend>
                <div className="need">
                  {(['Client', 'Consultant', 'Firm', 'Other'] as SenderRole[]).map((role) => (
                    <React.Fragment key={role}>
                      <input
                        id={`ct-role-${role}`}
                        type="radio"
                        name="ct-role"
                        checked={senderRole === role}
                        onChange={() => setSenderRole(role)}
                      />
                      <label htmlFor={`ct-role-${role}`}>{role}</label>
                    </React.Fragment>
                  ))}
                </div>
              </fieldset>

              <fieldset className="f w">
                <legend>{isAr ? 'أفضل طريقة للرد' : 'Best way to reply'}</legend>
                <div className="need">
                  {(['Email', 'WhatsApp', 'Phone'] as ReplyPref[]).map((ch) => (
                    <React.Fragment key={ch}>
                      <input
                        id={`ct-pref-${ch}`}
                        type="radio"
                        name="ct-pref"
                        checked={replyPref === ch}
                        onChange={() => setReplyPref(ch)}
                      />
                      <label htmlFor={`ct-pref-${ch}`}>{ch}</label>
                    </React.Fragment>
                  ))}
                </div>
              </fieldset>

              <div className="f w">
                <label htmlFor="ct-msg">{isAr ? 'الرسالة *' : 'Message *'}</label>
                <textarea
                  id="ct-msg"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={isAr ? 'كيف يمكننا مساعدتك؟' : 'How can we help?'}
                />
              </div>

              <div className="hp-field" aria-hidden="true">
                <label htmlFor="ct-web">Company website</label>
                <input
                  id="ct-web"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteHp}
                  onChange={(e) => setWebsiteHp(e.target.value)}
                />
              </div>

              {error && (
                <div className="form-err" role="alert">
                  {error}
                </div>
              )}

              <div className="f w">
                <button
                  className="btn mint"
                  type="submit"
                  disabled={submitting}
                  style={{ justifySelf: 'start' }}
                >
                  {submitting
                    ? isAr ? 'جارٍ الإرسال...' : 'Sending...'
                    : isAr ? 'إرسال الرسالة' : 'Send Message'}
                </button>
              </div>

              <p style={{ gridColumn: '1 / -1', color: 'var(--ml)', fontSize: 14 }}>
                {isAr
                  ? 'نستخدم بياناتك للرد عليك فقط. اطّلع على '
                  : 'We use your details only to reply to you. See our '}
                <Link href="/privacy" style={{ color: 'var(--mi)', textDecoration: 'underline' }}>
                  {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </Link>
                .
              </p>
            </form>
          </div>

          <div>
            <h2 style={{ marginBottom: 20 }}>
              {isAr ? 'تواصل مع الفريق المختص.' : 'Reach the Right Desk.'}
            </h2>
            <div
              style={{
                background: 'var(--card)',
                border: '1px solid var(--line)',
                borderRadius: 22,
                padding: 30,
                display: 'grid',
                gap: 18,
              }}
            >
              <div>
                <b style={{ display: 'block', fontSize: 14, color: 'var(--soft)', marginBottom: 2 }}>
                  {isAr ? 'العملاء والشراكات' : 'Clients & partnerships'}
                </b>
                <a
                  href={`mailto:${SITE_CONFIG.clientsEmail}`}
                  style={{ fontSize: 17, fontWeight: 600, textDecoration: 'none', overflowWrap: 'anywhere' }}
                >
                  {SITE_CONFIG.clientsEmail}
                </a>
              </div>

              <div>
                <b style={{ display: 'block', fontSize: 14, color: 'var(--soft)', marginBottom: 2 }}>
                  {isAr ? 'المستشارون والخبراء ومديرو المشاريع' : 'Consultants, advisors and PMs'}
                </b>
                <a
                  href={`mailto:${SITE_CONFIG.professionalsEmail}`}
                  style={{ fontSize: 17, fontWeight: 600, textDecoration: 'none', overflowWrap: 'anywhere' }}
                >
                  {SITE_CONFIG.professionalsEmail}
                </a>
              </div>

              <div>
                <b style={{ display: 'block', fontSize: 14, color: 'var(--soft)', marginBottom: 2 }}>
                  {isAr ? 'الهاتف وواتساب' : 'Phone and WhatsApp'}
                </b>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    dir="ltr"
                    style={{ fontSize: 17, fontWeight: 600, textDecoration: 'none' }}
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--acc)' }}
                  >
                    {isAr ? 'واتساب ←' : 'WhatsApp →'}
                  </a>
                </div>
              </div>

              <div>
                <b style={{ display: 'block', fontSize: 14, color: 'var(--soft)', marginBottom: 2 }}>
                  {isAr ? 'ساعات العمل' : 'Working hours'}
                </b>
                <span style={{ fontSize: 16, fontWeight: 600 }}>
                  {isAr ? SITE_CONFIG.workingHoursAr : SITE_CONFIG.workingHoursEn}
                </span>
              </div>

              <div>
                <b style={{ display: 'block', fontSize: 14, color: 'var(--soft)', marginBottom: 6 }}>
                  {isAr ? 'تفضّل الحديث مباشرة؟' : 'Prefer to talk?'}
                </b>
                <button type="button" className="btn teal" onClick={openBooking}>
                  {isAr ? 'احجز مكالمة لمدة 20 دقيقة' : 'Book a 20-minute call'}
                </button>
              </div>

              <div>
                <b style={{ display: 'block', fontSize: 14, color: 'var(--soft)', marginBottom: 8 }}>
                  {isAr ? 'أين نعمل' : 'Where we work'}
                </b>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {[isAr ? 'الهند' : 'India', isAr ? 'الإمارات' : 'UAE', isAr ? 'المملكة العربية السعودية' : 'Saudi Arabia'].map(
                    (loc) => (
                      <span
                        key={loc}
                        style={{
                          border: '1.5px solid var(--line)',
                          borderRadius: 999,
                          padding: '6px 14px',
                          fontSize: 15,
                          fontWeight: 500,
                        }}
                      >
                        {loc}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProtoFaq
        title={isAr ? 'أسئلة حول التواصل معنا.' : 'Questions About Contacting Us.'}
        items={faqs}
        paddingTop={0}
      />
    </>
  );
}
