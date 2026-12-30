import type { PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { getPool } from '@/lib/db';

export type ProspectAudience = 'Client' | 'Consultant' | 'Firm' | 'Other';
export type ProspectSource =
  | 'zoom_booking'
  | 'teams_booking'
  | 'calendly_booking'
  | 'concept_note';

export interface UpsertProspectInput {
  email: string;
  fullName?: string | null;
  phone?: string | null;
  organization?: string | null;
  audience: ProspectAudience;
  source: ProspectSource;
  sourceDetail?: string | null;
  language: 'en' | 'ar';
}

function emptyToNull(val: string | null | undefined, maxLen: number): string | null {
  if (!val) return null;
  const trimmed = val.trim();
  return trimmed.length > 0 ? trimmed.slice(0, maxLen) : null;
}

/**
 * Inserts or updates a lead in `prospects` keyed by unique lowercase email.
 * - If the email already belongs to a registered row in `users`, stores the prospect as
 *   `status = 'inactive'`, `inactive_reason = 'registered'`.
 * - Never flips an existing `'inactive'` prospect back to `'active'`.
 */
export async function upsertProspect(input: UpsertProspectInput): Promise<{
  prospectId: number;
  status: 'active' | 'inactive';
}> {
  const email = input.email.trim().toLowerCase();
  const pool = getPool();

  const [userRows] = await pool.execute<RowDataPacket[]>(
    'SELECT id FROM users WHERE email = ? LIMIT 1',
    [email]
  );
  const existingUserId = userRows.length > 0 ? Number(userRows[0].id) : null;
  const initialStatus: 'active' | 'inactive' = existingUserId ? 'inactive' : 'active';
  const initialReason = existingUserId ? 'registered' : null;

  const [res] = await pool.execute<ResultSetHeader>(
    `INSERT INTO prospects (
       email, full_name, phone, organization, audience, source, source_detail,
       language, status, inactive_reason, converted_user_id, converted_at
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ${existingUserId ? 'CURRENT_TIMESTAMP' : 'NULL'})
     ON DUPLICATE KEY UPDATE
       id = LAST_INSERT_ID(id),
       full_name = COALESCE(VALUES(full_name), full_name),
       phone = COALESCE(VALUES(phone), phone),
       organization = COALESCE(VALUES(organization), organization),
       audience = IF(status = 'active', VALUES(audience), audience),
       source = IF(status = 'active', VALUES(source), source),
       source_detail = IF(status = 'active', COALESCE(VALUES(source_detail), source_detail), source_detail),
       language = VALUES(language),
       status = IF(VALUES(status) = 'inactive', 'inactive', status),
       inactive_reason = IF(VALUES(status) = 'inactive' AND status = 'active', VALUES(inactive_reason), inactive_reason),
       converted_user_id = COALESCE(converted_user_id, VALUES(converted_user_id)),
       converted_at = COALESCE(converted_at, VALUES(converted_at))`,
    [
      email,
      emptyToNull(input.fullName, 160),
      emptyToNull(input.phone, 64),
      emptyToNull(input.organization, 190),
      input.audience,
      input.source,
      emptyToNull(input.sourceDetail, 240),
      input.language,
      initialStatus,
      initialReason,
      existingUserId,
    ]
  );

  const [check] = await pool.execute<RowDataPacket[]>(
    'SELECT status FROM prospects WHERE id = ? LIMIT 1',
    [res.insertId]
  );
  const finalStatus = check[0]?.status === 'inactive' ? 'inactive' : initialStatus;

  return { prospectId: res.insertId, status: finalStatus };
}

/**
 * Marks any active lead/prospect row matching the newly registered user's email as
 * `'inactive'` with reason `'registered'`. Runs inside `createUser`'s DB transaction.
 */
export async function markProspectInactiveByRegistration(
  conn: PoolConnection,
  email: string,
  userId: number
): Promise<void> {
  const normalized = email.trim().toLowerCase();
  await conn.execute(
    `UPDATE prospects
     SET status = 'inactive',
         inactive_reason = 'registered',
         converted_user_id = ?,
         converted_at = CURRENT_TIMESTAMP
     WHERE email = ? AND status = 'active'`,
    [userId, normalized]
  );
}
