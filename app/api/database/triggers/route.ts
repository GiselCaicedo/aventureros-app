import { NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function GET() {
  try {
    // Obtener información de triggers
    const result = await pool.query(`
      SELECT
        t.trigger_name,
        t.event_manipulation,
        t.event_object_table,
        t.action_statement,
        t.action_timing,
        t.action_orientation
      FROM information_schema.triggers t
      WHERE t.trigger_schema = 'public'
      ORDER BY t.event_object_table, t.trigger_name
    `);

    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching triggers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch triggers' },
      { status: 500 }
    );
  }
}
