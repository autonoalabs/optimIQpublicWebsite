export type AppEnv = 'local' | 'development' | 'production';

const LOCAL_HOST_RE = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/i;

/**
 * Maps known OptimIQ website hosts to their matching Members Portal login URL
 * so local/dev/prod environments resolve safely even if build-time vars are omitted.
 * Explicit MEMBERS_PORTAL_LOGIN_URL / NEXT_PUBLIC_MEMBERS_LOGIN_URL always take precedence.
 */
export function inferMembersPortalLoginUrlFromHost(hostname: string): string | null {
  const host = hostname.trim().toLowerCase();
  if (LOCAL_HOST_RE.test(host)) {
    return 'http://localhost:3001/login';
  }
  if (host === 'dev.optimiqconsultus.com') {
    return 'https://devportal.optimiqconsultus.com/login';
  }
  if (host === 'optimiqconsultus.com' || host === 'www.optimiqconsultus.com') {
    return 'https://portal.optimiqconsultus.com/login';
  }
  return null;
}

/**
 * Resolves the active deployment environment (`local` | `development` | `production`).
 * Set `APP_ENV` explicitly in every environment's variables; when omitted it falls back
 * strictly to `NODE_ENV` so production builds default to strict production checks.
 */
export function getAppEnv(): AppEnv {
  const raw = (process.env.APP_ENV || '').trim().toLowerCase();
  if (raw === 'local') return 'local';
  if (raw === 'dev' || raw === 'development' || raw === 'staging') return 'development';
  if (raw === 'prod' || raw === 'production') return 'production';
  return process.env.NODE_ENV === 'production' ? 'production' : 'local';
}

export function isLocalHost(url: URL): boolean {
  return LOCAL_HOST_RE.test(url.hostname);
}

/**
 * Returns a subject-line prefix for non-production emails so test/dev emails
 * cannot be mistaken for live production messages.
 */
export function getEnvironmentEmailPrefix(): string {
  const env = getAppEnv();
  if (env === 'local') return '[LOCAL] ';
  if (env === 'development') return '[DEV] ';
  return '';
}

function normalizeUrl(
  raw: string,
  label: string,
  { requireHttpsInProd }: { requireHttpsInProd: boolean }
): string {
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error(`${label} is not a valid absolute URL: "${raw}"`);
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error(`${label} must use http:// or https://`);
  }
  const appEnv = getAppEnv();
  if (appEnv === 'production' && requireHttpsInProd) {
    if (parsed.protocol !== 'https:') {
      throw new Error(`${label} must use https:// when APP_ENV=production`);
    }
    if (isLocalHost(parsed)) {
      throw new Error(`${label} cannot point to localhost when APP_ENV=production`);
    }
  }
  return parsed.toString().replace(/\/$/, '');
}

/**
 * Server-side runtime site URL (reads `SITE_URL` first so hosting env changes apply
 * without rebuilding, then falls back to build-time `NEXT_PUBLIC_SITE_URL`).
 */
export function getRuntimeSiteUrl(): string {
  const raw = (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || '').trim();
  if (raw) {
    return normalizeUrl(raw, 'SITE_URL / NEXT_PUBLIC_SITE_URL', { requireHttpsInProd: true });
  }
  if (getAppEnv() === 'local') {
    return 'http://localhost:3000';
  }
  throw new Error('SITE_URL or NEXT_PUBLIC_SITE_URL must be configured for development/production.');
}

/**
 * Server-side runtime Members Portal login URL used in emails and server APIs.
 * Priority:
 *  1. `MEMBERS_PORTAL_LOGIN_URL` (runtime env var — takes effect without rebuilding)
 *  2. `NEXT_PUBLIC_MEMBERS_LOGIN_URL` (build-time env var)
 *  3. Known host mapping from `SITE_URL` / `NEXT_PUBLIC_SITE_URL` (local, dev, prod)
 *  4. `http://localhost:3001/login` when `APP_ENV=local`
 */
export function getRuntimeMembersPortalLoginUrl(): string {
  const raw = (
    process.env.MEMBERS_PORTAL_LOGIN_URL ||
    process.env.NEXT_PUBLIC_MEMBERS_LOGIN_URL ||
    ''
  ).trim();
  if (raw) {
    return normalizeUrl(raw, 'MEMBERS_PORTAL_LOGIN_URL / NEXT_PUBLIC_MEMBERS_LOGIN_URL', {
      requireHttpsInProd: true,
    });
  }

  const siteRaw = (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || '').trim();
  if (siteRaw) {
    try {
      const inferred = inferMembersPortalLoginUrlFromHost(new URL(siteRaw).hostname);
      if (inferred) return inferred;
    } catch {
      // Fall through to explicit checks below
    }
  }

  if (getAppEnv() === 'local') {
    return 'http://localhost:3001/login';
  }
  throw new Error(
    'MEMBERS_PORTAL_LOGIN_URL or NEXT_PUBLIC_MEMBERS_LOGIN_URL must be configured for development/production.'
  );
}

/**
 * Non-throwing portal login URL resolver for root layout SSR props.
 */
export function getSafeMembersPortalLoginUrlForUi(): string {
  try {
    return getRuntimeMembersPortalLoginUrl();
  } catch {
    return '/contact';
  }
}

export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  requireTLS: boolean;
  auth: { user: string; pass: string };
  from: string;
}

/**
 * Reads and validates the 6 shared SMTP environment variables.
 * Returns `null` when SMTP is intentionally unconfigured.
 */
export function getSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST?.trim() || '';
  const user = process.env.SMTP_USER?.trim() || '';
  const pass = process.env.SMTP_PASSWORD?.trim() || '';
  const from = process.env.SMTP_FROM?.trim() || '';
  const port = Number(process.env.SMTP_PORT || 587);

  if (
    !host ||
    !user ||
    !pass ||
    !from ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    return null;
  }

  const secure = process.env.SMTP_SECURE === 'true';
  return {
    host,
    port,
    secure,
    requireTLS: !secure,
    auth: { user, pass },
    from,
  };
}
