import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  badge?: string;
  actions?: ReactNode;
}

export default function PageHeader({ title, description, badge, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          {badge && (
            <p className="text-[11px] uppercase tracking-[0.5em] text-white/40">
              {badge}
            </p>
          )}
          <h1 className="text-3xl font-semibold text-white">{title}</h1>
          {description && (
            <p className="text-sm text-white/70">{description}</p>
          )}
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-2">{actions}</div>
        )}
      </div>
    </div>
  );
}
