import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const fechaInicio = searchParams.get('fecha_inicio');
    const fechaFin = searchParams.get('fecha_fin');

    let query = `
      SELECT
        s.*,
        c.nombre || ' ' || c.apellido as cliente_nombre,
        co.nombre || ' ' || co.apellido as conductor_nombre,
        cs.nombre_categoria,
        mp.medio_pago,
        ts.tipo_servicio
      FROM servicio s
      LEFT JOIN cliente c ON s.id_cliente = c.id_cliente
      LEFT JOIN conductor co ON s.id_conductor = co.id_conductor
      LEFT JOIN categoria_servicio cs ON s.id_categoria = cs.id_categoria
      LEFT JOIN medio_pago mp ON s.id_medio_pago = mp.id_medio_pago
      LEFT JOIN tipo_servicio ts ON s.id_tipo_servicio = ts.id_tipo_servicio
    `;

    const params: any[] = [];
    if (fechaInicio && fechaFin) {
      query += ' WHERE s.fecha_hora BETWEEN $1 AND $2';
      params.push(fechaInicio, fechaFin);
    }

    query += ' ORDER BY s.fecha_hora DESC';

    const result = await pool.query(query, params);
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching servicios:', error);
    return NextResponse.json(
      { error: 'Failed to fetch servicios' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      direccion_origen,
      direccion_destino,
      fecha_hora,
      valor_base,
      id_cliente,
      id_conductor,
      placa,
      id_categoria,
      id_tipo_servicio,
      id_medio_pago
    } = body;

    // Usar el procedimiento almacenado para registrar el servicio
    await pool.query(
      `CALL registrar_servicio($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [
        direccion_origen,
        direccion_destino,
        fecha_hora,
        valor_base,
        id_cliente,
        id_conductor,
        placa,
        id_categoria,
        id_tipo_servicio,
        id_medio_pago
      ]
    );

    // Obtener el último servicio insertado
    const result = await pool.query(
      'SELECT * FROM servicio ORDER BY id_servicio DESC LIMIT 1'
    );

    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error: any) {
    console.error('Error creating servicio:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create servicio' },
      { status: 500 }
    );
  }
}
