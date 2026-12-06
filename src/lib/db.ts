import mysql, { type Pool, type PoolOptions, type ResultSetHeader } from 'mysql2/promise';

declare global {
  // eslint-disable-next-line no-var
  var __optimiqMysqlPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var __optimiqSchemaReady: Promise<void> | undefined;
}

function getDbName(): string {
  if (process.env.DATABASE_URL) {
    try {
      const parsed = new URL(process.env.DATABASE_URL);
      const name = parsed.pathname.replace(/^\//, '');
      if (name) return name;
    } catch {
      // Fallback below
    }
  }
  return process.env.MYSQL_DATABASE || 'optimiq_consultus';
}

function getPoolOptions(includeDatabase: boolean): PoolOptions {
  const allowPublicKeyRetrieval =
    process.env.MYSQL_ALLOW_PUBLIC_KEY_RETRIEVAL !== 'false';

  if (process.env.DATABASE_URL) {
    const uri = includeDatabase
      ? process.env.DATABASE_URL
      : process.env.DATABASE_URL.replace(/\/[^/?]+(\?|$)/, '/$1');
    return {
      uri,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      charset: 'utf8mb4',
      allowPublicKeyRetrieval,
    } as PoolOptions;
  }

  return {
    host: process.env.MYSQL_HOST || '127.0.0.1',
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    ...(includeDatabase ? { database: getDbName() } : {}),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: 'utf8mb4',
    allowPublicKeyRetrieval,
  } as PoolOptions;
}

export function getPool(): Pool {
  if (!globalThis.__optimiqMysqlPool) {
    globalThis.__optimiqMysqlPool = mysql.createPool(getPoolOptions(true));
  }
  return globalThis.__optimiqMysqlPool;
}

export async function ensureSchema(): Promise<void> {
  if (globalThis.__optimiqSchemaReady) {
    return globalThis.__optimiqSchemaReady;
  }

  globalThis.__optimiqSchemaReady = (async () => {
    const dbName = getDbName().replace(/[^a-zA-Z0-9_]/g, '');
    const bootstrapConn = await mysql.createConnection(getPoolOptions(false));
    try {
      await bootstrapConn.query(
        `CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
      );
    } finally {
      await bootstrapConn.end();
    }

    const pool = getPool();
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS client_inquiries (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        full_name VARCHAR(160) NOT NULL,
        work_email VARCHAR(190) NOT NULL,
        phone VARCHAR(64) NOT NULL,
        organization VARCHAR(190) NOT NULL,
        need_type VARCHAR(80) NOT NULL,
        domain_area VARCHAR(120) NOT NULL,
        summary TEXT NULL,
        planned_budget VARCHAR(40) NULL,
        estimated_value_kept VARCHAR(60) NULL,
        language ENUM('en', 'ar') NOT NULL DEFAULT 'en',
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        INDEX idx_client_email (work_email),
        INDEX idx_client_created (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS consultant_applications (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        role_type VARCHAR(80) NOT NULL,
        full_name VARCHAR(160) NOT NULL,
        work_email VARCHAR(190) NOT NULL,
        phone VARCHAR(64) NOT NULL,
        experience_years VARCHAR(40) NOT NULL,
        main_domain VARCHAR(120) NOT NULL,
        profile_url VARCHAR(512) NOT NULL,
        starting_tier VARCHAR(80) NULL,
        estimated_upside VARCHAR(60) NULL,
        language ENUM('en', 'ar') NOT NULL DEFAULT 'en',
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        INDEX idx_consultant_email (work_email),
        INDEX idx_consultant_created (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS firm_partnerships (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        firm_name VARCHAR(190) NOT NULL,
        contact_name_title VARCHAR(160) NOT NULL,
        work_email VARCHAR(190) NOT NULL,
        phone VARCHAR(64) NOT NULL,
        need_type VARCHAR(80) NOT NULL,
        primary_domain VARCHAR(120) NOT NULL,
        firm_size VARCHAR(64) NOT NULL,
        estimated_winback VARCHAR(60) NULL,
        language ENUM('en', 'ar') NOT NULL DEFAULT 'en',
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        INDEX idx_firm_email (work_email),
        INDEX idx_firm_created (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        full_name VARCHAR(160) NOT NULL,
        email VARCHAR(190) NOT NULL,
        phone VARCHAR(64) NULL,
        sender_role VARCHAR(60) NOT NULL,
        message TEXT NOT NULL,
        language ENUM('en', 'ar') NOT NULL DEFAULT 'en',
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        INDEX idx_contact_email (email),
        INDEX idx_contact_created (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
  })().catch((err) => {
    globalThis.__optimiqSchemaReady = undefined;
    throw err;
  });

  return globalThis.__optimiqSchemaReady;
}

export type SqlValue = string | number | boolean | null;

export async function insertRow(sql: string, params: SqlValue[]): Promise<number> {
  await ensureSchema();
  const pool = getPool();
  const [result] = await pool.execute<ResultSetHeader>(sql, params);
  return result.insertId;
}
