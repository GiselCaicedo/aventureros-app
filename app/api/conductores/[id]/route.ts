import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { nombre, apellido, direccion, telefono, id_genero } = body;

    const result = await pool.query(
      `UPDATE conductor
       SET nombre = $1, apellido = $2, direccion = $3, telefono = $4, id_genero = $5
       WHERE id_conductor = $6
       RETURNING *`,
      [nombre, apellido, direccion, telefono, id_genero, params.id]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Conductor not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating conductor:', error);
    return NextResponse.json(
      { error: 'Failed to update conductor' },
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
      'DELETE FROM conductor WHERE id_conductor = $1 RETURNING *',
      [params.id]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Conductor not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting conductor:', error);
    return NextResponse.json(
      { error: 'Failed to delete conductor' },
      { status: 500 }
    );
  }
}
