import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const viewName = searchParams.get('name');

    if (!viewName) {
      return NextResponse.json(
        { error: 'View name is required' },
        { status: 400 }
      );
    }

    // Validar que sea una vista permitida
    const allowedViews = [
      'vista_valores_servicios',
      'vista_servicios_por_mes',
      'vista_clientes_servicios',
      'vista_valores_por_pago'
    ];

    if (!allowedViews.includes(viewName)) {
      return NextResponse.json(
        { error: 'Invalid view name' },
        { status: 400 }
      );
    }

    const result = await pool.query(`SELECT * FROM ${viewName}`);
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error querying view:', error);
    return NextResponse.json(
      { error: 'Failed to query view' },
      { status: 500 }
    );
  }
}
