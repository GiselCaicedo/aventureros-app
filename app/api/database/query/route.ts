import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const table = searchParams.get('table');

    if (!table) {
      return NextResponse.json(
        { error: 'Table name is required' },
        { status: 400 }
      );
    }

    // Validar que la tabla sea una de las permitidas
    const allowedTables = [
      'genero', 'cliente', 'conductor', 'marca',
      'tipo_servicio', 'vehiculo', 'categoria_servicio',
      'medio_pago', 'servicio'
    ];

    if (!allowedTables.includes(table)) {
      return NextResponse.json(
        { error: 'Invalid table name' },
        { status: 400 }
      );
    }

    const result = await pool.query(`SELECT * FROM ${table} ORDER BY 1 LIMIT 100`);
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error querying table:', error);
    return NextResponse.json(
      { error: 'Failed to query table' },
      { status: 500 }
    );
  }
}
