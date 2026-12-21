import { NextResponse } from 'next/server';
import { checkConnection } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await checkConnection();
    return NextResponse.json({ status: 'ok', database: 'connected' }, { status: 200 });
  } catch (error) {
    console.error('Health check failed:', error);
    return NextResponse.json(
      { status: 'degraded', database: 'disconnected' },
      { status: 503 }
    );
  }
}
