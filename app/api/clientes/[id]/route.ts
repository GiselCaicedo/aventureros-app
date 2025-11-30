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
      `UPDATE cliente
       SET nombre = $1, apellido = $2, direccion = $3, telefono = $4, id_genero = $5
       WHERE id_cliente = $6
       RETURNING *`,
      [nombre, apellido, direccion, telefono, id_genero, params.id]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Cliente not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating cliente:', error);
    return NextResponse.json(
      { error: 'Failed to update cliente' },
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
      'DELETE FROM cliente WHERE id_cliente = $1 RETURNING *',
      [params.id]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Cliente not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting cliente:', error);
    return NextResponse.json(
      { error: 'Failed to delete cliente' },
      { status: 500 }
    );
  }
}
