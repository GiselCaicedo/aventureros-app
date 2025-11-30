import { NextResponse } from 'next/server';
import { pool } from '@/app/lib/db';

export async function GET() {
  try {
    // Obtener información de procedimientos almacenados
    const result = await pool.query(`
      SELECT
        p.proname as name,
        pg_get_function_arguments(p.oid) as parameters,
        pg_get_functiondef(p.oid) as definition,
        CASE
          WHEN p.prokind = 'p' THEN 'procedure'
          WHEN p.prokind = 'f' THEN 'function'
          ELSE 'other'
        END as type,
        obj_description(p.oid) as description
      FROM pg_proc p
      JOIN pg_namespace n ON p.pronamespace = n.oid
      WHERE n.nspname = 'public'
        AND p.prokind IN ('p', 'f')
        AND p.proname NOT LIKE 'pg_%'
      ORDER BY p.proname
    `);

    const procedures = result.rows.map(row => ({
      name: row.name,
      parameters: row.parameters || 'Sin parámetros',
      definition: row.definition || 'Definición no disponible',
      type: row.type,
      description: row.description || getDescriptionForProcedure(row.name)
    }));

    return NextResponse.json(procedures);
  } catch (error) {
    console.error('Error fetching procedures:', error);
    return NextResponse.json(
      { error: 'Failed to fetch procedures' },
      { status: 500 }
    );
  }
}

function getDescriptionForProcedure(name: string): string {
  const descriptions: Record<string, string> = {
    'registrar_servicio': 'Registra un nuevo servicio de transporte con todos sus datos asociados',
    'actualizar_tarifa_categoria': 'Actualiza la tarifa adicional de una categoría de servicio',
    'fn_calcular_valores_servicio': 'Función de trigger que calcula automáticamente el valor total de un servicio'
  };

  return descriptions[name] || 'Procedimiento almacenado del sistema';
}
