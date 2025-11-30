'use client'

import { useEffect, useState } from "react";
import { Calendar, Loader2 } from "lucide-react";

export default function ServiciosMesPage() {
  const [datos, setDatos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/reportes/servicios-por-mes')
      .then(res => res.json())
      .then(data => { setDatos(data); setLoading(false); });
  }, []);

  if (loading) return <div className="flex items-center justify-center min-h-[400px]"><Loader2 className="h-8 w-8 animate-spin text-[var(--accent)]" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--accent-subtle)]">
          <Calendar className="h-6 w-6 text-[var(--accent)]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--foreground)]">Servicios por Mes</h1>
          <p className="text-sm text-[var(--foreground-muted)]">Vista: vista_servicios_por_mes</p>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[var(--surface-elevated)] border-b border-[var(--border)]">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Tipo Servicio</th>
              <th className="px-4 py-3 text-left font-semibold">Mes</th>
              <th className="px-4 py-3 text-right font-semibold">Cantidad</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {datos.map((d, i) => (
              <tr key={i} className="hover:bg-[var(--surface-hover)]">
                <td className="px-4 py-3">{d.tipo_servicio}</td>
                <td className="px-4 py-3">{new Date(d.mes).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}</td>
                <td className="px-4 py-3 text-right font-semibold">{d.cantidad_servicios}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
