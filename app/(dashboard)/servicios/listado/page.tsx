'use client'

import { useEffect, useState } from "react";
import { List, Loader2 } from "lucide-react";

export default function ListadoServiciosPage() {
  const [servicios, setServicios] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const res = await fetch('/api/servicios');
    setServicios(await res.json());
    setLoading(false);
  };

  if (loading) return <div className="flex items-center justify-center min-h-[400px]"><Loader2 className="h-8 w-8 animate-spin text-[var(--accent)]" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--accent-subtle)]">
          <List className="h-6 w-6 text-[var(--accent)]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--foreground)]">Listado de Servicios</h1>
          <p className="text-sm text-[var(--foreground-muted)]">{servicios.length} servicios registrados</p>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[var(--surface-elevated)] border-b border-[var(--border)]">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">ID</th>
                <th className="px-4 py-3 text-left font-semibold">Cliente</th>
                <th className="px-4 py-3 text-left font-semibold">Conductor</th>
                <th className="px-4 py-3 text-left font-semibold">Origen → Destino</th>
                <th className="px-4 py-3 text-left font-semibold">Fecha</th>
                <th className="px-4 py-3 text-left font-semibold">Categoría</th>
                <th className="px-4 py-3 text-right font-semibold">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {servicios.map((s) => (
                <tr key={s.id_servicio} className="hover:bg-[var(--surface-hover)] transition-colors">
                  <td className="px-4 py-3">{s.id_servicio}</td>
                  <td className="px-4 py-3">{s.cliente_nombre}</td>
                  <td className="px-4 py-3">{s.conductor_nombre}</td>
                  <td className="px-4 py-3 text-xs">{s.direccion_origen} → {s.direccion_destino}</td>
                  <td className="px-4 py-3">{new Date(s.fecha_hora).toLocaleString()}</td>
                  <td className="px-4 py-3">{s.nombre_categoria}</td>
                  <td className="px-4 py-3 text-right font-semibold">${parseFloat(s.valor_total).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
