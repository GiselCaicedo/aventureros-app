'use client'

import { useEffect, useState } from "react";
import { Eye, Loader2 } from "lucide-react";

type ViewData = {
  view_name: string;
  data: any[];
  columns: string[];
}

export default function ViewsPage() {
  const [views, setViews] = useState<ViewData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedView, setSelectedView] = useState<string | null>(null);

  const viewNames = [
    'vista_valores_servicios',
    'vista_servicios_por_mes',
    'vista_clientes_servicios',
    'vista_valores_por_pago'
  ];

  const viewDescriptions: Record<string, string> = {
    'vista_valores_servicios': 'Totales por tipo de servicio y categoría',
    'vista_servicios_por_mes': 'Cantidad de servicios agrupados por mes',
    'vista_clientes_servicios': 'Clientes ordenados por cantidad de servicios',
    'vista_valores_por_pago': 'Totales agrupados por medio de pago'
  };

  useEffect(() => {
    const loadViews = async () => {
      setLoading(true);
      try {
        const viewDataPromises = viewNames.map(async (viewName) => {
          const res = await fetch(`/api/database/view?name=${viewName}`);
          const data = await res.json();

          const columns = data.length > 0 ? Object.keys(data[0]) : [];

          return {
            view_name: viewName,
            data: data,
            columns: columns
          };
        });

        const viewsData = await Promise.all(viewDataPromises);
        setViews(viewsData);
        if (viewsData.length > 0) {
          setSelectedView(viewsData[0].view_name);
        }
      } catch (error) {
        console.error('Error loading views:', error);
      } finally {
        setLoading(false);
      }
    };

    loadViews();
  }, []);

  const selectedViewData = views.find(v => v.view_name === selectedView);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-[var(--accent)]" />
          <p className="text-sm text-[var(--foreground-muted)]">Cargando vistas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--accent-subtle)]">
          <Eye className="h-6 w-6 text-[var(--accent)]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--foreground)]">Vistas de la Base de Datos</h1>
          <p className="text-sm text-[var(--foreground-muted)]">Consultas predefinidas del sistema</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Views Sidebar */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 backdrop-blur-xl">
            <h2 className="text-sm font-semibold text-[var(--foreground)] mb-3 flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Vistas ({views.length})
            </h2>
            <div className="space-y-1">
              {views.map((view) => (
                <button
                  key={view.view_name}
                  onClick={() => setSelectedView(view.view_name)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                    selectedView === view.view_name
                      ? 'bg-[var(--accent-subtle)] text-[var(--accent)] font-medium'
                      : 'text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="truncate font-medium">{view.view_name}</span>
                    <span className="text-xs opacity-60 mt-0.5">
                      {view.data.length} filas
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* View Content */}
        <div className="lg:col-span-3">
          {selectedViewData ? (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur-xl">
              {/* View Header */}
              <div className="border-b border-[var(--border)] p-6">
                <h2 className="text-xl font-bold text-[var(--foreground)] mb-2">
                  {selectedViewData.view_name}
                </h2>
                <p className="text-sm text-[var(--foreground-muted)]">
                  {viewDescriptions[selectedViewData.view_name] || 'Vista de base de datos'}
                </p>
                <div className="flex items-center gap-4 text-sm text-[var(--foreground-muted)] mt-3">
                  <span>{selectedViewData.data.length} filas</span>
                  <span>•</span>
                  <span>{selectedViewData.columns.length} columnas</span>
                </div>
              </div>

              {/* View Data */}
              <div className="p-6">
                {selectedViewData.data.length === 0 ? (
                  <p className="text-sm text-[var(--foreground-muted)] text-center py-8">
                    No hay datos en esta vista
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-[var(--border)]">
                          {selectedViewData.columns.map((col) => (
                            <th
                              key={col}
                              className="px-4 py-3 text-left text-xs font-semibold text-[var(--foreground-subtle)] uppercase tracking-wider"
                            >
                              {col.replace(/_/g, ' ')}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {selectedViewData.data.map((row, rowIndex) => (
                          <tr
                            key={rowIndex}
                            className="hover:bg-[var(--surface-hover)] transition-colors"
                          >
                            {selectedViewData.columns.map((col) => (
                              <td
                                key={col}
                                className="px-4 py-3 text-[var(--foreground-muted)]"
                              >
                                {row[col] === null
                                  ? <span className="text-[var(--foreground-subtle)] italic">null</span>
                                  : typeof row[col] === 'number' && col.includes('total')
                                  ? new Intl.NumberFormat('es-CO', {
                                      style: 'currency',
                                      currency: 'COP',
                                      minimumFractionDigits: 0
                                    }).format(row[col])
                                  : String(row[col])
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
                Selecciona una vista para ver su contenido
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
