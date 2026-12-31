import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { getPool } from '@/lib/db';
import { markProspectInactiveByRegistration } from '@/lib/prospects';
import { canonicalizeEmail } from '@/lib/security';

export type UserType = 'consultant' | 'firm' | 'client';

export class DuplicateEmailError extends Error {
  constructor(email: string) {
    super(`An account with email "${email}" already exists.`);
    this.name = 'DuplicateEmailError';
  }
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export interface CreateUserPayload {
  userType: UserType;
  email: string;
  password?: string;
  sourceRef?: string | null;
  language?: 'en' | 'ar';
  profile: {
    fullName?: string;
    contactName?: string;
    firmLegalName?: string;
    organizationName?: string;
    phone?: string;
    phoneCountryCode?: string;
    phoneNumber?: string;
    nationality?: string;
    countryOfResidence?: string;
    country?: string;
    roles?: string[];
    roleType?: string;
    experienceYears?: string;
    mainDomain?: string;
    profileUrl?: string;
    startingTier?: string;
    estimatedUpside?: string;
    needType?: string;
    primaryDomain?: string;
    firmSize?: string;
    estimatedWinback?: string;
    domainArea?: string;
    summary?: string;
    plannedBudget?: string;
    estimatedValueKept?: string;
  };
}

export interface CreateUserResult {
  userId: number;
  publicId: string;
  profileId: number;
  organizationId: number | null;
  temporaryPassword: string | null;
}

function emptyToNull(val: string | undefined | null): string | null {
  if (val === undefined || val === null) return null;
  const trimmed = val.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function clip(val: string | undefined | null, maxLen: number): string | null {
  const cleaned = emptyToNull(val);
  return cleaned ? cleaned.slice(0, maxLen) : null;
}

/**
 * Generates a cryptographically random temporary password (14 chars, within 10–100 limit).
 */
export function generateTemporaryPassword(length = 14): string {
  const safeLen = Math.min(100, Math.max(10, length));
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const lower = 'abcdefghijkmnopqrstuvwxyz';
  const digits = '23456789';
  const symbols = '!@#$%&*';
  const all = upper + lower + digits + symbols;

  const chars: string[] = [
    upper[crypto.randomInt(upper.length)],
    lower[crypto.randomInt(lower.length)],
    digits[crypto.randomInt(digits.length)],
    symbols[crypto.randomInt(symbols.length)],
  ];

  for (let i = chars.length; i < safeLen; i++) {
    chars.push(all[crypto.randomInt(all.length)]);
  }

  for (let i = chars.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join('');
}

/**
 * Transactional user creation matching the OptimIQ Consultus Members Portal specification.
 */
export async function createUser(payload: CreateUserPayload): Promise<CreateUserResult> {
  const email = (payload.email || '').trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new ValidationError('A valid email address is required.');
  }

  const isTempPassword = !payload.password;
  const plainPassword = payload.password ?? generateTemporaryPassword(14);
  if (plainPassword.length < 10 || plainPassword.length > 100) {
    throw new ValidationError('Password must be between 10 and 100 characters.');
  }

  const fullName =
    emptyToNull(payload.profile.fullName) ||
    emptyToNull(payload.profile.contactName) ||
    email;

  const combinedPhone =
    emptyToNull(payload.profile.phone) ||
    emptyToNull(
      `${payload.profile.phoneCountryCode || ''}${payload.profile.phoneNumber || ''}`
    );

  const passwordHash = await bcrypt.hash(plainPassword, 12);
  const publicId = crypto.randomUUID();
  const mustChangePassword = isTempPassword ? 1 : 0;

  const pool = getPool();
  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    // 1. Reject duplicate email OR canonical mailbox alias (blocks Gmail `+alias` & dot tricks)
    const canon = canonicalizeEmail(email);
    let existingUsers: RowDataPacket[];
    if (canon.isGmail) {
      [existingUsers] = await conn.execute<RowDataPacket[]>(
        `SELECT id FROM users
          WHERE LOWER(email) = ?
             OR (
               LOWER(SUBSTRING_INDEX(email, '@', -1)) IN ('gmail.com', 'googlemail.com')
               AND REPLACE(SUBSTRING_INDEX(SUBSTRING_INDEX(LOWER(email), '@', 1), '+', 1), '.', '') = ?
             )
          LIMIT 1`,
        [email, canon.localBase]
      );
    } else if (canon.isPlusAliasProvider) {
      [existingUsers] = await conn.execute<RowDataPacket[]>(
        `SELECT id FROM users
          WHERE LOWER(email) = ?
             OR (
               LOWER(SUBSTRING_INDEX(email, '@', -1)) = ?
               AND SUBSTRING_INDEX(SUBSTRING_INDEX(LOWER(email), '@', 1), '+', 1) = ?
             )
          LIMIT 1`,
        [email, canon.domain, canon.localBase]
      );
    } else {
      [existingUsers] = await conn.execute<RowDataPacket[]>(
        'SELECT id FROM users WHERE LOWER(email) = ? LIMIT 1',
        [email]
      );
    }
    if (existingUsers.length > 0) {
      throw new DuplicateEmailError(email);
    }

    // 2. Role lookup
    const [roleRows] = await conn.execute<RowDataPacket[]>(
      'SELECT id FROM roles WHERE code = ? LIMIT 1',
      [payload.userType]
    );
    if (roleRows.length === 0) {
      throw new ValidationError(`Role "${payload.userType}" not found in roles table.`);
    }
    const roleId = Number(roleRows[0].id);

    // 3. Organization (firm & client only)
    let organizationId: number | null = null;
    if (payload.userType === 'firm' || payload.userType === 'client') {
      const orgName =
        payload.userType === 'firm'
          ? emptyToNull(payload.profile.firmLegalName) || fullName
          : emptyToNull(payload.profile.organizationName) || fullName;
      const orgType = payload.userType === 'firm' ? 'consulting_firm' : 'client';
      const orgCountry = emptyToNull(
        payload.profile.country || payload.profile.countryOfResidence
      );

      const [orgRes] = await conn.execute<ResultSetHeader>(
        'INSERT INTO organizations (name, org_type, country, status) VALUES (?, ?, ?, ?)',
        [orgName, orgType, orgCountry, 'active']
      );
      organizationId = orgRes.insertId;
    }

    // 4. Users table insert
    const [userRes] = await conn.execute<ResultSetHeader>(
      `INSERT INTO users (
        public_id, email, password_hash, full_name, phone,
        country_of_origin, country_of_residence, user_type,
        organization_id, source_system, source_ref, status, must_change_password
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'cta', ?, 'active', ?)`,
      [
        publicId,
        email,
        passwordHash,
        fullName,
        combinedPhone,
        emptyToNull(payload.profile.nationality),
        emptyToNull(payload.profile.countryOfResidence),
        payload.userType,
        organizationId,
        emptyToNull(payload.sourceRef),
        mustChangePassword,
      ]
    );
    const userId = userRes.insertId;

    // 5. User role link
    await conn.execute('INSERT INTO user_roles (user_id, role_id) VALUES (?, ?)', [
      userId,
      roleId,
    ]);

    // 6. Profile table insert
    let profileId = 0;
    const selectedRoles =
      payload.profile.roles && payload.profile.roles.length > 0
        ? payload.profile.roles
        : payload.profile.roleType
          ? [payload.profile.roleType]
          : [];

    if (payload.userType === 'consultant') {
      const [candRes] = await conn.execute<ResultSetHeader>(
        `INSERT INTO cta_candidates (
          user_id, roles, contact_type, contact_value, full_name, professional_email,
          country_of_residence, nationality, primary_domain_of_expertise,
          years_total_industry_experience, linkedin_profile_url
        ) VALUES (?, ?, 'Email', ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          userId,
          JSON.stringify(selectedRoles),
          email,
          clip(fullName, 255),
          email,
          clip(payload.profile.countryOfResidence, 100),
          clip(payload.profile.nationality, 100),
          clip(payload.profile.mainDomain, 100),
          clip(payload.profile.experienceYears, 20),
          clip(payload.profile.profileUrl, 255),
        ]
      );
      profileId = candRes.insertId;

      // 7. Selected scoring roles (consultant only)
      for (const roleName of selectedRoles) {
        const trimmedRole = roleName.trim();
        if (!trimmedRole) continue;
        const [scoringRows] = await conn.execute<RowDataPacket[]>(
          'SELECT id FROM ctq_scoring_roles WHERE code = ? OR name = ? LIMIT 1',
          [trimmedRole, trimmedRole]
        );
        if (scoringRows.length > 0) {
          await conn.execute(
            'INSERT IGNORE INTO user_selected_roles (user_id, scoring_role_id, origin) VALUES (?, ?, ?)',
            [userId, Number(scoringRows[0].id), 'cta']
          );
        }
      }
    } else if (payload.userType === 'firm') {
      const [firmRes] = await conn.execute<ResultSetHeader>(
        `INSERT INTO cta_consulting_firms (
          user_id, organization_id, email, firm_legal_name, contact_name,
          primary_service_domains, total_firm_headcount, phone_country_code, phone_number
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          userId,
          organizationId,
          email,
          clip(payload.profile.firmLegalName, 150),
          clip(payload.profile.contactName || payload.profile.fullName, 150),
          payload.profile.primaryDomain
            ? JSON.stringify([payload.profile.primaryDomain])
            : null,
          clip(payload.profile.firmSize, 40),
          clip(payload.profile.phoneCountryCode, 10),
          clip(payload.profile.phoneNumber || payload.profile.phone, 30),
        ]
      );
      profileId = firmRes.insertId;
    } else {
      const [clientRes] = await conn.execute<ResultSetHeader>(
        `INSERT INTO cta_client_leads (
          user_id, organization_id, email, organization_name, contact_name,
          phone_country_code, phone_number, engagement_type, project_description,
          primary_area_of_need
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          userId,
          organizationId,
          email,
          clip(payload.profile.organizationName, 150),
          clip(payload.profile.contactName || payload.profile.fullName, 150),
          clip(payload.profile.phoneCountryCode, 10),
          clip(payload.profile.phoneNumber || payload.profile.phone, 30),
          clip(payload.profile.needType, 80),
          emptyToNull(payload.profile.summary),
          clip(payload.profile.domainArea, 150),
        ]
      );
      profileId = clientRes.insertId;
    }

    // 8. CTA account profile registration state
    const ctaRolesJson =
      payload.userType === 'consultant' ? JSON.stringify(selectedRoles) : null;
    const wizardDraftJson = JSON.stringify({
      profileTable: payload.userType,
      profileId,
    });

    await conn.execute(
      `INSERT INTO cta_account_profiles (
        user_id, contact_type, contact_verified, registration_status, cta_roles, wizard_draft
      ) VALUES (?, 'Email', 1, 'submitted', ?, ?)`,
      [userId, ctaRolesJson, wizardDraftJson]
    );

    // 9. Mark any matching lead/prospect row as inactive (registered)
    await markProspectInactiveByRegistration(conn, email, userId);

    await conn.commit();

    return {
      userId,
      publicId,
      profileId,
      organizationId,
      temporaryPassword: isTempPassword ? plainPassword : null,
    };
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}
