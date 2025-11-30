import { NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function GET() {
  try {
    const result = await pool.query('SELECT * FROM genero ORDER BY id_genero');
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching generos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch generos' },
      { status: 500 }
    );
  }
}
