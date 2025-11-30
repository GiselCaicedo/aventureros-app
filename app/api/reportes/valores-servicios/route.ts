import { NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function GET() {
  try {
    const result = await pool.query('SELECT * FROM vista_valores_servicios');
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching vista_valores_servicios:', error);
    return NextResponse.json(
      { error: 'Failed to fetch report' },
      { status: 500 }
    );
  }
}
