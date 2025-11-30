'use client'

import Link from "next/link";
import { BarChart3, Calendar, Users, Wallet } from "lucide-react";

export default function ReportesPage() {
  const reportes = [
    {
      title: "Valores por Servicio",
      description: "Total de ingresos agrupados por tipo de servicio y categoría",
      icon: BarChart3,
      href: "/reportes/valores-servicios",
      vista: "vista_valores_servicios"
    },
    {
      title: "Servicios por Mes",
      description: "Cantidad de servicios realizados cada mes",
      icon: Calendar,
      href: "/reportes/servicios-mes",
      vista: "vista_servicios_por_mes"
    },
    {
      title: "Top Clientes",
      description: "Clientes con mayor cantidad de servicios",
      icon: Users,
      href: "/reportes/top-clientes",
      vista: "vista_clientes_servicios"
    },
    {
      title: "Valores por Pago",
      description: "Totales agrupados por medio de pago",
      icon: Wallet,
      href: "/reportes/valores-pago",
      vista: "vista_valores_por_pago"
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--foreground)]">Reportes</h1>
        <p className="text-sm text-[var(--foreground-muted)]">Análisis basados en las vistas de la base de datos</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {reportes.map((reporte) => (
          <Link key={reporte.href} href={reporte.href} className="group">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--border-light)] transition-all hover:scale-[1.02]">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--accent-subtle)]">
                  <reporte.icon className="h-6 w-6 text-[var(--accent)]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-[var(--foreground)] mb-1">{reporte.title}</h3>
                  <p className="text-sm text-[var(--foreground-muted)] mb-3">{reporte.description}</p>
                  <code className="text-xs px-2 py-1 rounded bg-[var(--surface-elevated)] text-[var(--accent)]">{reporte.vista}</code>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
