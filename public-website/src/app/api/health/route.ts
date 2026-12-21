import { NextResponse } from 'next/server';
import { ensureSchema, getPool } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await ensureSchema();
    const pool = getPool();
    await pool.query('SELECT 1');
    return NextResponse.json({ status: 'ok', database: 'connected' }, { status: 200 });
  } catch (error) {
    console.error('Health check failed:', error);
    return NextResponse.json(
      { status: 'degraded', database: 'disconnected' },
      { status: 503 }
    );
  }
}
