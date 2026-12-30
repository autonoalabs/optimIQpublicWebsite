#!/usr/bin/env node
/**
 * Validates environment variables for local / development / production deployments
 * without printing any secret values.
 *
 * Usage (from public-website/):
 *   node scripts/check-env.mjs
 *   APP_ENV=production node scripts/check-env.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=(.*)$/);
    if (m && process.env[m[1]] === undefined) {
      process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
    }
  }
}

loadEnvFile(path.resolve(process.cwd(), '.env.local'));
loadEnvFile(path.resolve(process.cwd(), '.env'));

const rawEnv = (process.env.APP_ENV || '').trim().toLowerCase();
const appEnv =
  rawEnv === 'local'
    ? 'local'
    : rawEnv === 'dev' || rawEnv === 'development' || rawEnv === 'staging'
      ? 'development'
      : rawEnv === 'prod' || rawEnv === 'production'
        ? 'production'
        : process.env.NODE_ENV === 'production'
          ? 'production'
          : 'local';

const errors = [];
const warnings = [];
const localHostRe = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/i;
const placeholderRe = /(example\.com|your_smtp|your_mysql|your-store|<your-)/i;

function checkUrl(name, value, { required }) {
  if (!value) {
    if (required) errors.push(`${name} is required when APP_ENV=${appEnv}`);
    return;
  }
  if (placeholderRe.test(value)) {
    errors.push(`${name} still contains a placeholder value`);
    return;
  }
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    errors.push(`${name} is not a valid absolute URL`);
    return;
  }
  if (appEnv === 'production') {
    if (parsed.protocol !== 'https:') errors.push(`${name} must use https:// when APP_ENV=production`);
    if (localHostRe.test(parsed.hostname)) errors.push(`${name} cannot point to localhost when APP_ENV=production`);
  }
  if (appEnv === 'development' && localHostRe.test(parsed.hostname)) {
    warnings.push(`${name} points to localhost while APP_ENV=development`);
  }
}

const strictUrls = appEnv !== 'local';
checkUrl('NEXT_PUBLIC_SITE_URL', process.env.NEXT_PUBLIC_SITE_URL?.trim(), { required: strictUrls });
checkUrl('SITE_URL', process.env.SITE_URL?.trim(), { required: false });
checkUrl('NEXT_PUBLIC_MEMBERS_LOGIN_URL', process.env.NEXT_PUBLIC_MEMBERS_LOGIN_URL?.trim(), { required: strictUrls });
checkUrl('MEMBERS_PORTAL_LOGIN_URL', process.env.MEMBERS_PORTAL_LOGIN_URL?.trim(), { required: strictUrls });

// Database checks
const hasDbUrl = Boolean(process.env.DATABASE_URL?.trim());
if (!hasDbUrl) {
  for (const key of ['MYSQL_HOST', 'MYSQL_USER', 'MYSQL_DATABASE']) {
    if (!process.env[key]?.trim()) {
      errors.push(`${key} is required (or set DATABASE_URL)`);
    }
  }
  if (placeholderRe.test(process.env.MYSQL_PASSWORD || '')) {
    errors.push('MYSQL_PASSWORD still contains a placeholder value');
  }
}

// SMTP checks
const smtpKeys = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASSWORD', 'SMTP_FROM'];
const setSmtp = smtpKeys.filter((k) => Boolean(process.env[k]?.trim()));
if (setSmtp.length === 0) {
  if (appEnv === 'production') {
    errors.push('SMTP_* variables must be configured when APP_ENV=production');
  } else {
    warnings.push('SMTP_* variables are blank; welcome emails will be skipped.');
  }
} else if (setSmtp.length < smtpKeys.length) {
  const missing = smtpKeys.filter((k) => !process.env[k]?.trim());
  errors.push(`SMTP configuration is incomplete (missing: ${missing.join(', ')})`);
} else {
  for (const k of smtpKeys) {
    if (placeholderRe.test(process.env[k] || '')) {
      errors.push(`${k} still contains a placeholder value`);
    }
  }
  const port = Number(process.env.SMTP_PORT);
  const secure = process.env.SMTP_SECURE === 'true';
  if (port === 465 && !secure) warnings.push('SMTP_PORT=465 usually requires SMTP_SECURE=true');
  if (port === 587 && secure) warnings.push('SMTP_PORT=587 usually requires SMTP_SECURE=false (STARTTLS)');
}

// Amazon S3 CV storage checks (warn-only until DevOps confirms bucket & IAM role)
const s3Region = (process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || '').trim();
const s3Bucket = (process.env.AWS_S3_BUCKET || '').trim();
if (!s3Region || !s3Bucket) {
  if (appEnv === 'production') {
    warnings.push('AWS_REGION / AWS_S3_BUCKET not set; /api/uploads/cv will return 503 until configured.');
  } else {
    warnings.push('AWS_REGION / AWS_S3_BUCKET not set; CV uploads will use local filename fallback.');
  }
} else if (placeholderRe.test(s3Bucket)) {
  errors.push('AWS_S3_BUCKET still contains a placeholder value');
}

// Gemini AI Assistant checks (warn-only; falls back cleanly to verified FAQs until configured)
const geminiKey = process.env.GEMINI_API_KEY?.trim() || '';
const geminiStore = process.env.GEMINI_FILE_SEARCH_STORE_NAME?.trim() || '';
if (!geminiKey) {
  warnings.push('GEMINI_API_KEY not set; /api/assistant will use verified FAQ fallback mode.');
} else if (!geminiStore) {
  warnings.push('GEMINI_FILE_SEARCH_STORE_NAME not set; /api/assistant will run Gemini without external RAG docs.');
} else if (placeholderRe.test(geminiStore)) {
  errors.push('GEMINI_FILE_SEARCH_STORE_NAME still contains a placeholder value');
}

// Multi-provider Meeting / Booking checks (Zoom | Microsoft Teams | Calendly)
const bookingProvider = (process.env.BOOKING_PROVIDER || 'auto').trim().toLowerCase();
const zoomKeys = ['ZOOM_ACCOUNT_ID', 'ZOOM_CLIENT_ID', 'ZOOM_CLIENT_SECRET'];
const setZoom = zoomKeys.filter((k) => Boolean(process.env[k]?.trim()));
const teamsKeys = ['TEAMS_TENANT_ID', 'TEAMS_CLIENT_ID', 'TEAMS_CLIENT_SECRET', 'TEAMS_USER_ID'];
const setTeams = teamsKeys.filter((k) => Boolean(process.env[k]?.trim()));
const calendlyUrl = process.env.CALENDLY_EVENT_URL?.trim() || '';

if (bookingProvider === 'teams') {
  if (setTeams.length < teamsKeys.length) {
    warnings.push('BOOKING_PROVIDER=teams but TEAMS_* credentials are incomplete; falls back to TEAMS_DEFAULT_JOIN_URL or manual link.');
  }
} else if (bookingProvider === 'calendly') {
  if (!calendlyUrl) {
    warnings.push('BOOKING_PROVIDER=calendly but CALENDLY_EVENT_URL is blank; falls back to built-in slot calendar.');
  } else if (!/^https:\/\/(www\.)?calendly\.com\//i.test(calendlyUrl)) {
    errors.push('CALENDLY_EVENT_URL must be an https://calendly.com/... URL');
  }
} else if (setZoom.length === 0 && setTeams.length === 0 && !calendlyUrl) {
  warnings.push('No live meeting provider (ZOOM_* / TEAMS_* / CALENDLY_EVENT_URL) set; slots reserve in DB with manual link follow-up.');
} else if (setZoom.length > 0 && setZoom.length < zoomKeys.length) {
  const missingZoom = zoomKeys.filter((k) => !process.env[k]?.trim());
  warnings.push(`ZOOM_* configuration incomplete (missing: ${missingZoom.join(', ')})`);
} else if (setTeams.length > 0 && setTeams.length < teamsKeys.length) {
  const missingTeams = teamsKeys.filter((k) => !process.env[k]?.trim());
  warnings.push(`TEAMS_* configuration incomplete (missing: ${missingTeams.join(', ')})`);
}

console.log(`[check:env] APP_ENV=${appEnv}`);
for (const w of warnings) console.warn(`  [warn] ${w}`);
if (errors.length > 0) {
  for (const e of errors) console.error(`  [error] ${e}`);
  process.exit(1);
}
console.log('  [ok] All environment checks passed.');
