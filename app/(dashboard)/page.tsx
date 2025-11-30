'use client'

import Link from "next/link";
import { Ship, Users, BarChart3, Truck } from "lucide-react";

export default function DashboardPage() {
  const quickActions = [
    {
      title: "Registrar Servicio",
      description: "Crea un nuevo servicio de transporte",
      icon: Ship,
      href: "/servicios/registrar"
    },
    {
      title: "Ver Clientes",
      description: "Gestiona la base de clientes",
      icon: Users,
      href: "/catalogos/clientes"
    },
    {
      title: "Reportes",
      description: "Consulta estadísticas y análisis",
      icon: BarChart3,
      href: "/reportes"
    },
    {
      title: "Flota",
      description: "Administra los vehículos",
      icon: Truck,
      href: "/catalogos/vehiculos"
    }
  ];

  return (
    <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {quickActions.map((action) => (
        <Link key={action.title} href={action.href} className="group">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur-xl hover:border-[var(--border-light)] transition-all hover:scale-[1.02] h-full">
            <div className="w-12 h-12 rounded-xl bg-white border border-[var(--border)] flex items-center justify-center mb-4">
              <action.icon className="h-6 w-6 text-[var(--foreground)]" />
            </div>
            <h3 className="text-lg font-bold text-[var(--foreground)] mb-1">
              {action.title}
            </h3>
            <p className="text-sm text-[var(--foreground-muted)]">
              {action.description}
            </p>
          </div>
        </Link>
      ))}
    </section>
  );
}
