import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { modelo, id_marca, id_tipo_servicio } = body;

    const result = await pool.query(
      `UPDATE vehiculo
       SET modelo = $1, id_marca = $2, id_tipo_servicio = $3
       WHERE placa = $4
       RETURNING *`,
      [modelo, id_marca, id_tipo_servicio, params.id]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Vehiculo not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating vehiculo:', error);
    return NextResponse.json(
      { error: 'Failed to update vehiculo' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const result = await pool.query(
      'DELETE FROM vehiculo WHERE placa = $1 RETURNING *',
      [params.id]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Vehiculo not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting vehiculo:', error);
    return NextResponse.json(
      { error: 'Failed to delete vehiculo' },
      { status: 500 }
    );
  }
}
