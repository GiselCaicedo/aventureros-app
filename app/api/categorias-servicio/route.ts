import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function GET() {
  try {
    const result = await pool.query('SELECT * FROM categoria_servicio ORDER BY id_categoria');
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching categorias:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categorias' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nombre_categoria, tarifa_adicional } = body;

    const result = await pool.query(
      `INSERT INTO categoria_servicio (nombre_categoria, tarifa_adicional)
       VALUES ($1, $2)
       RETURNING *`,
      [nombre_categoria, tarifa_adicional]
    );

    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error) {
    console.error('Error creating categoria:', error);
    return NextResponse.json(
      { error: 'Failed to create categoria' },
      { status: 500 }
    );
  }
}
