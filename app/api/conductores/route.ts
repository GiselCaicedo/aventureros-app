import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT c.*, g.genero
      FROM conductor c
      LEFT JOIN genero g ON c.id_genero = g.id_genero
      ORDER BY c.id_conductor DESC
    `);
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching conductores:', error);
    return NextResponse.json(
      { error: 'Failed to fetch conductores' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nombre, apellido, direccion, telefono, id_genero } = body;

    const result = await pool.query(
      `INSERT INTO conductor (nombre, apellido, direccion, telefono, id_genero)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [nombre, apellido, direccion, telefono, id_genero]
    );

    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error) {
    console.error('Error creating conductor:', error);
    return NextResponse.json(
      { error: 'Failed to create conductor' },
      { status: 500 }
    );
  }
}
