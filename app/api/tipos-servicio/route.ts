import { NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function GET() {
  try {
    const result = await pool.query('SELECT * FROM tipo_servicio ORDER BY tipo_servicio');
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching tipos de servicio:', error);
    return NextResponse.json(
      { error: 'Failed to fetch tipos de servicio' },
      { status: 500 }
    );
  }
}
