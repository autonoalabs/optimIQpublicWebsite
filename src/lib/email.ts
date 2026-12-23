import nodemailer from 'nodemailer';
import {
  getEnvironmentEmailPrefix,
  getRuntimeMembersPortalLoginUrl,
  getSmtpConfig,
} from '@/lib/env';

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
