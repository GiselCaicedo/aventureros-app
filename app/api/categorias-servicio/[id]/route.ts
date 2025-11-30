import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { tarifa_adicional } = body;

    // Usar el procedimiento almacenado para actualizar la tarifa
    await pool.query(
      'CALL actualizar_tarifa_categoria($1, $2)',
      [params.id, tarifa_adicional]
    );

    // Obtener el registro actualizado
    const result = await pool.query(
      'SELECT * FROM categoria_servicio WHERE id_categoria = $1',
      [params.id]
    );

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating categoria:', error);
    return NextResponse.json(
      { error: 'Failed to update categoria' },
      { status: 500 }
    );
  }
}
