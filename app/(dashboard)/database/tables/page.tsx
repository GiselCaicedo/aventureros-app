'use client'

import { useEffect, useState } from "react";
import { Database, Table as TableIcon, Loader2 } from "lucide-react";

type TableInfo = {
  table_name: string;
  row_count: number;
  columns: ColumnInfo[];
  data: any[];
}

type ColumnInfo = {
  column_name: string;
  data_type: string;
  is_nullable: string;
}

export default function TablesPage() {
  const [tables, setTables] = useState<TableInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);

  const tableNames = [
    'genero', 'cliente', 'conductor', 'marca',
    'tipo_servicio', 'vehiculo', 'categoria_servicio',
    'medio_pago', 'servicio'
  ];

  useEffect(() => {
    const loadTables = async () => {
      setLoading(true);
      try {
        const tableDataPromises = tableNames.map(async (tableName) => {
          const [dataRes, columnsRes, countRes] = await Promise.all([
            fetch(`/api/database/query?table=${tableName}`),
            fetch(`/api/database/columns?table=${tableName}`),
            fetch(`/api/database/count?table=${tableName}`)
          ]);

          const data = await dataRes.json();
          const columns = await columnsRes.json();
          const count = await countRes.json();

          return {
            table_name: tableName,
            row_count: count.count || 0,
            columns: columns,
            data: data
          };
        });

        const tablesData = await Promise.all(tableDataPromises);
        setTables(tablesData);
        if (tablesData.length > 0) {
          setSelectedTable(tablesData[0].table_name);
        }
      } catch (error) {
        console.error('Error loading tables:', error);
      } finally {
        setLoading(false);
      }
    };

    loadTables();
  }, []);

  const selectedTableData = tables.find(t => t.table_name === selectedTable);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-[var(--accent)]" />
          <p className="text-sm text-[var(--foreground-muted)]">Cargando tablas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--accent-subtle)]">
          <Database className="h-6 w-6 text-[var(--accent)]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--foreground)]">Tablas de la Base de Datos</h1>
          <p className="text-sm text-[var(--foreground-muted)]">Visualiza el contenido de todas las tablas</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tabla Sidebar */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 backdrop-blur-xl">
            <h2 className="text-sm font-semibold text-[var(--foreground)] mb-3 flex items-center gap-2">
              <TableIcon className="h-4 w-4" />
              Tablas ({tables.length})
            </h2>
            <div className="space-y-1">
              {tables.map((table) => (
                <button
                  key={table.table_name}
                  onClick={() => setSelectedTable(table.table_name)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                    selectedTable === table.table_name
                      ? 'bg-[var(--accent-subtle)] text-[var(--accent)] font-medium'
                      : 'text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="truncate">{table.table_name}</span>
                    <span className="text-xs opacity-60">{table.row_count}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Contenido de la Tabla */}
        <div className="lg:col-span-3">
          {selectedTableData ? (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur-xl">
              {/* Table Header */}
              <div className="border-b border-[var(--border)] p-6">
                <h2 className="text-xl font-bold text-[var(--foreground)] mb-2">
                  {selectedTableData.table_name}
                </h2>
                <div className="flex items-center gap-4 text-sm text-[var(--foreground-muted)]">
                  <span>{selectedTableData.row_count} filas</span>
                  <span>•</span>
                  <span>{selectedTableData.columns.length} columnas</span>
                </div>
              </div>

              {/* Schema Info */}
              <div className="border-b border-[var(--border)] p-6">
                <h3 className="text-sm font-semibold text-[var(--foreground)] mb-3">Esquema</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selectedTableData.columns.map((col) => (
                    <div
                      key={col.column_name}
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)]"
                    >
                      <span className="text-sm font-medium text-[var(--foreground)]">
                        {col.column_name}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[var(--foreground-muted)]">
                          {col.data_type}
                        </span>
                        {col.is_nullable === 'YES' && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-500">
                            nullable
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Table Data */}
              <div className="p-6">
                <h3 className="text-sm font-semibold text-[var(--foreground)] mb-3">Datos</h3>
                {selectedTableData.data.length === 0 ? (
                  <p className="text-sm text-[var(--foreground-muted)] text-center py-8">
                    No hay datos en esta tabla
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-[var(--border)]">
                          {selectedTableData.columns.map((col) => (
                            <th
                              key={col.column_name}
                              className="px-4 py-3 text-left text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider"
                            >
                              {col.column_name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {selectedTableData.data.map((row, rowIndex) => (
                          <tr
                            key={rowIndex}
                            className="hover:bg-[var(--surface-hover)] transition-colors"
                          >
                            {selectedTableData.columns.map((col) => (
                              <td
                                key={col.column_name}
                                className="px-4 py-3 text-[var(--foreground-muted)]"
                              >
                                {row[col.column_name] === null
                                  ? <span className="text-[var(--foreground-subtle)] italic">null</span>
                                  : String(row[col.column_name])
                                }
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-12 backdrop-blur-xl text-center">
              <p className="text-sm text-[var(--foreground-muted)]">
                Selecciona una tabla para ver su contenido
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
