import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT c.*, g.genero
      FROM cliente c
      LEFT JOIN genero g ON c.id_genero = g.id_genero
      ORDER BY c.id_cliente DESC
    `);
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching clientes:', error);
    return NextResponse.json(
      { error: 'Failed to fetch clientes' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nombre, apellido, direccion, telefono, id_genero } = body;

    const result = await pool.query(
      `INSERT INTO cliente (nombre, apellido, direccion, telefono, id_genero)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [nombre, apellido, direccion, telefono, id_genero]
    );

    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error) {
    console.error('Error creating cliente:', error);
    return NextResponse.json(
      { error: 'Failed to create cliente' },
      { status: 500 }
    );
  }
}
