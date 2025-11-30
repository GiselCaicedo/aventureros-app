import { NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function GET() {
  try {
    const result = await pool.query('SELECT * FROM medio_pago ORDER BY medio_pago');
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching medios de pago:', error);
    return NextResponse.json(
      { error: 'Failed to fetch medios de pago' },
      { status: 500 }
    );
  }
}
