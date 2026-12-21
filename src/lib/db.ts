import mysql, { type Pool, type PoolOptions, type ResultSetHeader } from 'mysql2/promise';

declare global {
  // eslint-disable-next-line no-var
  var __optimiqMysqlPool: Pool | undefined;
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

function getPoolOptions(): PoolOptions {
  const allowPublicKeyRetrieval =
    process.env.MYSQL_ALLOW_PUBLIC_KEY_RETRIEVAL !== 'false';

  if (process.env.DATABASE_URL) {
    return {
      uri: process.env.DATABASE_URL,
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
    database: getDbName(),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: 'utf8mb4',
    allowPublicKeyRetrieval,
  } as PoolOptions;
}

export function getPool(): Pool {
  if (!globalThis.__optimiqMysqlPool) {
    globalThis.__optimiqMysqlPool = mysql.createPool(getPoolOptions());
  }
  return globalThis.__optimiqMysqlPool;
}

/**
 * Verifies connectivity to the shared MySQL database.
 * Schema creation and migrations are owned exclusively by the Member Portal backend repo.
 */
export async function checkConnection(): Promise<void> {
  const pool = getPool();
  await pool.query('SELECT 1');
}

export type SqlValue = string | number | boolean | null;

export async function insertRow(sql: string, params: SqlValue[]): Promise<number> {
  const pool = getPool();
  const [result] = await pool.execute<ResultSetHeader>(sql, params);
  return result.insertId;
}
