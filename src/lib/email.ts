import nodemailer from 'nodemailer';
import {
  getEnvironmentEmailPrefix,
  getRuntimeMembersPortalLoginUrl,
  getSmtpConfig,
} from '@/lib/env';
import { buildZoomIcsInvite, DEFAULT_MEETING_EMAIL } from '@/lib/ics';

export interface WelcomeEmailPayload {
  email: string;
  fullName: string;
  userType: 'consultant' | 'firm' | 'client';
  temporaryPassword: string;
  language: 'en' | 'ar';
}

export interface WelcomeEmailResult {
  sent: boolean;
  reason?: 'smtp_not_configured' | 'portal_url_invalid' | 'send_failed';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Emails a newly registered user their temporary Members Portal password.
 * On first login, the Members Portal forces a password change (`must_change_password = 1`).
 * Never logs or returns the plaintext password.
 */
export async function sendWelcomeTempPasswordEmail(
  payload: WelcomeEmailPayload
): Promise<WelcomeEmailResult> {
  const config = getSmtpConfig();
  if (!config) {
    console.warn('Welcome email skipped: SMTP environment variables are not configured.', {
      hasHost: Boolean(process.env.SMTP_HOST?.trim()),
      hasUser: Boolean(process.env.SMTP_USER?.trim()),
      hasPass: Boolean(process.env.SMTP_PASSWORD?.trim()),
      hasFrom: Boolean(process.env.SMTP_FROM?.trim()),
      port: process.env.SMTP_PORT || '587(default)',
    });
    return { sent: false, reason: 'smtp_not_configured' };
  }

  let loginUrl: string;
  try {
    loginUrl = getRuntimeMembersPortalLoginUrl();
  } catch (error) {
    console.error(
      'Welcome email aborted due to invalid portal URL config:',
      error instanceof Error ? error.message : 'unknown error'
    );
    return { sent: false, reason: 'portal_url_invalid' };
  }

  const subjectPrefix = getEnvironmentEmailPrefix();
  const safeName = escapeHtml(payload.fullName);
  const safeEmail = escapeHtml(payload.email);
  const safeTempPassword = escapeHtml(payload.temporaryPassword);
  const safeLoginUrl = escapeHtml(loginUrl);

  const isAr = payload.language === 'ar';
  const subject = `${subjectPrefix}${
    isAr
      ? 'بيانات الدخول المؤقتة إلى بوابة أعضاء OptimIQ Consultus'
      : 'Your OptimIQ Consultus Members Portal temporary login'
  }`;

  const text = isAr
    ? [
        `مرحباً ${payload.fullName}،`,
        '',
        'تم إنشاء حسابك في بوابة أعضاء OptimIQ Consultus بنجاح.',
        '',
        `رابط تسجيل الدخول: ${loginUrl}`,
        `البريد الإلكتروني: ${payload.email}`,
        `كلمة المرور المؤقتة: ${payload.temporaryPassword}`,
        '',
        'عند تسجيل الدخول لأول مرة، سيُطلب منك تغيير كلمة المرور المؤقتة فوراً.',
        '',
        'فريق OptimIQ Consultus',
      ].join('\n')
    : [
        `Hello ${payload.fullName},`,
        '',
        'Your OptimIQ Consultus Members Portal account has been created.',
        '',
        `Login URL: ${loginUrl}`,
        `Email: ${payload.email}`,
        `Temporary password: ${payload.temporaryPassword}`,
        '',
        'For security, you will be asked to set a new password the first time you sign in.',
        '',
        'OptimIQ Consultus Team',
      ].join('\n');

  const html = isAr
    ? `<div dir="rtl" style="font-family:Arial,sans-serif;line-height:1.6;color:#0C2E2A">
        <p>مرحباً ${safeName}،</p>
        <p>تم إنشاء حسابك في بوابة أعضاء <strong>OptimIQ Consultus</strong> بنجاح.</p>
        <p><strong>البريد الإلكتروني:</strong> ${safeEmail}<br/>
        <strong>كلمة المرور المؤقتة:</strong> <code>${safeTempPassword}</code></p>
        <p><a href="${safeLoginUrl}" style="display:inline-block;padding:10px 18px;background:#0C2E2A;color:#F4FBF9;text-decoration:none;border-radius:8px;">تسجيل الدخول إلى بوابة الأعضاء</a></p>
        <p>عند تسجيل الدخول لأول مرة، سيُطلب منك تغيير كلمة المرور المؤقتة فوراً.</p>
        <p>فريق OptimIQ Consultus</p>
      </div>`
    : `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#0C2E2A">
        <p>Hello ${safeName},</p>
        <p>Your <strong>OptimIQ Consultus Members Portal</strong> account has been created.</p>
        <p><strong>Email:</strong> ${safeEmail}<br/>
        <strong>Temporary password:</strong> <code>${safeTempPassword}</code></p>
        <p><a href="${safeLoginUrl}" style="display:inline-block;padding:10px 18px;background:#0C2E2A;color:#F4FBF9;text-decoration:none;border-radius:8px;">Sign in to the Members Portal</a></p>
        <p>For security, you will be asked to set a new password the first time you sign in.</p>
        <p>OptimIQ Consultus Team</p>
      </div>`;

  try {
    const transport = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      requireTLS: config.requireTLS,
      auth: config.auth,
    });

    await transport.sendMail({
      from: config.from,
      to: payload.email,
      subject,
      text,
      html,
    });

    return { sent: true };
  } catch (error) {
    const err = error as { code?: string; message?: string };
    console.error('Failed to send welcome temporary password email:', {
      host: config.host,
      port: config.port,
      secure: config.secure,
      code: err?.code,
      message: error instanceof Error ? error.message : 'unknown error',
    });
    return { sent: false, reason: 'send_failed' };
  }
}

export interface ZoomBookingEmailPayload {
  bookingId?: number;
  email: string;
  fullName: string;
  phone?: string | null;
  organization?: string | null;
  slotDate: string;
  startTime: string;
  endTime: string;
  timezone: string;
  audience: string;
  topic?: string;
  joinUrl?: string | null;
  password?: string | null;
  icsContent?: string;
  providerLabel?: string;
  language: 'en' | 'ar';
}

export async function sendZoomBookingEmail(
  payload: ZoomBookingEmailPayload
): Promise<WelcomeEmailResult> {
  const config = getSmtpConfig();
  if (!config) {
    return { sent: false, reason: 'smtp_not_configured' };
  }

  const subjectPrefix = getEnvironmentEmailPrefix();
  const isAr = payload.language === 'ar';
  const providerName = payload.providerLabel || 'Zoom';
  const safeProvider = escapeHtml(providerName);
  const safeName = escapeHtml(payload.fullName);
  const safeDate = escapeHtml(payload.slotDate);
  const safeTime = escapeHtml(`${payload.startTime} – ${payload.endTime} (${payload.timezone})`);
  const safeTopic = payload.topic ? escapeHtml(payload.topic) : '';
  const safeJoinUrl = payload.joinUrl ? escapeHtml(payload.joinUrl) : '';
  const safePassword = payload.password ? escapeHtml(payload.password) : '';
  const hostNotify = (
    process.env.ZOOM_HOST_NOTIFY_EMAIL?.trim() || DEFAULT_MEETING_EMAIL
  ).toLowerCase();
  const safeHostNotify = escapeHtml(hostNotify);

  const meetingTitle = `OptimIQ Consultus — ${providerName} Intro Call (${payload.audience})`;
  const icsBody =
    payload.icsContent ||
    buildZoomIcsInvite({
      uid: `meeting-booking-${payload.bookingId ?? Date.now()}@optimiqconsultus.com`,
      title: meetingTitle,
      slotDate: payload.slotDate,
      startTime: payload.startTime,
      endTime: payload.endTime,
      timezone: payload.timezone,
      description: [
        `OptimIQ Consultus introduction call (${payload.audience})`,
        payload.topic ? `Topic: ${payload.topic}` : '',
        payload.joinUrl
          ? `${providerName} join link: ${payload.joinUrl}`
          : `${providerName} link to follow by email.`,
        payload.password ? `Passcode: ${payload.password}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
      location: payload.joinUrl || `${providerName} (link to follow by email)`,
      organizerEmail: hostNotify,
      attendeeEmail: payload.email,
      attendeeName: payload.fullName,
    });

  const icsAttachment = {
    filename: `optimiq-call-${payload.slotDate}.ics`,
    content: icsBody,
    contentType: 'text/calendar; method=REQUEST; charset=UTF-8',
  };

  const subject = `${subjectPrefix}${
    isAr
      ? `تأكيد حجز مكالمة ${providerName} — ${payload.slotDate} الساعة ${payload.startTime}`
      : `OptimIQ ${providerName} Call Confirmed — ${payload.slotDate} at ${payload.startTime} (${payload.timezone})`
  }`;

  const textLines = isAr
    ? [
        `مرحباً ${payload.fullName}،`,
        '',
        'تم تأكيد حجز مكالمتك التعريفية مع فريق OptimIQ Consultus.',
        `التاريخ: ${payload.slotDate}`,
        `الوقت: ${payload.startTime} – ${payload.endTime} (${payload.timezone})`,
        payload.topic ? `الموضوع: ${payload.topic}` : '',
        payload.joinUrl
          ? `رابط اجتماع ${providerName}: ${payload.joinUrl}`
          : `سيتم إرسال رابط اجتماع ${providerName} إلى بريدك الإلكتروني قبل موعد المكالمة.`,
        payload.password ? `رمز المرور: ${payload.password}` : '',
        '',
        'تم إرفاق ملف الدعوة (.ics) لإضافة الموعد مباشرة إلى تقويم Google أو Outlook أو Apple.',
        `للتعديل أو الإلغاء، راسلنا على ${hostNotify}.`,
        '',
        'فريق OptimIQ Consultus',
      ]
    : [
        `Hello ${payload.fullName},`,
        '',
        'Your OptimIQ Consultus introduction call is confirmed.',
        `Date: ${payload.slotDate}`,
        `Time: ${payload.startTime} – ${payload.endTime} (${payload.timezone})`,
        payload.topic ? `Topic: ${payload.topic}` : '',
        payload.joinUrl
          ? `${providerName} join link: ${payload.joinUrl}`
          : `Your ${providerName} meeting link will be emailed to you ahead of the call.`,
        payload.password ? `Passcode: ${payload.password}` : '',
        '',
        'A calendar invite (.ics) is attached so you can add this call straight to Google Calendar, Outlook, or Apple Calendar.',
        `To reschedule or cancel, reply to ${hostNotify}.`,
        '',
        'OptimIQ Consultus Team',
      ];

  const html = isAr
    ? `<div dir="rtl" style="font-family:Arial,sans-serif;line-height:1.6;color:#0C2E2A">
        <p>مرحباً ${safeName}،</p>
        <p>تم تأكيد حجز مكالمتك التعريفية مع فريق <strong>OptimIQ Consultus</strong>.</p>
        <p><strong>التاريخ:</strong> ${safeDate}<br/>
        <strong>الوقت:</strong> ${safeTime}${safeTopic ? `<br/><strong>الموضوع:</strong> ${safeTopic}` : ''}</p>
        ${
          safeJoinUrl
            ? `<p><a href="${safeJoinUrl}" style="display:inline-block;padding:10px 18px;background:#0C2E2A;color:#F4FBF9;text-decoration:none;border-radius:4px;">الانضمام إلى اجتماع ${safeProvider}</a>${
                safePassword ? `<br/><small>رمز المرور: <code>${safePassword}</code></small>` : ''
              }</p>`
            : `<p>سيتم إرسال رابط اجتماع ${safeProvider} إلى بريدك الإلكتروني قبل موعد المكالمة.</p>`
        }
        <p style="font-size:13px;color:#47615A">تم إرفاق ملف دعوة التقويم (<code>.ics</code>) لإضافته مباشرة إلى Google Calendar أو Outlook أو Apple Calendar.</p>
        <p>للتعديل أو الإلغاء: <a href="mailto:${safeHostNotify}">${safeHostNotify}</a></p>
      </div>`
    : `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#0C2E2A">
        <p>Hello ${safeName},</p>
        <p>Your <strong>OptimIQ Consultus</strong> introduction call is confirmed.</p>
        <p><strong>Date:</strong> ${safeDate}<br/>
        <strong>Time:</strong> ${safeTime}${safeTopic ? `<br/><strong>Topic:</strong> ${safeTopic}` : ''}</p>
        ${
          safeJoinUrl
            ? `<p><a href="${safeJoinUrl}" style="display:inline-block;padding:10px 18px;background:#0C2E2A;color:#F4FBF9;text-decoration:none;border-radius:4px;">Join ${safeProvider} Meeting</a>${
                safePassword ? `<br/><small>Passcode: <code>${safePassword}</code></small>` : ''
              }</p>`
            : `<p>Your ${safeProvider} meeting link will be emailed to you ahead of the call.</p>`
        }
        <p style="font-size:13px;color:#47615A">A calendar invite (<code>.ics</code>) is attached for Google Calendar, Outlook, and Apple Calendar.</p>
        <p>Need to reschedule? Email <a href="mailto:${safeHostNotify}">${safeHostNotify}</a>.</p>
      </div>`;

  try {
    const transport = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      requireTLS: config.requireTLS,
      auth: config.auth,
    });

    await transport.sendMail({
      from: config.from,
      to: payload.email,
      replyTo: hostNotify,
      subject,
      text: textLines.filter(Boolean).join('\n'),
      html,
      attachments: [icsAttachment],
    });

    // Host notification email with the same .ics invite attached
    if (hostNotify && hostNotify.includes('@')) {
      const hostText = [
        `New ${providerName} call booked by ${payload.fullName} (${payload.audience})`,
        `Email: ${payload.email}`,
        payload.phone ? `Phone / WhatsApp: ${payload.phone}` : '',
        payload.organization ? `Organization: ${payload.organization}` : '',
        `Date: ${payload.slotDate}`,
        `Time: ${payload.startTime} – ${payload.endTime} (${payload.timezone})`,
        payload.topic ? `Topic: ${payload.topic}` : '',
        payload.joinUrl ? `${providerName} join URL: ${payload.joinUrl}` : `${providerName} link pending (manual follow-up).`,
        payload.password ? `Passcode: ${payload.password}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      await transport
        .sendMail({
          from: config.from,
          to: hostNotify,
          subject: `${subjectPrefix}New ${providerName} Booking — ${payload.fullName} (${payload.slotDate} ${payload.startTime})`,
          text: hostText,
          attachments: [icsAttachment],
        })
        .catch((err) => {
          console.warn(
            'Host Zoom notification email failed:',
            err instanceof Error ? err.message : 'unknown error'
          );
        });
    }

    return { sent: true };
  } catch (error) {
    console.error('Failed to send Zoom booking email:', error instanceof Error ? error.message : 'unknown error');
    return { sent: false, reason: 'send_failed' };
  }
}
