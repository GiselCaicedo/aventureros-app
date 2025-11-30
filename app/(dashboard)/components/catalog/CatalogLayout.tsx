import type { ReactNode } from "react";
import Input from "@/app/components/ui/Input";
import Button from "@/app/components/ui/Button";
import PageHeader from "@/app/components/PageHeader";

interface StatusMessage {
  variant: "success" | "error";
  message: string;
}

interface CatalogLayoutProps {
  title: string;
  description: string;
  badge: string;
  searchValue?: string;
  searchPlaceholder?: string;
  onSearchChange?: (value: string) => void;
  onRefresh?: () => void;
  actions?: ReactNode;
  status?: StatusMessage;
  loading?: boolean;
  filterControls?: ReactNode;
  children: ReactNode;
}

export default function CatalogLayout({
  title,
  description,
  badge,
  searchValue,
  searchPlaceholder,
  onSearchChange,
  onRefresh,
  actions,
  status,
  filterControls,
  children,
}: CatalogLayoutProps) {
  return (
    <div className="space-y-8 pb-12">
      <PageHeader title={title} description={description} badge={badge} actions={actions} />

      <div className="flex flex-col gap-5 rounded-3xl border border-white/5 bg-[var(--surface)]/70 p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          {onSearchChange && (
            <div className="w-full max-w-sm">
              <p className="text-sm text-white/60">Búsqueda</p>
              <Input
                placeholder={searchPlaceholder ?? `Busca en ${title.toLowerCase()}`}
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
          )}
          {filterControls}
          <div className="flex gap-3">
            {onRefresh && (
              <Button variant="ghost" size="md" onClick={onRefresh}>
                Recargar
              </Button>
            )}
            {actions}
          </div>
        </div>

        {status && (
          <div
            className={`rounded-2xl border px-4 py-3 text-sm ${
              status.variant === "success"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                : "border-red-500/40 bg-red-500/10 text-red-100"
            }`}
          >
            {status.message}
          </div>
        )}

        <div className="space-y-4">
          {children}
          {loading && (
            <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 py-10 text-center text-sm text-white/60">
              Cargando información...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
