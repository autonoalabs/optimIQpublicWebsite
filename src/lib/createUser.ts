import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { ensureSchema, getPool } from '@/lib/db';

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
  const language = payload.language === 'ar' ? 'ar' : 'en';

  await ensureSchema();
  const pool = getPool();
  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    // 1. Reject duplicate email
    const [existingUsers] = await conn.execute<RowDataPacket[]>(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      [email]
    );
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
          user_id, email, contact_type, contact_value, fullName,
          role_type, experience_years, main_domain, profile_url,
          starting_tier, estimated_upside, language
        ) VALUES (?, ?, 'Email', ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          userId,
          email,
          email,
          fullName,
          emptyToNull(payload.profile.roleType || selectedRoles[0]),
          emptyToNull(payload.profile.experienceYears),
          emptyToNull(payload.profile.mainDomain),
          emptyToNull(payload.profile.profileUrl),
          emptyToNull(payload.profile.startingTier),
          emptyToNull(payload.profile.estimatedUpside),
          language,
        ]
      );
      profileId = candRes.insertId;

      // 7. Selected scoring roles (consultant only)
      for (const roleName of selectedRoles) {
        const trimmedRole = roleName.trim();
        if (!trimmedRole) continue;
        const [scoringRows] = await conn.execute<RowDataPacket[]>(
          'SELECT id FROM ctq_scoring_roles WHERE code = ? LIMIT 1',
          [trimmedRole]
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
          user_id, organization_id, email, contact_type, contact_value,
          firmLegalName, contactName, need_type, primary_domain,
          firm_size, estimated_winback, language
        ) VALUES (?, ?, ?, 'Email', ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          userId,
          organizationId,
          email,
          email,
          emptyToNull(payload.profile.firmLegalName),
          emptyToNull(payload.profile.contactName || payload.profile.fullName),
          emptyToNull(payload.profile.needType),
          emptyToNull(payload.profile.primaryDomain),
          emptyToNull(payload.profile.firmSize),
          emptyToNull(payload.profile.estimatedWinback),
          language,
        ]
      );
      profileId = firmRes.insertId;
    } else {
      const [clientRes] = await conn.execute<ResultSetHeader>(
        `INSERT INTO cta_client_leads (
          user_id, organization_id, email, contact_type, contact_value,
          organizationName, contactName, need_type, domain_area,
          summary, planned_budget, estimated_value_kept, language
        ) VALUES (?, ?, ?, 'Email', ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          userId,
          organizationId,
          email,
          email,
          emptyToNull(payload.profile.organizationName),
          emptyToNull(payload.profile.contactName || payload.profile.fullName),
          emptyToNull(payload.profile.needType),
          emptyToNull(payload.profile.domainArea),
          emptyToNull(payload.profile.summary),
          emptyToNull(payload.profile.plannedBudget),
          emptyToNull(payload.profile.estimatedValueKept),
          language,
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
