import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT v.*, m.marca, ts.tipo_servicio
      FROM vehiculo v
      LEFT JOIN marca m ON v.id_marca = m.id_marca
      LEFT JOIN tipo_servicio ts ON v.id_tipo_servicio = ts.id_tipo_servicio
      ORDER BY v.placa
    `);
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching vehiculos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch vehiculos' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { placa, modelo, id_marca, id_tipo_servicio } = body;

    const result = await pool.query(
      `INSERT INTO vehiculo (placa, modelo, id_marca, id_tipo_servicio)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [placa, modelo, id_marca, id_tipo_servicio]
    );

    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error) {
    console.error('Error creating vehiculo:', error);
    return NextResponse.json(
      { error: 'Failed to create vehiculo' },
      { status: 500 }
    );
  }
}
