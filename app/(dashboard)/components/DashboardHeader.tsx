'use client'

import { Bell, ChevronDown, Menu, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navGroups } from "./navigation";
import { Badge } from "@/app/components/ui/Badge";

const sectionMap: Record<
  string,
  { title: string; subtitle: string }
> = {
  "/dashboard": {
    title: "Dashboard",
    subtitle: "Controla tus servicios y métricas clave",
  },
  "/servicios/registrar": {
    title: "Register Service",
    subtitle: "Captura todos los detalles del viaje en un solo flujo",
  },
  "/servicios/listado": {
    title: "Services List",
    subtitle: "Filtra y explora cada servicio registrado",
  },
  "/catalogos/clientes": {
    title: "Clients",
    subtitle: "Mantén los datos de tus clientes actualizados",
  },
  "/catalogos/conductores": {
    title: "Drivers",
    subtitle: "Organiza la información de cada conductor",
  },
  "/catalogos/vehiculos": {
    title: "Vehicles",
    subtitle: "Gestiona tu flota con detalles precisos",
  },
  "/catalogos/categorias": {
    title: "Service Categories",
    subtitle: "Define tarifas y tipos de servicio fácilmente",
  },
  "/catalogos/medios-pago": {
    title: "Payment Methods",
    subtitle: "Controla los medios disponibles para pagos",
  },
  "/reportes/valores-servicios": {
    title: "Values by Service",
    subtitle: "Analiza el valor por tipo de servicio y categoría",
  },
  "/reportes/servicios-mes": {
    title: "Services by Month",
    subtitle: "Sigue el comportamiento mensual de la operación",
  },
  "/reportes/top-clientes": {
    title: "Top Clients",
    subtitle: "Descubre los clientes con mayor volumen de viajes",
  },
  "/reportes/valores-pago": {
    title: "Values by Payment",
    subtitle: "Compara el aporte por medio de pago",
  },
};

export default function DashboardHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const sectionInfo = useMemo(
    () =>
      sectionMap[pathname] ?? {
        title: "Transport Service Manager",
        subtitle: "Visión global de tu operación",
      },
    [pathname]
  );

  return (
    <header className="border-b border-[var(--border)] bg-[var(--surface)]/80 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1"
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--foreground-subtle)] font-medium mb-1">
            Sección actual
          </p>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-[var(--foreground)] tracking-tight">{sectionInfo.title}</h1>
            <Badge variant="success" size="sm" dot>
              En vivo
            </Badge>
          </div>
          <p className="text-sm text-[var(--foreground-muted)]">{sectionInfo.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-2"
        >
          {/* Search Button */}
          <button className="btn hidden sm:inline-flex items-center gap-2 h-10 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] px-3 text-sm text-[var(--foreground-muted)] hover:border-[var(--border-light)] hover:text-[var(--foreground)]">
            <Search className="h-4 w-4" />
            <span className="hidden md:inline">Buscar</span>
            <kbd className="hidden md:inline-flex items-center gap-1 rounded-md bg-[var(--surface)] px-2 py-0.5 text-xs border border-[var(--border)]">
              ⌘K
            </kbd>
          </button>

          {/* Notifications */}
          <button className="btn relative h-10 w-10 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--foreground-muted)] hover:border-[var(--border-light)] hover:text-[var(--foreground)] flex items-center justify-center">
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--error)] rounded-full border border-[var(--surface-hover)]" />
          </button>

          {/* User Menu */}
          <div className="hidden sm:flex items-center gap-2 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] px-3 py-2 text-sm font-medium text-[var(--foreground)] hover:border-[var(--border-light)] cursor-pointer transition-all">
            <div className="h-7 w-7 rounded-full bg-gradient-to-br from-[var(--accent-from)] via-[var(--accent-via)] to-[var(--accent-to)] flex items-center justify-center text-white text-xs font-bold">
              G
            </div>
            <div className="hidden lg:block">
              <p className="text-xs text-[var(--foreground-subtle)]">Admin</p>
              <p className="leading-none text-sm font-semibold">Gisel</p>
            </div>
            <ChevronDown className="h-4 w-4 text-[var(--foreground-subtle)]" />
          </div>

          {/* Mobile Menu */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden btn inline-flex items-center h-10 w-10 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--foreground-muted)] hover:border-[var(--border-light)] justify-center"
          >
            <Menu className="h-4 w-4" />
          </button>
        </motion.div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 overflow-hidden lg:hidden"
          >
            <div className="grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-4 text-sm">
              {navGroups.map((group) => (
                <div key={group.title}>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--foreground-subtle)] font-semibold mb-2">
                    {group.title}
                  </p>
                  <div className="space-y-1">
                    {group.items.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-[var(--foreground-muted)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
                      >
                        <item.icon className="h-4 w-4" />
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
